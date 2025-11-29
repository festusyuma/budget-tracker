import { AccessToken, CognitoException } from '@app/auth';
import { UseFilters } from '@nestjs/common';

import { ProfileService } from './profile.service';
import { getProfile, profileController } from './types';

@profileController.Controller
@UseFilters(CognitoException)
export class ProfileController {
  constructor(private service: ProfileService) {}

  @getProfile.Handler
  async getProfile(@AccessToken() token: string) {
    return this.service.getUser(token);
  }
}
