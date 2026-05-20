'use client';

import { useEditorStore } from '@/app/store/editor-store';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';

import { cn } from '@/lib/utils';

export function PropertyPanel({ className }: { className?: string }) {
  const { layers, selectedLayerIds, updateLayer } = useEditorStore();
  
  const selectedLayer = layers.find(l => l.id === selectedLayerIds[0]);

  if (!selectedLayer) {
    return (
      <div className={cn("w-72 border-l bg-background flex flex-col items-center justify-center text-muted-foreground text-sm p-4", className)}>
        Select a layer to view properties
      </div>
    );
  }

  const handleChange = (key: keyof typeof selectedLayer, value: any) => {
    updateLayer(selectedLayer.id, { [key]: value });
  };

  return (
    <div className={cn("w-72 border-l bg-background flex flex-col h-full", className)}>
      <div className="px-4 py-3 font-medium text-sm border-b">
        Properties
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {/* Position & Size */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Transform</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs">X</Label>
                <Input 
                  type="number" 
                  value={selectedLayer.x} 
                  onChange={(e) => handleChange('x', Number(e.target.value))}
                  className="h-8 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">Y</Label>
                <Input 
                  type="number" 
                  value={selectedLayer.y} 
                  onChange={(e) => handleChange('y', Number(e.target.value))}
                  className="h-8 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">W</Label>
                <Input 
                  type="number" 
                  value={selectedLayer.width} 
                  onChange={(e) => handleChange('width', Number(e.target.value))}
                  className="h-8 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">H</Label>
                <Input 
                  type="number" 
                  value={selectedLayer.height} 
                  onChange={(e) => handleChange('height', Number(e.target.value))}
                  className="h-8 text-xs"
                />
              </div>
              <div className="space-y-1.5 col-span-2">
                <Label className="text-xs">Rotation (°)</Label>
                <Input 
                  type="number" 
                  value={selectedLayer.rotation} 
                  onChange={(e) => handleChange('rotation', Number(e.target.value))}
                  className="h-8 text-xs"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Appearance */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Appearance</h4>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-xs">Opacity</Label>
                <span className="text-xs text-muted-foreground">{selectedLayer.opacity}%</span>
              </div>
              <Slider 
                value={[selectedLayer.opacity]} 
                min={0} 
                max={100} 
                step={1}
                onValueChange={(val) => handleChange('opacity', Array.isArray(val) ? val[0] : val)}
              />
            </div>
            
            {/* Additional fields based on type */}
            {selectedLayer.type === 'text' && (
              <div className="space-y-3 pt-2">
                <div className="space-y-1.5">
                  <Label className="text-xs">Content</Label>
                  <Input 
                    value={selectedLayer.content || ''} 
                    onChange={(e) => handleChange('content', e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Font Size</Label>
                  <Input 
                    type="number"
                    value={selectedLayer.fontSize || 16} 
                    onChange={(e) => handleChange('fontSize', Number(e.target.value))}
                    className="h-8 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Color</Label>
                  <div className="flex gap-2">
                    <Input 
                      type="color"
                      value={selectedLayer.color || '#000000'} 
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="h-8 w-12 p-1 cursor-pointer"
                    />
                    <Input 
                      type="text"
                      value={selectedLayer.color || '#000000'} 
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="h-8 flex-1 text-xs"
                    />
                  </div>
                </div>
              </div>
            )}
            
            {(selectedLayer.type === 'vector' || selectedLayer.type === 'background') && (
              <div className="space-y-3 pt-2">
                 <div className="space-y-1.5">
                  <Label className="text-xs">Fill</Label>
                  <div className="flex gap-2">
                    <Input 
                      type="color"
                      value={selectedLayer.color || '#000000'} 
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="h-8 w-12 p-1 cursor-pointer"
                    />
                    <Input 
                      type="text"
                      value={selectedLayer.color || '#000000'} 
                      onChange={(e) => handleChange('color', e.target.value)}
                      className="h-8 flex-1 text-xs"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
