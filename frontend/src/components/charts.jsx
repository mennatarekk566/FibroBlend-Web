import { examinations } from "../demoData.js";

// The three dates shown on the x axis, oldest first.
export const chartDates = ["18 Sep", "15 Oct", "12 Nov"];
const oldestFirst = [...examinations].reverse();

export function LabChart({ tab }) {
  const series =
    tab === "ALT and AST"
      ? [
          { name: "ALT", colour: "#0e7c73", values: oldestFirst.map((e) => e.labs.alt), dashed: false },
          { name: "AST", colour: "#1b3a54", values: oldestFirst.map((e) => e.labs.ast), dashed: true },
        ]
      : [
          {
            name: tab,
            colour: "#0e7c73",
            values: oldestFirst.map((e) =>
              tab === "Albumin" ? e.labs.albumin : tab === "Bilirubin" ? e.labs.bilirubin : e.labs.platelets
            ),
            dashed: false,
          },
        ];

  return (
    <div className="mt-16">
      <LineChart series={series} height={190} />
      <div className="row-gap" style={{ justifyContent: "space-between", marginTop: 8 }}>
        {chartDates.map((date) => (
          <span key={date} className="small muted">{date}</span>
        ))}
      </div>
      <div className="row-gap mt-16">
        {series.map((s) => (
          <span key={s.name} className="small">
            <span style={{ display: "inline-block", width: 9, height: 9, borderRadius: 5, background: s.colour, marginRight: 6 }} />
            {s.name} {s.values[s.values.length - 1]}
          </span>
        ))}
      </div>
    </div>
  );
}

// A very small line chart drawn with SVG, so no chart library is needed.
export function LineChart({ series, height = 190 }) {
  const width = 430;
  const padding = 34;
  const allValues = series.flatMap((s) => s.values);
  const min = Math.min(...allValues) * 0.9;
  const max = Math.max(...allValues) * 1.05;

  const x = (index) => padding + (index * (width - padding * 2)) / (chartDates.length - 1);
  const y = (value) => height - padding - ((value - min) / (max - min)) * (height - padding * 2);

  return (
    <svg viewBox={"0 0 " + width + " " + height} style={{ width: "100%", height }}>
      {[0, 1, 2, 3].map((line) => (
        <line
          key={line}
          x1={padding}
          x2={width - padding}
          y1={padding + (line * (height - padding * 2)) / 3}
          y2={padding + (line * (height - padding * 2)) / 3}
          stroke="#eef3f7"
        />
      ))}

      {series.map((s) => (
        <g key={s.name}>
          <polyline
            fill="none"
            stroke={s.colour}
            strokeWidth="2"
            strokeDasharray={s.dashed ? "5 4" : "0"}
            points={s.values.map((value, index) => x(index) + "," + y(value)).join(" ")}
          />
          {s.values.map((value, index) => (
            <circle key={index} cx={x(index)} cy={y(value)} r="4" fill={s.colour} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function StageChart() {
  const stages = ["F0", "F1", "F2", "F3", "F4"];
  const width = 430;
  const height = 190;
  const padding = 34;

  const x = (index) => padding + (index * (width - padding * 2)) / (chartDates.length - 1);
  const y = (stage) => height - padding - (stages.indexOf(stage) * (height - padding * 2)) / (stages.length - 1);

  const ultrasound = oldestFirst.map((e) => e.stageUltrasound);
  const labs = oldestFirst.map((e) => e.stageLabs);

  return (
    <svg viewBox={"0 0 " + width + " " + height} style={{ width: "100%", height }}>
      {stages.map((stage) => (
        <g key={stage}>
          <line x1={padding} x2={width - padding} y1={y(stage)} y2={y(stage)} stroke="#eef3f7" />
          <text x={6} y={y(stage) + 4} fontSize="10" fill="#8aa0b0">{stage}</text>
        </g>
      ))}

      <polyline fill="none" stroke="#0e7c73" strokeWidth="2" points={ultrasound.map((s, i) => x(i) + "," + y(s)).join(" ")} />
      {ultrasound.map((stage, index) => (
        <circle key={index} cx={x(index)} cy={y(stage)} r="4" fill="#0e7c73" />
      ))}

      <polyline fill="none" stroke="#e08a3c" strokeWidth="2" strokeDasharray="5 4" points={labs.map((s, i) => x(i) + "," + y(s)).join(" ")} />
      {labs.map((stage, index) => (
        <circle key={index} cx={x(index)} cy={y(stage)} r="5" fill="#fff" stroke="#e08a3c" strokeWidth="2" />
      ))}
    </svg>
  );
}
