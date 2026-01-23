import { App, Controller, HttpMethod, Route } from '@fy-tools/rpc-server';
import { type } from 'arktype';

const AuthResponse = type.or(
  type({
    nextStep: '"DONE"',
    authToken: type({
      access: 'string',
      refresh: 'string',
      expiresIn: 'number',
    }),
  }),
  type({ nextStep: '"Challenge"', session: 'string', parameters: 'object' })
);

export const Schema = new App().controller(
  new Controller('auth')
    .route(
      new Route('login', HttpMethod.POST)
        .body(type({ username: 'string', password: 'string' }))
        .response(AuthResponse)
    )
    .route(
      new Route('set-password', HttpMethod.POST)
        .body(
          type({ username: 'string', password: 'string', session: 'string' })
        )
        .response(AuthResponse)
    )
    .route(
      new Route('refresh-token', HttpMethod.POST)
        .body(type({ username: 'string', refreshToken: 'string' }))
        .response(AuthResponse)
    )
    .route(
      new Route('create-user', HttpMethod.POST)
        .body(
          type({
            username: 'string.email',
            password: 'string',
            'attributes?': 'Partial<Record<string, string | number | boolean>>',
          })
        )
        .response(type({ created: 'true' }))
    )
    .route(
      new Route('change-password', HttpMethod.PATCH)
        .body(
          type({
            oldPassword: 'string',
            newPassword: 'string',
          })
        )
        .response(type({ changed: 'true' }))
        .authorized()
    )
    .route(
      new Route('forgot-password', HttpMethod.POST)
        .body(
          type({
            username: 'string',
          })
        )
        .response(type({ success: 'true' }))
    )
    .route(
      new Route('reset-password', HttpMethod.PATCH)
        .body(
          type({
            username: 'string',
            confirmationCode: 'string',
            password: 'string',
          })
        )
        .response(type({ success: 'true' }))
    )
    .route(
      new Route('validate-token', HttpMethod.GET)
        .response(
          type({
            username: 'string',
            'attributes?': 'Record<string, string>',
            'group?': 'string',
          })
        )
        .authorized()
    )
    .route(
      new Route('logout', HttpMethod.POST)
        .body(type({ 'accessToken?': 'string' }))
        .response(type({ success: 'true' }))
        .authorized()
    )
);

export type Schema = typeof Schema;
