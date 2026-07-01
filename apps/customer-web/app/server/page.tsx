import { initFileUpload } from '@/api/file.request';

export default async function Page() {
  const res = await initFileUpload({
    body: { access: 'public', name: 'hello.jpg', mimetype: 'image/jpeg' },
  });

  if ('error' in res) {
    console.log(res.error);
  }

  console.log({ res });

  return null;
}
