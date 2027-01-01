export interface MapNode<Id extends string = string> {
  id: Id;
  name: string;
  sub?: string;
  kind: "client" | "home" | "outside";
  place?: { row: number; col: number; span?: number };
  text?: string;
  slug?: string;
}

export interface SystemMap<Id extends string = string> {
  nodes: MapNode<Id>[];
  links: [from: NoInfer<Id>, to: NoInfer<Id>][];
  labels?: Partial<Record<MapNode["kind"], string>>;
}

export const defineMap = <const Id extends string>(map: SystemMap<Id>): SystemMap => map as unknown as SystemMap;

const WIDTH = 800;
const CARD_HEIGHT = 58;
const ROW = 118;
const GAP = 16;
const PORT_GAP = 26;

interface Box { id: string; x: number; y: number; w: number; h: number; wide: boolean }
type Side = "top" | "bottom" | "left" | "right";
interface End { box: Box; other: Box; side: Side; x: number; y: number }

const centre = (box: Box) => box.x + box.w / 2;

function wideEndX(box: Box, other: Box) {
  const left = Math.max(box.x, other.x);
  const right = Math.min(box.x + box.w, other.x + other.w);
  const aim = left < right ? (left + right) / 2 : centre(other);
  return Math.min(Math.max(aim, box.x + 24), box.x + box.w - 24);
}

function spreadEnds(ends: End[]) {
  const groups = new Map<string, End[]>();
  for (const end of ends) {
    if (end.side === "left" || end.side === "right") continue;
    const key = `${end.box.id}:${end.side}`;
    groups.set(key, [...(groups.get(key) ?? []), end]);
  }
  for (const group of groups.values()) {
    group.sort((a, b) => centre(a.other) - centre(b.other));
    const room = group[0].box.w - 24;
    const gap = Math.min(PORT_GAP, room / Math.max(group.length - 1, 1));
    group.forEach((end, i) => {
      const { box, other } = end;
      end.x = box.wide
        ? wideEndX(box, other)
        : centre(box) + (i - (group.length - 1) / 2) * gap;
      if (box.wide && i > 0) end.x = Math.max(end.x, group[i - 1].x + PORT_GAP);
    });
  }
}

export function layOut(map: SystemMap) {
  const placed = map.nodes.filter((node) => node.place);
  const columns = Math.max(...placed.map(({ place }) => place!.col + (place!.span ?? 1)));
  const rows = Math.max(...placed.map(({ place }) => place!.row)) + 1;
  const pitch = (WIDTH + GAP) / columns;

  const boxes = new Map<string, Box>(placed.map(({ id, place }) => {
    const { row, col, span = 1 } = place!;
    return [id, { id, x: col * pitch, y: row * ROW, w: span * pitch - GAP, h: CARD_HEIGHT, wide: span > 1 }];
  }));
  for (const { id, name, sub = "", place } of placed) {
    if (place!.row < 0 || place!.col < 0) throw new Error(`[map] "${id}" is placed off the top or left edge`);
    const room = boxes.get(id)!.w - 20;
    if (name.length * 8.2 > room || sub.length * 6 > room) throw new Error(`[map] the text on "${id}" is too long for its card`);
  }
  const all = [...boxes.values()];
  all.forEach((a, i) => all.slice(i + 1).forEach((b) => {
    if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) throw new Error(`[map] "${a.id}" and "${b.id}" overlap`);
  }));

  const pairs = map.links.map(([from, to]) => {
    const a = boxes.get(from), b = boxes.get(to);
    if (!a || !b) throw new Error(`[map] link ${from} → ${to} needs both nodes to have a place`);
    const [sideA, sideB]: [Side, Side] = a.y === b.y
      ? (a.x < b.x ? ["right", "left"] : ["left", "right"])
      : (a.y < b.y ? ["bottom", "top"] : ["top", "bottom"]);
    const end = (box: Box, other: Box, side: Side): End => ({
      box, other, side,
      x: side === "left" ? box.x : box.x + box.w,
      y: side === "top" ? box.y : side === "bottom" ? box.y + box.h : box.y + box.h / 2,
    });
    return [end(a, b, sideA), end(b, a, sideB)] as const;
  });
  spreadEnds(pairs.flat());

  const lines = pairs.map(([a, b]) => {
    const mid = (a.y + b.y) / 2;
    for (let t = 0; t <= 1; t += 0.02) {
      const s = 1 - t;
      const x = s ** 3 * a.x + 3 * s * s * t * a.x + 3 * s * t * t * b.x + t ** 3 * b.x;
      const y = s ** 3 * a.y + 3 * s * s * t * mid + 3 * s * t * t * mid + t ** 3 * b.y;
      const hit = all.find((box) => box !== a.box && box !== b.box && x > box.x && x < box.x + box.w && y > box.y && y < box.y + box.h);
      if (hit) throw new Error(`[map] the line ${a.box.id} → ${b.box.id} runs through "${hit.id}"; move one of them`);
    }
    return { key: `${a.box.id}-${b.box.id}`, d: `M${a.x},${a.y} C${a.x},${mid} ${b.x},${mid} ${b.x},${b.y}` };
  });

  return { width: WIDTH, height: (rows - 1) * ROW + CARD_HEIGHT, boxes, lines };
}
