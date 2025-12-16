import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  async validateUser(email: string, password: string) {
    // TEMP: mock user (ยังไม่ใช้ DB)
    if (email === 'admin@test.com' && password === 'password') {
      return {
        id: 1,
        email,
        role: 'ADMIN',
      };
    }

    return null;
  }

  async login(user: any) {
    // TEMP: ยังไม่ออก JWT
    return {
      message: 'login success',
      user,
    };
  }
}
