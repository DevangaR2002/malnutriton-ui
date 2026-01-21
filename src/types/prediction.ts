export type ShapFactor = {
  feature: string;
  shap_value: number;
  direction: "increases_risk" | "decreases_risk";
};

export type Recommendation = {
  feature: string;
  recommendation: string;
  who_reference: string;
};

export type PredictionResponse = {
  risk_label: "HIGH" | "LOW";
  risk_probability: number;
  explanations: {
    type: string;
    top_factors: ShapFactor[];
  };
  recommendations: Recommendation[];
};
