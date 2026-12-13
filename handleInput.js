const r = require("raylib");

const isShiftDown = () =>
  r.IsKeyDown(r.KEY_LEFT_SHIFT) || r.IsKeyDown(r.KEY_RIGHT_SHIFT);

const isRangePressed = (key, start, end) => key >= start && key <= end;

const getChar = (charCode) => String.fromCharCode(charCode);

const getSpecialChar = (key) => {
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

  return specialCases[key];
};

const isTabPressed = (key) => key === 258;
const isSpacePressed = (key) => key === 32;
const isEnterPressed = (key) => key === 257;
const isCharPressed = (key) => !isShiftDown() && isRangePressed(key, 65, 90);
const isNumberPressed = (key) => !isShiftDown() && isRangePressed(key, 48, 57);
const isCapitalPressed = (key) => isShiftDown() && isRangePressed(key, 65, 90);
const isSpecialPressed = (key) => isShiftDown() && isRangePressed(key, 48, 57);

const handleInput = (key) => {
  if (isEnterPressed(key)) return "\n";
  if (isTabPressed(key)) return " ".repeat(4);
  if (isSpacePressed(key)) return getChar(key);
  if (isNumberPressed(key)) return getChar(key);
  if (isCapitalPressed(key)) return getChar(key);
  if (isCharPressed(key)) return getChar(key + 32);
  if (isSpecialPressed(key)) return getSpecialChar(key);
  return "";
};

const handleWordWrap = (mainString, offset) => {
  const wrap = mainString.length - mainString.lastIndexOf("\n");

  return wrap === offset ? "\n" : "";
};

const handleBackSpace = (mainString, cf) => {
  return r.IsKeyDown(259) && cf % 5 === 0
    ? mainString.slice(0, mainString.length - 1)
    : mainString;
};

module.exports = { handleInput, handleWordWrap, handleBackSpace };
