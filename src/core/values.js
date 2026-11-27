const LENGTH_UNITS =
  "px|rem|em|%|vh|vw|vmin|vmax|svh|lvh|dvh|svw|lvw|dvw|ch|ex|lh|rlh|cap|ic|cm|mm|in|pt|pc|q|cqw|cqh|cqi|cqb|cqmin|cqmax";

const LENGTH = new RegExp(`^-?(\\d+\\.?\\d*|\\.\\d+)(${LENGTH_UNITS})$`, "i");
const NUMBER = /^-?(\d+\.?\d*|\.\d+)$/;
const MATH_FUNCTION = /^(calc|min|max|clamp|round|mod|rem|abs|sign)\(/;
const COLOR_FUNCTION = /^(#|rgba?\(|hsla?\(|hwb\(|oklch\(|oklab\(|lab\(|lch\(|color\(|color-mix\(|light-dark\()/i;

const NAMED_COLORS = new Set(
  "aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen transparent currentcolor".split(
    " ",
  ),
);

export const isNumber = (value) => NUMBER.test(value);
export const isPositiveInteger = (value) => /^\d+$/.test(value);
export const isLength = (value) =>
  value === "0" || LENGTH.test(value) || MATH_FUNCTION.test(value);
export const isPercentage = (value) => /^-?(\d+\.?\d*|\.\d+)%$/.test(value);
export const isFraction = (value) => /^\d+\/\d+$/.test(value);
export const isColor = (value) =>
  COLOR_FUNCTION.test(value) || NAMED_COLORS.has(String(value).toLowerCase());
export const isUrl = (value) => /^url\(/.test(value);
export const isImage = (value) =>
  isUrl(value) ||
  /^(repeating-)?(linear|radial|conic)-gradient\(/.test(value) ||
  /^image(-set)?\(/.test(value) ||
  /^cross-fade\(/.test(value);

export function formatNumber(value) {
  const rounded = Math.round(value * 10000) / 10000;
  return String(rounded);
}

export function normalizeMath(value) {
  let output = "";
  let varDepth = 0;
  let depth = 0;
  const varStack = [];

  for (let index = 0; index < value.length; index++) {
    const char = value[index];
    const prev = value[index - 1];
    const next = value[index + 1];

    if (char === "(") {
      depth++;
      const isVar = /(var|env|theme)$/.test(output);
      varStack.push(isVar);
      if (isVar) varDepth++;
      output += char;
      continue;
    }

    if (char === ")") {
      depth--;
      if (varStack.pop()) varDepth--;
      output += char;
      continue;
    }

    if (varDepth === 0 && depth > 0) {
      if (char === "+" || char === "*" || char === "/") {
        output = output.trimEnd() + ` ${char} `;
        while (value[index + 1] === " ") index++;
        continue;
      }
      if (char === "-" && prev !== undefined && next !== undefined && /[\d(.a-z]/i.test(next)) {
        const token = /[^\s(,]*$/.exec(output)[0];
        if (prev === ")" || /^[\d.]/.test(token)) {
          output = output.trimEnd() + " - ";
          continue;
        }
      }
    }

    output += char;
  }

  return output.replace(/\s{2,}/g, " ");
}

export function decodeArbitrary(raw) {
  let value = "";
  for (let index = 0; index < raw.length; index++) {
    const char = raw[index];
    if (char === "\\" && raw[index + 1] === "_") {
      value += "_";
      index++;
    } else if (char === "_") {
      value += " ";
    } else {
      value += char;
    }
  }

  if (isUrl(raw)) value = raw;

  if (/(calc|min|max|clamp)\(/.test(value)) {
    value = value.replace(/(calc|min|max|clamp)\((.*)\)/g, (match) => normalizeMath(match));
  }

  return value.trim();
}

export function splitTypeHint(value) {
  const match = /^(length|size|color|url|image|number|percentage|position|family-name|line-width|absolute-size|relative-size|shadow|integer|any|bg-size|ratio|angle|time):(.+)$/.exec(
    value,
  );
  if (!match) return { hint: null, value };
  return { hint: match[1], value: match[2] };
}

export function hexToRgb(hex) {
  let value = hex.replace("#", "");
  if (value.length === 3 || value.length === 4) {
    value = [...value].map((char) => char + char).join("");
  }
  if (value.length !== 6 && value.length !== 8) return null;
  const number = parseInt(value.slice(0, 6), 16);
  if (Number.isNaN(number)) return null;
  return [(number >> 16) & 255, (number >> 8) & 255, number & 255];
}

export function withAlpha(color, alpha) {
  if (alpha === null || alpha === undefined) return color;
  const alphaValue = String(alpha);

  if (color === "transparent") return color;

  if (/^#[0-9a-f]{3,8}$/i.test(color)) {
    const rgb = hexToRgb(color);
    if (rgb) return `rgb(${rgb.join(" ")} / ${alphaValue})`;
  }

  const rgbMatch = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*\)$/.exec(color);
  if (rgbMatch) {
    return `rgb(${rgbMatch[1]} ${rgbMatch[2]} ${rgbMatch[3]} / ${alphaValue})`;
  }

  const percent = /%$/.test(alphaValue)
    ? alphaValue
    : /^var\(/.test(alphaValue)
      ? `calc(${alphaValue} * 100%)`
      : `${formatNumber(Number(alphaValue) * 100)}%`;
  return `color-mix(in oklab, ${color} ${percent}, transparent)`;
}

export function parseAlpha(modifier) {
  if (modifier === null || modifier === undefined) return null;
  if (modifier.arbitrary) return modifier.value;
  if (isNumber(modifier.value)) {
    const number = Number(modifier.value);
    if (number < 0 || number > 100) return null;
    return formatNumber(number / 100);
  }
  return null;
}
