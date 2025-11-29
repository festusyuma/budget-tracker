import { Schema as AuthSchema } from '@app/auth/schema';
import { Schema as FileSchema } from '@app/file/schema';
import { App, Controller, HttpMethod, Route } from '@fy-tools/rpc-server';
import { type } from 'arktype';

export const Schema = new App()
  .controller(AuthSchema)
  .controller(FileSchema)
  .controller(
    new Controller('auth/custom')
      .route(
        new Route('create-user', HttpMethod.POST)
          .body(
            type({
              email: 'string.email',
              password: 'string',
            })
          )
          .response(type({ hello: 'string' }))
      )
      .route(
        new Route('login', HttpMethod.POST)
          .body(
            type({
              email: 'string.email',
              password: 'string',
            })
          )
          .response(
            type({
              nextStep: 'string',
              authToken: {
                access: 'string',
                refresh: 'string',
                expiresIn: 'number',
              },
            })
          )
      )
  )
  .error(400, type({ message: type('string').array() }))
  .error('default', type({ message: 'string' }));

export type Schema = typeof Schema;
