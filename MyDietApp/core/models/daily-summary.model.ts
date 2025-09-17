// DailySummary model and helpers
export interface DailySummary {
  date: string; // ISO date string
  caloriesTotal: number;
  proteinTotal: number;
  goalDeltaCalories: number;
  goalDeltaProtein: number;
}

export function createDailySummary(data: Partial<DailySummary>): DailySummary | null {
  if (!validateDailySummary(data)) return null;
  return data as DailySummary;
}

export function validateDailySummary(data: Partial<DailySummary>): data is DailySummary {
  return (
    typeof data.date === 'string' &&
    typeof data.caloriesTotal === 'number' &&
    typeof data.proteinTotal === 'number' &&
    typeof data.goalDeltaCalories === 'number' &&
    typeof data.goalDeltaProtein === 'number'
  );
}
