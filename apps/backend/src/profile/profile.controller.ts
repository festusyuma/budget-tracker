import { AuthGuard, CognitoException, Username } from '@app/auth';
import type { Body, Response } from '@fy-tools/rpc-server';
import { UseFilters, UseGuards } from '@nestjs/common';

import { ProfileService } from './profile.service';
import { getProfile, profileController, updateProfile } from './types';

@profileController.Controller
@UseFilters(CognitoException)
@UseGuards(AuthGuard)
export class ProfileController {
  constructor(private service: ProfileService) {}

  @getProfile.Handler
  async getProfile(
    @Username() email: string
  ): Promise<Response<getProfile>> {
    return this.service.getUser(email);
  }

  @updateProfile.Handler
  async updateProfile(
    @Username() email: string,
    @updateProfile.Body() body: Body<updateProfile>
  ): Promise<Response<updateProfile>> {
    await this.service.updateUser(email, body);
  }
}
