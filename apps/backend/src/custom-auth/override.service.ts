import { type AuthConfigType, AuthService } from '@app/auth';

export class OverrideService extends AuthService {
  constructor(baseOptions: AuthConfigType) {
    super(baseOptions);
  }

  override async fetchByUsername(username: string) {
    const fn = super.fetchByUsername.bind(this);
    type UserType = Awaited<ReturnType<typeof fn>>;

    // todo check cache

    let res = {} as UserType;
    res = await fn(username);

    // todo set cache if doesn't exist

    return res;
  }

  override async fetchUser(accessToken: string) {
    const fn = super.fetchUser.bind(this);
    type UserType = Awaited<ReturnType<typeof fn>>;

    let res = {} as UserType;
    res = await fn(accessToken);

    return res;
  }
}
