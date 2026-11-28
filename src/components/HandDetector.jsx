import { useEffect, useRef } from 'react';
import { useHandDetection } from '../hooks/useHandDetection';
import { renderStroke, scrubArea } from '../utils/canvasUtils';

export default function HandDetector({
  camActive,
  canvasRef,
  overlayRef,
  strokeColor,
  brushWidth,
  glowEnabled,
  onStrokeComplete,
}) {
  const videoRef = useRef(null);
  const lastAirPt = useRef(null);
  const wasDrawingRef = useRef(false);
  const { pose, cursorNorm, trackerStatus } = useHandDetection(videoRef, camActive);

  useEffect(() => {
    const board = canvasRef.current;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const oCtx = overlay.getContext('2d');
    oCtx.clearRect(0, 0, overlay.width, overlay.height);

    if (!camActive || !board || !cursorNorm) {
      if (wasDrawingRef.current && onStrokeComplete) {
        onStrokeComplete();
        wasDrawingRef.current = false;
      }
      lastAirPt.current = null;
      return;
    }

    const x = cursorNorm.x * board.width;
    const y = cursorNorm.y * board.height;

    // Draw live hover pointer on transparent top layer
    oCtx.save();
    oCtx.beginPath();
    oCtx.arc(x, y, Math.max(6, brushWidth / 2), 0, Math.PI * 2);
    oCtx.strokeStyle = pose === 'draw' ? strokeColor : '#e11d2e';
    oCtx.lineWidth = 2.5;
    oCtx.stroke();
    oCtx.restore();

    const bCtx = board.getContext('2d');

    if (pose === 'draw') {
      if (lastAirPt.current) {
        renderStroke(bCtx, lastAirPt.current, { x, y }, strokeColor, brushWidth, glowEnabled);
      }
      lastAirPt.current = { x, y };
      wasDrawingRef.current = true;
    } else if (pose === 'erase') {
      scrubArea(bCtx, x, y, brushWidth * 1.4);
      lastAirPt.current = null;
      wasDrawingRef.current = true;
    } else {
      if (wasDrawingRef.current && onStrokeComplete) {
        onStrokeComplete();
        wasDrawingRef.current = false;
      }
      lastAirPt.current = null;
    }
  }, [camActive, cursorNorm, pose, canvasRef, overlayRef, strokeColor, brushWidth, glowEnabled, onStrokeComplete]);

  if (!camActive) return null;

  return (
    <div className="fixed bottom-4 right-4 z-30 border-2 border-[#111111] bg-white shadow-[4px_4px_0px_#111111]">
      <div className="flex items-center justify-between border-b-2 border-[#111111] bg-[#f7f5f0] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#111111]">
        <span>AIR CAM // FEED</span>
        <span className="text-[#e11d2e]">● LIVE</span>
      </div>

      <video
        ref={videoRef}
        playsInline
        muted
        className="block h-36 w-48 -scale-x-100 bg-[#111111] object-cover"
      />

      <div className="flex items-center justify-between gap-2 border-t-2 border-[#111111] bg-[#f7f5f0] px-2.5 py-1.5 text-[10px] font-bold uppercase text-[#111111]">
        <span>
          {trackerStatus === 'ready' ? 'Pinch: Draw | Peace: Erase' : trackerStatus}
        </span>
        <span className="border border-[#111111] bg-[#e11d2e] px-1.5 py-0.5 text-white">
          {pose}
        </span>
      </div>
    </div>
  );
}