export default function Recommendations({ recs }: any) {
  return (
    <div>
      <h3>Recommended Actions</h3>
      <ul>
        {recs.map((r: any, i: number) => (
          <li key={i}>
            <strong>{r.feature}:</strong> {r.recommendation}
          </li>
        ))}
      </ul>
    </div>
  );
}
