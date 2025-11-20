import {Ingredient} from "./ingredient";

export interface Recipe {
    name: string;
    prep_time: number;
    cook_time: number;
    serving: number;
    ingredients: Ingredient[];
    directions: string;
    imagePath: string;
}
