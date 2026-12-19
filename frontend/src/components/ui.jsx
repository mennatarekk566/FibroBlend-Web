// Small pieces used by more than one screen.

// The coloured F0..F4 box.
export function Stage({ value }) {
  if (!value) return null;
  return <span className={"stage stage-" + value.toLowerCase()}>{value}</span>;
}

// "Waiting for doctor review" or "Reviewed".
export function Status({ value }) {
  const waiting = value.toLowerCase().includes("waiting");
  return <span className={"badge " + (waiting ? "badge-waiting" : "badge-reviewed")}>{value}</span>;
}

// A thin progress bar.
export function Bar({ value }) {
  return (
    <div className="bar">
      <span style={{ width: Math.max(0, Math.min(100, value)) + "%" }} />
    </div>
  );
}

// Title, subtitle and the liver drawing on the right.
export function PageHead({ title, sub, art = true, right = null }) {
  return (
    <div className="page-head">
      <div>
        <h1 className="page-title">{title}</h1>
        {sub && <p className="page-sub">{sub}</p>}
      </div>
      {right}
      {art && <img className="page-art" src="/liver.png" alt="" />}
    </div>
  );
}

// The one line about AI that appears at the bottom of most screens.
export function Disclaimer({ text }) {
  return (
    <p className="disclaimer">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" strokeLinecap="round" />
      </svg>
      {text || "The AI output is a decision-support tool and does not replace the doctor's clinical judgment."}
    </p>
  );
}

// The table of the five laboratory values.
export function LabsTable({ labs, date }) {
  const rows = [
    ["ALT", labs.alt, "U/L"],
    ["AST", labs.ast, "U/L"],
    ["Albumin", labs.albumin, "g/dL"],
    ["Bilirubin", labs.bilirubin, "mg/dL"],
    ["Platelet count", labs.platelets, "×10³/µL"],
  ];

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Test</th>
          <th>Value</th>
          <th>Unit</th>
          {date && <th>{date}</th>}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, value, unit]) => (
          <tr key={name}>
            <td>{name}</td>
            <td className="strong">{value}</td>
            <td className="muted">{unit}</td>
            {date && <td />}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// The two "estimated stage" boxes used on the result, report and doctor screens.
export function StageSummary({ label, stage, confidence }) {
  const names = { F0: "no fibrosis", F1: "mild fibrosis", F2: "significant fibrosis", F3: "advanced fibrosis", F4: "cirrhosis" };
  return (
    <div className="row-gap" style={{ background: "#f7fafc", borderRadius: 12, padding: 16 }}>
      <span className={"stage stage-" + stage.toLowerCase()} style={{ fontSize: 26, minWidth: 62, padding: "12px 10px" }}>
        {stage}
      </span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{label}</div>
        <Bar value={confidence} />
        <div className="hint">Confidence · {names[stage]}</div>
      </div>
      <div style={{ fontWeight: 700 }}>{confidence}%</div>
    </div>
  );
}

// Five rows of probabilities, one per stage.
export function Probabilities({ title, values }) {
  const stages = ["F0", "F1", "F2", "F3", "F4"];
  const top = stages[values.indexOf(Math.max(...values))];
  return (
    <div className="card">
      <div className="card-row">
        <h2>{title}</h2>
        <Stage value={top} />
      </div>
      <div className="mt-16">
        {stages.map((stage, index) => (
          <div className="prob-row" key={stage}>
            <Stage value={stage} />
            <Bar value={values[index]} />
            <span className="prob-value">{values[index]}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
