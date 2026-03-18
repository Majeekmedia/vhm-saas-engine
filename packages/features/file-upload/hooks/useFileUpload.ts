import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { FileUploadConfig, FileUploadState } from '../types';

export const useFileUpload = (config: FileUploadConfig) => {
  const [state, setState] = useState<FileUploadState>({
    file: null,
    url: null,
    status: 'idle',
    progress: 0,
    error: null,
  });

  const reset = useCallback(() => {
    setState({
      file: null,
      url: null,
      status: 'idle',
      progress: 0,
      error: null,
    });
  }, []);

  const uploadFile = useCallback(
    async (file: File) => {
      // Validation
      if (config.maxSizeMB && file.size > config.maxSizeMB * 1024 * 1024) {
        const errorMsg = `File size exceeds the ${config.maxSizeMB}MB limit.`;
        setState((prev) => ({ ...prev, status: 'error', error: errorMsg }));
        config.onUploadError?.(errorMsg);
        return;
      }

      if (config.allowedTypes && !config.allowedTypes.includes(file.type)) {
        const errorMsg = 'Invalid file type. Please upload a supported file.';
        setState((prev) => ({ ...prev, status: 'error', error: errorMsg }));
        config.onUploadError?.(errorMsg);
        return;
      }

      setState({
        file,
        url: null,
        status: 'uploading',
        progress: 10, // Simulated initial progress since Supabase js V2 doesn't trigger initial uploadProgress immediately
        error: null,
      });

      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
        const filePath = config.folder ? `${config.folder}/${fileName}` : fileName;

        // Note: Supabase JS client doesn't natively expose fine-grained upload progress
        // easily without custom XMLHttpRequest wrappers, but we can simulate passing progress steps
        // or just use 0 -> 100 for small files.
        const { error: uploadError, data } = await supabase.storage
          .from(config.bucket)
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false,
          });

        if (uploadError) {
          throw uploadError;
        }

        setState((prev) => ({ ...prev, progress: 100 }));

        // Get public URL
        const { data: publicUrlData } = supabase.storage
          .from(config.bucket)
          .getPublicUrl(filePath);

        const publicUrl = publicUrlData.publicUrl;

        setState((prev) => ({
          ...prev,
          status: 'success',
          url: publicUrl,
        }));

        config.onUploadSuccess?.(publicUrl);
        return publicUrl;
      } catch (err: any) {
        const errorMsg = err?.message || 'Failed to upload file. Please try again.';
        setState((prev) => ({
          ...prev,
          status: 'error',
          error: errorMsg,
          progress: 0,
        }));
        config.onUploadError?.(errorMsg);
      }
    },
    [config]
  );

  return {
    ...state,
    uploadFile,
    reset,
  };
};
