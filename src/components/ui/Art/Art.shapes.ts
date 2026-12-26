type Frame = readonly [x: number, y: number, width: number, height: number]

interface Shape {
  frames: readonly Frame[]
  lines: string
  accent: string
}

/** Ilustracije u stilu „offset plate", viewBox 160×120. */
export const SHAPES = {
  web: {
    frames: [[20, 22, 120, 80]],
    lines: 'M20 36h120 M32 50h40 M32 60h30 M32 74h40 M32 84h26',
    accent: 'M88 50h40v36H88z',
  },
  embedded: {
    frames: [[52, 32, 56, 56]],
    lines:
      'M64 32V18 M80 32V18 M96 32V18 M64 88v14 M80 88v14 M96 88v14 M52 44H34 M52 60H34 M52 76H34 M108 44h18 M108 60h18 M108 76h18',
    accent: 'M68 48h24v24H68z M126 60h14v-22',
  },
  linux: {
    frames: [
      [22, 24, 116, 28],
      [22, 66, 116, 28],
    ],
    lines: 'M34 38h8 M50 38h34 M34 80h8 M50 80h24 M80 52v14',
    accent: 'M112 34h14v8h-14z M112 76h14v8h-14z',
  },
  robotics: {
    frames: [[18, 78, 44, 22]],
    lines: 'M40 78V62 M34 50h12v12H34z M46 54l34-22 M80 24h12v12H80z M92 32l24 20',
    accent: 'M116 46v16 M116 46h12 M116 62h12 M100 78h36v22h-36z M118 72v34 M94 89h48',
  },
  algorithms: {
    frames: [
      [68, 16, 24, 20],
      [34, 54, 24, 20],
      [102, 54, 24, 20],
    ],
    lines: 'M80 36v9H46v9 M80 45h34v9 M46 74v8H28v8 M46 82h18v8 M20 90h16v14H20z M56 90h16v14H56z',
    accent: 'M114 74v16 M106 90h16v14h-16z M76 26h8',
  },
  kernel: {
    frames: [
      [24, 20, 112, 24],
      [38, 50, 84, 24],
      [52, 80, 56, 24],
    ],
    lines: 'M36 32h40 M50 62h30 M64 92h16',
    accent: 'M80 44v6 M80 74v6 M112 28h12v8h-12z M96 88h4v8h-4z',
  },
  care: {
    frames: [[22, 22, 116, 70]],
    lines: 'M64 106h32 M80 92v14',
    accent: 'M34 60h20l8-16 10 30 8-22 6 8h40',
  },
  ship: {
    frames: [
      [24, 66, 40, 32],
      [70, 66, 40, 32],
      [47, 30, 40, 32],
    ],
    lines: 'M34 78h20 M80 78h20 M57 42h20',
    accent: 'M134 98V40 M124 50l10-10 10 10',
  },
  api: {
    frames: [
      [18, 48, 28, 28],
      [66, 20, 28, 28],
      [66, 76, 28, 28],
      [114, 48, 28, 28],
    ],
    lines: 'M46 62h10V34h10 M56 62v28h10 M94 34h10v28h10 M94 90h10V62',
    accent: 'M28 62h8 M76 34h8 M76 90h8 M124 62h8',
  },
  build: {
    frames: [[22, 24, 116, 76]],
    lines: 'M22 38h116 M60 56l-12 12 12 12 M100 56l12 12-12 12',
    accent: 'M88 52l-16 32',
  },
  lost: {
    frames: [[22, 28, 70, 62]],
    lines: 'M54 44h18 M38 56h44 M34 68h48 M36 80h26',
    accent: 'M70 80h10 M104 68h8 M122 56h6 M138 44h4',
  },
} as const satisfies Record<string, Shape>

export type ArtName = keyof typeof SHAPES
