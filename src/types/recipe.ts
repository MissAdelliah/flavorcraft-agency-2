export interface Owner {
  name: string;
  email: string;
  avatar: { url: string; alt: string };
  banner: { url: string; alt: string };
}

export interface Comment {
  id: string;
  text: string;
  author: { name: string; email: string };
  created: string;
  updated: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: string;
  category: string;
  ingredients: [{}];
  instructions: string[];
  tags: string[];
  image: { url: string; alt: string };
  owner: Owner;
  comments?: Comment[];
  count: { favorites: string };
  created: string;
  updated: string;
}

export interface ApiResonseSingleRecipe {
  data: Recipe;
}

export interface ApiResponseRecipes {
  data: Recipe[];
}
