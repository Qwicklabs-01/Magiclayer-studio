'use client';

import { TopMenuBar } from '@/app/components/TopMenuBar';
import { Sidebar } from '@/app/components/Sidebar';
import { PropertyPanel } from '@/app/components/PropertyPanel';
import { CanvasEditor } from '@/app/components/CanvasEditor';
import { useEditorStore } from '@/app/store/editor-store';
import { useEffect } from 'react';
import { UploadZone } from '@/app/components/UploadZone'; // We will create this

export default function EditorPage() {
  const { addLayer, layers } = useEditorStore();

  useEffect(() => {
    // Add some initial mock layers if empty just for demo
    if (layers.length === 0) {
      addLayer({
        name: 'Background',
        type: 'vector',
        width: 1920,
        height: 1080,
        color: '#f8fafc',
        x: 0,
        y: 0,
        isLocked: true,
      });
      addLayer({
        name: 'Heading',
        type: 'text',
        content: 'Welcome to MagicLayer Studio',
        fontSize: 64,
        fontWeight: 'bold',
        width: 1000,
        height: 100,
        x: 460,
        y: 300,
        color: '#0f172a',
      });
      addLayer({
        name: 'Hero Image placeholder',
        type: 'image',
        width: 600,
        height: 400,
        x: 660,
        y: 450,
      });
    }
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background text-foreground">
      <TopMenuBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar className="hidden md:flex" />
        
        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          {/* We can add a floating toolbar here later */}
          <CanvasEditor />
          <UploadZone />
        </div>
        
        <PropertyPanel className="hidden lg:flex" />
      </div>
    </div>
  );
}
