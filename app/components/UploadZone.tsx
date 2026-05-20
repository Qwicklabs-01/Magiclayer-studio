'use client';

import { useState, useCallback } from 'react';
import { Upload, FilePlus, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEditorStore } from '@/app/store/editor-store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export function UploadZone() {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const { addLayer } = useEditorStore();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  }, []);

  const processFile = (file: File) => {
    setIsUploading(true);
    setUploadDialogOpen(true);
    
    // Simulate reading file and Magic Extract API
    setTimeout(() => {
      const url = URL.createObjectURL(file);
      
      // Mocking Magic Extract: We just create one layer for the image, 
      // but in reality this would call /api/extract and get back multiple separated layers.
      addLayer({
        name: file.name,
        type: 'image',
        content: url,
        width: 800,
        height: 600,
        x: 500,
        y: 200,
      });
      
      setIsUploading(false);
      setTimeout(() => setUploadDialogOpen(false), 1000);
    }, 2000);
  };

  return (
    <>
      <div 
        className={cn(
          "absolute inset-0 pointer-events-none transition-colors duration-200 z-50 flex items-center justify-center",
          isDragging ? "bg-primary/20 backdrop-blur-sm pointer-events-auto" : ""
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {isDragging && (
          <div className="bg-background/90 p-8 rounded-xl shadow-2xl border-2 border-primary border-dashed flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <div className="h-16 w-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
              <FilePlus className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Drop to Extract Magic Layers</h3>
            <p className="text-muted-foreground text-sm">Supports Images, PDFs, Videos, and Audio</p>
          </div>
        )}
      </div>

      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-purple-500" />
              {isUploading ? 'Extracting Magic Layers...' : 'Extraction Complete'}
            </DialogTitle>
            <DialogDescription>
              {isUploading 
                ? 'Our AI is analyzing your file, separating subjects from background, and detecting text blocks...'
                : 'Your file has been converted into editable magic layers.'}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center py-6">
            {isUploading ? (
              <div className="relative h-24 w-24">
                <div className="absolute inset-0 rounded-full border-4 border-muted"></div>
                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Wand2 className="h-8 w-8 text-primary animate-pulse" />
                </div>
              </div>
            ) : (
              <div className="h-24 w-24 bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </div>
          {!isUploading && (
            <div className="flex justify-end">
              <Button onClick={() => setUploadDialogOpen(false)}>Continue to Editor</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
