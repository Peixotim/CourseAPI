import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiUnauthorizedResponse,
  ApiNotFoundResponse,
  ApiInternalServerErrorResponse,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDTO } from './dtos/login-auth.dto';
import { LoginResponseDTO } from './dtos/login-response.dto';
import type { Request } from 'express';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'User Login',
    description:
      'Authenticates a user via email and password, returning a JWT Access Token.',
  })
  @ApiResponse({
    status: 200,
    description: 'Login successful. Returns the access token.',
    type: LoginResponseDTO,
  })
  @ApiNotFoundResponse({
    description: 'User not found (Incorrect Email).',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid credentials (Incorrect Password).',
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected server error.',
  })
  public async login(
    @Body() loginDto: LoginDTO,
    @Req() request: Request,
  ): Promise<LoginResponseDTO> {
    const ip =
      request.headers['x-forwarded-for'] || request.socket.remoteAddress;
    const userAgent = request.headers['user-agent'] || '';

    return await this.authService.login(loginDto, ip as string, userAgent);
  }
}
