type Logo = { file: string; name: string; w: number; h: number };

/** The two logo rows from Figma (Frame 126 and Frame 127), at their design sizes and gaps. */
export const logoRows: { gap: number; logos: Logo[] }[] = [
  {
    gap: 54,
    logos: [
      { file: "berliner-philharmoniker", name: "Berliner Philharmoniker", w: 281, h: 97 },
      { file: "ny-phil", name: "New York Philharmonic", w: 157, h: 98 },
      { file: "cleveland-orchestra", name: "The Cleveland Orchestra", w: 97, h: 97 },
      { file: "la-phil", name: "LA Phil", w: 101, h: 101 },
    ],
  },
  {
    gap: 132,
    logos: [
      { file: "israel-philharmonic", name: "Israel Philharmonic Orchestra", w: 101, h: 101 },
      { file: "royal-philharmonic", name: "Royal Philharmonic Orchestra", w: 186, h: 97 },
      { file: "concertgebouw", name: "Royal Concertgebouw Orchestra", w: 97, h: 97 },
    ],
  },
];
