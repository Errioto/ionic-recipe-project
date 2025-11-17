import { Recipe } from "../data/recipe";

export abstract class RecipeRepository {
    public abstract recipeList : Recipe[];
}
