'use client';

import {
  forwardRef,
  useState,
  useRef,
  useCallback,
  type HTMLAttributes,
  type ReactNode,
  type DragEvent,
  type ChangeEvent,
} from 'react';
import { cn } from '@rider-ui/rider-ui';

// ============================================
// Types
// ============================================

export interface UploadFile {
  id: string;
  name: string;
  size: number;
  type: string;
  progress: number;
  status: 'uploading' | 'success' | 'error';
  file?: File;
  url?: string;
  error?: string;
}

export interface UploadProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  variant?: 'drag' | 'button' | 'picture';
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  maxSize?: number;
  maxFiles?: number;
  onChange?: (files: File[]) => void;
  children?: ReactNode;
  title?: string;
  description?: string;
}

/**
 * Upload Component
 *
 * A file upload component with drag and drop support.
 *
 * @example
 * ```tsx
 * <Upload
 *   accept="image/*"
 *   onChange={(files) => handleUpload(files)}
 * />
 * ```
 */
export const Upload = forwardRef<HTMLDivElement, UploadProps>(
  (
    {
      variant = 'drag',
      accept,
      multiple = false,
      disabled = false,
      maxSize,
      maxFiles,
      onChange,
      children,
      title = 'Drag and drop your files here',
      description = 'or click to browse',
      className,
      ...props
    },
    ref
  ) => {
    const [dragging, setDragging] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = useCallback((e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
    }, []);

    const handleDragEnter = useCallback((e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled) setDragging(true);
    }, [disabled]);

    const handleDragLeave = useCallback((e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragging(false);
    }, []);

    const processFiles = useCallback(
      (fileList: FileList | null) => {
        if (!fileList || disabled) return;

        let files = Array.from(fileList);

        if (accept) {
          const acceptedTypes = accept.split(',').map((t) => t.trim());
          files = files.filter((file) => {
            return acceptedTypes.some((type) => {
              if (type.startsWith('.')) return file.name.toLowerCase().endsWith(type.toLowerCase());
              if (type.endsWith('/*')) return file.type.startsWith(type.replace('/*', '/'));
              return file.type === type;
            });
          });
        }

        if (maxSize) files = files.filter((file) => file.size <= maxSize);
        if (maxFiles && files.length > maxFiles) files = files.slice(0, maxFiles);
        if (!multiple && files.length > 1) files = [files[0]];

        onChange?.(files);
      },
      [accept, disabled, maxFiles, maxSize, multiple, onChange]
    );

    const handleDrop = useCallback(
      (e: DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(false);
        if (!disabled) processFiles(e.dataTransfer.files);
      },
      [disabled, processFiles]
    );

    const handleChange = useCallback(
      (e: ChangeEvent<HTMLInputElement>) => {
        processFiles(e.target.files);
        e.target.value = '';
      },
      [processFiles]
    );

    const handleClick = () => {
      if (!disabled) inputRef.current?.click();
    };

    const defaultContent = variant === 'button' ? (
      <>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
        Upload File
      </>
    ) : (
      <>
        <svg className="w-12 h-12 mx-auto text-muted-foreground mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <p className="text-muted-foreground mb-2">
          {title}, or <span className="text-primary">browse</span>
        </p>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </>
    );

    return (
      <div
        ref={ref}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'border-2 border-dashed rounded-2xl transition-colors cursor-pointer',
          variant === 'drag' && 'p-8 text-center hover:border-primary',
          variant === 'button' && 'inline-flex items-center gap-2 px-4 py-2 rounded-xl border-0 bg-primary text-primary-foreground hover:bg-primary/90',
          variant === 'picture' && 'p-4',
          dragging && 'border-primary bg-primary/5',
          !dragging && variant !== 'button' && 'border-border',
          disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
        {...props}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={handleChange}
          className="hidden"
        />
        {children || defaultContent}
      </div>
    );
  }
);

Upload.displayName = 'Upload';

// ============================================
// UploadList
// ============================================

export interface UploadListProps extends HTMLAttributes<HTMLDivElement> {
  files: UploadFile[];
  onRemove?: (file: UploadFile) => void;
}

export const UploadList = forwardRef<HTMLDivElement, UploadListProps>(
  ({ files, onRemove, className, ...props }, ref) => {
    const formatFileSize = (bytes: number) => {
      if (bytes < 1024) return `${bytes} B`;
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    return (
      <div ref={ref} className={cn('space-y-3', className)} {...props}>
        {files.map((file) => (
          <div
            key={file.id}
            className={cn(
              'flex items-center gap-3 p-3 bg-muted rounded-xl',
              file.status === 'error' && 'bg-destructive/5'
            )}
          >
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{file.name}</p>
              <div className="flex items-center gap-2">
                {file.status === 'uploading' ? (
                  <>
                    <div className="flex-1 h-1.5 bg-muted-foreground/20 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${file.progress}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{file.progress}%</span>
                  </>
                ) : file.status === 'error' ? (
                  <span className="text-xs text-destructive">{file.error || 'Upload failed'}</span>
                ) : (
                  <span className="text-xs text-muted-foreground">{formatFileSize(file.size)}</span>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onRemove?.(file)}
              className="text-muted-foreground hover:text-destructive transition-colors"
              aria-label="Remove file"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    );
  }
);

UploadList.displayName = 'UploadList';
