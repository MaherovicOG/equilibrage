export function sum(arr) {
  return arr.reduce((a, b) => a + b, 0);
}

// Water-fill: add `budget` (non-negative int) across `values` so they end as level
// as possible. Additions are always >= 0 and sum to exactly `budget`.
export function waterFill(values, budget) {
  const n = values.length;
  if (n === 0) return [];
  const idx = values.map((v, i) => i).sort((a, b) => values[a] - values[b]);
  const levels = idx.map((i) => values[i]);
  let remaining = Math.max(0, Math.round(budget));
  let i = 0;

  while (i < n && remaining > 0) {
    let j = i;
    while (j + 1 < n && levels[j + 1] === levels[i]) j++;
    const groupSize = j - i + 1;

    if (j + 1 < n) {
      const gap = levels[j + 1] - levels[i];
      const cost = gap * groupSize;
      if (remaining >= cost) {
        remaining -= cost;
        for (let k = i; k <= j; k++) levels[k] = levels[j + 1];
      } else {
        const per = Math.floor(remaining / groupSize);
        let extra = remaining % groupSize;
        for (let k = i; k <= j; k++) {
          levels[k] += per;
          if (extra > 0) {
            levels[k] += 1;
            extra--;
          }
        }
        remaining = 0;
      }
    } else {
      const per = Math.floor(remaining / groupSize);
      let extra = remaining % groupSize;
      for (let k = i; k < n; k++) {
        levels[k] += per;
        if (extra > 0) {
          levels[k] += 1;
          extra--;
        }
      }
      remaining = 0;
    }
  }

  const additions = new Array(n);
  for (let pos = 0; pos < n; pos++) {
    additions[idx[pos]] = levels[pos] - values[idx[pos]];
  }
  return additions;
}

export const INITIAL_GROUPS = [
  {
    key: "g1",
    label: "Groupe 1",
    className: "g1",
    start: 70,
    values: [495, 498, 500, 502, 496, 505, 509, 492, 486, 483, 495, 488, 492, 497, 485],
  },
  {
    key: "g2",
    label: "Groupe 2",
    className: "g2",
    start: 85,
    values: [504, 481, 501, 498, 503, 494, 516, 479],
  },
  {
    key: "g3",
    label: "Groupe 3",
    className: "g3",
    start: 93,
    values: [522, 500, 510, 508],
  },
];
