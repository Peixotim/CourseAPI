import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersEntity } from './models/users.model';
import { Repository } from 'typeorm';
import { HashingProvider } from 'src/auth/providers/hashing.provider';
import { UsersCreateDTO } from './dtos/users-create.dto';
import { ResponseUsersDTO } from './dtos/users-create-response.dto';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(UsersEntity)
    private readonly usersRepository: Repository<UsersEntity>,
    private readonly hashProvider: HashingProvider,
  ) {}

  private readonly logger = new Logger(UsersService.name);

  public async onModuleInit() {
    await this.createInitialAdmin();
  }

  private async createInitialAdmin() {
    const count = await this.usersRepository.count();
    if (count === 0) {
      this.logger.log('No users found. Creating the Super Admin...');
      const adminEmail = process.env.DEFAULT_ADMIN_EMAIL || 'devTeam@gmail.com';
      const adminPass = process.env.DEFAULT_ADMIN_PASS || 'admin2020';
      const passwordHashed = await this.hashProvider.hashPassword(adminPass);

      const admin = this.usersRepository.create({
        name: 'Super Admin',
        mail: adminEmail,
        password: passwordHashed,
      });

      await this.usersRepository.save(admin);
      this.logger.log(`Super Admin created! Email: ${adminEmail}`);
    } else {
      this.logger.log('Users already exist. Skipping admin creation.');
    }
  }
  public async findByMail(mail: string): Promise<UsersEntity | null> {
    const user = await this.usersRepository.findOne({
      where: { mail },
    });

    if (!user) {
      return null;
    }

    return user;
  }

  public async findByMailForAuth(mail: string): Promise<UsersEntity> {
    const user = await this.usersRepository
      .createQueryBuilder('user')
      .where('user.mail = :mail', { mail })
      .addSelect('user.password')
      .getOne();

    if (!user) {
      throw new NotFoundException('User not found.');
    }

    return user;
  }

  public async create(request: UsersCreateDTO): Promise<ResponseUsersDTO> {
    const userExists = await this.usersRepository.findOne({
      where: { mail: request.mail },
    });

    if (userExists) {
      throw new ConflictException(
        `User with email ${request.mail} already exists.`,
      );
    }

    try {
      const passwordHashed = await this.hashProvider.hashPassword(
        request.password,
      );
      const createUser = this.usersRepository.create({
        ...request,
        password: passwordHashed,
      });

      const savedUser = await this.usersRepository.save(createUser);

      const response: ResponseUsersDTO = {
        ...savedUser,
      };

      return response;
    } catch (error) {
      this.logger.error(`Failed to create user`, (error as Error).stack);
      throw new InternalServerErrorException('Could not create user.');
    }
  }

  public async getAllUsers(): Promise<ResponseUsersDTO[]> {
    const getAllUsers = await this.usersRepository.find();

    if (!getAllUsers) {
      throw new NotFoundException(`Error: No registered users could be found!`);
    }

    const response: ResponseUsersDTO[] = { ...getAllUsers };

    return response;
  }

  public async updateStatus(uuid: string, status: boolean) {
    const user = await this.usersRepository.findOne({
      where: { uuid },
    });

    if (!user) {
      throw new NotFoundException(`Error : User Not Found !`);
    }

    if (user.isActive === status) {
      throw new ConflictException(
        `Error : Error, the status passed is already the same as the user's.`,
      );
    }

    user.isActive = status;

    await this.usersRepository.save(user);

    return {
      message: `The user's status has been changed.`,
      userID: `${user.uuid}`,
      mail: `${user.mail}`,
      status: `${user.isActive}`,
    };
  }

  public async delete(uuid: string) {
    const user = await this.usersRepository.findOne({
      where: { uuid },
    });

    if (!user) {
      throw new NotFoundException(`Error: There is no user with this UUID`);
    }

    await this.usersRepository.remove(user);

    return {
      message: `User deleted`,
      uuid: `${user.uuid}`,
      name: `${user.name}`,
      mail: `${user.mail}`,
      deleted: `${user.deletedAt?.toISOString()}`,
    };
  }
}
