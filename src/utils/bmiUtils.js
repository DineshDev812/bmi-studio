export const categoryFor = (bmi) => bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal weight' : bmi < 30 ? 'Overweight' : 'Obesity';
export const calculateBMI = (weightKg, heightCm) => +(weightKg / ((heightCm / 100) ** 2)).toFixed(1);
export const toMetric = ({ unit, kg, lb, cm, ft, inch }) => ({
  weightKg: unit === 'metric' ? Number(kg) : Number(lb) * 0.45359237,
  heightCm: unit === 'metric' ? Number(cm) : (Number(ft) * 12 + Number(inch)) * 2.54,
});
export const healthyWeightRange = (heightCm) => {
  const m = heightCm / 100;
  return [+(18.5 * m * m).toFixed(1), +(24.9 * m * m).toFixed(1)];
};
