// A tiny channel between the form fields and the aurora scene, so a keystroke
// can light the sky without re-rendering the scene or prop-drilling through
// every input.
export type AuroraTone = "name" | "email" | "password" | "error" | "focus" | "blur";

// Where in the curtain each tone lands, so the light sits under the field the
// person is actually in.
const ANCHOR: Record<AuroraTone, number> = {
  name: 0.28,
  email: 0.44,
  password: 0.66,
  error: 0.5,
  focus: 0.5,
  blur: 0.5,
};

type Listener = (event: { tone: AuroraTone; x: number }) => void;
const listeners = new Set<Listener>();

export const aurora = {
  emit(tone: AuroraTone) {
    const event = { tone, x: ANCHOR[tone] };
    listeners.forEach((listener) => listener(event));
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
