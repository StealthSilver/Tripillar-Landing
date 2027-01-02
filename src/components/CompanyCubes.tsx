"use client";

import { about, companies } from "@/lib/site";
import { Cube } from "./Block";
import { useLift } from "./useLift";

/**
 * Which subject colour each cube takes. Shuffled so that cubes touching each other look clearly different
 * in all three layouts: rows of 10, 13 and 19.
 */
const order = [
  10, 12, 2, 16, 6, 18, 11, 4, 2, 16, 17, 13, 1, 5, 14, 15, 0, 5, 8, 1, 8, 15, 0, 7, 3, 9, 12, 13, 7, 18, 7, 4, 6, 18, 6, 10, 11, 10, 11, 4, 17, 16, 17,
  14, 15, 0, 9, 3, 14, 5, 8, 9, 3, 2, 12, 1, 13,
];

/** One cube for each company, which stay unnamed. */
export function CompanyCubes() {
  const [box, handlers] = useLift(1.5);
  return (
    <div
      ref={box}
      aria-hidden
      {...handlers}
      className="relative mt-9 flex max-w-[17.5rem] flex-wrap justify-center gap-1.5 sm:max-w-[30rem] sm:gap-2 lg:mt-11 lg:max-w-[56rem] lg:gap-2.5"
    >
      {Array.from({ length: companies }, (_, i) => (
        <span key={i} className="company-cube size-5.5 sm:size-7 lg:size-9">
          <Cube color={about.subjects[order[i % order.length] % about.subjects.length].color} className="size-full" />
        </span>
      ))}
    </div>
  );
}
