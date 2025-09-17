// FoodEntry model and helpers
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface FoodEntry {
  id: string;
  date: string; // ISO date string
  meal: MealType;
  name: string;
  quantity: number;
  unit: string;
  calories: number;
  protein: number;
}

export function createFoodEntry(data: Partial<FoodEntry>): FoodEntry | null {
  if (!validateFoodEntry(data)) return null;
  return data as FoodEntry;
}

export function validateFoodEntry(data: Partial<FoodEntry>): data is FoodEntry {
  return (
    typeof data.id === 'string' &&
    typeof data.date === 'string' &&
    ['breakfast', 'lunch', 'dinner', 'snack'].includes(data.meal as string) &&
    typeof data.name === 'string' &&
    typeof data.quantity === 'number' &&
    typeof data.unit === 'string' &&
    typeof data.calories === 'number' &&
    typeof data.protein === 'number'
  );
}
