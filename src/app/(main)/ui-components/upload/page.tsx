'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Upload, UploadList, type UploadFile } from '@/components/blocks';

// Helper to convert File[] to UploadFile[]
const filesToUploadFiles = (files: File[]): UploadFile[] =>
  files.map((file) => ({
    id: Math.random().toString(36).slice(2),
    name: file.name,
    size: file.size,
    type: file.type,
    progress: 100,
    status: 'success' as const,
    file,
  }));

// Demo: Basic
function BasicDemo() {
  const [files, setFiles] = useState<UploadFile[]>([]);

  const handleChange = (newFiles: File[]) => {
    setFiles((prev) => [...prev, ...filesToUploadFiles(newFiles)]);
  };

  return (
    <div className="max-w-md">
      <Upload
        onChange={handleChange}
        accept="image/*"
      >
        Click or drag files to upload
      </Upload>
      {files.length > 0 && (
        <UploadList files={files} onRemove={(file) => setFiles(files.filter(f => f.id !== file.id))} />
      )}
    </div>
  );
}

// Demo: Multiple
function MultipleDemo() {
  const [files, setFiles] = useState<UploadFile[]>([]);

  const handleChange = (newFiles: File[]) => {
    setFiles((prev) => [...prev, ...filesToUploadFiles(newFiles)]);
  };

  return (
    <div className="max-w-md">
      <Upload
        onChange={handleChange}
        multiple
        accept="image/*,.pdf"
      >
        Upload multiple files
      </Upload>
      {files.length > 0 && (
        <UploadList files={files} onRemove={(file) => setFiles(files.filter(f => f.id !== file.id))} />
      )}
    </div>
  );
}

// Demo: Drag and Drop
function DragDropDemo() {
  const [files, setFiles] = useState<UploadFile[]>([]);

  const handleChange = (newFiles: File[]) => {
    setFiles((prev) => [...prev, ...filesToUploadFiles(newFiles)]);
  };

  return (
    <div className="max-w-md">
      <Upload
        onChange={handleChange}
        multiple
        draggable
      >
        <div className="py-8 text-center">
          <div className="text-4xl mb-2">📁</div>
          <p className="text-muted-foreground">Drag and drop files here</p>
          <p className="text-sm text-muted-foreground">or click to browse</p>
        </div>
      </Upload>
      {files.length > 0 && (
        <UploadList files={files} onRemove={(file) => setFiles(files.filter(f => f.id !== file.id))} />
      )}
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <div className="max-w-md">
      <Upload disabled>
        Upload is disabled
      </Upload>
    </div>
  );
}

const demoHeader = {
  title: 'Upload',
  desc: 'File upload component with drag and drop support.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic file upload.', component: <BasicDemo /> },
  { mdName: 'Multiple', title: 'Multiple Files', desc: 'Upload multiple files at once.', component: <MultipleDemo /> },
  { mdName: 'DragDrop', title: 'Drag and Drop', desc: 'Upload with drag and drop area.', component: <DragDropDemo /> },
  { mdName: 'Disabled', title: 'Disabled', desc: 'Disabled upload.', component: <DisabledDemo /> },
];

const demoApi = [
  {
    component: 'Upload',
    api: [
      { propName: 'onChange', type: '<code>(files: File[]) => void</code>', default: '-', desc: 'Change callback with native File objects' },
      { propName: 'accept', type: '<code>string</code>', default: '-', desc: 'Accepted file types' },
      { propName: 'multiple', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Allow multiple files' },
      { propName: 'draggable', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Enable drag and drop area' },
      { propName: 'disabled', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Disabled state' },
      { propName: 'maxSize', type: '<code>number</code>', default: '-', desc: 'Maximum file size in bytes' },
    ],
  },
  {
    component: 'UploadList',
    api: [
      { propName: 'files', type: '<code>UploadFile[]</code>', default: '-', desc: 'List of uploaded files' },
      { propName: 'onRemove', type: '<code>(file: UploadFile) => void</code>', default: '-', desc: 'Remove file callback' },
    ],
  },
];

export default function UploadPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
