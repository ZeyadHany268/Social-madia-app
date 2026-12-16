// Stub: beUI components take a labels override for translation. The app passes
// English strings directly, so this resolves the override, fills {placeholders}
// and falls back to the built-in copy.
export function useMessages<T extends Record<string, string>>(
  _name: string,
  defaults: T,
  labels?: Partial<T>,
) {
  return (key: keyof T, values?: Record<string, string | number>): string => {
    let out = (labels?.[key] ?? defaults[key]) as string;
    if (values) {
      for (const [name, value] of Object.entries(values)) {
        out = out.replace(new RegExp(`\\{${name}\\}`, "g"), String(value));
      }
    }
    return out;
  };
}
