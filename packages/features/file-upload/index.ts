/**
 * @vhm/file-upload
 * 
 * Reusable File Upload Feature Module supporting Supabase Storage integration.
 * Enables Drag-and-Drop and progress tracking natively without locking into a specific bucket.
 * 
 * Example Usage:
 * =======================
 * import { UploadDropzone, FileUploadConfig } from '@vhm/file-upload';
 * 
 * function ProfileUploader() {
 *   const config: FileUploadConfig = {
 *     bucket: 'avatars',
 *     folder: 'users',
 *     maxSizeMB: 5,
 *     allowedTypes: ['image/png', 'image/jpeg'],
 *     onUploadSuccess: (url) => console.log('Upload successful:', url),
 *     onUploadError: (err) => console.error('Upload failed:', err),
 *   };
 * 
 *   return (
 *     <div className="max-w-md mx-auto my-8">
 *       <UploadDropzone
 *         config={config}
 *         title="Upload Profile Picture"
 *         subtitle="Images up to 5MB"
 *       />
 *     </div>
 *   );
 * }
 * =======================
 */

export * from './components/UploadDropzone';
export * from './hooks/useFileUpload';
export * from './lib/supabase';
export * from './types';
