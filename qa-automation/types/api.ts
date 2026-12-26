export interface LoginResponseBody {
  data: {
    accessToken: string;
  };
}

export interface NewRecipePayload {
  title: string;
  description: string;
  category: string;
  area: string;
  time: string;
  calories: number;
  instructions: string;
  ingredients: { id: string; measure: string }[];
}

export interface CreatedRecipeData extends NewRecipePayload {
  id: number;
}

export interface CreateRecipeResponseBody {
  data: CreatedRecipeData;
}

export interface RecipesListResponseBody {
  status: number;
  message: string;
  data: {
    data: Array<{
      id: number;
      title: string;
      category: string;
    }>;
    page: number;
    perPage: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface ErrorResponseBody {
  message: string;
}
