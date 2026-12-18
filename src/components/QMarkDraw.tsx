/**
 * The Q mark (Figma "Frame 122", 65:2617), drawn on page load: the stroke of the square
 * builds from the top-right corner across the top, down the left side and along the bottom
 * (like the nav button frames), then the right side comes down, then the tail sweeps in.
 * `start` is the delay in ms. Timing constants are exported so the text next to it can follow.
 */
export const qMarkTiming = { frame: 700, side: 260, tail: 380 } as const;
export const qMarkEnd = (start = 0) => start + qMarkTiming.frame + qMarkTiming.side + qMarkTiming.tail;

export function QMarkDraw({ start = 0, className = "", style, reveal }: { start?: number; className?: string; style?: React.CSSProperties; reveal?: string }) {
  const { frame, side, tail } = qMarkTiming;
  return (
    <svg
      viewBox="0 0 81 87"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Q"
      className={className}
      data-reveal={reveal}
      style={style}
    >
      {/* square: top-right → top → left side → bottom */}
      <path
        className="q-stroke-draw"
        pathLength={1}
        d="M63.7463 19.5422V17.3708H18.2871V65.6754H43.0488"
        stroke="white"
        strokeWidth={7.8}
        strokeMiterlimit={10}
        style={{ "--d": `${start}ms`, "--dur": `${frame}ms` } as React.CSSProperties}
      />
      {/* right side, top → down */}
      <path
        className="q-stroke-draw"
        pathLength={1}
        d="M63.7461 19.5422V62.5557"
        stroke="white"
        strokeWidth={7.8}
        strokeMiterlimit={10}
        style={{ "--d": `${start + frame}ms`, "--dur": `${side}ms` } as React.CSSProperties}
      />
      {/* the tail sweeps in from left to right */}
      <path
        className="q-wipe-x"
        d="M70.0217 75.9346C69.4273 76.4662 68.6642 76.9872 67.7326 77.4935C66.803 77.9998 65.865 78.1812 64.9227 78.0336C63.7023 77.8416 62.6989 77.0885 61.9127 75.7721C61.1243 74.4537 60.4182 72.8103 59.79 70.8379C59.1618 68.8633 58.5084 66.7749 57.8318 64.5662C57.1551 62.3596 56.3078 60.2352 55.2939 58.2016C54.2757 56.168 53.0005 54.4339 51.4659 52.9994C49.9293 51.5649 47.9689 50.6621 45.587 50.2887C43.7595 50.0018 42.187 50.1537 40.8759 50.7443C39.5626 51.335 38.3337 52.1936 37.1934 53.3201L39.1389 55.5837C39.7334 55.052 40.4964 54.5331 41.4281 54.0247C42.3577 53.5184 43.2957 53.337 44.2379 53.4846C45.4563 53.6766 46.4597 54.4297 47.248 55.7461C48.0343 57.0625 48.7425 58.7079 49.3707 60.6804C49.9988 62.6528 50.6523 64.7455 51.3289 66.9521C52.0055 69.1587 52.8508 71.2809 53.8689 73.3166C54.8828 75.3502 56.1602 77.0843 57.6969 78.5188C59.2314 79.9512 61.1918 80.8562 63.5737 81.2296C65.4012 81.5165 66.9716 81.3646 68.2869 80.7739C69.598 80.1832 70.8248 79.3246 71.9673 78.1981L70.0217 75.9325V75.9346Z"
        fill="white"
        style={{ "--d": `${start + frame + side}ms`, "--dur": `${tail}ms` } as React.CSSProperties}
      />
    </svg>
  );
}

/**
 * The same Q mark, whole (square, right side and the curved tail as one piece), for places where
 * it rises from the ground like the words around it instead of drawing itself.
 */
export function QMarkStatic({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 81 87" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden className={className} style={style}>
      <path d="M63.7463 19.5422V17.3708H18.2871V65.6754H43.0488" stroke="white" strokeWidth={7.8} strokeMiterlimit={10} />
      <path d="M63.7461 19.5422V62.5557" stroke="white" strokeWidth={7.8} strokeMiterlimit={10} />
      <path
        d="M70.0217 75.9346C69.4273 76.4662 68.6642 76.9872 67.7326 77.4935C66.803 77.9998 65.865 78.1812 64.9227 78.0336C63.7023 77.8416 62.6989 77.0885 61.9127 75.7721C61.1243 74.4537 60.4182 72.8103 59.79 70.8379C59.1618 68.8633 58.5084 66.7749 57.8318 64.5662C57.1551 62.3596 56.3078 60.2352 55.2939 58.2016C54.2757 56.168 53.0005 54.4339 51.4659 52.9994C49.9293 51.5649 47.9689 50.6621 45.587 50.2887C43.7595 50.0018 42.187 50.1537 40.8759 50.7443C39.5626 51.335 38.3337 52.1936 37.1934 53.3201L39.1389 55.5837C39.7334 55.052 40.4964 54.5331 41.4281 54.0247C42.3577 53.5184 43.2957 53.337 44.2379 53.4846C45.4563 53.6766 46.4597 54.4297 47.248 55.7461C48.0343 57.0625 48.7425 58.7079 49.3707 60.6804C49.9988 62.6528 50.6523 64.7455 51.3289 66.9521C52.0055 69.1587 52.8508 71.2809 53.8689 73.3166C54.8828 75.3502 56.1602 77.0843 57.6969 78.5188C59.2314 79.9512 61.1918 80.8562 63.5737 81.2296C65.4012 81.5165 66.9716 81.3646 68.2869 80.7739C69.598 80.1832 70.8248 79.3246 71.9673 78.1981L70.0217 75.9325V75.9346Z"
        fill="white"
      />
    </svg>
  );
}
