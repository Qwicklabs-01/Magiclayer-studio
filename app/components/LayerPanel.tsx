'use client';

import { useEditorStore } from '@/app/store/editor-store';
import { Eye, EyeOff, Lock, Unlock, Image as ImageIcon, Type, Square, Video, Folder } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Layer, LayerType } from '@/app/types';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const getLayerIcon = (type: LayerType) => {
  switch (type) {
    case 'image': return <ImageIcon className="h-4 w-4" />;
    case 'text': return <Type className="h-4 w-4" />;
    case 'vector': return <Square className="h-4 w-4" />;
    case 'video': return <Video className="h-4 w-4" />;
    case 'group': return <Folder className="h-4 w-4" />;
    default: return <ImageIcon className="h-4 w-4" />;
  }
};

function SortableLayerItem({ layer, isSelected, onClick, onToggleVisibility, onToggleLock }: { 
  layer: Layer, 
  isSelected: boolean, 
  onClick: () => void,
  onToggleVisibility: (e: React.MouseEvent) => void,
  onToggleLock: (e: React.MouseEvent) => void
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: layer.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className={cn(
        "flex items-center px-3 py-2 gap-2 text-sm cursor-pointer select-none group border-b border-transparent hover:bg-secondary/50",
        isSelected && "bg-secondary border-b-border"
      )}
    >
      <div 
        className="text-muted-foreground hover:text-foreground opacity-50 group-hover:opacity-100 transition-opacity"
        onClick={onToggleVisibility}
      >
        {layer.isVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
      </div>
      <div className="text-muted-foreground flex-shrink-0">
        {getLayerIcon(layer.type)}
      </div>
      <div className="flex-1 truncate">
        {layer.name}
      </div>
      <div 
        className={cn(
          "text-muted-foreground hover:text-foreground transition-opacity",
          layer.isLocked ? "opacity-100" : "opacity-0 group-hover:opacity-50"
        )}
        onClick={onToggleLock}
      >
        {layer.isLocked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
      </div>
    </div>
  );
}

export function LayerPanel() {
  const { layers, selectedLayerIds, selectLayer, updateLayer, setLayers } = useEditorStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = layers.findIndex((l) => l.id === active.id);
      const newIndex = layers.findIndex((l) => l.id === over.id);
      
      const newLayers = arrayMove(layers, oldIndex, newIndex);
      
      // Update zIndex for all layers
      const updatedLayers = newLayers.map((l, index) => ({
        ...l,
        zIndex: newLayers.length - 1 - index // Reversed so top is highest z-index
      }));
      
      setLayers(updatedLayers);
    }
  };

  // Sort layers for display: highest zIndex first (top of the list)
  const displayLayers = [...layers].sort((a, b) => b.zIndex - a.zIndex);

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 font-medium text-xs uppercase tracking-wider text-muted-foreground border-b bg-muted/30">
        Layers
      </div>
      <ScrollArea className="flex-1">
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext 
            items={displayLayers.map(l => l.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col py-2">
              {displayLayers.length === 0 ? (
                <div className="text-center text-muted-foreground text-sm p-4">
                  No layers
                </div>
              ) : (
                displayLayers.map((layer) => (
                  <SortableLayerItem
                    key={layer.id}
                    layer={layer}
                    isSelected={selectedLayerIds.includes(layer.id)}
                    onClick={() => selectLayer(layer.id)}
                    onToggleVisibility={(e) => {
                      e.stopPropagation();
                      updateLayer(layer.id, { isVisible: !layer.isVisible });
                    }}
                    onToggleLock={(e) => {
                      e.stopPropagation();
                      updateLayer(layer.id, { isLocked: !layer.isLocked });
                    }}
                  />
                ))
              )}
            </div>
          </SortableContext>
        </DndContext>
      </ScrollArea>
    </div>
  );
}
