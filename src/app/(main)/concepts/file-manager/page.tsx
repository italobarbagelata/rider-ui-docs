'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, Input, Button, Badge, Dialog, Progress } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';

interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'image' | 'document' | 'video' | 'audio' | 'archive';
  size?: string;
  modified: string;
  shared?: boolean;
}

const initialFiles: FileItem[] = [
  { id: '1', name: 'Documents', type: 'folder', modified: 'Mar 15, 2024' },
  { id: '2', name: 'Images', type: 'folder', modified: 'Mar 14, 2024' },
  { id: '3', name: 'Projects', type: 'folder', modified: 'Mar 13, 2024', shared: true },
  { id: '4', name: 'presentation.pdf', type: 'document', size: '2.4 MB', modified: 'Mar 15, 2024' },
  { id: '5', name: 'photo-001.jpg', type: 'image', size: '1.8 MB', modified: 'Mar 14, 2024' },
  { id: '6', name: 'video-project.mp4', type: 'video', size: '45.2 MB', modified: 'Mar 12, 2024' },
  { id: '7', name: 'audio-recording.mp3', type: 'audio', size: '8.5 MB', modified: 'Mar 10, 2024' },
  { id: '8', name: 'backup.zip', type: 'archive', size: '128 MB', modified: 'Mar 8, 2024' },
];

const fileIcons: Record<string, string> = {
  folder: '📁',
  image: '🖼️',
  document: '📄',
  video: '🎬',
  audio: '🎵',
  archive: '📦',
};

const fileColors: Record<string, string> = {
  folder: 'bg-yellow-500/10 text-yellow-500',
  image: 'bg-pink-500/10 text-pink-500',
  document: 'bg-blue-500/10 text-blue-500',
  video: 'bg-purple-500/10 text-purple-500',
  audio: 'bg-green-500/10 text-green-500',
  archive: 'bg-orange-500/10 text-orange-500',
};

export default function FileManagerPage() {
  const [files, setFiles] = useState<FileItem[]>(initialFiles);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<string[]>(['Home']);

  const filteredFiles = files.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFileSelection = (id: string) => {
    setSelectedFiles((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const storage = {
    used: 45.8,
    total: 100,
    percentage: 45.8,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">File Manager</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            {currentPath.map((path, index) => (
              <span key={index} className="flex items-center gap-2">
                {index > 0 && <span>/</span>}
                <button className="hover:text-foreground transition-colors">
                  {path}
                </button>
              </span>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsUploadOpen(true)}>
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Upload
          </Button>
          <Button>
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Folder
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1 space-y-6"
        >
          {/* Quick Access */}
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-sm">Quick Access</h3>
            </CardHeader>
            <CardContent className="space-y-1">
              {['All Files', 'Recent', 'Shared', 'Favorites', 'Trash'].map((item) => (
                <button
                  key={item}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-left"
                >
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                  <span className="text-sm">{item}</span>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Storage */}
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-sm">Storage</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Progress value={storage.percentage} className="h-2" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{storage.used} GB used</span>
                  <span className="font-medium">{storage.total} GB</span>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Upgrade Storage
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* File Types */}
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-sm">File Types</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {Object.entries(fileIcons).map(([type, icon]) => (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>{icon}</span>
                      <span className="text-sm capitalize">{type}s</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {files.filter((f) => f.type === type).length}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-3"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <Input
                placeholder="Search files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-sm"
              />
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'secondary' : 'outline'}
                  size="icon-sm"
                  onClick={() => setViewMode('grid')}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'secondary' : 'outline'}
                  size="icon-sm"
                  onClick={() => setViewMode('list')}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredFiles.map((file) => (
                    <div
                      key={file.id}
                      onClick={() => toggleFileSelection(file.id)}
                      className={`
                        p-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-md
                        ${selectedFiles.includes(file.id)
                          ? 'border-primary bg-primary/5'
                          : 'border-transparent bg-muted/50 hover:border-border'
                        }
                      `}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3 ${fileColors[file.type]}`}>
                        {fileIcons[file.type]}
                      </div>
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{file.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {file.size || 'Folder'} • {file.modified}
                          </p>
                        </div>
                        {file.shared && (
                          <svg className="w-4 h-4 text-muted-foreground ml-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredFiles.map((file) => (
                    <div
                      key={file.id}
                      onClick={() => toggleFileSelection(file.id)}
                      className={`
                        flex items-center gap-4 p-3 rounded-lg cursor-pointer transition-all
                        ${selectedFiles.includes(file.id)
                          ? 'bg-primary/10'
                          : 'hover:bg-muted'
                        }
                      `}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${fileColors[file.type]}`}>
                        {fileIcons[file.type]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{file.modified}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        {file.shared && (
                          <Badge variant="secondary" className="text-xs">Shared</Badge>
                        )}
                        <span className="text-sm text-muted-foreground w-20 text-right">
                          {file.size || '--'}
                        </span>
                        <Button variant="ghost" size="icon-sm">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Upload Dialog */}
      <Dialog
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        title="Upload Files"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsUploadOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsUploadOpen(false)}>Upload</Button>
          </>
        }
      >
        <div className="py-8">
          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
            <svg className="w-12 h-12 mx-auto text-muted-foreground mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="font-medium mb-1">Drop files here or click to upload</p>
            <p className="text-sm text-muted-foreground">Support for images, documents, and more</p>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
