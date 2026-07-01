'use client';

import { PropsWithChildren, useCallback } from 'react';
import { useFormContext } from 'react-hook-form';
import toast from 'react-hot-toast';

import { completeFileUpload, initFileUpload } from '@/api/file.request';

import { UploadContext } from './context';
import { FileData } from './types';

type Props = {
  name: string;
  access?: 'private';
  multipart?: true;
};

export function UploadProvider({
  children,
  name,
  access,
  multipart,
}: PropsWithChildren<Props>) {
  const form = useFormContext<{ [k: string]: FileData }>();

  const upload = useCallback(
    async (file: File, type: string) => {
      form.setValue(name, { file, uploading: true });

      const fileData: FileData = { file };
      const res = await initFileUpload({
        body: {
          multipart: !!multipart,
          name,
          access: access ?? 'public',
          mimetype: file.type,
          transcode: false,
          size: file.size,
        },
      });

      if ('error' in res) {
        console.error(res);
        toast.error('unable to upload file');
      } else {
        if (res.type === 'multipart') {
          await Promise.all(
            res.uploadUrls.map((url) =>
              fetch(url, { method: 'PUT', body: file })
            )
          );

          // todo compile pars from successful uploaded parts
          await completeFileUpload({
            body: { key: res.key, uploadId: res.uploadId, parts: [] },
          });
        } else {
          await fetch(res.uploadUrl, { method: 'PUT', body: file });
        }

        fileData.url = res.url;
      }

      form.setValue(name, fileData, { shouldValidate: true });
    },
    [access, form, multipart, name]
  );

  return (
    <UploadContext.Provider value={{ upload }}>
      {children}
    </UploadContext.Provider>
  );
}
