'use client';

import * as React from 'react';
import type { TextFieldClientProps } from 'payload';
import {
  Button,
  FieldDescription,
  FieldError,
  FieldLabel,
  toast,
  useField,
} from '@payloadcms/ui';

type UploadKind = 'audio' | 'artwork';

const KIND_CONFIG: Record<
  UploadKind,
  {
    accept: string;
    emptyHint: string;
    uploadLabel: string;
    replaceLabel: string;
  }
> = {
  audio: {
    accept: 'audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac',
    emptyHint: 'Drop an audio file here or click to upload to ImageKit',
    uploadLabel: 'Upload Audio File',
    replaceLabel: 'Replace Audio',
  },
  artwork: {
    accept: 'image/*,.png,.jpg,.jpeg,.webp,.gif,.avif',
    emptyHint: 'Drop cover artwork here or click to upload to ImageKit',
    uploadLabel: 'Upload Artwork',
    replaceLabel: 'Replace Artwork',
  },
};

function getDisplayFileName(url: string): string {
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split('/').filter(Boolean).pop();
    return segment ? decodeURIComponent(segment) : url;
  } catch {
    return url.split('/').filter(Boolean).pop() || url;
  }
}

function ImageKitUploadFieldBase({
  kind,
  field,
  path,
  readOnly,
}: TextFieldClientProps & { kind: UploadKind }) {
  const { value, setValue, showError } = useField<string>({ path });
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);

  const meta = KIND_CONFIG[kind];
  const currentUrl = typeof value === 'string' ? value.trim() : '';

  async function uploadFile(file: File) {
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('kind', kind);

      const res = await fetch('/api/admin/imagekit-upload', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });

      const body = (await res.json().catch(() => null)) as {
        url?: string;
        error?: string;
      } | null;

      if (!res.ok || !body?.url) {
        throw new Error(body?.error || `Upload failed (${res.status})`);
      }

      setValue(body.url);
      toast.success(
        kind === 'audio'
          ? 'Audio uploaded to ImageKit.'
          : 'Artwork uploaded to ImageKit.',
      );
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : 'ImageKit upload failed.',
      );
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file && !readOnly) {
      void uploadFile(file);
    }
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    if (readOnly || isUploading) return;
    const file = event.dataTransfer.files?.[0];
    if (file) {
      void uploadFile(file);
    }
  }

  return (
    <div className="field-type text" style={{ marginBottom: '20px' }}>
      <FieldLabel
        label={field.label}
        localized={field.localized}
        path={path}
        required={field.required}
      />

      <input
        ref={inputRef}
        type="file"
        accept={meta.accept}
        disabled={Boolean(readOnly) || isUploading}
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!readOnly && !isUploading) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        style={{
          border: isDragging
            ? '1px dashed var(--theme-success-500)'
            : showError
              ? '1px solid var(--theme-error-500)'
              : '1px solid var(--theme-elevation-150)',
          borderRadius: 'var(--style-radius-m)',
          backgroundColor: 'var(--theme-elevation-50)',
          padding: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {currentUrl ? (
          <>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                flexWrap: 'wrap',
              }}
            >
              {kind === 'artwork' ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={currentUrl}
                  alt="Cover artwork preview"
                  style={{
                    width: '72px',
                    height: '72px',
                    objectFit: 'cover',
                    borderRadius: 'var(--style-radius-s)',
                    border: '1px solid var(--theme-elevation-150)',
                    flexShrink: 0,
                  }}
                />
              ) : (
                <audio
                  controls
                  preload="metadata"
                  src={currentUrl}
                  style={{ maxWidth: '100%', flex: '1 1 260px' }}
                />
              )}

              <div
                style={{
                  minWidth: 0,
                  flex: '1 1 180px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: 'var(--theme-text)',
                    wordBreak: 'break-all',
                  }}
                >
                  {getDisplayFileName(currentUrl)}
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    color: 'var(--theme-elevation-600)',
                    wordBreak: 'break-all',
                  }}
                >
                  Stored on ImageKit
                </span>
              </div>
            </div>

            {!readOnly && (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <Button
                  type="button"
                  buttonStyle="secondary"
                  size="small"
                  disabled={isUploading}
                  onClick={() => inputRef.current?.click()}
                >
                  {isUploading ? 'Uploading...' : meta.replaceLabel}
                </Button>
                <Button
                  type="button"
                  buttonStyle="subtle"
                  size="small"
                  disabled={isUploading}
                  onClick={() => setValue('')}
                >
                  Remove
                </Button>
              </div>
            )}
          </>
        ) : (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
              padding: '6px 2px',
            }}
          >
            <span
              style={{
                fontSize: '13px',
                color: 'var(--theme-elevation-600)',
              }}
            >
              {isUploading ? 'Uploading file to ImageKit...' : meta.emptyHint}
            </span>
            {!readOnly && (
              <Button
                type="button"
                buttonStyle="secondary"
                size="small"
                disabled={isUploading}
                onClick={() => inputRef.current?.click()}
              >
                {isUploading ? 'Uploading...' : meta.uploadLabel}
              </Button>
            )}
          </div>
        )}
      </div>

      <FieldError path={path} showError={showError} />
      <FieldDescription description={field.admin?.description} path={path} />
    </div>
  );
}

export function ImageKitAudioUploadField(props: TextFieldClientProps) {
  return <ImageKitUploadFieldBase {...props} kind="audio" />;
}

export function ImageKitArtworkUploadField(props: TextFieldClientProps) {
  return <ImageKitUploadFieldBase {...props} kind="artwork" />;
}
