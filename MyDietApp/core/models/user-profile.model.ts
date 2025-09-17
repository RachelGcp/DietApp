// UserProfile model and helpers
export type ActivityLevel = 'low' | 'med' | 'high';

export interface UserProfile {
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
  proteinGoal: number;
  calorieGoal: number;
}

export function createUserProfile(data: Partial<UserProfile>): UserProfile | null {
  if (!validateUserProfile(data)) return null;
  return data as UserProfile;
}

export function validateUserProfile(data: Partial<UserProfile>): data is UserProfile {
  return (
    typeof data.heightCm === 'number' &&
    typeof data.weightKg === 'number' &&
    ['low', 'med', 'high'].includes(data.activityLevel as string) &&
    typeof data.proteinGoal === 'number' &&
    typeof data.calorieGoal === 'number'
  );
}
