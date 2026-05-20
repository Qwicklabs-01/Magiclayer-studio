export type LayerType = 'image' | 'text' | 'vector' | 'video' | 'group' | 'background';

export interface Layer {
  id: string;
  name: string;
  type: LayerType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  isVisible: boolean;
  isLocked: boolean;
  zIndex: number;
  content?: string; // For text, image URLs, or SVG data
  color?: string; // for vectors or text
  fontSize?: number; // for text
  fontWeight?: string; // for text
  fontFamily?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  blendMode?: string;
  children?: string[]; // IDs of child layers for groups
  parentId?: string; // ID of the parent group
}

export type EditorMode = 'image' | 'pdf' | 'video' | 'audio' | 'web' | 'presentation';

export interface CanvasPan {
  x: number;
  y: number;
}

export interface CanvasDimensions {
  width: number;
  height: number;
}
