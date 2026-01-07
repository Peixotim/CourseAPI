import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as argon2 from 'argon2';
@Injectable()
export class HashingProvider {
  public async hashPassword(password: string): Promise<string> {
    try {
      return await argon2.hash(password);
    } catch (error) {
      throw new InternalServerErrorException(
        `Error hashing the password ${error}`,
      );
    }
  }

  public async comparePassword(
    passwordPlain: string,
    passwordHashed: string,
  ): Promise<boolean> {
    try {
      return await argon2.verify(passwordHashed, passwordPlain);
    } catch (error) {
      throw new InternalServerErrorException(
        `Error verifying the password ${error}`,
      );
    }
  }
}
