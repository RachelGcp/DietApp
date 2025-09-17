import { createDailySummary, validateDailySummary, DailySummary } from '../../../core/models/daily-summary.model';

describe('DailySummary Model', () => {
  it('should validate a correct daily summary', () => {
    const valid: Partial<DailySummary> = {
      date: '2025-09-17',
      caloriesTotal: 2000,
      proteinTotal: 150,
      goalDeltaCalories: -200,
      goalDeltaProtein: 10,
    };
    expect(validateDailySummary(valid)).toBeTrue();
    expect(createDailySummary(valid)).toEqual(valid as DailySummary);
  });

  it('should invalidate an incorrect daily summary', () => {
    const invalid: Partial<DailySummary> = {
      date: '2025-09-17',
      caloriesTotal: 2000,
      proteinTotal: 150,
      goalDeltaCalories: null as any,
      goalDeltaProtein: 10,
    };
    expect(validateDailySummary(invalid)).toBeFalse();
    expect(createDailySummary(invalid)).toBeNull();
  });
});
