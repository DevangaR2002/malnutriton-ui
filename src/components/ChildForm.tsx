"use client";

import { useState } from "react";

export default function ChildForm({
  onSubmit,
}: {
  onSubmit: (data: any) => void;
}) {
  const [form, setForm] = useState<any>({
    Age_months: 24,
    Height_cm: 80,
    Gender: 1,
    Weight_kg: 9.5,
    Mother_Education: "Primary",
    Household_Wealth_Index: "Middle",

    Stunting: 0,
    Underweight: 0,
    Overweight: 0,
    Anemia: 0,
    Malaria: 0,
    Diarrhea: 0,
    TB: 0,
  });

  const update = (k: string, v: any) => setForm({ ...form, [k]: v });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-6"
    >
      {/* Numeric Inputs */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium">Age (months)</label>
          <input
            type="number"
            className="w-full border rounded p-2"
            value={form.Age_months}
            onChange={(e) => update("Age_months", +e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Height (cm)</label>
          <input
            type="number"
            className="w-full border rounded p-2"
            value={form.Height_cm}
            onChange={(e) => update("Height_cm", +e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Weight (kg)</label>
          <input
            type="number"
            step="0.1"
            className="w-full border rounded p-2"
            value={form.Weight_kg}
            onChange={(e) => update("Weight_kg", +e.target.value)}
          />
        </div>
      </div>

      {/* Mother Education */}
      <div>
        <p className="font-medium mb-2">Mother’s Education</p>
        <div className="flex gap-4">
          {["No_Education", "Primary", "Secondary", "Higher"].map((opt) => (
            <label key={opt} className="flex items-center gap-1">
              <input
                type="radio"
                checked={form.Mother_Education === opt}
                onChange={() => update("Mother_Education", opt)}
              />
              {opt.replace("_", " ")}
            </label>
          ))}
        </div>
      </div>

      {/* Wealth Index */}
      <div>
        <p className="font-medium mb-2">Household Wealth Index</p>
        <div className="flex gap-4">
          {["Poorest", "Poorer", "Middle", "Richer", "Richest"].map((opt) => (
            <label key={opt} className="flex items-center gap-1">
              <input
                type="radio"
                checked={form.Household_Wealth_Index === opt}
                onChange={() => update("Household_Wealth_Index", opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="font-medium mb-2">Child Health Conditions</p>

        <div className="grid grid-cols-2 gap-3">
          {[
            "Stunting",
            "Underweight",
            "Overweight",
            "Anemia",
            "Malaria",
            "Diarrhea",
            "TB",
          ].map((cond) => (
            <label key={cond} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form[cond] === 1}
                onChange={(e) => update(cond, e.target.checked ? 1 : 0)}
              />
              {cond}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="font-medium mb-2">Gender</p>
        <div className="flex gap-4">
          <label className="flex items-center gap-1">
            <input
              type="radio"
              checked={form.Gender === 1}
              onChange={() => update("Gender", 1)}
            />
            Male
          </label>

          <label className="flex items-center gap-1">
            <input
              type="radio"
              checked={form.Gender === 0}
              onChange={() => update("Gender", 0)}
            />
            Female
          </label>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Assess Risk
      </button>
    </form>
  );
}
