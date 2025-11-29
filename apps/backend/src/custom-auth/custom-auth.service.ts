import { AuthService } from '@app/auth';
import { Body } from '@fy-tools/rpc-server';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { createUserRoute, loginRoute } from '../schema/app';
import { UserRepo } from '../user/user.repo';

@Injectable()
export class CustomAuthService {
  constructor(private authService: AuthService, private userRepo: UserRepo) {}

  async signup(payload: Body<createUserRoute>) {
    const existing = await this.userRepo.findByIdentifier(
      'email',
      payload.email
    );

    if (existing) {
      throw new HttpException(
        { message: 'user already exist' },
        HttpStatus.BAD_REQUEST
      );
    }

    await this.authService.createUser({
      username: payload.email,
      password: payload.password,
      attributes: {},
    });

    const user = await this.userRepo.create({
      email: payload.email,
      firstName: '',
      lastName: '',
    });

    return user.id;
  }

  async login(payload: Body<loginRoute>) {
    const user = await this.userRepo.findByIdentifier('email', payload.email);

    if (!user) {
      throw new HttpException(
        { message: 'email or password incorrect' },
        HttpStatus.UNAUTHORIZED
      );
    }

    return this.authService.login({
      username: payload.email,
      password: payload.password,
    });
  }

  async getUser(org_name: string, accessToken: string) {
    const user = await this.authService.fetchByUsername(accessToken);
    if (!user) {
      throw new HttpException(
        { message: 'invalid token' },
        HttpStatus.UNAUTHORIZED
      );
    }

    const email = user.attributes.email as string;
    const userData = await this.userRepo.findByIdentifier('email', email);

    if (!userData) {
      throw new HttpException(
        { message: 'invalid token' },
        HttpStatus.UNAUTHORIZED
      );
    }

    return userData;
  }
}
