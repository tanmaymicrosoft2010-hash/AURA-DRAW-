import { useRef, useState } from 'react';
import { buildCanvasStreamRecorder, triggerClipDownload } from '../utils/mediaRecorderUtils';

export function useRecording(canvasRef) {
  const recorderRef = useRef(null);
  const [recording, setRecording] = useState(false);

  const startCapture = () => {
    const board = canvasRef.current;
    if (!board || recording) return;

    const recorder = buildCanvasStreamRecorder(board, (clipBlob) => {
      triggerClipDownload(clipBlob, `auradraw-${Date.now()}.webm`);
      setRecording(false);
    });

    recorderRef.current = recorder;
    recorder.start();
    setRecording(true);
  };

  const stopCapture = () => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
  };

  return { recording, startCapture, stopCapture };
}