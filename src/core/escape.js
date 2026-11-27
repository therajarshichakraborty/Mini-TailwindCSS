export function escapeClassName(value) {
  const string = String(value);
  const length = string.length;
  let result = "";
  const first = string.charCodeAt(0);

  for (let index = 0; index < length; index++) {
    const code = string.charCodeAt(index);

    if (code === 0) {
      result += "�";
      continue;
    }

    if (
      (code >= 0x1 && code <= 0x1f) ||
      code === 0x7f ||
      (index === 0 && code >= 0x30 && code <= 0x39) ||
      (index === 1 && code >= 0x30 && code <= 0x39 && first === 0x2d)
    ) {
      result += `\\${code.toString(16)} `;
      continue;
    }

    if (index === 0 && length === 1 && code === 0x2d) {
      result += `\\${string.charAt(index)}`;
      continue;
    }

    if (
      code >= 0x80 ||
      code === 0x2d ||
      code === 0x5f ||
      (code >= 0x30 && code <= 0x39) ||
      (code >= 0x41 && code <= 0x5a) ||
      (code >= 0x61 && code <= 0x7a)
    ) {
      result += string.charAt(index);
      continue;
    }

    result += `\\${string.charAt(index)}`;
  }

  return result;
}

export function splitTopLevel(input, separator) {
  const parts = [];
  let depth = 0;
  let quote = null;
  let start = 0;

  for (let index = 0; index < input.length; index++) {
    const char = input[index];

    if (char === "\\") {
      index++;
      continue;
    }

    if (quote) {
      if (char === quote) quote = null;
      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
    } else if (char === "[" || char === "(" || char === "{") {
      depth++;
    } else if (char === "]" || char === ")" || char === "}") {
      depth--;
    } else if (char === separator && depth === 0) {
      parts.push(input.slice(start, index));
      start = index + 1;
    }
  }

  parts.push(input.slice(start));
  return parts;
}

export function lastTopLevelIndex(input, char) {
  let depth = 0;
  let found = -1;

  for (let index = 0; index < input.length; index++) {
    const current = input[index];
    if (current === "[" || current === "(") depth++;
    else if (current === "]" || current === ")") depth--;
    else if (current === char && depth === 0) found = index;
  }

  return found;
}
