import { createUserProfile, validateUserProfile, UserProfile } from '../../../core/models/user-profile.model';

describe('UserProfile Model', () => {
  it('should validate a correct user profile', () => {
    const valid: Partial<UserProfile> = {
      heightCm: 180,
      weightKg: 75,
      activityLevel: 'med',
      proteinGoal: 120,
      calorieGoal: 2200,
    };
    expect(validateUserProfile(valid)).toBeTrue();
    expect(createUserProfile(valid)).toEqual(valid as UserProfile);
  });

  it('should invalidate an incorrect user profile', () => {
    const invalid: Partial<UserProfile> = {
      heightCm: 180,
      weightKg: 75,
      activityLevel: 'extreme' as any,
      proteinGoal: 120,
      calorieGoal: 2200,
    };
    expect(validateUserProfile(invalid)).toBeFalse();
    expect(createUserProfile(invalid)).toBeNull();
  });
});
