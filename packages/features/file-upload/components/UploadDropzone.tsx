import React, { useCallback, useState } from 'react';
import { UploadCloud, File as FileIcon, X, CheckCircle, AlertCircle } from 'lucide-react';
import { useFileUpload } from '../hooks/useFileUpload';
import { FileUploadConfig } from '../types';

interface UploadDropzoneProps {
  config: FileUploadConfig;
  className?: string;
  title?: string;
  subtitle?: string;
}

export const UploadDropzone: React.FC<UploadDropzoneProps> = ({
  config,
  className = '',
  title = 'Click to upload or drag and drop',
  subtitle = 'SVG, PNG, JPG or GIF (max. 10MB)',
}) => {
  const { file, status, progress, error, uploadFile, reset } = useFileUpload(config);
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = useCallback(
    async (e: React.DragEvent<HTMLLabelElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const droppedFile = e.dataTransfer.files[0];
        await uploadFile(droppedFile);
      }
    },
    [uploadFile]
  );

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      await uploadFile(selectedFile);
    }
  };

  const renderState = () => {
    if (status === 'uploading') {
      return (
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-full max-w-xs bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-500">Uploading {file?.name} ({progress}%)</p>
        </div>
      );
    }

    if (status === 'success') {
      return (
        <div className="flex flex-col items-center justify-center space-y-2">
          <CheckCircle className="w-10 h-10 text-green-500" />
          <p className="text-sm font-medium text-gray-900">Upload Complete</p>
          <p className="text-xs text-gray-500">{file?.name}</p>
          <button
            onClick={reset}
            className="mt-4 text-xs text-blue-600 hover:text-blue-500"
          >
            Upload another file
          </button>
        </div>
      );
    }

    if (status === 'error') {
      return (
        <div className="flex flex-col items-center justify-center space-y-2">
          <AlertCircle className="w-10 h-10 text-red-500" />
          <p className="text-sm font-medium text-red-600 text-center">{error}</p>
          <button
            onClick={reset}
            className="mt-4 text-xs text-blue-600 hover:text-blue-500"
          >
            Try again
          </button>
        </div>
      );
    }

    // Default 'idle' state
    return (
      <div className="flex flex-col items-center justify-center pt-5 pb-6">
        <UploadCloud className="w-10 h-10 mb-3 text-gray-400" />
        <p className="mb-2 text-sm text-gray-500">
          <span className="font-semibold">{title}</span>
        </p>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
    );
  };

  return (
    <div className={`w-full ${className}`}>
      <label
        htmlFor="dropzone-file"
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center w-full min-h-[160px] border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
          isDragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
        } ${status !== 'idle' ? 'cursor-default pointer-events-none' : ''}`}
      >
        {renderState()}

        <input
          id="dropzone-file"
          type="file"
          className="hidden"
          onChange={handleFileChange}
          disabled={status !== 'idle'}
          accept={config.allowedTypes?.join(',')}
        />
      </label>
    </div>
  );
};
