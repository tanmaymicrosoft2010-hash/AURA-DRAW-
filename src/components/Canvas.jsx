import { useEffect } from 'react';
import { useCanvasDrawing } from '../hooks/useCanvasDrawing';
import { resetBoard } from '../utils/canvasUtils';

export default function Canvas({
  canvasRef,
  overlayRef,
  activeTool,
  strokeColor,
  brushWidth,
  glowEnabled,
  onBoardReady,
  onStrokeComplete,
}) {
  useEffect(() => {
    const board = canvasRef.current;
    const overlay = overlayRef.current;
    if (!board || !overlay) return;

    board.width = 1120;
    board.height = 640;
    overlay.width = 1120;
    overlay.height = 640;

    resetBoard(board);
    if (onBoardReady) onBoardReady();
  }, [canvasRef, overlayRef, onBoardReady]);

  useCanvasDrawing({
    canvasRef,
    activeTool,
    strokeColor,
    brushWidth,
    glowEnabled,
    onStrokeComplete,
  });

  return (
    <div className="flex flex-1 items-center justify-center overflow-auto bg-transparent p-6">
      <div className="relative border-2 border-[#111111] bg-white shadow-[8px_8px_0px_#111111]">
        <div className="flex items-center justify-between border-b-2 border-[#111111] bg-[#f7f5f0] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#111111]">
          <span>SHEET // 1120×640</span>
          <span className="text-[#e11d2e]">● READY</span>
        </div>
        <div className="relative">
          <canvas ref={canvasRef} className="block cursor-crosshair bg-white" />
          <canvas
            ref={overlayRef}
            className="pointer-events-none absolute inset-0"
          />
        </div>
      </div>
    </div>
  );
}