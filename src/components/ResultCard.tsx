export default function ResultCard({ risk, prob }: any) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2
        className={`text-xl font-bold ${
          risk === "HIGH" ? "text-red-600" : "text-green-600"
        }`}
      >
        {risk} RISK
      </h2>
      <p className="text-gray-600">
        Risk Probability: {(prob * 100).toFixed(1)}%
      </p>
    </div>
  );
}
