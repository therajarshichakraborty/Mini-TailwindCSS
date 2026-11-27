export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

export const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function debounce(fn, wait) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

let toastTimer;
export function toast(message) {
  const element = $("#toast");
  if (!element) return;
  $("#toast-text").textContent = message;
  element.setAttribute("data-visible", "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.removeAttribute("data-visible"), 1800);
}

export async function copy(text, label = "Copied to clipboard") {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "fixed opacity-0";
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  toast(label);
}

const tone = {
  punct: "text-zinc-400",
  tag: "text-zinc-900",
  attr: "text-zinc-500",
  string: "text-emerald-700",
  variant: "text-amber-700",
  text: "text-zinc-700",
  selector: "text-amber-700",
  property: "text-zinc-800",
  value: "text-emerald-700",
  at: "text-zinc-900",
  keyword: "text-zinc-900",
  fn: "text-amber-700",
  number: "text-amber-700",
  comment: "text-zinc-400 italic",
};

const span = (kind, value) => `<span class="${tone[kind]}">${escapeHtml(value)}</span>`;

function highlightClassList(value) {
  return value
    .split(/(\s+)/)
    .map((token) => {
      if (!token.trim()) return token;
      const index = token.lastIndexOf(":", token.indexOf("[") === -1 ? token.length : token.indexOf("["));
      if (index > 0) return span("variant", token.slice(0, index + 1)) + span("string", token.slice(index + 1));
      return span("string", token);
    })
    .join("");
}

export function highlightHtml(code) {
  let output = "";
  const pattern = /(<\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?>)|([^<]+)|(<)/g;
  let match;
  while ((match = pattern.exec(code))) {
    if (match[5] !== undefined) {
      output += span("text", match[5]);
      continue;
    }
    if (match[6] !== undefined) {
      output += span("punct", match[6]);
      continue;
    }
    const [, open, name, attributes, close] = match;
    output += span("punct", open) + span("tag", name);
    output += attributes.replace(/([^\s=]+)(\s*=\s*)?("[^"]*"|'[^']*')?|(\s+)/g, (whole, attr, equals, value, space) => {
      if (space) return space;
      if (!attr) return escapeHtml(whole);
      let result = span("attr", attr);
      if (equals) result += span("punct", equals);
      if (value) {
        const quote = value[0];
        const inner = value.slice(1, -1);
        result += span("punct", quote) + (attr === "class" ? highlightClassList(inner) : span("string", inner)) + span("punct", quote);
      }
      return result;
    });
    output += span("punct", close);
  }
  return output;
}

export function highlightCss(css) {
  return css
    .split("\n")
    .map((line) => {
      const declaration = /^(\s*)([-\w]+)(:\s*)(.*?)(;?)$/.exec(line);
      if (declaration && !line.trim().endsWith("{")) {
        const [, indent, property, colon, value, semi] = declaration;
        return indent + span("property", property) + span("punct", colon) + span("value", value) + span("punct", semi);
      }
      const at = /^(\s*)(@[\w-]+)(.*?)(\{?)$/.exec(line);
      if (at) return at[1] + span("at", at[2]) + span("text", at[3]) + span("punct", at[4]);
      const selector = /^(\s*)(.*?)(\s*\{)$/.exec(line);
      if (selector) return selector[1] + span("selector", selector[2]) + span("punct", selector[3]);
      return span("punct", line);
    })
    .join("\n");
}

export function highlightJs(code) {
  return code
    .split(/("[^"]*"|'[^']*'|`[^`]*`|\b\d+(?:\.\d+)?\b|\b(?:import|from|export|default|const|let|await|async|function|return|new)\b|[A-Za-z_$][\w$]*(?=\()|[{}()[\],;:.=])/g)
    .map((token) => {
      if (!token) return "";
      if (/^["'`]/.test(token)) return span("string", token);
      if (/^\d/.test(token)) return span("number", token);
      if (/^(import|from|export|default|const|let|await|async|function|return|new)$/.test(token)) return span("keyword", token);
      if (/^[{}()[\],;:.=]$/.test(token)) return span("punct", token);
      if (/^[A-Za-z_$][\w$]*$/.test(token) && /^[a-z]/.test(token)) return span("text", token);
      return span("text", token);
    })
    .join("")
    .replace(new RegExp(`<span class="${tone.text}">([A-Za-z_$][\\w$]*)</span>(?=<span class="${tone.punct}">\\(</span>)`, "g"), `<span class="${tone.fn}">$1</span>`);
}

export function highlightShell(code) {
  return code
    .split("\n")
    .map((line) => {
      if (line.startsWith("#")) return span("comment", line);
      return line.replace(/^(\s*)(\S+)(.*)$/, (_, indent, command, rest) =>
        indent + span("keyword", command) + rest.split(/(\s+)/).map((part) => (/^-/.test(part) ? span("attr", part) : /^["']/.test(part) ? span("string", part) : escapeHtml(part))).join(""),
      );
    })
    .join("\n");
}

export function sanitize(html) {
  const template = document.createElement("template");
  template.innerHTML = html;
  for (const node of template.content.querySelectorAll("script, iframe, object, embed")) node.remove();
  for (const node of template.content.querySelectorAll("*")) {
    for (const attribute of [...node.attributes]) {
      if (/^on/i.test(attribute.name) || /^\s*javascript:/i.test(attribute.value)) node.removeAttribute(attribute.name);
    }
  }
  return template.innerHTML;
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}
