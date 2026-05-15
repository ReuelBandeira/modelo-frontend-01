import React from 'react';
import { Rect } from 'react-konva';

export type Rectangle = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
};

/**
 * Mantido por compatibilidade — não é mais usado internamente.
 * O controle de resize foi movido para handles no VideoPlayer.
 */
export type RectChange = Rectangle & { edge: 'top' | 'bottom' };

export type ResizableRectProps = {
  shapeProps: Rectangle;
  isSelected: boolean;
  onSelect: () => void;
  opacity: number;
};

/**
 * Componente de exibição pura — apenas renderiza o rect colorido.
 * O resize é controlado por handles de drag no componente pai (VideoPlayer).
 */
export const ResizableRect: React.FC<ResizableRectProps> = ({
  shapeProps,
  isSelected,
  onSelect,
  opacity,
}) => (
  <Rect
    {...shapeProps}
    draggable={false}
    onClick={onSelect}
    onTap={onSelect}
    opacity={opacity}
    strokeEnabled={isSelected}
    stroke={isSelected ? '#1e88e5' : undefined}
    strokeWidth={isSelected ? 2 : 0}
    strokeScaleEnabled={false}
  />
);
