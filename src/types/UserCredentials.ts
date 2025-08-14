export interface UserCredentials {
  email: string;
  password: string;
}

export interface Meal {
  date: string;
  mealName: string;
  quantity: string;
  mealType: string;
}

export type MealType = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';

export interface DietItem {
  name: string;
  image: string;
}
