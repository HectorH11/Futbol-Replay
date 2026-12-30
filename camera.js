const CAMERA_BACK = 126;
const CAMERA_HEIGHT = 114;
const TILT = 42 * Math.PI / 180;
const ZOOM = 1600;
const MIDDLE_X = 640;
const MIDDLE_Y = 450;


function cameraX(x, y, height) {
  const distance = cameraDistance(y, height);
  return MIDDLE_X + ZOOM * x / distance;
}

function cameraDistance(y, height) {
  const ahead = (CAMERA_BACK + y ) * Math.cos(TILT);
  const below = (CAMERA_HEIGHT - height) * Math.sin(TILT);
  return ahead + below;
}

function cameraY(y, height) {
  const distance = cameraDistance(y, height);
  const ahead = (CAMERA_BACK + y ) * Math.sin(TILT);
  const below = (CAMERA_HEIGHT - height) * Math.cos(TILT);
  const up = ahead - below;
  return MIDDLE_Y - ZOOM * up / distance ;
}