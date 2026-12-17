export interface Media {
  url: string;
  alt: string;
}

export interface Owner {
  name: string;
  email: string;
  bio: string | null;
  avatar: Media | null;
  banner: Media | null;
}

export interface Comment {
  id: string;
  text: string;
  author: { name: string; email: string };
  created: string;
  updated: string;
}

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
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
  ingredients: Ingredient[];
  instructions: string[];
  tags: string[];
  image: Media | null;
  owner: Owner;
  comments?: Comment[];
  _count: { favorites: number };
  created: string;
  updated: string;
}

export type RecipeBrowserRecipe = Pick<
  Recipe,
  | 'id'
  | 'title'
  | 'description'
  | 'prepTime'
  | 'cookTime'
  | 'servings'
  | 'difficulty'
  | 'category'
  | 'tags'
> & {
  ingredients: Pick<Ingredient, 'name'>[];
  image: Pick<Media, 'url' | 'alt'> | null;
  owner: Pick<Owner, 'name'> | null;
};

export interface Meta {
  isFirstPage: boolean;
  isLastPage: boolean;
  currentPage: number;
  previousPage: number | null;
  nextPage: number | null;
  pageCount: number;
  totalCount: number;
}

export interface ApiResponseRecipes {
  data: Recipe[];
  meta: Meta;
}

export interface ApiResponseSingleRecipe {
  data: Recipe;
}
