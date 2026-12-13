const r = require("raylib");

const running = () => {
  return !r.WindowShouldClose();
};

const setup = () => {
  const screen = { width: 1600, height: 900 };
  const title = "Markdown Preview";
  const FPS = 240;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, title);
  r.SetTargetFPS(FPS);

  return {
    screen,
  };
};

const update = (world) => {};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.DARKGRAY);

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
