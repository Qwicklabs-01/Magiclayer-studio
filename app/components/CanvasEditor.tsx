'use client';

import { useRef, useEffect, useState } from 'react';
import { useEditorStore } from '@/app/store/editor-store';
import { Layer } from '@/app/types';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const CanvasLayer = ({ layer }: { layer: Layer }) => {
  const { selectedLayerIds, selectLayer, updateLayer } = useEditorStore();
  const isSelected = selectedLayerIds.includes(layer.id);
  
  if (!layer.isVisible) return null;

  return (
    <motion.div
      id={`layer-${layer.id}`}
      drag={!layer.isLocked}
      dragMomentum={false}
      onDrag={(e, info) => {
        // Update store with new position based on offset during drag is tricky because framer-motion manages transform.
        // It's better to update store onDragEnd.
      }}
      onDragEnd={(e, info) => {
        updateLayer(layer.id, {
          x: layer.x + info.offset.x,
          y: layer.y + info.offset.y
        });
      }}
      onPointerDown={(e) => {
        e.stopPropagation();
        selectLayer(layer.id, e.shiftKey);
      }}
      style={{
        position: 'absolute',
        left: layer.x,
        top: layer.y,
        width: layer.width,
        height: layer.height,
        rotate: layer.rotation,
        opacity: layer.opacity / 100,
        zIndex: layer.zIndex,
        mixBlendMode: (layer.blendMode as any) || 'normal',
      }}
      className={cn(
        "origin-center select-none",
        isSelected && "ring-2 ring-primary ring-offset-0 ring-inset",
        layer.isLocked && "cursor-not-allowed"
      )}
    >
      {layer.type === 'text' && (
        <div 
          className="w-full h-full p-2 outline-none break-words"
          style={{ 
            color: layer.color || '#000', 
            fontSize: layer.fontSize || 16,
            fontWeight: layer.fontWeight || 'normal',
            fontFamily: layer.fontFamily || 'sans-serif',
            textAlign: layer.textAlign || 'left',
          }}
        >
          {layer.content || 'Double click to edit'}
        </div>
      )}
      
      {layer.type === 'image' && layer.content && (
        <img 
          src={layer.content} 
          alt={layer.name}
          className="w-full h-full object-contain pointer-events-none"
        />
      )}
      
      {layer.type === 'image' && !layer.content && (
        <div className="w-full h-full bg-secondary/50 flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-md">
          Image Layer
        </div>
      )}

      {layer.type === 'vector' && (
        <div 
          className="w-full h-full" 
          style={{ backgroundColor: layer.color || '#3b82f6' }}
        />
      )}

      {/* Resize handles (mock representation) */}
      {isSelected && !layer.isLocked && (
        <>
          <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border border-primary rounded-sm cursor-nwse-resize" />
          <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border border-primary rounded-sm cursor-nesw-resize" />
          <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border border-primary rounded-sm cursor-nesw-resize" />
          <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border border-primary rounded-sm cursor-nwse-resize" />
        </>
      )}
    </motion.div>
  );
};

export function CanvasEditor() {
  const { layers, canvasSize, zoom, pan, clearSelection, activeTool, addLayer } = useEditorStore();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Sort layers by z-index for rendering
  const renderLayers = [...layers].sort((a, b) => a.zIndex - b.zIndex);

  return (
    <div 
      className="flex-1 bg-muted/20 overflow-hidden relative"
      ref={containerRef}
      onPointerDown={() => clearSelection()}
    >
      {/* Grid overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to right, #888 1px, transparent 1px), linear-gradient(to bottom, #888 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom / 100})`,
          transformOrigin: '0 0'
        }}
      />
      
      {/* Infinite Canvas Space */}
      <motion.div 
        className="absolute"
        drag={activeTool === 'pan'}
        dragMomentum={false}
        // Pan logic can be wired here in the future
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom / 100})`,
          transformOrigin: '0 0'
        }}
      >
        {/* The Artboard */}
        <div 
          className={cn("relative bg-white shadow-2xl overflow-hidden", activeTool !== 'select' && activeTool !== 'pan' && "cursor-crosshair")}
          onPointerDown={(e) => {
            e.stopPropagation();
            if (activeTool === 'select' || activeTool === 'pan') {
              clearSelection();
            } else if (activeTool === 'text' || activeTool === 'shape' || activeTool === 'image') {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / (zoom / 100);
              const y = (e.clientY - rect.top) / (zoom / 100);
              
              addLayer({
                type: activeTool === 'shape' ? 'vector' : (activeTool as any),
                name: `New ${activeTool}`,
                content: activeTool === 'text' ? 'Double click to edit' : undefined,
                color: activeTool === 'shape' ? '#3b82f6' : (activeTool === 'text' ? '#000000' : undefined),
                x: x - (activeTool === 'text' ? 100 : 75),
                y: y - (activeTool === 'text' ? 25 : 75),
                width: activeTool === 'text' ? 200 : 150,
                height: activeTool === 'text' ? 50 : 150,
              });
            }
          }}
          style={{
            width: canvasSize.width,
            height: canvasSize.height,
            // Center artboard roughly
            left: `calc(50vw - ${canvasSize.width / 2}px)`,
            top: `calc(50vh - ${canvasSize.height / 2}px)`,
          }}
        >
          {renderLayers.map((layer) => (
            <CanvasLayer key={layer.id} layer={layer} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
