const r = require("raylib");
const op = require("./handleInput");
const running = () => {
  return !r.WindowShouldClose();
};

const setup = () => {
  const screen = { width: 1600, height: 900 };
  const title = "Markdown Preview";
  const FPS = 60;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, title);
  r.SetTargetFPS(FPS);

  const font = r.LoadFont("./assets/roboto-mono/normal.ttf");

  return {
    screen,
    mainString: "",
    cf: 0,
    font,
  };
};

const update = (world) => {
  const keypressed = r.GetKeyPressed();
  let { mainString: str } = world;

  if (keypressed) {
    str += op.handleInput(keypressed);
    str += op.handleWordWrap(str, 121);
  }
  str = op.handleBackSpace(str, world.cf);

  world.mainString = str;
  world.cf++;
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.DARKGRAY);

  r.DrawTextEx(world.font, world.mainString, { x: 10, y: 10 }, 30, 0, r.WHITE);

  r.EndDrawing();
};

const teardown = ({ font }) => {
  r.UnloadFont(font);
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
