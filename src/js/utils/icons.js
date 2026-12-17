const common = 'viewBox="0 0 48 48" aria-hidden="true" focusable="false"';

const icons = {
  turmeric: `<svg ${common}><path d="M24 6c8 6 12 13 12 21a12 12 0 0 1-24 0c0-8 4-15 12-21Z"/><path d="M17 26c4-1 7-4 7-9m7 9c-4-1-7-4-7-9"/></svg>`,
  topor: `<svg ${common}><path d="M16 40h16l-2-22-6-11-6 11-2 22Z"/><path d="M17 25h14M15 40h18M20 17h8M24 7v33"/></svg>`,
  feast: `<svg ${common}><path d="M8 27h32M12 27a12 12 0 0 1 24 0M18 14c0-3 3-4 2-7m8 7c0-3 3-4 2-7M10 34h28"/></svg>`,
  calendar: `<svg ${common}><rect x="8" y="11" width="32" height="29" rx="4"/><path d="M15 6v10M33 6v10M8 20h32M15 27h6M27 27h6M15 34h6"/></svg>`,
  map: `<svg ${common}><path d="M24 43S10 30 10 19a14 14 0 1 1 28 0c0 11-14 24-14 24Z"/><circle cx="24" cy="19" r="5"/></svg>`,
  phone: `<svg ${common}><path d="M15 7 9 11c1 15 13 27 28 28l4-6-9-6-4 5c-6-3-10-7-13-13l5-4-5-8Z"/></svg>`,
  music: `<svg ${common}><path d="M18 35V13l20-5v22M18 19l20-5"/><circle cx="12" cy="35" r="6"/><circle cx="32" cy="30" r="6"/></svg>`,
  mute: `<svg ${common}><path d="M18 35V13l20-5v22M18 19l20-5"/><circle cx="12" cy="35" r="6"/><path d="m29 25 12 12m0-12L29 37"/></svg>`,
  arrow: `<svg ${common}><path d="M8 24h31M29 13l11 11-11 11"/></svg>`,
  copy: `<svg ${common}><rect x="15" y="15" width="25" height="25" rx="4"/><path d="M33 15V8H8v25h7"/></svg>`,
  download: `<svg ${common}><path d="M24 6v25m-9-9 9 9 9-9M8 39h32"/></svg>`,
  share: `<svg ${common}><circle cx="12" cy="24" r="5"/><circle cx="36" cy="11" r="5"/><circle cx="36" cy="37" r="5"/><path d="m16 21 16-8m-16 14 16 8"/></svg>`,
  heart: `<svg ${common}><path d="M24 41S7 31 7 18c0-9 12-13 17-5 5-8 17-4 17 5 0 13-17 23-17 23Z"/></svg>`,
  close: `<svg ${common}><path d="m10 10 28 28M38 10 10 38"/></svg>`,
  chevron: `<svg ${common}><path d="m17 8 16 16-16 16"/></svg>`,
  sun: `<svg ${common}><circle cx="24" cy="24" r="8"/><path d="M24 4v7m0 26v7M4 24h7m26 0h7M10 10l5 5m18 18 5 5m0-28-5 5M15 33l-5 5"/></svg>`,
  moon: `<svg ${common}><path d="M38 31A17 17 0 0 1 17 10a17 17 0 1 0 21 21Z"/></svg>`,
};

export function icon(name) {
  return icons[name] ?? icons.heart;
}
