import { useCallback, useRef, useState } from 'react';
import Canvas from './components/Canvas';
import Toolbar from './components/Toolbar';
import RecordingControls from './components/RecordingControls';
import HandDetector from './components/HandDetector';
import { useRecording } from './hooks/useRecording';
import { resetBoard, saveBoardAsPng } from './utils/canvasUtils';

export default function App() {
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);

  const [activeTool, setActiveTool] = useState('brush');
  const [strokeColor, setStrokeColor] = useState('#111111');
  const [brushWidth, setBrushWidth] = useState(6);
  const [glowEnabled, setGlowEnabled] = useState(false);
  const [camActive, setCamActive] = useState(false);

  const historyRef = useRef([]);
  const stepRef = useRef(-1);
  const [, forceRender] = useState(0);

  const { recording, startCapture, stopCapture } = useRecording(canvasRef);

  const pushSnapshot = useCallback(() => {
    const board = canvasRef.current;
    if (!board) return;
    const ctx = board.getContext('2d');
    const frame = ctx.getImageData(0, 0, board.width, board.height);

    historyRef.current = historyRef.current.slice(0, stepRef.current + 1);
    historyRef.current.push(frame);
    if (historyRef.current.length > 25) {
      historyRef.current.shift();
    } else {
      stepRef.current += 1;
    }
    forceRender((n) => n + 1);
  }, []);

  const restoreSnapshot = (targetIndex) => {
    const board = canvasRef.current;
    const frame = historyRef.current[targetIndex];
    if (!board || !frame) return;
    board.getContext('2d').putImageData(frame, 0, 0);
    stepRef.current = targetIndex;
    forceRender((n) => n + 1);
  };

  const handleUndo = () => {
    if (stepRef.current > 0) restoreSnapshot(stepRef.current - 1);
  };

  const handleRedo = () => {
    if (stepRef.current < historyRef.current.length - 1) restoreSnapshot(stepRef.current + 1);
  };

  const handleReset = () => {
    if (!canvasRef.current) return;
    resetBoard(canvasRef.current);
    pushSnapshot();
  };

  const handleExport = () => {
    if (canvasRef.current) saveBoardAsPng(canvasRef.current);
  };

  return (
    <div className="flex h-screen flex-col bg-[#f7f5f0] text-[#111111] selection:bg-[#e11d2e] selection:text-white">
      <Toolbar
        activeTool={activeTool}
        setActiveTool={setActiveTool}
        strokeColor={strokeColor}
        setStrokeColor={setStrokeColor}
        brushWidth={brushWidth}
        setBrushWidth={setBrushWidth}
        glowEnabled={glowEnabled}
        setGlowEnabled={setGlowEnabled}
        canUndo={stepRef.current > 0}
        canRedo={stepRef.current < historyRef.current.length - 1}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onReset={handleReset}
        onExport={handleExport}
        camActive={camActive}
        setCamActive={setCamActive}
      />

      <Canvas
        canvasRef={canvasRef}
        overlayRef={overlayRef}
        activeTool={activeTool}
        strokeColor={strokeColor}
        brushWidth={brushWidth}
        glowEnabled={glowEnabled}
        onBoardReady={pushSnapshot}
        onStrokeComplete={pushSnapshot}
      />

      <div className="fixed bottom-4 left-4 z-30">
        <RecordingControls
          recording={recording}
          onStart={startCapture}
          onStop={stopCapture}
        />
      </div>

      <HandDetector
        camActive={camActive}
        canvasRef={canvasRef}
        overlayRef={overlayRef}
        strokeColor={strokeColor}
        brushWidth={brushWidth}
        glowEnabled={glowEnabled}
        onStrokeComplete={pushSnapshot}
      />
    </div>
  );
}