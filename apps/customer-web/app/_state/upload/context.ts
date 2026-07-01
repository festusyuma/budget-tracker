'use client';

import { createContext, useContext } from 'react';

type UploadContext = {
  upload: (file: File, type: string) => void;
};

export const UploadContext = createContext<UploadContext>({
  upload: () => null,
});

export const useUploadContext = () => useContext(UploadContext);
