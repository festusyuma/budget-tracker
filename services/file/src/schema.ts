import { Controller, HttpMethod, Route } from '@fy-tools/rpc-server';
import { type } from 'arktype';

export const Schema = new Controller('file')
  .route(
    new Route('init_upload', HttpMethod.POST)
      .body(
        type({
          name: 'string',
          mimetype: 'string',
          transcode: 'boolean',
          size: 'number',
          access: "'public' | 'private' | 'public'",
          multipart: 'boolean',
        })
      )
      .response(
        type.or(
          type({
            type: '"multipart"',
            key: 'string',
            uploadId: 'string',
            chunkSize: 'number',
            url: 'string.url',
            uploadUrls: type('string').array(),
          }),
          type({
            type: '"single"',
            key: 'string',
            url: 'string.url',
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
  );
