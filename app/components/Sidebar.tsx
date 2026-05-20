'use client';

import { MousePointer2, Type, Square, Image as ImageIcon, Wand2, Crop, Hand, Upload } from 'lucide-react';
import { useEditorStore } from '@/app/store/editor-store';
import { cn } from '@/lib/utils';
import { LayerPanel } from './LayerPanel';

export function Sidebar({ className }: { className?: string }) {
  const { mode, activeTool, setActiveTool, addLayer } = useEditorStore();

  const tools = [
    { icon: MousePointer2, id: 'select', label: 'Select (V)' },
    { icon: Hand, id: 'pan', label: 'Pan (H)' },
    { icon: Wand2, id: 'magic', label: 'Magic Extract' },
    { icon: Type, id: 'text', label: 'Text (T)' },
    { icon: Square, id: 'shape', label: 'Shape (U)' },
    { icon: ImageIcon, id: 'image', label: 'Image' },
    { icon: Crop, id: 'crop', label: 'Crop (C)' },
  ];

  return (
    <div className={cn("w-64 border-r bg-background flex flex-col h-full", className)}>
      {/* Tool panel (horizontal or grid) */}
      <div className="p-2 border-b grid grid-cols-4 gap-1">
        {tools.map((t) => (
          <button
            key={t.id}
            title={t.label}
            onClick={() => setActiveTool(t.id)}
            className={cn(
              "p-2 rounded-md flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors",
              activeTool === t.id && "bg-secondary text-foreground shadow-sm"
            )}
          >
            <t.icon className="h-5 w-5" />
          </button>
        ))}
      </div>

      {/* Upload Section */}
      <div className="p-3 border-b">
        <label className="flex items-center justify-center gap-2 w-full py-2 px-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-md cursor-pointer transition-all shadow-sm font-medium text-sm hover:scale-[1.02]">
          <Upload className="w-4 h-4" />
          Upload Image
          <input 
            type="file" 
            className="hidden" 
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                  addLayer({
                    type: 'image',
                    name: file.name,
                    content: event.target?.result as string,
                    x: 100,
                    y: 100,
                    width: 400,
                    height: 400,
                  });
                };
                reader.readAsDataURL(file);
              }
              e.target.value = '';
            }}
          />
        </label>
      </div>
      
      {/* Layers Panel */}
      <div className="flex-1 overflow-hidden">
        <LayerPanel />
      </div>
    </div>
  );
}
