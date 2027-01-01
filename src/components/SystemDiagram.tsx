import { layOut, type MapNode, type SystemMap } from "@/lib/systemMap";

const kinds: Record<MapNode["kind"], { label: string; stripe: string; card: string; chip: string }> = {
  client: { label: "Where I use it", stripe: "fill-violet-500", card: "fill-[#150b2b]", chip: "border-l-violet-500 bg-[#150b2b]" },
  home: { label: "Runs at home", stripe: "fill-accent-500", card: "fill-accent-900/40", chip: "border-l-accent-500 bg-accent-900/40" },
  outside: { label: "Outside services", stripe: "fill-slate-500", card: "fill-[#141b29]", chip: "border-l-slate-500 bg-[#141b29]" },
};

export default function SystemDiagram({ map, title }: { map: SystemMap; title: string }) {
  const { width, height, boxes, lines } = layOut(map);
  const nodes = map.nodes.filter((node) => boxes.has(node.id));
  const name = (id: string) => nodes.find((node) => node.id === id)?.name;
  const legend = (["client", "home", "outside"] as const)
    .filter((kind) => nodes.some((node) => node.kind === kind))
    .map((kind) => ({ kind, label: map.labels?.[kind] ?? kinds[kind].label }));
  const sources = nodes
    .filter((node) => map.links.some(([from]) => from === node.id))
    .sort((a, b) => a.place!.row - b.place!.row || a.place!.col - b.place!.col);

  return (
    <figure>
      <svg viewBox={`-1 -1 ${width + 2} ${height + 2}`} aria-hidden="true" className="hidden w-full md:block">
        <defs>
          <marker id="map-arrow" viewBox="0 0 8 8" markerWidth="5" markerHeight="5" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-accent-400" />
          </marker>
        </defs>
        {lines.map((line) => (
          <path key={line.key} d={line.d} fill="none" strokeWidth="1.5" markerEnd="url(#map-arrow)" className="stroke-accent-400/60" />
        ))}
        {nodes.map((node) => {
          const box = boxes.get(node.id)!;
          return (
            <g key={node.id} transform={`translate(${box.x} ${box.y})`}>
              <rect width={box.w} height={box.h} rx="8" className={`${kinds[node.kind].card} stroke-white/10`} />
              <rect y="8" width="3" height={box.h - 16} rx="1.5" className={kinds[node.kind].stripe} />
              <text x="14" y={node.sub ? 25 : 34} className="fill-white text-[14px] font-semibold">{node.name}</text>
              {node.sub && <text x="14" y="43" className="fill-neutral-300 text-[11.5px]">{node.sub}</text>}
            </g>
          );
        })}
      </svg>

      <ul className="space-y-2 md:sr-only" aria-label={`${title}: what connects to what`}>
        {sources.map((node) => (
          <li key={node.id} className={`rounded-md border border-l-[3px] border-white/10 px-3 py-2 text-sm ${kinds[node.kind].chip}`}>
            <span className="font-semibold text-white">{node.name}</span>
            <span className="text-accent-400" aria-hidden="true"> → </span>
            <span className="sr-only"> connects to </span>
            <span className="text-neutral-300">{map.links.filter(([from]) => from === node.id).map(([, to]) => name(to)).join(", ")}</span>
          </li>
        ))}
      </ul>

      <figcaption className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-300">
        {legend.map(({ kind, label }) => (
          <span key={kind} className="inline-flex items-center gap-2">
            <svg viewBox="0 0 8 8" className="size-2" aria-hidden="true"><circle cx="4" cy="4" r="4" className={kinds[kind].stripe} /></svg>
            {label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
