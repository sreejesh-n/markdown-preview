const r = require("raylib");
const { isShiftDown } = require("./handleInput");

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

  const mainString = "";

  return {
    screen,
    mainString,
  };
};

const update = (world) => {};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.DARKGRAY);

  const keypressed = r.GetKeyPressed();
  if (keypressed) {
    // From 0 to 9
    if (!isShiftDown() && keypressed >= 48 && keypressed <= 57) {
      world.mainString += String.fromCharCode(keypressed);
    }
    // From A to Z
    if (!isShiftDown() && keypressed >= 65 && keypressed <= 90) {
      world.mainString += String.fromCharCode(keypressed + 32);
    }
    // Space
    if (keypressed === 32) {
      world.mainString += String.fromCharCode(keypressed);
    }
    // Tab Space
    if (keypressed === 258) {
      world.mainString += "    ";
    }
    // Shift
    if (isShiftDown()) {
      if (keypressed >= 65 && keypressed <= 90) {
        world.mainString += String.fromCharCode(keypressed);
      }

      const specialCases = {
        48: ")",
        49: "!",
        50: "@",
        51: "#",
        52: "$",
        53: "%",
        54: "^",
        55: "&",
        56: "*",
        57: "(",
      };
      world.mainString += specialCases[keypressed]
        ? specialCases[keypressed]
        : "";
    }
    if (keypressed === 259) {
      world.mainString = world.mainString.slice(0, world.mainString.length - 1);
    }

    // world.mainString += String.fromCharCode(keypressed);
    // world.mainString += keypressed;
  }

  r.DrawText(world.mainString, 10, 10, 30, r.WHITE);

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
