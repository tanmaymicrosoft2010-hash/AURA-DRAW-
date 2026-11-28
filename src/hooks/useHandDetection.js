import { useEffect, useRef, useState } from 'react';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { classifyHandPose } from '../utils/gestureRecognition';

export function useHandDetection(videoRef, camActive) {
  const [pose, setPose] = useState('idle');
  const [cursorNorm, setCursorNorm] = useState(null);
  const [trackerStatus, setTrackerStatus] = useState('off');
  const trackerRef = useRef(null);
  const frameIdRef = useRef(null);

  useEffect(() => {
    if (!camActive) {
      setTrackerStatus('off');
      setPose('idle');
      setCursorNorm(null);
      return;
    }

    let mediaStream = null;
    let aborted = false;

    async function bootTracker() {
      setTrackerStatus('loading');
      const visionFiles = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
      );

      trackerRef.current = await HandLandmarker.createFromOptions(visionFiles, {
        baseOptions: {
          modelAssetPath:
            'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
          delegate: 'GPU',
        },
        runningMode: 'VIDEO',
        numHands: 1,
      });

      mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      });

      if (aborted || !videoRef.current) return;
      videoRef.current.srcObject = mediaStream;
      await videoRef.current.play();
      setTrackerStatus('ready');

      const tick = () => {
        if (aborted || !videoRef.current || !trackerRef.current) return;
        const output = trackerRef.current.detectForVideo(videoRef.current, performance.now());

        if (output.landmarks && output.landmarks.length > 0) {
          const hand = output.landmarks[0];
          setPose(classifyHandPose(hand));
          setCursorNorm({
            x: 1 - hand[8].x,
            y: hand[8].y,
          });
        } else {
          setPose('idle');
          setCursorNorm(null);
        }

        frameIdRef.current = requestAnimationFrame(tick);
      };

      tick();
    }

    bootTracker().catch(() => {
      setTrackerStatus('error');
    });

    return () => {
      aborted = true;
      if (frameIdRef.current) cancelAnimationFrame(frameIdRef.current);
      if (mediaStream) mediaStream.getTracks().forEach((track) => track.stop());
    };
  }, [videoRef, camActive]);

  return { pose, cursorNorm, trackerStatus };
}