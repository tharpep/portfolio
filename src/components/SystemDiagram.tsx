import { layOut, type MapNode, type SystemMap } from "@/lib/systemMap";

const kinds: Record<MapNode["kind"], { label: string; stripe: string; card: string; chip: string }> = {
  client: { label: "Where I use it", stripe: "fill-violet-500", card: "fill-[#150b2b]", chip: "border-l-violet-500 bg-[#150b2b]" },
  home: { label: "Runs at home", stripe: "fill-cyan-500", card: "fill-[#06161f]", chip: "border-l-cyan-500 bg-[#06161f]" },
  outside: { label: "Outside services", stripe: "fill-slate-500", card: "fill-[#141b29]", chip: "border-l-slate-500 bg-[#141b29]" },
};

export default function SystemDiagram({ map, title }: { map: SystemMap; title: string }) {
  const { width, height, boxes, lines } = layOut(map);
  const nodes = map.nodes.filter((node) => boxes.has(node.id));
  const name = (id: string) => nodes.find((node) => node.id === id)?.name;
  const rows = [...new Set(nodes.map((node) => node.place!.row))].sort((a, b) => a - b);

  return (
    <figure>
      <svg viewBox={`-1 -1 ${width + 2} ${height + 2}`} aria-hidden="true" className="hidden w-full md:block">
        <defs>
          <marker id="map-arrow" viewBox="0 0 8 8" markerWidth="5" markerHeight="5" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" className="fill-cyan-400" />
          </marker>
        </defs>
        {lines.map((line) => (
          <path key={line.key} d={line.d} fill="none" strokeWidth="1.5" markerEnd="url(#map-arrow)" className="stroke-cyan-400/60" />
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

      <div aria-hidden="true" className="md:hidden">
        {rows.map((row, i) => (
          <div key={row}>
            {i > 0 && <p className="py-1.5 text-center text-cyan-400">↓</p>}
            <div className="flex flex-wrap justify-center gap-2">
              {nodes.filter((node) => node.place!.row === row).sort((a, b) => a.place!.col - b.place!.col).map((node) => (
                <span key={node.id} className={`rounded-md border border-l-[3px] border-white/10 px-3 py-1.5 text-sm font-medium text-white ${kinds[node.kind].chip}`}>
                  {node.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <ul className="sr-only" aria-label={`${title}: what connects to what`}>
        {map.links.map(([from, to]) => <li key={`${from}-${to}`}>{name(from)} connects to {name(to)}</li>)}
      </ul>

      <figcaption className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-400">
        {Object.values(kinds).map((kind) => (
          <span key={kind.label} className="inline-flex items-center gap-2">
            <svg viewBox="0 0 8 8" className="size-2" aria-hidden="true"><circle cx="4" cy="4" r="4" className={kind.stripe} /></svg>
            {kind.label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
