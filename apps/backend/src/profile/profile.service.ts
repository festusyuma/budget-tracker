import { AuthService } from '@app/auth';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { ProfileRepo } from './profile.repo';

@Injectable()
export class ProfileService {
  constructor(private authService: AuthService, private userRepo: ProfileRepo) {}

  async getUser(accessToken: string) {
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
