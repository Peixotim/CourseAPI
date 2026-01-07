import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { HashingProvider } from './providers/hashing.provider';
import { LoginDTO } from './dtos/login-auth.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { Repository } from 'typeorm';
import * as geoip from 'geoip-lite';
import { UAParser } from 'ua-parser-js';
import { InjectRepository } from '@nestjs/typeorm';
import { LoginHistory } from './entities/login-history.entity';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  constructor(
    @InjectRepository(LoginHistory)
    private readonly loginRepository: Repository<LoginHistory>,
    private usersService: UsersService,
    private jwtService: JwtService,
    private hashingProvider: HashingProvider,
  ) {}

  public async login(request: LoginDTO, ip: string, userAgentString: string) {
    const user = await this.usersService.findByMailForAuth(request.mail);

    if (!user) {
      this.logger.warn(
        `Login attempt failed (user does not exist). IP : ${ip}`,
      );
      throw new NotFoundException(`Error : User Not Found !`);
    }

    const isPasswordValid = await this.hashingProvider.comparePassword(
      request.password,
      user.password,
    );

    if (!isPasswordValid) {
      this.logger.warn(`Incorrect password for user ${user.mail}. IP: ${ip}`);
      throw new UnauthorizedException('Incorrect email or password.');
    }

    const cleanIp = ip.replace('::ffff:', '');
    const geo = geoip.lookup(cleanIp);
    const location = geo
      ? `${geo.city} , ${geo.region} , ${geo.country}`
      : 'Unknown (Localhost or Private IP)';

    const parser = new UAParser(userAgentString);
    const result = parser.getResult();

    const osName = result.os.name || 'Unknown OS';
    const osVersion = result.os.version || '';
    const browserName = result.browser.name || 'Unknown Browser';

    const os = `${osName} ${osVersion}`.trim();
    const browser = browserName;

    const loginEntry = this.loginRepository.create({
      ip: cleanIp,
      user: user,
      city: geo?.city || null,
      region: geo?.region || null,
      country: geo?.country || null,
      os: `${result.os.name || ''} ${result.os.version || ''}`.trim(),
      browser: result.browser.name || 'Unknown',
      isSuccess: true,
    });

    await this.loginRepository.save(loginEntry);

    this.logger.log(`
      Login Successful!
      User: ${user.mail}
      IP: ${cleanIp} 
      Local: ${location} 
      OS: ${os} 
      Browser: ${browser}`);

    const payload: JwtPayload = {
      sub: user.uuid,
      mail: user.mail,
      name: user.name,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
      user: {
        id: user.uuid,
        name: user.name,
        mail: user.mail,
      },
    };
  }
}
