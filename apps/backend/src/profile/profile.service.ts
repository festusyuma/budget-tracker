import type { Body } from '@fy-tools/rpc-server';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { ProfileRepo } from './profile.repo';
import { updateProfile } from './types';

@Injectable()
export class ProfileService {
  constructor(private userRepo: ProfileRepo) {}

  async getUser(email: string) {
    const userData = await this.userRepo.findByIdentifier('email', email);

    if (!userData) {
      throw new HttpException(
        { message: 'profile not found' },
        HttpStatus.BAD_REQUEST
      );
    }

    return userData;
  }

  async updateUser(email: string, data: Body<updateProfile>) {
    await this.userRepo.updateByEmail(email, data);
  }
}
