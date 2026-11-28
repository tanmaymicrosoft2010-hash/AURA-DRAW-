function getGap(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function classifyHandPose(points) {
  if (!points || points.length < 21) return 'idle';

  const wrist = points[0];
  const thumbTip = points[4];
  const indexTip = points[8];
  const middleTip = points[12];
  const ringTip = points[16];
  const pinkyTip = points[20];

  const pinchGap = getGap(indexTip, thumbTip);
  if (pinchGap < 0.048) {
    return 'draw';
  }

  const twoFingersUp =
    indexTip.y < wrist.y - 0.12 &&
    middleTip.y < wrist.y - 0.12 &&
    ringTip.y > middleTip.y + 0.06 &&
    pinkyTip.y > middleTip.y + 0.06;

  if (twoFingersUp) {
    return 'erase';
  }

  const allCurled =
    indexTip.y > points[6].y &&
    middleTip.y > points[10].y &&
    ringTip.y > points[14].y &&
    pinkyTip.y > points[18].y;

  if (allCurled) {
    return 'fist';
  }

  return 'hover';
}