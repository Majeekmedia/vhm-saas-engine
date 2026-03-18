export type FileUploadStatus = 'idle' | 'uploading' | 'success' | 'error';

export interface FileUploadState {
  file: File | null;
  url: string | null;
  status: FileUploadStatus;
  progress: number;
  error: string | null;
}

export interface FileUploadConfig {
  bucket: string;
  folder?: string;
  maxSizeMB?: number; // Maximum file size in megabytes
  allowedTypes?: string[]; // Array of MIME types, e.g., ['image/jpeg', 'image/png', 'application/pdf']
  onUploadSuccess?: (url: string) => void;
  onUploadError?: (error: string) => void;
}
