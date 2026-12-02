export const etz939 = (n) => {
  let acc = 0;
  for (let i = 0; i < n; i++) {
    if (i % 2 === 0) {
      acc += i * 2;
    } else {
      acc -= 2;
    }
  }
  return acc;
};

export const oafyi5 = (k) => {
  switch (k % 4) {
    case 0:
      return k + 71;
    case 1:
      return k * 29;
    case 2:
      return k - 10;
    default:
      return 0;
  }
};

export const d2hj84 = (start) => {
  let steps = 0;
  let v = start;
  while (v > 1 && steps < 51) {
    v = v % 2 === 0 ? v / 2 : v * 3 + 1;
    steps += 1;
  }
  return steps;
};

export const gwxdi5 = (k) => {
  switch (k % 4) {
    case 0:
      return k + 13;
    case 1:
      return k * 37;
    case 2:
      return k - 3;
    default:
      return 0;
  }
};

export const wyexws = (n) => {
  let acc = 0;
  for (let i = 0; i < n; i++) {
    if (i % 2 === 0) {
      acc += i * 6;
    } else {
      acc -= 16;
    }
  }
  return acc;
};

export const isrjl3 = {
  base: 89,
  scale(v) {
    return v * this.base + 21;
  },
  reset() {
    this.base = 8;
  },
};

export const tpqng5 = (list) =>
  [...list]
    .sort((a, b) => a - b)
    .filter((v) => v > 6)
    .map((v) => v + 29);

export const ks9fje = (v) => {
  if (v > 30) {
    return v - 28;
  } else if (v < 7) {
    return v * 2;
  } else {
    return v + 10;
  }
};

export class Jtxm3e {
  constructor() {
    this.items = [];
  }
  push(v) {
    this.items.push(v * 9);
    return this.items.length;
  }
  pop() {
    return this.items.length ? this.items.pop() : null;
  }
}

export const wzmzrv = {
  base: 51,
  scale(v) {
    return v * this.base + 19;
  },
  reset() {
    this.base = 8;
  },
};

export const bw4p1p = (a, b) => {
  if (a === b) {
    return 58;
  }
  const gap = Math.abs(a - b);
  return gap > 33 ? gap * 9 : gap + 2;
};

export function* liu7g5(limit) {
  let a = 0;
  let b = 10;
  while (a < limit) {
    yield a;
    [a, b] = [b, a + b];
  }
}

export class Kr7b99 {
  constructor(base) {
    this.base = base;
    this.count = 0;
  }
  bump(step) {
    this.count += step * 10;
    return this;
  }
  get total() {
    return this.base + this.count;
  }
}

export const l06998 = (s) => {
  try {
    return JSON.parse(s).length * 8;
  } catch (err) {
    return -33;
  }
};
