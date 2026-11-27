export function preflight(theme) {
  const sans = theme.fontFamily?.sans ?? "ui-sans-serif, system-ui, sans-serif";
  const mono = theme.fontFamily?.mono ?? "ui-monospace, monospace";
  const border = theme.colors?.gray?.[200] ?? "#e5e7eb";
  const placeholder = theme.colors?.gray?.[400] ?? "#9ca3af";
  const join = (value) => (Array.isArray(value) ? value.join(", ") : value);

  return `*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:${border}}
::before,::after{--mt-content:''}
html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:${join(sans)};font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}
body{margin:0;line-height:inherit}
hr{height:0;color:inherit;border-top-width:1px}
abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}
h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}
a{color:inherit;text-decoration:inherit}
b,strong{font-weight:bolder}
code,kbd,samp,pre{font-family:${join(mono)};font-feature-settings:normal;font-variation-settings:normal;font-size:1em}
small{font-size:80%}
sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}
sub{bottom:-0.25em}
sup{top:-0.5em}
table{text-indent:0;border-color:inherit;border-collapse:collapse}
button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}
button,select{text-transform:none}
button,input:where([type='button']),input:where([type='reset']),input:where([type='submit']){-webkit-appearance:button;background-color:transparent;background-image:none}
:-moz-focusring{outline:auto}
:-moz-ui-invalid{box-shadow:none}
progress{vertical-align:baseline}
::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}
[type='search']{-webkit-appearance:textfield;outline-offset:-2px}
::-webkit-search-decoration{-webkit-appearance:none}
::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}
summary{display:list-item}
blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}
fieldset{margin:0;padding:0}
legend{padding:0}
ol,ul,menu{list-style:none;margin:0;padding:0}
dialog{padding:0}
textarea{resize:vertical}
input::placeholder,textarea::placeholder{opacity:1;color:${placeholder}}
button,[role="button"]{cursor:pointer}
:disabled{cursor:default}
img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}
img,video{max-width:100%;height:auto}
[hidden]:where(:not([hidden="until-found"])){display:none}`;
}

export const baseVariables = {
  transform: {
    "--mt-translate-x": "0",
    "--mt-translate-y": "0",
    "--mt-rotate": "0",
    "--mt-skew-x": "0",
    "--mt-skew-y": "0",
    "--mt-scale-x": "1",
    "--mt-scale-y": "1",
  },
  shadow: {
    "--mt-ring-inset": " ",
    "--mt-ring-offset-width": "0px",
    "--mt-ring-offset-color": "#fff",
    "--mt-ring-color": "rgb(59 130 246 / 0.5)",
    "--mt-ring-offset-shadow": "0 0 #0000",
    "--mt-ring-shadow": "0 0 #0000",
    "--mt-shadow": "0 0 #0000",
    "--mt-shadow-colored": "0 0 #0000",
  },
  filter: {
    "--mt-blur": " ",
    "--mt-brightness": " ",
    "--mt-contrast": " ",
    "--mt-grayscale": " ",
    "--mt-hue-rotate": " ",
    "--mt-invert": " ",
    "--mt-saturate": " ",
    "--mt-sepia": " ",
    "--mt-drop-shadow": " ",
  },
  backdrop: {
    "--mt-backdrop-blur": " ",
    "--mt-backdrop-brightness": " ",
    "--mt-backdrop-contrast": " ",
    "--mt-backdrop-grayscale": " ",
    "--mt-backdrop-hue-rotate": " ",
    "--mt-backdrop-invert": " ",
    "--mt-backdrop-opacity": " ",
    "--mt-backdrop-saturate": " ",
    "--mt-backdrop-sepia": " ",
  },
  gradient: {
    "--mt-gradient-from-position": " ",
    "--mt-gradient-via-position": " ",
    "--mt-gradient-to-position": " ",
  },
  numeric: {
    "--mt-ordinal": " ",
    "--mt-slashed-zero": " ",
    "--mt-numeric-figure": " ",
    "--mt-numeric-spacing": " ",
    "--mt-numeric-fraction": " ",
  },
  snap: {
    "--mt-scroll-snap-strictness": "proximity",
  },
};
