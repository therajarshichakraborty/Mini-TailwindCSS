export class UtilityResult {
  constructor({ decls = null, rules = [], uses = [], globals = [] } = {}) {
    this.decls = decls;
    this.rules = rules;
    this.uses = uses;
    this.globals = globals;
  }
}

export const result = (options) => new UtilityResult(options);

export function createRegistry() {
  const statics = new Map();
  const functionals = new Map();
  let order = 0;

  const api = {
    static(name, decls, options = {}) {
      statics.set(name, { decls, order: order++, ...options });
    },

    statics(prefix, property, map, options = {}) {
      for (const [key, value] of Object.entries(map)) {
        const name = prefix ? (key === "DEFAULT" ? prefix : `${prefix}-${key}`) : key;
        api.static(name, typeof property === "function" ? property(value, key) : { [property]: value }, options);
      }
    },

    functional(root, handler, options = {}) {
      const list = functionals.get(root) ?? [];
      list.push({
        handler,
        order: order++,
        negative: options.negative ?? false,
        bare: options.bare ?? false,
        modifiers: options.modifiers ?? false,
        suggest: options.suggest ?? null,
        group: options.group ?? null,
      });
      functionals.set(root, list);
    },

    getStatic(name) {
      return statics.get(name);
    },

    getFunctional(root) {
      return functionals.get(root);
    },

    hasRoot(root) {
      return functionals.has(root);
    },

    get size() {
      return order;
    },

    classList(theme, context) {
      const names = new Set(statics.keys());
      for (const [root, entries] of functionals) {
        for (const entry of entries) {
          if (entry.bare) names.add(root);
          const values = typeof entry.suggest === "function" ? entry.suggest(theme, context) : entry.suggest;
          for (const value of values ?? []) {
            names.add(value === "DEFAULT" ? root : `${root}-${value}`);
          }
        }
      }
      return [...names];
    },
  };

  return api;
}
