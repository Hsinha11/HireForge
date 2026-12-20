type Props = { jobs: number; companies: number; cities: number };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round" as const,
};

function Tally({ count, seed }: { count: number; seed: number }) {
  const groups = Math.floor(count / 5);
  const rest = count % 5;
  return (
    <span className="inline-flex flex-wrap items-end gap-x-1.5 gap-y-1">
      {Array.from({ length: groups }, (_, i) => (
        <svg
          key={`group-${i}`}
          viewBox="0 0 44 36"
          className="h-8 w-10"
          style={{ transform: `rotate(${((seed + i) % 3) - 1}deg)` }}
          aria-hidden="true"
        >
          <g {...stroke}>
            <path d="M6 5 Q5 18 6 31" />
            <path d="M15 5 Q16 18 14 31" />
            <path d="M24 5 Q23 18 24 31" />
            <path d="M33 5 Q34 18 32 31" />
            <path d="M2 28 Q20 18 39 7" />
          </g>
        </svg>
      ))}
      {Array.from({ length: rest }, (_, i) => (
        <svg
          key={`rest-${i}`}
          viewBox="0 0 10 36"
          className="h-8 w-2.5"
          style={{ transform: `rotate(${((seed + i + 1) % 3) - 1}deg)` }}
          aria-hidden="true"
        >
          <path d="M5 5 Q4 18 5 31" {...stroke} />
        </svg>
      ))}
    </span>
  );
}

export default function ChalkTally({ jobs, companies, cities }: Props) {
  const items = [
    { value: jobs, label: "open notices" },
    { value: companies, label: "companies hiring" },
    { value: cities, label: "cities & remote" },
  ];

  return (
    <section
      aria-label="Board count"
      className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-4"
    >
      {items.map((item, i) => (
        <div
          key={item.label}
          className="text-paper/85"
          style={{ transform: `rotate(${i === 1 ? 0.8 : -0.8}deg)` }}
        >
          <Tally count={item.value} seed={i} />
          <p className="mt-1.5 flex items-baseline gap-1.5 text-[11px] font-bold tracking-[0.14em] text-paper/70 uppercase">
            <span className="font-display text-xl leading-none tracking-normal text-paper">
              {item.value}
            </span>
            {item.label}
          </p>
        </div>
      ))}
    </section>
  );
}
