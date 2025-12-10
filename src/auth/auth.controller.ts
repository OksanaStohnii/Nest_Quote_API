import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from './public.decorator';
import { LoginDto } from './dto/login.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('auth')
@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @ApiOperation({ summary: 'Login and get JWT token' })
  @ApiResponse({ status: 201, description: 'Token issued' })
  @ApiResponse({ status: 401, description: 'Invalid email or password' })
  @Post('login')
  async login(@Body() body: LoginDto): Promise<{ access_token: string }> {
    const user = await this.authService.validateUser(body.email, body.password);
    return this.authService.login({ id: user.id, email: user.email });
  }
}
