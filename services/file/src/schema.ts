import { App, Controller, HttpMethod, Route } from '@fy-tools/rpc-server';
import { type } from 'arktype';

const UrlType = type('string.url.parse').to('string');

const BooleanType = type('"true" | "false" | boolean').pipe(
  (i) => (typeof i === 'string' ? i === 'true' : i),
  type('boolean')
);

export const Schema = new App().controller(
  new Controller('file')
    .route(
      new Route('init_upload', HttpMethod.POST)
        .body(
          type({
            name: 'string',
            mimetype: 'string',
            access: "'public' | 'private' | 'public'",
            'transcode?': BooleanType,
            'size?': 'number',
            'multipart?': BooleanType,
          })
        )
        .response(
          type.or(
            type({
              type: '"multipart"',
              key: 'string',
              uploadId: 'string',
              chunkSize: 'number',
              url: UrlType,
              uploadUrls: type('string').array(),
            }),
            type({
              type: '"single"',
              key: 'string',
              url: UrlType,
              uploadUrl: 'string',
            })
          )
        )
    )
    .route(
      new Route('complete_upload', HttpMethod.PATCH)
        .body(
          type({
            key: 'string',
            uploadId: 'string',
            parts: type({ ETag: 'string', PartNumber: 'number' }).array(),
          })
        )
        .response(type({ success: 'boolean' }))
    )
    .route(
      new Route('get_url', HttpMethod.GET)
        .query(type({ key: 'string' }))
        .response(type({ url: 'string' }))
    )
);

export type Schema = typeof Schema;
