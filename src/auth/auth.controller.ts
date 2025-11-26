import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth') // All routes here start with /auth
export class AuthController {
  constructor(private authService: AuthService) {} // Inject auth service

  @Post('login') // POST /auth/login
  async login(@Body() loginDto: { email: string; password: string }) {
    // @Body() gets the data sent in the request body
    return this.authService.login(loginDto.email, loginDto.password);
  }
}
