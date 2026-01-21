export default function ShapExplanation({ factors }: any) {
  return (
    <div>
      <h3>Why this decision?</h3>
      {factors.map((f: any) => (
        <div key={f.feature}>
          <span>{f.feature}</span>
          <span className={f.direction === "increases_risk" ? "text-red-500" : "text-green-500"}>
            {f.direction}
          </span>
        </div>
      ))}
    </div>
  );
}
