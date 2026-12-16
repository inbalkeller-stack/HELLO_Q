/**
 * Text whose words rise from the ground one after another when the page loads.
 * Each word sits in a clipped box and slides up into view. `lines` are rendered with
 * line breaks between them; `start` is the delay (ms) before the first word, `step` the gap
 * between words. No hover effect.
 */
export function RiseText({ lines, start = 0, step = 90 }: { lines: readonly string[]; start?: number; step?: number }) {
  let i = 0;
  return (
    <>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(" ").filter(Boolean).map((word, wi) => {
            const delay = start + step * i++;
            return (
              <span key={wi}>
                <span className="q-rise-word">
                  <span style={{ animationDelay: `${delay}ms` }}>{word}</span>
                </span>{" "}
              </span>
            );
          })}
        </span>
      ))}
    </>
  );
}

