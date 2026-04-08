const propertyMap = {
  p: "padding",
  pt: "paddingTop",
  pb: "paddingBottom",
  pl: "paddingLeft",
  pr: "paddingRight",
  px: ["paddingLeft", "paddingRight"],
  py: ["paddingTop", "paddingBottom"],
  ps: "paddingInlineStart",
  pe: "paddingInlineEnd",
  pi: "paddingInline",
  pb2: "paddingBlock",
  pbs: "paddingBlockStart",
  pbe: "paddingBlockEnd",
  m: "margin",
  mt: "marginTop",
  mb: "marginBottom",
  ml: "marginLeft",
  mr: "marginRight",
  mx: ["marginLeft", "marginRight"],
  my: ["marginTop", "marginBottom"],
  ms: "marginInlineStart",
  me: "marginInlineEnd",
  mi: "marginInline",
  mb2: "marginBlock",
  mbs: "marginBlockStart",
  mbe: "marginBlockEnd",
  w: "width",
  h: "height",
  minW: "minWidth",
  maxW: "maxWidth",
  minH: "minHeight",
  maxH: "maxHeight",
  size: ["width", "height"],
  inlineSize: "inlineSize",
  blockSize: "blockSize",
  minInline: "minInlineSize",
  maxInline: "maxInlineSize",
  minBlock: "minBlockSize",
  maxBlock: "maxBlockSize",
  boxSize: "boxSizing",
  bg: "backgroundColor",
  text: "color",
  fill: "fill",
  stroke: "stroke",
  caretColor: "caretColor",
  accentColor: "accentColor",
  outlineColor: "outlineColor",
  columnRuleColor: "columnRuleColor",
  textDecoColor: "textDecorationColor",
  scrollbarColor: "scrollbarColor",
  bgImage: "backgroundImage",
  bgSize: "backgroundSize",
  bgPos: "backgroundPosition",
  bgRepeat: "backgroundRepeat",
  bgAttachment: "backgroundAttachment",
  bgOrigin: "backgroundOrigin",
  bgClip: "backgroundClip",
  bgBlend: "backgroundBlendMode",
  gradient: "backgroundImage",
  font: "fontFamily",
  fontSize: "fontSize",
  fontWeight: "fontWeight",
  fontStyle: "fontStyle",
  fontVariant: "fontVariant",
  fontStretch: "fontStretch",
  fontSizeAdjust: "fontSizeAdjust",
  fontKerning: "fontKerning",
  fontOptical: "fontOpticalSizing",
  lineHeight: "lineHeight",
  letterSpacing: "letterSpacing",
  wordSpacing: "wordSpacing",
  textAlign: "textAlign",
  textAlignLast: "textAlignLast",
  textTransform: "textTransform",
  textDecor: "textDecoration",
  textDecoLine: "textDecorationLine",
  textDecoStyle: "textDecorationStyle",
  textDecoThick: "textDecorationThickness",
  textIndent: "textIndent",
  textJustify: "textJustify",
  textOverflow: "textOverflow",
  textShadow: "textShadow",
  textWrap: "textWrap",
  textUnderlinePos: "textUnderlinePosition",
  textUnderlineOff: "textUnderlineOffset",
  textRendering: "textRendering",
  textStroke: "-webkit-text-stroke",
  textStrokeW: "-webkit-text-stroke-width",
  textStrokeC: "-webkit-text-stroke-color",
  wordBreak: "wordBreak",
  wordWrap: "wordWrap",
  overflowWrap: "overflowWrap",
  whiteSpace: "whiteSpace",
  hyphens: "hyphens",
  lineBreak: "lineBreak",
  writingMode: "writingMode",
  textOrientation: "textOrientation",
  unicodeBidi: "unicodeBidi",
  direction: "direction",
  quotes: "quotes",
  content: "content",
  verticalAlign: "verticalAlign",
  tabSize: "tabSize",
  hangingPunctuation: "hangingPunctuation",
  border: "border",
  borderW: "borderWidth",
  borderStyle: "borderStyle",
  borderColor: "borderColor",
  borderT: "borderTop",
  borderB: "borderBottom",
  borderL: "borderLeft",
  borderR: "borderRight",
  borderTW: "borderTopWidth",
  borderBW: "borderBottomWidth",
  borderLW: "borderLeftWidth",
  borderRW: "borderRightWidth",
  borderTS: "borderTopStyle",
  borderBS: "borderBottomStyle",
  borderLS: "borderLeftStyle",
  borderRS: "borderRightStyle",
  borderTC: "borderTopColor",
  borderBC: "borderBottomColor",
  borderLC: "borderLeftColor",
  borderRC: "borderRightColor",
  borderX: ["borderLeft", "borderRight"],
  borderY: ["borderTop", "borderBottom"],
  borderInline: "borderInline",
  borderBlock: "borderBlock",
  borderIs: "borderInlineStart",
  borderIe: "borderInlineEnd",
  borderBs: "borderBlockStart",
  borderBe: "borderBlockEnd",
  borderIsW: "borderInlineStartWidth",
  borderIeW: "borderInlineEndWidth",
  borderBsW: "borderBlockStartWidth",
  borderBeW: "borderBlockEndWidth",
  borderIsC: "borderInlineStartColor",
  borderIeC: "borderInlineEndColor",
  borderBsC: "borderBlockStartColor",
  borderBeC: "borderBlockEndColor",
  borderImage: "borderImage",
  borderImageSrc: "borderImageSource",
  borderImageSlice: "borderImageSlice",
  borderImageW: "borderImageWidth",
  borderImageOut: "borderImageOutset",
  borderImageRep: "borderImageRepeat",
  borderCollapse: "borderCollapse",
  borderSpacing: "borderSpacing",
  rounded: "borderRadius",
  roundedTL: "borderTopLeftRadius",
  roundedTR: "borderTopRightRadius",
  roundedBL: "borderBottomLeftRadius",
  roundedBR: "borderBottomRightRadius",
  roundedT: ["borderTopLeftRadius", "borderTopRightRadius"],
  roundedB: ["borderBottomLeftRadius", "borderBottomRightRadius"],
  roundedL: ["borderTopLeftRadius", "borderBottomLeftRadius"],
  roundedR: ["borderTopRightRadius", "borderBottomRightRadius"],
  roundedSS: "borderStartStartRadius",
  roundedSE: "borderStartEndRadius",
  roundedES: "borderEndStartRadius",
  roundedEE: "borderEndEndRadius",
  outline: "outline",
  outlineW: "outlineWidth",
  outlineStyle: "outlineStyle",
  outlineOffset: "outlineOffset",
  flex: "flex",
  flexDir: "flexDirection",
  flexWrap: "flexWrap",
  flexFlow: "flexFlow",
  flexGrow: "flexGrow",
  flexShrink: "flexShrink",
  flexBasis: "flexBasis",
  alignItems: "alignItems",
  alignSelf: "alignSelf",
  alignContent: "alignContent",
  justifyContent: "justifyContent",
  justifyItems: "justifyItems",
  justifySelf: "justifySelf",
  placeItems: "placeItems",
  placeContent: "placeContent",
  placeSelf: "placeSelf",
  order: "order",
  gap: "gap",
  gapX: "columnGap",
  gapY: "rowGap",
  rowGap: "rowGap",
  colGap: "columnGap",
  grid: "grid",
  gridCols: "gridTemplateColumns",
  gridRows: "gridTemplateRows",
  gridAreas: "gridTemplateAreas",
  gridTemplate: "gridTemplate",
  gridAutoFlow: "gridAutoFlow",
  gridAutoCols: "gridAutoColumns",
  gridAutoRows: "gridAutoRows",
  gridColSpan: "gridColumn",
  gridRowSpan: "gridRow",
  gridColStart: "gridColumnStart",
  gridColEnd: "gridColumnEnd",
  gridRowStart: "gridRowStart",
  gridRowEnd: "gridRowEnd",
  gridArea: "gridArea",
  pos: "position",
  position: "position",
  top: "top",
  bottom: "bottom",
  left: "left",
  right: "right",
  inset: "inset",
  insetX: ["left", "right"],
  insetY: ["top", "bottom"],
  insetIs: "insetInlineStart",
  insetIe: "insetInlineEnd",
  insetBs: "insetBlockStart",
  insetBe: "insetBlockEnd",
  insetInline: "insetInline",
  insetBlock: "insetBlock",
  zIndex: "zIndex",
  z: "zIndex",
  display: "display",
  d: "display",
  visibility: "visibility",
  visible: "visibility",
  opacity: "opacity",
  overflow: "overflow",
  overflowX: "overflowX",
  overflowY: "overflowY",
  overscroll: "overscrollBehavior",
  overscrollX: "overscrollBehaviorX",
  overscrollY: "overscrollBehaviorY",
  clip: "clip",
  clipPath: "clipPath",
  objectFit: "objectFit",
  objectPos: "objectPosition",
  isolation: "isolation",
  mixBlend: "mixBlendMode",
  pointerEvents: "pointerEvents",
  userSelect: "userSelect",
  cursor: "cursor",
  resize: "resize",
  appearance: "appearance",
  shadow: "boxShadow",
  boxShadow: "boxShadow",
  insetShadow: "boxShadow",
  dropShadow: "filter",
  transform: "transform",
  transformOrigin: "transformOrigin",
  transformStyle: "transformStyle",
  transformBox: "transformBox",
  perspective: "perspective",
  perspectiveOrigin: "perspectiveOrigin",
  backfaceVisibility: "backfaceVisibility",
  translate: "translate",
  translateX: "--tw-translate-x",
  translateY: "--tw-translate-y",
  rotate: "rotate",
  scale: "scale",
  skewX: "--tw-skew-x",
  skewY: "--tw-skew-y",
  transition: "transition",
  transitionProp: "transitionProperty",
  transitionDuration: "transitionDuration",
  transitionTiming: "transitionTimingFunction",
  transitionDelay: "transitionDelay",
  duration: "transitionDuration",
  delay: "transitionDelay",
  ease: "transitionTimingFunction",
  animation: "animation",
  animName: "animationName",
  animDuration: "animationDuration",
  animTiming: "animationTimingFunction",
  animDelay: "animationDelay",
  animIter: "animationIterationCount",
  animDir: "animationDirection",
  animFill: "animationFillMode",
  animPlay: "animationPlayState",
  willChange: "willChange",
  filter: "filter",
  backdropFilter: "backdropFilter",
  blur: "filter",
  brightness: "filter",
  contrast: "filter",
  grayscale: "filter",
  hueRotate: "filter",
  invert: "filter",
  saturate: "filter",
  sepia: "filter",
  bdBlur: "backdropFilter",
  bdBrightness: "backdropFilter",
  bdContrast: "backdropFilter",
  columns: "columns",
  colCount: "columnCount",
  colWidth: "columnWidth",
  colFill: "columnFill",
  colRule: "columnRule",
  colRuleW: "columnRuleWidth",
  colRuleStyle: "columnRuleStyle",
  listStyle: "listStyle",
  listType: "listStyleType",
  listPos: "listStylePosition",
  listImage: "listStyleImage",
  tableLayout: "tableLayout",
  captionSide: "captionSide",
  emptyCells: "emptyCells",
  vertAlign: "verticalAlign",
  scrollBehavior: "scrollBehavior",
  scrollMargin: "scrollMargin",
  scrollPadding: "scrollPadding",
  scrollSnapType: "scrollSnapType",
  scrollSnapAlign: "scrollSnapAlign",
  scrollSnapStop: "scrollSnapStop",
  scrollbarWidth: "scrollbarWidth",
  scrollbarGutter: "scrollbarGutter",
  fillOpacity: "fillOpacity",
  fillRule: "fillRule",
  strokeWidth: "strokeWidth",
  strokeOpacity: "strokeOpacity",
  strokeLinecap: "strokeLinecap",
  strokeLinejoin: "strokeLinejoin",
  strokeDasharray: "strokeDasharray",
  strokeDashoffset: "strokeDashoffset",
  mask: "mask",
  maskType: "maskType",
  maskImage: "maskImage",
  shapeOutside: "shapeOutside",
  shapeMargin: "shapeMargin",
  touchAction: "touchAction",
  colorScheme: "colorScheme",
  aspect: "aspectRatio",
  aspectRatio: "aspectRatio",
  float: "float",
  breakBefore: "breakBefore",
  breakAfter: "breakAfter",
  breakInside: "breakInside",
  counterReset: "counterReset",
  counterIncrement: "counterIncrement",
  contain: "contain",
  containIntrinsicSize: "containIntrinsicSize",
  viewTransitionName: "viewTransitionName",
  zoom: "zoom",
  lineClamp: "-webkit-line-clamp",
  cols: "gridTemplateColumns",
  rows: "gridTemplateRows",
  colStart: "gridColumnStart",
  colEnd: "gridColumnEnd",
  rowStart: "gridRowStart",
  rowEnd: "gridRowEnd",
  t: "top",
  b: "bottom",
  l: "left",
  r: "right",
  bw: "borderWidth",
  bc: "borderColor",
  bs: "borderStyle",
  x: ["left", "right"],
  y: ["top", "bottom"],
};

const colorMap = {
  black: "#000000",
  white: "#ffffff",
  transparent: "transparent",
  current: "currentColor",
  "slate-50": "#f8fafc",
  "slate-100": "#f1f5f9",
  "slate-200": "#e2e8f0",
  "slate-300": "#cbd5e1",
  "slate-400": "#94a3b8",
  "slate-500": "#64748b",
  "slate-600": "#475569",
  "slate-700": "#334155",
  "slate-800": "#1e293b",
  "slate-900": "#0f172a",
  "slate-950": "#020617",
  "gray-50": "#f9fafb",
  "gray-100": "#f3f4f6",
  "gray-200": "#e5e7eb",
  "gray-300": "#d1d5db",
  "gray-400": "#9ca3af",
  "gray-500": "#6b7280",
  "gray-600": "#4b5563",
  "gray-700": "#374151",
  "gray-800": "#1f2937",
  "gray-900": "#111827",
  "zinc-50": "#fafafa",
  "zinc-100": "#f4f4f5",
  "zinc-200": "#e4e4e7",
  "zinc-300": "#d4d4d8",
  "zinc-400": "#a1a1aa",
  "zinc-500": "#71717a",
  "zinc-600": "#52525b",
  "zinc-700": "#3f3f46",
  "zinc-800": "#27272a",
  "zinc-900": "#18181b",
  "zinc-950": "#09090b",
  "neutral-50": "#fafafa",
  "neutral-100": "#f5f5f5",
  "neutral-200": "#e5e5e5",
  "neutral-300": "#d4d4d4",
  "neutral-400": "#a3a3a3",
  "neutral-500": "#737373",
  "neutral-600": "#525252",
  "neutral-700": "#404040",
  "neutral-800": "#262626",
  "neutral-900": "#171717",
  "neutral-950": "#0a0a0a",
  "red-50": "#fef2f2",
  "red-100": "#fee2e2",
  "red-200": "#fecaca",
  "red-300": "#fca5a5",
  "red-400": "#f87171",
  "red-500": "#ef4444",
  "red-600": "#dc2626",
  "red-700": "#b91c1c",
  "red-800": "#991b1b",
  "red-900": "#7f1d1d",
  "orange-50": "#fff7ed",
  "orange-100": "#ffedd5",
  "orange-200": "#fed7aa",
  "orange-300": "#fdba74",
  "orange-400": "#fb923c",
  "orange-500": "#f97316",
  "orange-600": "#ea580c",
  "orange-700": "#c2410c",
  "orange-800": "#9a3412",
  "orange-900": "#7c2d12",
  "amber-50": "#fffbeb",
  "amber-100": "#fef3c7",
  "amber-200": "#fde68a",
  "amber-300": "#fcd34d",
  "amber-400": "#fbbf24",
  "amber-500": "#f59e0b",
  "amber-600": "#d97706",
  "amber-700": "#b45309",
  "amber-800": "#92400e",
  "amber-900": "#78350f",
  "yellow-50": "#fefce8",
  "yellow-100": "#fef9c3",
  "yellow-200": "#fef08a",
  "yellow-300": "#fde047",
  "yellow-400": "#facc15",
  "yellow-500": "#eab308",
  "yellow-600": "#ca8a04",
  "yellow-700": "#a16207",
  "yellow-800": "#854d0e",
  "yellow-900": "#713f12",
  "lime-50": "#f7fee7",
  "lime-100": "#ecfccb",
  "lime-200": "#d9f99d",
  "lime-300": "#bef264",
  "lime-400": "#a3e635",
  "lime-500": "#84cc16",
  "lime-600": "#65a30d",
  "lime-700": "#4d7c0f",
  "lime-800": "#3f6212",
  "lime-900": "#365314",
  "green-50": "#f0fdf4",
  "green-100": "#dcfce7",
  "green-200": "#bbf7d0",
  "green-300": "#86efac",
  "green-400": "#4ade80",
  "green-500": "#22c55e",
  "green-600": "#16a34a",
  "green-700": "#15803d",
  "green-800": "#166534",
  "green-900": "#14532d",
  "green-950": "#052e16",
  "emerald-50": "#ecfdf5",
  "emerald-100": "#d1fae5",
  "emerald-200": "#a7f3d0",
  "emerald-300": "#6ee7b7",
  "emerald-400": "#34d399",
  "emerald-500": "#10b981",
  "emerald-600": "#059669",
  "emerald-700": "#047857",
  "emerald-800": "#065f46",
  "emerald-900": "#064e3b",
  "teal-50": "#f0fdfa",
  "teal-100": "#ccfbf1",
  "teal-200": "#99f6e4",
  "teal-300": "#5eead4",
  "teal-400": "#2dd4bf",
  "teal-500": "#14b8a6",
  "teal-600": "#0d9488",
  "teal-700": "#0f766e",
  "teal-800": "#115e59",
  "teal-900": "#134e4a",
  "cyan-50": "#ecfeff",
  "cyan-100": "#cffafe",
  "cyan-200": "#a5f3fc",
  "cyan-300": "#67e8f9",
  "cyan-400": "#22d3ee",
  "cyan-500": "#06b6d4",
  "cyan-600": "#0891b2",
  "cyan-700": "#0e7490",
  "cyan-800": "#155e75",
  "cyan-900": "#164e63",
  "sky-50": "#f0f9ff",
  "sky-100": "#e0f2fe",
  "sky-200": "#bae6fd",
  "sky-300": "#7dd3fc",
  "sky-400": "#38bdf8",
  "sky-500": "#0ea5e9",
  "sky-600": "#0284c7",
  "sky-700": "#0369a1",
  "sky-800": "#075985",
  "sky-900": "#0c4a6e",
  "blue-50": "#eff6ff",
  "blue-100": "#dbeafe",
  "blue-200": "#bfdbfe",
  "blue-300": "#93c5fd",
  "blue-400": "#60a5fa",
  "blue-500": "#3b82f6",
  "blue-600": "#2563eb",
  "blue-700": "#1d4ed8",
  "blue-800": "#1e40af",
  "blue-900": "#1e3a8a",
  "indigo-50": "#eef2ff",
  "indigo-100": "#e0e7ff",
  "indigo-200": "#c7d2fe",
  "indigo-300": "#a5b4fc",
  "indigo-400": "#818cf8",
  "indigo-500": "#6366f1",
  "indigo-600": "#4f46e5",
  "indigo-700": "#4338ca",
  "indigo-800": "#3730a3",
  "indigo-900": "#312e81",
  "violet-50": "#f5f3ff",
  "violet-100": "#ede9fe",
  "violet-200": "#ddd6fe",
  "violet-300": "#c4b5fd",
  "violet-400": "#a78bfa",
  "violet-500": "#8b5cf6",
  "violet-600": "#7c3aed",
  "violet-700": "#6d28d9",
  "violet-800": "#5b21b6",
  "violet-900": "#4c1d95",
  "purple-50": "#faf5ff",
  "purple-100": "#f3e8ff",
  "purple-200": "#e9d5ff",
  "purple-300": "#d8b4fe",
  "purple-400": "#c084fc",
  "purple-500": "#a855f7",
  "purple-600": "#9333ea",
  "purple-700": "#7e22ce",
  "purple-800": "#6b21a8",
  "purple-900": "#581c87",
  "fuchsia-50": "#fdf4ff",
  "fuchsia-100": "#fae8ff",
  "fuchsia-200": "#f5d0fe",
  "fuchsia-300": "#f0abfc",
  "fuchsia-400": "#e879f9",
  "fuchsia-500": "#d946ef",
  "fuchsia-600": "#c026d3",
  "fuchsia-700": "#a21caf",
  "fuchsia-800": "#86198f",
  "fuchsia-900": "#701a75",
  "pink-50": "#fdf2f8",
  "pink-100": "#fce7f3",
  "pink-200": "#fbcfe8",
  "pink-300": "#f9a8d4",
  "pink-400": "#f472b6",
  "pink-500": "#ec4899",
  "pink-600": "#db2777",
  "pink-700": "#be185d",
  "pink-800": "#9d174d",
  "pink-900": "#831843",
  "rose-50": "#fff1f2",
  "rose-100": "#ffe4e6",
  "rose-200": "#fecdd3",
  "rose-300": "#fda4af",
  "rose-400": "#fb7185",
  "rose-500": "#f43f5e",
  "rose-600": "#e11d48",
  "rose-700": "#be123c",
  "rose-800": "#9f1239",
  "rose-900": "#881337",
};

const keywords = new Set([
  "auto",
  "none",
  "inherit",
  "initial",
  "unset",
  "normal",
  "bold",
  "italic",
  "oblique",
  "hidden",
  "visible",
  "flex",
  "inline-flex",
  "grid",
  "inline-grid",
  "block",
  "inline-block",
  "inline",
  "table",
  "table-cell",
  "contents",
  "flow-root",
  "list-item",
  "absolute",
  "relative",
  "fixed",
  "sticky",
  "static",
  "top",
  "bottom",
  "left",
  "right",
  "center",
  "start",
  "end",
  "wrap",
  "nowrap",
  "wrap-reverse",
  "pointer",
  "default",
  "crosshair",
  "grab",
  "grabbing",
  "zoom-in",
  "zoom-out",
  "not-allowed",
  "wait",
  "text",
  "help",
  "move",
  "e-resize",
  "w-resize",
  "n-resize",
  "s-resize",
  "ew-resize",
  "ns-resize",
  "nesw-resize",
  "nwse-resize",
  "col-resize",
  "row-resize",
  "all-scroll",
  "row",
  "column",
  "row-reverse",
  "column-reverse",
  "transparent",
  "currentColor",
  "currentcolor",
  "current",
  "stretch",
  "baseline",
  "space-between",
  "space-around",
  "space-evenly",
  "flex-start",
  "flex-end",
  "scroll",
  "auto",
  "hidden",
  "clip",
  "visible",
  "overlay",
  "contain",
  "cover",
  "fill",
  "scale-down",
  "flat",
  "preserve-3d",
  "border-box",
  "content-box",
  "padding-box",
  "fill-box",
  "stroke-box",
  "view-box",
  "solid",
  "dashed",
  "dotted",
  "double",
  "groove",
  "ridge",
  "inset",
  "outset",
  "uppercase",
  "lowercase",
  "capitalize",
  "full-width",
  "underline",
  "overline",
  "line-through",
  "none",
  "ltr",
  "rtl",
  "horizontal-tb",
  "vertical-rl",
  "vertical-lr",
  "break-all",
  "break-word",
  "keep-all",
  "normal",
  "pre",
  "pre-wrap",
  "pre-line",
  "break-spaces",
  "collapse",
  "separate",
  "left",
  "right",
  "both",
  "none",
  "smooth",
  "auto",
  "pointer-events",
  "none",
  "all",
  "auto",
  "isolate",
  "auto",
  "multiply",
  "screen",
  "overlay",
  "darken",
  "lighten",
  "color-dodge",
  "color-burn",
  "hard-light",
  "soft-light",
  "difference",
  "exclusion",
  "hue",
  "saturation",
  "color",
  "luminosity",
  "normal",
  "revert",
  "revert-layer",
  "max-content",
  "min-content",
  "fit-content",
  "subgrid",
  "masonry",
  "dense",
  "row dense",
  "column dense",
  "span",
  "auto",
  "running",
  "paused",
  "normal",
  "reverse",
  "alternate",
  "alternate-reverse",
  "forwards",
  "backwards",
  "both",
  "none",
  "infinite",
  "ease",
  "ease-in",
  "ease-out",
  "ease-in-out",
  "linear",
  "step-start",
  "step-end",
  "manipulation",
  "pan-x",
  "pan-y",
  "pan-left",
  "pan-right",
  "pan-up",
  "pan-down",
  "pinch-zoom",
  "none",
  "auto",
  "inline",
  "auto",
  "none",
  "avoid",
  "always",
  "page",
  "column",
  "avoid-page",
  "avoid-column",
  "normal",
  "italic",
  "oblique",
  "small-caps",
  "all-small-caps",
  "all-petite-caps",
  "unicase",
  "titling-caps",
  "condensed",
  "expanded",
  "normal",
  "ultra-condensed",
  "extra-condensed",
  "semi-condensed",
  "semi-expanded",
  "extra-expanded",
  "ultra-expanded",
  "serif",
  "sans-serif",
  "monospace",
  "cursive",
  "fantasy",
  "system-ui",
  "ui-serif",
  "ui-sans-serif",
  "ui-monospace",
  "math",
  "emoji",
  "fangsong",
  "fill",
  "stroke",
  "markers",
  "butt",
  "round",
  "square",
  "miter",
  "bevel",
  "evenodd",
  "nonzero",
  "crispEdges",
  "geometricPrecision",
  "optimizeSpeed",
  "optimizeQuality",
  "auto",
  "balance",
  "pretty",
  "stable",
  "nowrap",
  "horizontal",
  "vertical",
  "start",
  "end",
  "center",
  "justify",
  "match-parent",
  "thin",
  "medium",
  "thick",
  "auto",
  "inside",
  "outside",
  "fixed",
  "scroll",
  "local",
  "open-quote",
  "close-quote",
  "no-open-quote",
  "no-close-quote",
  "none",
  "normal",
  "dark",
  "light",
  "only dark",
  "only light",
  "economy",
  "exact",
  "inline",
  "block",
  "size",
  "inline-size",
  "block-size",
  "layout",
  "style",
  "paint",
  "strict",
  "content",
  "separate",
  "collapse",
  "unset",
  "inherit",
  "initial",
  "revert",
  "revert-layer",
  "bidi-override",
  "embed",
  "isolate",
  "isolate-override",
  "plaintext",
  "alphabetic",
  "ideographic",
  "middle",
  "central",
  "mathematical",
  "hanging",
  "text-bottom",
  "text-top",
  "sub",
  "super",
  "top",
  "bottom",
  "painted",
  "fill",
  "stroke",
  "markers",
  "all",
  "none",
  "visible-painted",
  "visible-fill",
  "visible-stroke",
  "visible",
  "hidden",
  "optimizeSpeed",
  "crispEdges",
  "geometricPrecision",
  "linearRGB",
  "sRGB",
  "horizontal",
  "vertical",
  "both",
  "none",
  "off",
  "auto",
  "horizontal",
  "vertical",
  "both",
  "none",
  "normal",
  "stretch",
  "center",
  "flex-start",
  "flex-end",
  "space-between",
  "space-around",
  "space-evenly",
  "baseline",
  "first baseline",
  "last baseline",
  "safe center",
  "unsafe center",
  "normal",
  "bold",
  "bolder",
  "lighter",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
  "disc",
  "circle",
  "square",
  "decimal",
  "decimal-leading-zero",
  "lower-roman",
  "upper-roman",
  "lower-greek",
  "lower-latin",
  "upper-latin",
  "armenian",
  "georgian",
  "lower-alpha",
  "upper-alpha",
  "none",
  "fixed",
  "auto",
  "top",
  "bottom",
  "block-start",
  "block-end",
  "inline-start",
  "inline-end",
  "from-font",
  "under",
  "left",
  "right",
  "auto",
  "normal",
  "lenient",
  "strict",
  "anywhere",
  "manual",
  "auto",
  "horizontal-tb",
  "vertical-rl",
  "vertical-lr",
  "sideways-rl",
  "sideways-lr",
  "mixed",
  "upright",
  "sideways",
  "sideways-right",
  "over",
  "under",
  "right",
  "left",
  "auto",
  "use-glyph-orientation",
  "optimizeSpeed",
  "optimizeLegibility",
  "geometricPrecision",
  "auto",
  "snap",
  "none",
  "avoid",
  "force",
  "avoid",
  "auto",
  "avoid-page",
  "avoid-column",
  "avoid-region",
  "always",
  "avoid",
  "left",
  "right",
  "page",
  "column",
  "region",
  "recto",
  "verso",
  "normal",
  "balance",
  "balance-all",
  "auto",
  "auto",
  "normal",
  "add",
  "accumulate",
  "flat",
  "preserve-3d",
  "isolate",
  "auto",
  "slice",
  "clone",
  "normal",
  "break-word",
  "anywhere",
  "balance",
  "normal",
  "loose",
  "strict",
  "anywhere",
  "normal",
  "pre",
  "nowrap",
  "pre-wrap",
  "pre-line",
  "break-spaces",
  "auto",
  "avoid",
  "inline",
  "none",
  "block",
  "always",
  "above",
  "below",
  "force-end",
  "allow-end",
  "first",
  "last",
  "none",
  "normal",
  "auto",
  "none",
  "span-all",
  "balance",
  "auto",
  "auto",
  "none",
  "left",
  "right",
  "center",
  "center-right",
  "center-left",
  "unsafe-right",
  "unsafe-left",
  "manual",
  "auto",
  "initial",
  "from-overflowing",
  "thin",
  "auto",
  "stable",
  "auto",
  "x",
  "y",
  "block",
  "inline",
  "both",
  "none",
  "optional",
  "mandatory",
  "proximity",
  "mandatory",
  "proximity",
  "start",
  "end",
  "center",
  "none",
  "always",
  "normal",
  "start",
  "center",
  "end",
  "nearest",
  "mandatory",
  "auto",
  "smooth",
  "none",
  "contain",
  "cover",
  "fill",
  "scale-down",
  "top left",
  "top center",
  "top right",
  "center left",
  "center center",
  "center right",
  "bottom left",
  "bottom center",
  "bottom right",
  "no-repeat",
  "repeat",
  "repeat-x",
  "repeat-y",
  "space",
  "round",
  "scroll",
  "fixed",
  "local",
  "padding-box",
  "border-box",
  "content-box",
  "text",
  "border-box",
  "content-box",
  "padding-box",
  "normal",
  "multiply",
  "screen",
  "overlay",
  "darken",
  "lighten",
  "color-dodge",
  "color-burn",
  "hard-light",
  "soft-light",
  "difference",
  "exclusion",
  "hue",
  "saturation",
  "color",
  "luminosity",
  "from-image",
  "flip",
  "none",
  "crisp-edges",
  "high-quality",
  "pixelated",
  "auto",
  "smooth",
  "low-quality",
  "medium",
  "high-quality",
  "auto",
  "none",
  "view",
  "auto",
  "none",
  "auto",
  "none",
  "auto",
  "all",
  "text",
  "all",
  "auto",
  "contain",
  "auto",
  "none",
  "text",
  "all",
  "contain",
  "normal",
  "embed",
  "bidi-override",
  "isolate",
  "isolate-override",
  "plaintext",
  "ltr",
  "rtl",
]);

const filterFunctions = new Set([
  "blur",
  "brightness",
  "contrast",
  "grayscale",
  "hue-rotate",
  "invert",
  "opacity",
  "saturate",
  "sepia",
  "drop-shadow",
]);
const backdropFilterProps = new Set([
  "bdBlur",
  "bdBrightness",
  "bdContrast",
  "bdGrayscale",
  "bdHueRotate",
  "bdInvert",
  "bdSaturate",
  "bdSepia",
  "bdOpacity",
]);
const filterProps = new Set([
  "blur",
  "brightness",
  "contrast",
  "grayscale",
  "hueRotate",
  "invert",
  "saturate",
  "sepia",
  "dropShadow",
]);

function hasUnit(v) {
  return /(%|px|em|rem|vh|vw|vmin|vmax|ch|ex|fr|deg|rad|grad|turn|ms|s|dpi|dpcm|dppx|svh|svw|dvh|dvw|cqw|cqh|cqi|cqb|cqmin|cqmax)$/.test(
    v,
  );
}

function resolveValue(rawProp, rawVal) {
  if (colorMap[rawVal] !== undefined) return colorMap[rawVal];

  if (keywords.has(rawVal)) return rawVal;

  if (hasUnit(rawVal)) return rawVal;

  const unitless = new Set([
    "opacity",
    "zIndex",
    "flexGrow",
    "flexShrink",
    "order",
    "fontWeight",
    "lineHeight",
    "zoom",
    "columnCount",
    "widows",
    "orphans",
    "tabSize",
    "animationIterationCount",
    "fillOpacity",
    "strokeOpacity",
    "floodOpacity",
    "stopOpacity",
    "strokeMiterlimit",
    "mathDepth",
    "-webkit-line-clamp",
  ]);
  const cssProp = propertyMap[rawProp];
  const firstCss = Array.isArray(cssProp) ? cssProp[0] : cssProp;
  if (/^-?\d+(\.\d+)?$/.test(rawVal)) {
    if (unitless.has(firstCss) || unitless.has(rawProp)) return rawVal;
    return rawVal + "px";
  }

  if (filterProps.has(rawProp)) {
    const fnMap = {
      blur: (v) => `blur(${/^\d/.test(v) ? v + "px" : v})`,
      brightness: (v) => `brightness(${v.endsWith("%") ? v : v})`,
      contrast: (v) => `contrast(${v})`,
      grayscale: (v) => `grayscale(${v})`,
      hueRotate: (v) => `hue-rotate(${hasUnit(v) ? v : v + "deg"})`,
      invert: (v) => `invert(${v})`,
      saturate: (v) => `saturate(${v})`,
      sepia: (v) => `sepia(${v})`,
      dropShadow: (v) => `drop-shadow(${v})`,
    };
    if (fnMap[rawProp]) return fnMap[rawProp](rawVal);
  }
  if (backdropFilterProps.has(rawProp)) {
    const fnMap2 = {
      bdBlur: (v) => `blur(${/^\d/.test(v) ? v + "px" : v})`,
      bdBrightness: (v) => `brightness(${v})`,
      bdContrast: (v) => `contrast(${v})`,
      bdGrayscale: (v) => `grayscale(${v})`,
      bdHueRotate: (v) => `hue-rotate(${hasUnit(v) ? v : v + "deg"})`,
      bdInvert: (v) => `invert(${v})`,
      bdSaturate: (v) => `saturate(${v})`,
      bdSepia: (v) => `sepia(${v})`,
      bdOpacity: (v) => `opacity(${v})`,
    };
    if (fnMap2[rawProp]) return fnMap2[rawProp](rawVal);
  }

  return rawVal;
}

function parseChai(className) {
  if (!className.startsWith("chai-")) return null;
  const body = className.slice(5); /* strip "chai-" */
  const parts = body.split("-");
  if (parts.length < 2) return null;

  /* Walk forward: try longest property key first */
  for (let i = parts.length - 1; i >= 1; i--) {
    const propKey = parts.slice(0, i).join("-");
    const valRaw = parts.slice(i).join("-");
    if (propKey in propertyMap) {
      const cssTarget = propertyMap[propKey];
      const finalVal = resolveValue(propKey, valRaw);
      return { propKey, valRaw, cssTarget, finalVal };
    }
  }
  return null;
}

function applyParsed(el, parsed) {
  if (!parsed) return;
  const { cssTarget, finalVal } = parsed;
  if (Array.isArray(cssTarget)) {
    cssTarget.forEach((p) => {
      try {
        el.style[p] = finalVal;
      } catch (e) {}
    });
  } else {
    try {
      el.style[cssTarget] = finalVal;
    } catch (e) {}
  }
}

function removeParsed(el, parsed) {
  if (!parsed) return;
  const { cssTarget } = parsed;
  if (Array.isArray(cssTarget)) {
    cssTarget.forEach((p) => {
      try {
        el.style[p] = "";
      } catch (e) {}
    });
  } else {
    try {
      el.style[cssTarget] = "";
    } catch (e) {}
  }
}

const preview = document.getElementById("preview-el");
const pgInput = document.getElementById("pg-input");
const pgHint = document.getElementById("pg-hint");
const pgStatus = document.getElementById("pg-status");

let appliedMap = {};

function applyClasses(raw) {
  const classes = raw.trim().split(/\s+/).filter(Boolean);
  const ok = [],
    err = [];

  classes.forEach((cls) => {
    if (!cls.startsWith("chai-")) {
      err.push(cls);
      return;
    }
    const parsed = parseChai(cls);
    if (!parsed) {
      err.push(cls);
      return;
    }
    applyParsed(preview, parsed);
    appliedMap[cls] = parsed;
    ok.push(cls);
  });

  preview.classList.toggle("live", Object.keys(appliedMap).length > 0);
  syncApplied();
  syncHTML();
  syncCounts();

  if (!ok.length && err.length) {
    setStatus("unknown: " + err.join(", "), "err");
  } else if (err.length) {
    setStatus(`applied ${ok.length} · skipped: ${err.join(", ")}`, "err");
  } else {
    setStatus(`applied ${ok.length} class${ok.length !== 1 ? "es" : ""}`, "ok");
  }
}

function removeApplied(cls) {
  const parsed = appliedMap[cls];
  if (!parsed) return;
  removeParsed(preview, parsed);
  delete appliedMap[cls];
  preview.classList.toggle("live", Object.keys(appliedMap).length > 0);
  syncApplied();
  syncHTML();
  syncCounts();
  setStatus("removed " + cls, "info");
}

function clearAll() {
  Object.values(appliedMap).forEach((p) => removeParsed(preview, p));
  preview.removeAttribute("style");
  preview.classList.remove("live");
  appliedMap = {};
  pgInput.value = "";
  syncApplied();
  syncHTML();
  syncCounts();
  document
    .querySelectorAll(".pg-sidebar-item")
    .forEach((i) => i.classList.remove("active"));
  setStatus("cleared", "info");
}

function syncApplied() {
  const panel = document.getElementById("pgtab-applied");
  const empty = document.getElementById("pg-empty");
  panel.querySelectorAll(".style-row").forEach((r) => r.remove());
  const keys = Object.keys(appliedMap);
  empty.style.display = keys.length ? "none" : "block";

  keys.forEach((cls) => {
    const { propKey, cssTarget, finalVal } = appliedMap[cls];
    const propLabel = Array.isArray(cssTarget)
      ? cssTarget.join(", ")
      : cssTarget;
    const row = document.createElement("div");
    row.className = "style-row";
    row.innerHTML = `
      <div class="style-row-left">
        <span class="s-cls">${cls}</span>
        <span class="s-prop">${propLabel}</span>
        <span class="s-val">${finalVal}</span>
      </div>
      <button class="s-del" title="Remove">×</button>`;
    row
      .querySelector(".s-del")
      .addEventListener("click", () => removeApplied(cls));
    panel.appendChild(row);
  });
}

function syncHTML() {
  const out = document.getElementById("html-out");
  const classes = Object.keys(appliedMap).join(" ");
  if (!classes) {
    out.innerHTML = `<span style="color:var(--text3)"><!-- no classes applied yet --></span>`;
    return;
  }
  const lines = classes.match(/.{1,52}/g) || [classes];
  const classStr = lines.join("\n        ");
  out.innerHTML =
    `<span style="color:var(--text2)">&lt;</span>` +
    `<span style="color:var(--blue)">div</span>\n  ` +
    `<span style="color:var(--text3)">class=</span>` +
    `<span style="color:var(--green)">"${classStr}"</span>` +
    `\n<span style="color:var(--text2)">&gt;\n  ...\n&lt;/</span>` +
    `<span style="color:var(--blue)">div</span><span style="color:var(--text2)">&gt;</span>`;
}

function syncCounts() {
  const c = Object.keys(appliedMap).length;
  const p = Object.values(appliedMap).reduce(
    (acc, { cssTarget }) =>
      acc + (Array.isArray(cssTarget) ? cssTarget.length : 1),
    0,
  );
  document.getElementById("pg-class-count").textContent =
    `${c} class${c !== 1 ? "es" : ""}`;
  document.getElementById("pg-prop-count").textContent =
    `${p} prop${p !== 1 ? "s" : ""}`;
}

function setStatus(msg, type) {
  pgStatus.textContent = msg;
  pgStatus.className = "pg-status-" + (type || "info");
}

const refGroups = {
  Spacing: [
    "p",
    "pt",
    "pb",
    "pl",
    "pr",
    "px",
    "py",
    "ps",
    "pe",
    "pi",
    "m",
    "mt",
    "mb",
    "ml",
    "mr",
    "mx",
    "my",
    "ms",
    "me",
    "mi",
    "gap",
    "gapX",
    "gapY",
  ],
  Sizing: [
    "w",
    "h",
    "minW",
    "maxW",
    "minH",
    "maxH",
    "size",
    "aspect",
    "aspectRatio",
  ],
  Colors: [
    "bg",
    "text",
    "fill",
    "stroke",
    "caretColor",
    "accentColor",
    "outlineColor",
  ],
  Background: [
    "bgImage",
    "bgSize",
    "bgPos",
    "bgRepeat",
    "bgAttachment",
    "bgClip",
    "bgBlend",
    "gradient",
  ],
  Typography: [
    "font",
    "fontSize",
    "fontWeight",
    "fontStyle",
    "lineHeight",
    "letterSpacing",
    "wordSpacing",
    "textAlign",
    "textTransform",
    "textDecor",
    "textOverflow",
    "textWrap",
    "wordBreak",
    "whiteSpace",
    "lineClamp",
  ],
  Borders: [
    "border",
    "borderW",
    "borderStyle",
    "borderColor",
    "borderT",
    "borderB",
    "borderL",
    "borderR",
    "borderX",
    "borderY",
    "borderCollapse",
  ],
  Radius: [
    "rounded",
    "roundedTL",
    "roundedTR",
    "roundedBL",
    "roundedBR",
    "roundedT",
    "roundedB",
    "roundedL",
    "roundedR",
  ],
  Outline: ["outline", "outlineW", "outlineStyle", "outlineOffset"],
  Flexbox: [
    "flex",
    "flexDir",
    "flexWrap",
    "flexGrow",
    "flexShrink",
    "flexBasis",
    "alignItems",
    "alignSelf",
    "alignContent",
    "justifyContent",
    "justifyItems",
    "justifySelf",
    "placeItems",
    "order",
  ],
  Grid: [
    "grid",
    "gridCols",
    "gridRows",
    "gridAreas",
    "gridAutoFlow",
    "gridAutoCols",
    "gridAutoRows",
    "gridColSpan",
    "gridRowSpan",
    "cols",
    "rows",
  ],
  Position: [
    "pos",
    "top",
    "bottom",
    "left",
    "right",
    "inset",
    "insetX",
    "insetY",
    "z",
    "zIndex",
  ],
  Display: [
    "display",
    "d",
    "visibility",
    "opacity",
    "overflow",
    "overflowX",
    "overflowY",
    "objectFit",
    "objectPos",
    "cursor",
    "userSelect",
    "pointerEvents",
    "resize",
    "isolation",
    "mixBlend",
  ],
  Shadow: ["shadow", "boxShadow", "insetShadow", "dropShadow"],
  Transform: [
    "transform",
    "transformOrigin",
    "translate",
    "rotate",
    "scale",
    "perspective",
    "backfaceVisibility",
  ],
  Transition: ["transition", "transitionProp", "duration", "delay", "ease"],
  Animation: [
    "animation",
    "animName",
    "animDuration",
    "animTiming",
    "animDelay",
    "animIter",
    "animDir",
    "animFill",
    "animPlay",
    "willChange",
  ],
  Filter: [
    "filter",
    "backdropFilter",
    "blur",
    "brightness",
    "contrast",
    "grayscale",
    "hueRotate",
    "invert",
    "saturate",
    "sepia",
  ],
  Scroll: [
    "scrollBehavior",
    "scrollMargin",
    "scrollPadding",
    "scrollSnapType",
    "scrollSnapAlign",
    "scrollbarWidth",
    "overscroll",
  ],
  Columns: ["columns", "colCount", "colWidth", "colFill", "colRule"],
  SVG: [
    "fill",
    "stroke",
    "fillOpacity",
    "fillRule",
    "strokeWidth",
    "strokeOpacity",
    "strokeLinecap",
    "strokeLinejoin",
    "strokeDasharray",
  ],
  Misc: [
    "float",
    "breakBefore",
    "breakAfter",
    "breakInside",
    "counterReset",
    "counterIncrement",
    "contain",
    "colorScheme",
    "viewTransitionName",
    "zoom",
  ],
};

function renderRef(q = "") {
  const list = document.getElementById("ref-list");
  list.innerHTML = "";
  const query = q.toLowerCase().trim();

  Object.entries(refGroups).forEach(([groupName, keys]) => {
    const filtered = query
      ? keys.filter(
          (k) =>
            k.toLowerCase().includes(query) ||
            (propertyMap[k] &&
              String(propertyMap[k]).toLowerCase().includes(query)),
        )
      : keys;
    if (!filtered.length) return;

    const g = document.createElement("div");
    g.className = "ref-group";
    g.innerHTML = `<div class="ref-group-name">${groupName}</div>`;

    filtered.forEach((k) => {
      if (!(k in propertyMap)) return;
      const chip = document.createElement("span");
      chip.className = "ref-chip";
      chip.textContent = `chai-${k}-`;
      const cssProp = propertyMap[k];
      chip.title = Array.isArray(cssProp) ? cssProp.join(", ") : cssProp;
      chip.addEventListener("click", () => {
        pgInput.value = (pgInput.value + ` chai-${k}-`).trim();
        pgInput.focus();
        pgInput.setSelectionRange(pgInput.value.length, pgInput.value.length);
      });
      g.appendChild(chip);
    });
    list.appendChild(g);
  });
}

renderRef();
document
  .getElementById("ref-input")
  .addEventListener("input", (e) => renderRef(e.target.value));

document.querySelectorAll(".pg-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".pg-tab")
      .forEach((b) => b.classList.remove("active"));
    document
      .querySelectorAll(".pg-tab-content")
      .forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("pgtab-" + btn.dataset.tab).classList.add("active");
  });
});

document.querySelectorAll(".pg-sidebar-item").forEach((item) => {
  item.addEventListener("click", () => {
    const cls = item.dataset.cls;
    pgInput.value = cls;
    applyClasses(cls);
    document
      .querySelectorAll(".pg-sidebar-item")
      .forEach((i) => i.classList.remove("active"));
    item.classList.add("active");
  });
});

document.getElementById("pg-apply").addEventListener("click", () => {
  if (pgInput.value.trim()) applyClasses(pgInput.value);
});

document.getElementById("pg-clear").addEventListener("click", clearAll);

pgInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    applyClasses(pgInput.value);
  }
});

pgInput.addEventListener("input", () => {
  pgHint.textContent = pgInput.value.trim()
    ? "press Enter or click Apply"
    : "type chai- classes above · press Enter to apply";
});

const html = document.documentElement;
document.getElementById("theme-toggle").addEventListener("click", () => {
  const dark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", dark ? "light" : "dark");
  document.getElementById("icon-moon").style.display = dark ? "" : "none";
  document.getElementById("icon-sun").style.display = dark ? "none" : "";
});

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg || "Copied!";
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1600);
}

document.querySelectorAll(".copy-btn[data-copy-id]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const el = document.getElementById(btn.dataset.copyId);
    if (!el) return;
    navigator.clipboard.writeText(el.innerText).then(() => {
      btn.textContent = "✓ Copied";
      btn.classList.add("copied");
      showToast();
      setTimeout(() => {
        btn.classList.remove("copied");
        btn.innerHTML = `<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M4 1.5H3a2 2 0 00-2 2V14a2 2 0 002 2h10a2 2 0 002-2V3.5a2 2 0 00-2-2h-1v1h1a1 1 0 011 1V14a1 1 0 01-1 1H3a1 1 0 01-1-1V3.5a1 1 0 011-1h1v-1z"/><path d="M9.5 1a.5.5 0 01.5.5v1a.5.5 0 01-.5.5h-3a.5.5 0 01-.5-.5v-1a.5.5 0 01.5-.5h3z"/></svg> Copy`;
      }, 1600);
    });
  });
});

document.getElementById("nav-copy-btn").addEventListener("click", function () {
  navigator.clipboard
    .writeText("npm install chai-css")
    .then(() => showToast("Copied install command!"));
});

const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

syncApplied();
syncHTML();
setStatus("ready", "info");
