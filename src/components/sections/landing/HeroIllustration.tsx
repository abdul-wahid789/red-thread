/**
 * The red tube from needle hub to blood bag — the literal brand thread.
 * Drawn once on load with a CSS stroke-dash animation (see globals.css);
 * `pathLength={1}` lets the dash equal the whole path without measuring it.
 */
const TUBE_PATH =
  "M312 270C374 270 396 148 474 126C528 110 574 152 582 236";

const inkStroke = "fill-none stroke-ink";
const paperInk = "fill-paper stroke-ink";
const softInk = "fill-slate-100 stroke-ink";

/**
 * Clinic-poster line illustration: a rolled-up sleeve and forearm resting on a
 * surface, a hand squeezing a ball, and a blood bag on a stand — joined by the
 * red tube. Flat ink lines only; no fills other than paper and one slate tone.
 */
export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 640 460"
      fill="none"
      role="img"
      aria-label="Line drawing of a rolled-up sleeve and hand squeezing a ball, with a blood bag on a stand linked by a red tube."
      className="h-auto w-full"
    >
      {/* IV stand */}
      <path
        className={inkStroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M628 424V26M628 28C628 13 616 9 604 11C594 13 582 21 582 34V44"
      />

      {/* Blood bag */}
      <rect
        x="574"
        y="44"
        width="16"
        height="16"
        rx="5"
        className={paperInk}
        strokeWidth="3"
      />
      <rect
        x="547"
        y="60"
        width="70"
        height="160"
        rx="18"
        className={paperInk}
        strokeWidth="3"
      />
      <rect
        x="559"
        y="84"
        width="46"
        height="106"
        rx="12"
        className={softInk}
        strokeWidth="2.5"
      />
      <rect
        x="568"
        y="104"
        width="28"
        height="38"
        rx="4"
        className={paperInk}
        strokeWidth="2.5"
      />
      <path
        className={inkStroke}
        strokeWidth="2"
        strokeLinecap="round"
        d="M574 115H590M574 124H590M574 133H584"
      />
      <rect
        x="574"
        y="220"
        width="16"
        height="16"
        rx="4"
        className={paperInk}
        strokeWidth="3"
      />

      {/* Sleeve, forearm, and the rolled cuff over the seam */}
      <path
        className={softInk}
        strokeWidth="3"
        strokeLinejoin="round"
        d="M-24 252L102 236C124 233 142 244 148 264L152 336C154 354 142 368 122 372L-24 386Z"
      />
      <path
        className={paperInk}
        strokeWidth="3"
        strokeLinejoin="round"
        d="M110 268C224 254 342 260 440 278L440 329C342 337 228 342 110 346Z"
      />
      <path
        className={softInk}
        strokeWidth="3"
        strokeLinejoin="round"
        d="M104 235C126 234 144 247 148 267L152 333C154 351 142 365 122 369L100 371C112 334 114 270 104 235Z"
      />
      <path
        className={inkStroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        d="M126 241C138 272 138 330 128 364"
      />
      <path
        className={inkStroke}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.25"
        d="M116 242C126 276 126 330 118 362"
      />

      {/* Plaster and needle hub */}
      <rect
        x="238"
        y="258"
        width="52"
        height="22"
        rx="6"
        transform="rotate(-4 264 269)"
        className="fill-surface stroke-ink"
        strokeWidth="2.5"
      />
      <rect
        x="292"
        y="263"
        width="20"
        height="13"
        rx="4"
        transform="rotate(-4 302 269.5)"
        className={paperInk}
        strokeWidth="2.5"
      />

      {/* Squeeze ball and hand */}
      <circle cx="550" cy="308" r="33" className={paperInk} strokeWidth="3" />
      <path
        className={paperInk}
        strokeWidth="3"
        strokeLinejoin="round"
        d="M440 278C462 268 488 265 506 273C518 279 524 292 520 304C516 318 504 330 488 334C470 338 452 334 440 329Z"
      />
      <path
        className={paperInk}
        strokeWidth="3"
        strokeLinejoin="round"
        d="M500 278C516 272 536 274 549 282C555 287 552 295 543 297C528 299 512 297 500 293Z"
      />
      <path
        className={paperInk}
        strokeWidth="3"
        strokeLinejoin="round"
        d="M500 294C518 289 541 291 552 299C557 305 553 313 543 315C527 317 511 314 500 309Z"
      />
      <path
        className={paperInk}
        strokeWidth="3"
        strokeLinejoin="round"
        d="M500 310C516 306 536 308 547 316C551 322 546 329 536 331C522 333 509 329 500 325Z"
      />
      <path
        className={inkStroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        d="M470 272C482 267 494 269 500 276"
      />

      {/* Red tube — draws once on load, then stays put */}
      <path
        d={TUBE_PATH}
        pathLength={1}
        className="landing-draw fill-none stroke-thread"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Ground hairline */}
      <path className="stroke-line" strokeWidth="1.5" d="M0 424H640" />
    </svg>
  );
}
