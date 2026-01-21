"use client";

import { useState } from "react";
import ChildForm from "../components/ChildForm";

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(data: any) {
    try {
      setLoading(true);
      setError(null);

      console.log("Submitting payload:", data);

      const res = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const t = await res.text();
        throw new Error(t);
      }

      const json = await res.json();
      console.log("API RESPONSE:", json);

      setResult(json);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto p-8 space-y-8">
      <h1 className="text-2xl font-bold text-center">
        Child Malnutrition Risk Screening
      </h1>

      <ChildForm onSubmit={handleSubmit} />

      {loading && <p className="text-blue-600">Assessing risk...</p>}

      {error && <p className="text-red-600">{error}</p>}

      {/* 🔴 THIS IS WHAT YOU WERE MISSING */}
      {result && (
        <div className="rounded-xl border bg-white shadow-sm p-6 space-y-6">
          {/* Risk Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Assessment Result</h2>

            <span
              className={`px-4 py-1 rounded-full text-sm font-semibold ${
                result.risk_label === "HIGH"
                  ? "bg-red-100 text-red-700"
                  : result.risk_label === "MEDIUM"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
              }`}
            >
              {result.risk_label} RISK
            </span>
          </div>

          {/* Top Factors */}
          <div>
            <h3 className="font-medium mb-2">Key Factors Identified</h3>

            {(() => {
              const factors = (result.explanations?.top_factors || []).filter(
                (f: any) => !String(f.feature).toLowerCase().includes("region"),
              );

              if (factors.length === 0) {
                return (
                  <p className="text-sm text-gray-600">
                    No key risk factors identified.
                  </p>
                );
              }

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {factors.map((f: any) => (
                    <div
                      key={f.feature}
                      className="border rounded-lg px-4 py-2 bg-gray-50"
                    >
                      {f.feature.replace(/_/g, " ")}
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>

          {/* Recommendations */}
          <div>
            <h3 className="font-medium mb-2">Recommended Actions</h3>

            {!result.recommendations || result.recommendations.length === 0 ? (
              <p className="text-sm text-gray-600">
                No recommended actions at this time.
              </p>
            ) : (
              <div className="space-y-3">
                {result.recommendations.map((r: any, i: number) => (
                  <div
                    key={i}
                    className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded"
                  >
                    <p className="font-semibold">{r.feature}</p>
                    <p className="text-sm text-gray-700 mt-1">
                      {r.recommendation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
