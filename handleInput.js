const r = require("raylib");

const isShiftDown = () =>
  r.IsKeyDown(r.KEY_LEFT_SHIFT) || r.IsKeyDown(r.KEY_RIGHT_SHIFT);

module.exports = { isShiftDown };
