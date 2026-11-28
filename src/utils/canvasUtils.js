export function resetBoard(canvas) {
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
}

export function renderStroke(ctx, startPt, endPt, strokeColor, size, glowMode = false) {
  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = size;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (glowMode) {
    ctx.shadowColor = strokeColor;
    ctx.shadowBlur = size * 1.8;
  } else {
    ctx.shadowBlur = 0;
  }

  ctx.beginPath();
  ctx.moveTo(startPt.x, startPt.y);
  ctx.lineTo(endPt.x, endPt.y);
  ctx.stroke();
  ctx.restore();
}

export function scrubArea(ctx, x, y, size) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x, y, size * 0.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function saveBoardAsPng(canvas, fileName = 'auradraw-sketch.png') {
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = fileName;
  link.click();
}