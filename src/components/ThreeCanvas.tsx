import React, { useEffect, forwardRef } from 'react';

interface ThreeCanvasProps {
  onDoubleClick?: (position: { x: number; y: number; z: number }) => void;
}

export const ThreeCanvas = forwardRef<HTMLCanvasElement, ThreeCanvasProps>(
  ({ onDoubleClick }, ref) => {
    useEffect(() => {
      if (!ref || typeof ref === 'function') return;

      const canvasElement = ref as React.MutableRefObject<HTMLCanvasElement>;
      if (!canvasElement.current) return;

      const handleDoubleClick = (event: MouseEvent) => {
        if (!onDoubleClick) return;

        // Generate a random position for simplicity
        const position = {
          x: (Math.random() - 0.5) * 20,
          y: (Math.random() - 0.5) * 10,
          z: (Math.random() - 0.5) * 10,
        };
        onDoubleClick(position);
      };

      canvasElement.current.addEventListener('dblclick', handleDoubleClick);

      return () => {
        canvasElement.current?.removeEventListener('dblclick', handleDoubleClick);
      };
    }, [onDoubleClick, ref]);

    return (
      <div className="relative w-full h-screen overflow-hidden">
        <canvas ref={ref} className="w-full h-full block" style={{ backgroundColor: '#080f1a' }} />
      </div>
    );
  }
);

ThreeCanvas.displayName = 'ThreeCanvas';
