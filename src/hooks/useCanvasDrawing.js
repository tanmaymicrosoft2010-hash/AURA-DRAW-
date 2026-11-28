import { useEffect, useRef } from 'react';
import { renderStroke, scrubArea } from '../utils/canvasUtils';

export function useCanvasDrawing({
  canvasRef,
  activeTool,
  strokeColor,
  brushWidth,
  glowEnabled,
  onStrokeComplete,
}) {
  const prevPt = useRef(null);
  const painting = useRef(false);

  useEffect(() => {
    const board = canvasRef.current;
    if (!board) return;

    const ctx = board.getContext('2d');

    const getCoords = (evt) => {
      const bounds = board.getBoundingClientRect();
      const source = evt.touches ? evt.touches[0] : evt;
      const scaleX = board.width / bounds.width;
      const scaleY = board.height / bounds.height;
      return {
        x: (source.clientX - bounds.left) * scaleX,
        y: (source.clientY - bounds.top) * scaleY,
      };
    };

    const beginStroke = (evt) => {
      evt.preventDefault();
      painting.current = true;
      prevPt.current = getCoords(evt);
    };

    const continueStroke = (evt) => {
      if (!painting.current || !prevPt.current) return;
      evt.preventDefault();
      const currentPt = getCoords(evt);

      if (activeTool === 'brush') {
        renderStroke(ctx, prevPt.current, currentPt, strokeColor, brushWidth, glowEnabled);
      } else if (activeTool === 'eraser') {
        scrubArea(ctx, currentPt.x, currentPt.y, brushWidth);
      }

      prevPt.current = currentPt;
    };

    const finishStroke = () => {
      if (!painting.current) return;
      painting.current = false;
      prevPt.current = null;
      if (onStrokeComplete) onStrokeComplete();
    };

    board.addEventListener('mousedown', beginStroke);
    board.addEventListener('mousemove', continueStroke);
    window.addEventListener('mouseup', finishStroke);

    board.addEventListener('touchstart', beginStroke, { passive: false });
    board.addEventListener('touchmove', continueStroke, { passive: false });
    window.addEventListener('touchend', finishStroke);

    return () => {
      board.removeEventListener('mousedown', beginStroke);
      board.removeEventListener('mousemove', continueStroke);
      window.removeEventListener('mouseup', finishStroke);

      board.removeEventListener('touchstart', beginStroke);
      board.removeEventListener('touchmove', continueStroke);
      window.removeEventListener('touchend', finishStroke);
    };
  }, [canvasRef, activeTool, strokeColor, brushWidth, glowEnabled, onStrokeComplete]);
}