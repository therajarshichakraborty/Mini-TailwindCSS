import { highlightHtml } from "./utils.js";

export function createEditor(container, { value = "", onChange = () => {}, label = "Code editor" } = {}) {
  container.innerHTML = `
    <div class="relative flex h-full overflow-hidden bg-[#0b0b10] font-mono text-[12.5px] leading-[1.75]">
      <div data-lines class="pointer-events-none select-none overflow-hidden border-r border-white/5 py-5 pl-4 pr-3 text-right text-zinc-600 tabular-nums"></div>
      <div class="relative flex-1 overflow-hidden">
        <pre data-mirror aria-hidden="true" class="pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-5 text-zinc-200"></pre>
        <textarea data-input aria-label="${label}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" class="code-area scrollbar-thin absolute inset-0 size-full resize-none overflow-auto whitespace-pre bg-transparent p-5 text-transparent outline-none selection:bg-brand-500/35"></textarea>
      </div>
    </div>`;

  const input = container.querySelector("[data-input]");
  const mirror = container.querySelector("[data-mirror]");
  const lines = container.querySelector("[data-lines]");
  let lineCount = 0;

  function paint() {
    mirror.innerHTML = `${highlightHtml(input.value)}\n`;
    const count = input.value.split("\n").length;
    if (count !== lineCount) {
      lineCount = count;
      lines.innerHTML = Array.from({ length: count }, (_, index) => `<div>${index + 1}</div>`).join("");
    }
    sync();
  }

  function sync() {
    mirror.scrollTop = input.scrollTop;
    mirror.scrollLeft = input.scrollLeft;
    lines.scrollTop = input.scrollTop;
  }

  input.addEventListener("input", () => {
    paint();
    onChange(input.value);
  });
  input.addEventListener("scroll", sync);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Tab" && !event.shiftKey) {
      event.preventDefault();
      const { selectionStart, selectionEnd, value: current } = input;
      input.value = `${current.slice(0, selectionStart)}  ${current.slice(selectionEnd)}`;
      input.selectionStart = input.selectionEnd = selectionStart + 2;
      paint();
      onChange(input.value);
    }
  });

  input.value = value;
  paint();

  return {
    input,
    get value() {
      return input.value;
    },
    set value(next) {
      input.value = next;
      paint();
    },
    scrollToEnd() {
      input.scrollTop = input.scrollHeight;
      sync();
    },
  };
}
