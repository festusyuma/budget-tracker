import { type AuthConfigType, AuthService } from '@app/auth';
import { Body } from '@fy-tools/rpc-server';
import { HttpException, HttpStatus } from '@nestjs/common';

import { ProfileRepo } from './profile.repo';
import { createUserRoute, loginRoute } from './types';

export class OverrideService extends AuthService {
  constructor(baseOptions: AuthConfigType, private repo: ProfileRepo) {
    super(baseOptions);
  }

  override async createUser(
    payload: Body<createUserRoute>
  ): Promise<{ created: boolean }> {
    const fn = super.createUser.bind(this);

    const existing = await this.repo.findByIdentifier(
      'email',
      payload.username
    );

    if (existing) {
      throw new HttpException(
        { message: 'user already exist' },
        HttpStatus.BAD_REQUEST
      );
    }

    const res = await fn({
      username: payload.username,
      password: payload.password,
      attributes: { email: payload.username },
    });

    if (res.created) {
      await this.repo.create({
        email: payload.username,
        first_name: '',
        last_name: '',
      });
    }

    return res;
  }

  override async login(payload: Body<loginRoute>) {
    const fn = super.login.bind(this);
    const user = await this.repo.findByIdentifier('email', payload.username);

    if (!user) {
      throw new HttpException(
        { message: 'email or password incorrect' },
        HttpStatus.UNAUTHORIZED
      );
    }

    return fn(payload);
  }
}
