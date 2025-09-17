import { createFoodEntry, validateFoodEntry, FoodEntry } from '../../../core/models/food-entry.model';

describe('FoodEntry Model', () => {
  it('should validate a correct food entry', () => {
    const valid: Partial<FoodEntry> = {
      id: '1',
      date: '2025-09-17',
      meal: 'lunch',
      name: 'Chicken',
      quantity: 200,
      unit: 'g',
      calories: 400,
      protein: 40,
    };
    expect(validateFoodEntry(valid)).toBeTrue();
    expect(createFoodEntry(valid)).toEqual(valid as FoodEntry);
  });

  it('should invalidate an incorrect food entry', () => {
    const invalid: Partial<FoodEntry> = {
      id: '1',
      date: '2025-09-17',
      meal: 'brunch' as any,
      name: 'Chicken',
      quantity: 200,
      unit: 'g',
      calories: 400,
      protein: 40,
    };
    expect(validateFoodEntry(invalid)).toBeFalse();
    expect(createFoodEntry(invalid)).toBeNull();
  });
});
