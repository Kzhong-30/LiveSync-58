'use client';

import { useState, useCallback, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
  maxFiles?: number;
  disabled?: boolean;
}

export function ImageUpload({
  value,
  onChange,
  maxFiles = 9,
  disabled = false,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = useCallback(async (file: File, index: number) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '上传失败');
      }

      return data.url;
    } catch (err) {
      throw err;
    }
  }, []);

  const processFiles = useCallback(async (files: FileList | File[]) => {
    if (disabled) return;

    setError(null);
    const remainingSlots = maxFiles - value.length;

    if (files.length > remainingSlots) {
      setError(`最多还能上传 ${remainingSlots} 张图片`);
      return;
    }

    const validFiles = Array.from(files).filter((file) => {
      if (!file.type.startsWith('image/')) {
        setError('请上传图片文件');
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('图片大小不能超过 5MB');
        return false;
      }
      return true;
    });

    const newUrls: string[] = [...value];

    for (let i = 0; i < validFiles.length; i++) {
      setUploadingIndex(value.length + i);
      try {
        const url = await handleUpload(validFiles[i], value.length + i);
        newUrls.push(url);
      } catch (err) {
        setError(err instanceof Error ? err.message : '上传失败');
      }
    }

    setUploadingIndex(null);
    onChange(newUrls);
  }, [value, maxFiles, disabled, onChange, handleUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  }, [processFiles]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files);
    }
  }, [processFiles]);

  const handleRemove = useCallback((index: number) => {
    if (disabled) return;
    const newUrls = value.filter((_, i) => i !== index);
    onChange(newUrls);
  }, [value, disabled, onChange]);

  const handleClick = () => {
    if (!disabled && value.length < maxFiles) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="w-full">
      {error && (
        <div className="mb-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {value.map((url, index) => (
          <div
            key={index}
            className="relative aspect-square rounded-xl overflow-hidden bg-ink-800 border border-gold-500/20 group"
          >
            {uploadingIndex === index ? (
              <div className="absolute inset-0 flex items-center justify-center bg-ink-800/80">
                <Loader2 className="w-8 h-8 text-gold-500 animate-spin" />
              </div>
            ) : null}
            <img
              src={url}
              alt={`预览 ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {!disabled && (
              <button
                type="button"
                onClick={() => handleRemove(index)}
                className="absolute top-2 right-2 w-7 h-7 bg-red-500/90 hover:bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-ink-900/70 text-gold-400 text-xs rounded">
              {index + 1}
            </div>
          </div>
        ))}

        {value.length < maxFiles && (
          <div
            onClick={handleClick}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
              'aspect-square rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300',
              isDragging
                ? 'border-gold-500 bg-gold-500/10'
                : 'border-ink-600 bg-ink-800/50 hover:border-gold-500/50 hover:bg-ink-800',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              disabled={disabled}
            />
            <Upload className="w-8 h-8 text-ink-400 mb-2" />
            <span className="text-ink-400 text-sm">上传图片</span>
            <span className="text-ink-500 text-xs mt-1">
              {value.length}/{maxFiles}
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2 text-ink-400 text-xs">
        <ImageIcon className="w-4 h-4" />
        <span>支持 JPG、PNG、GIF 格式，单张不超过 5MB，最多 {maxFiles} 张</span>
      </div>
    </div>
  );
}
