import { createRegistry } from "../core/registry.js";
import {
  registerBackgroundColor,
  registerBackgroundImage,
  registerBackgroundProperties,
  registerGradientStops,
  registerSvg,
} from "./backgrounds.js";
import {
  registerBorderColor,
  registerBorderRadius,
  registerBorderStyle,
  registerBorderWidth,
  registerOutline,
  registerRing,
} from "./borders.js";
import { registerFilters, registerOpacity, registerShadow } from "./effects.js";
import { registerFlex, registerGrid, registerSelfAlignment } from "./flexbox.js";
import { registerInteractivity } from "./interactivity.js";
import {
  registerAccessibility,
  registerColumns,
  registerContainer,
  registerDisplay,
  registerGridPlacement,
  registerInset,
  registerObject,
  registerOverflow,
} from "./layout.js";
import { registerSizing } from "./sizing.js";
import { registerGap, registerMargin, registerPadding } from "./spacing.js";
import { registerAnimation, registerTransforms, registerTransitions } from "./transforms.js";
import {
  registerFont,
  registerTextAlign,
  registerTextColor,
  registerTextLayout,
  registerTextShadow,
} from "./typography.js";

const sequence = [
  registerContainer,
  registerAccessibility,
  registerInset,
  registerGridPlacement,
  registerMargin,
  registerDisplay,
  registerSizing,
  registerFlex,
  registerTransforms,
  registerAnimation,
  registerInteractivity,
  registerColumns,
  registerGrid,
  registerGap,
  registerSelfAlignment,
  registerOverflow,
  registerTextLayout,
  registerBorderRadius,
  registerBorderWidth,
  registerBorderStyle,
  registerBorderColor,
  registerBackgroundColor,
  registerBackgroundImage,
  registerGradientStops,
  registerBackgroundProperties,
  registerSvg,
  registerObject,
  registerPadding,
  registerTextAlign,
  registerFont,
  registerTextColor,
  registerOpacity,
  registerShadow,
  registerTextShadow,
  registerOutline,
  registerRing,
  registerFilters,
  registerTransitions,
];

export function createUtilities(plugins = []) {
  const registry = createRegistry();
  for (const register of sequence) register(registry);
  for (const plugin of plugins) plugin(registry);
  return registry;
}
