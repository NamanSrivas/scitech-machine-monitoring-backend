import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  login(email: string, password: string) {
    if (email === 'admin@example.com' && password === 'password123') {
      const payload = { email, sub: 1 };
      return {
        access_token: this.jwtService.sign(payload),
        user: { email },
      };
    }
    throw new UnauthorizedException('Invalid credentials');
  }
}
