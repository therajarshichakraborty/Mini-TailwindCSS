import { siteConfig } from "./config.js";

window.miniTailwind = { config: siteConfig };
await import("../../src/runtime/index.js");

const runtime = window.miniTailwind;
const engine = runtime.engine;

const [{ initCompiler }, features, { initPlayground }, { initExplorer, initPalette }, { initInstall, initFaq }, ui] = await Promise.all([
  import("./compiler.js"),
  import("./features.js"),
  import("./playground.js"),
  import("./explorer.js"),
  import("./content.js"),
  import("./ui.js"),
]);

ui.initNav();
ui.initSpotlight();
ui.initTheme();
ui.initCopyButtons();
features.initMarquee();
features.initVariantChips(runtime);
features.initContainerDemo();
features.initArbitrary();
features.initOpacity();
features.initThemeDemo();
features.initWaveform();
initCompiler(engine);
initPlayground();
initExplorer(engine);
initPalette();
initInstall();
initFaq();
ui.initCommandPalette(engine);
features.initStats(runtime);
ui.initReveal();

if (location.hash.startsWith("#playground=")) {
  document.getElementById("playground")?.scrollIntoView();
}
