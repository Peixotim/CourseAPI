import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from './interfaces/jwt-payload.interface';

export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'admin',
    });
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async validate(payload: JwtPayload) {
    return {
      userId: payload.sub,
      mail: payload.mail,
      name: payload.name,
      exp: payload.exp,
    };
  }
}
