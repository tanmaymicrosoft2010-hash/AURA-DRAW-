export function buildCanvasStreamRecorder(canvas, onFinished) {
  const stream = canvas.captureStream(30);
  const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/webm';

  const recorder = new MediaRecorder(stream, {
    mimeType: mime,
    videoBitsPerSecond: 2500000,
  });

  const chunks = [];
  recorder.ondataavailable = (evt) => {
    if (evt.data && evt.data.size > 0) {
      chunks.push(evt.data);
    }
  };

  recorder.onstop = () => {
    const clipBlob = new Blob(chunks, { type: mime });
    onFinished(clipBlob);
  };

  return recorder;
}

export function triggerClipDownload(blob, fileName = 'auradraw-timelapse.webm') {
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(objectUrl);
}