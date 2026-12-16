// The hand-off into the app: a band of glass crosses the screen, the auth page
// leaning under it, and what it leaves behind is the app. Tuned loud on purpose,
// because it runs once on the way in and never on a screen the person works in.
//
// The glass engine is about 170 kB, so it is fetched when the person signs in,
// not with the app.
export async function glassHandOff(el: Element | null, go: () => void) {
  const box = el?.getBoundingClientRect();
  const at = box
    ? { x: box.left + box.width / 2, y: box.top + box.height / 2 }
    : { x: window.innerWidth / 2, y: window.innerHeight / 2 };

  try {
    const { sweepPage } = await import("../liquid-glass/glass-sweep");
    const played = sweepPage({
      at,
      keep: el ?? undefined,
      from: "center",
      colors: ["#2a0306", "#a5151f", "#ff5a4f", "#ffd9d2"],
      tune: {
        line: 46,
        strike: 2.6,
        swell: 0.55,
        wake: 780,
        hold: 1.6,
        run: 1900,
        release: 1400,
        brightness: 2.1,
        dim: 2.0,
      },
      work: Promise.resolve(),
      change: go,
    });
    // No WebGL, reduced motion or a hidden tab: the app still opens, without the band.
    if (!played) {
      console.info("[glass-handoff] sweep did not play");
      go();
    }
  } catch (error) {
    console.info("[glass-handoff] sweep failed to load", error);
    go();
  }
}
