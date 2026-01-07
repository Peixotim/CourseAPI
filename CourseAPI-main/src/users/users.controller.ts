import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
  ApiNotFoundResponse,
  ApiConflictResponse,
  ApiParam,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UsersCreateDTO } from './dtos/users-create.dto';
import { ResponseUsersDTO } from './dtos/users-create-response.dto';
import { UsersEntity } from './models/users.model';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Create a new user',
    description:
      'Registers a new user in the system. Requires valid JWT token.',
  })
  @ApiResponse({
    status: 201,
    description: 'User created successfully.',
    type: ResponseUsersDTO,
  })
  @ApiConflictResponse({
    description: 'Email already exists.',
  })
  @ApiUnauthorizedResponse({
    description: 'Unauthorized. Token is missing or invalid.',
  })
  public async create(
    @Body() request: UsersCreateDTO,
  ): Promise<ResponseUsersDTO> {
    return await this.usersService.create(request);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'List all users',
    description:
      'Returns a list of all registered users. Restricted to authenticated users.',
  })
  @ApiResponse({
    status: 200,
    description: 'List of users retrieved successfully.',
    type: [ResponseUsersDTO],
  })
  @ApiUnauthorizedResponse({
    description: 'Unauthorized access.',
  })
  public async getAll(): Promise<ResponseUsersDTO[]> {
    return await this.usersService.getAllUsers();
  }

  @Get('email/:email')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Find user by email',
    description: 'Searches for a specific user using their email address.',
  })
  @ApiParam({
    name: 'email',
    description: 'The email address to search for',
    example: 'john.doe@example.com',
  })
  @ApiResponse({
    status: 200,
    description: 'User found.',
    type: ResponseUsersDTO,
  })
  @ApiNotFoundResponse({
    description: 'User not found.',
  })
  public async getByMail(
    @Param('email') mail: string,
  ): Promise<UsersEntity | null> {
    return await this.usersService.findByMail(mail);
  }

  @Patch(':uuid/status')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update user status',
    description: 'Updates the active/inactive status of a user by UUID.',
  })
  @ApiParam({
    name: 'uuid',
    description: 'User UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({
    status: 200,
    description: 'User status updated successfully.',
  })
  @ApiNotFoundResponse({
    description: 'User not found.',
  })
  @ApiConflictResponse({
    description: 'Status is already the same.',
  })
  @ApiUnauthorizedResponse({
    description: 'Unauthorized.',
  })
  public async updateStatus(
    @Param('uuid') uuid: string,
    @Body() body: { status: boolean },
  ) {
    return await this.usersService.updateStatus(uuid, body.status);
  }

  @Delete(':uuid')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Delete user',
    description: 'Deletes a user by UUID.',
  })
  @ApiParam({
    name: 'uuid',
    description: 'User UUID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({
    status: 200,
    description: 'User deleted successfully.',
  })
  @ApiNotFoundResponse({
    description: 'User not found.',
  })
  @ApiUnauthorizedResponse({
    description: 'Unauthorized.',
  })
  public async delete(@Param('uuid') uuid: string) {
    return await this.usersService.delete(uuid);
  }
}
