import { create } from 'zustand';
import { Layer, EditorMode, CanvasPan, CanvasDimensions, LayerType } from '@/app/types';

export interface EditorState {
  layers: Layer[];
  selectedLayerIds: string[];
  mode: EditorMode;
  zoom: number;
  pan: CanvasPan;
  canvasSize: CanvasDimensions;
  activeTool: string;
  
  // Actions
  addLayer: (layer: Partial<Layer>) => void;
  updateLayer: (id: string, updates: Partial<Layer>) => void;
  removeLayer: (id: string) => void;
  selectLayer: (id: string, multi?: boolean) => void;
  clearSelection: () => void;
  setZoom: (zoom: number) => void;
  setPan: (pan: CanvasPan) => void;
  reorderLayers: (activeId: string, overId: string) => void;
  setLayers: (layers: Layer[]) => void;
  setActiveTool: (tool: string) => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useEditorStore = create<EditorState>((set) => ({
  layers: [],
  selectedLayerIds: [],
  mode: 'image',
  zoom: 100,
  pan: { x: 0, y: 0 },
  canvasSize: { width: 1920, height: 1080 },
  activeTool: 'select',

  addLayer: (layerUpdates) => set((state) => {
    const newLayer: Layer = {
      id: generateId(),
      name: 'New Layer',
      type: 'image',
      x: 0,
      y: 0,
      width: 200,
      height: 200,
      rotation: 0,
      opacity: 100,
      isVisible: true,
      isLocked: false,
      zIndex: state.layers.length,
      ...layerUpdates,
    };
    return { layers: [...state.layers, newLayer] };
  }),

  updateLayer: (id, updates) => set((state) => ({
    layers: state.layers.map((layer) => 
      layer.id === id ? { ...layer, ...updates } : layer
    )
  })),

  removeLayer: (id) => set((state) => ({
    layers: state.layers.filter((layer) => layer.id !== id),
    selectedLayerIds: state.selectedLayerIds.filter((selectedId) => selectedId !== id)
  })),

  selectLayer: (id, multi = false) => set((state) => {
    if (multi) {
      if (state.selectedLayerIds.includes(id)) {
        return { selectedLayerIds: state.selectedLayerIds.filter(selId => selId !== id) };
      }
      return { selectedLayerIds: [...state.selectedLayerIds, id] };
    }
    return { selectedLayerIds: [id] };
  }),

  clearSelection: () => set({ selectedLayerIds: [] }),

  setZoom: (zoom) => set({ zoom }),
  
  setPan: (pan) => set({ pan }),

  reorderLayers: (activeId, overId) => set((state) => {
    const oldIndex = state.layers.findIndex((l) => l.id === activeId);
    const newIndex = state.layers.findIndex((l) => l.id === overId);
    
    if (oldIndex === -1 || newIndex === -1) return state;

    const newLayers = [...state.layers];
    const [movedLayer] = newLayers.splice(oldIndex, 1);
    newLayers.splice(newIndex, 0, movedLayer);

    // Update z-indexes
    newLayers.forEach((layer, idx) => {
      layer.zIndex = idx;
    });

    return { layers: newLayers };
  }),

  setLayers: (layers) => set({ layers }),
  setActiveTool: (tool) => set({ activeTool: tool }),
}));
