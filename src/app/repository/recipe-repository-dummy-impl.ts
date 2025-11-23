import {Injectable} from '@angular/core';
import {RecipeRepository} from './recipe-repository';
import {Recipe} from '../data/recipe';

@Injectable({
    providedIn: 'root',
})
export class RecipeRepositoryDummyImpl extends RecipeRepository {
    public recipeList: Recipe[] = [
        {
            name: 'Simple Cake',
            prep_time: 10,
            cook_time: 30,
            serving: 12,
            ingredients: [
                {name: 'Sucre', quantity: 200, unit: 'g'},
                {name: 'Beurre', quantity: 125, unit: 'g'},
                {name: 'Œufs', quantity: 2, unit: 'pcs'},
                {name: 'Farine', quantity: 200, unit: 'g'},
                {name: 'Levure', quantity: 10, unit: 'g'},
                {name: 'Lait', quantity: 12.5, unit: 'cl'},
            ],
            directions:
                'Mélanger le sucre, le beurre fondu et les œufs. ' +
                'Ajouter la farine, la levure puis le lait. ' +
                'Bien mélanger jusqu\'à obtenir une pâte homogène. ' +
                'Verser dans un moule et cuire 30 minutes à 180°C.',
            imagePath: 'assets/recipe-img/simple-cake.jpg',
        },

        {
            name: 'Chocolate Cake',
            prep_time: 15,
            cook_time: 25,
            serving: 8,
            ingredients: [
                {name: 'Chocolat', quantity: 200, unit: 'g'},
                {name: 'Sucre', quantity: 200, unit: 'g'},
                {name: 'Beurre', quantity: 125, unit: 'g'},
                {name: 'Œufs', quantity: 4, unit: 'pcs'},
                {name: 'Farine', quantity: 125, unit: 'g'},
                {name: 'Levure', quantity: 5, unit: 'g'},
            ],
            directions:
                'Faire fondre le chocolat et le beurre. ' +
                'Ajouter le sucre puis les œufs. ' +
                'Incorporer la farine et la levure. ' +
                'Verser dans un moule et cuire 25 minutes à 180°C.',
            imagePath: 'assets/recipe-img/chocolate-cake.jpg',
        },

        {
            name: 'Clafoutis',
            prep_time: 15,
            cook_time: 25,
            serving: 8,
            ingredients: [
                {name: 'Poires', quantity: 6, unit: 'pcs'},
                {name: 'Sucre', quantity: 180, unit: 'g'},
                {name: 'Œufs', quantity: 6, unit: 'pcs'},
                {name: 'Farine', quantity: 125, unit: 'g'},
                {name: 'Crème fraîche liquide', quantity: 50, unit: 'cl'},
                {name: 'Lait', quantity: 25, unit: 'cl'},
                {name: 'Beurre', quantity: 10, unit: 'g'},
            ],
            directions:
                'Éplucher et couper les poires. Mélanger les œufs, le sucre, la farine, la crème et le lait. Disposer les poires dans un plat beurré, verser la pâte et cuire 25 minutes à 180°C.',
            imagePath: 'assets/recipe-img/clafoutis.jpg',
        },

        {
            name: 'Banana Bread',
            prep_time: 15,
            cook_time: 50,
            serving: 8,
            ingredients: [
                {name: 'Bananes mûres', quantity: 3, unit: 'pcs'},
                {name: 'Sucre', quantity: 120, unit: 'g'},
                {name: 'Beurre', quantity: 80, unit: 'g'},
                {name: 'Œufs', quantity: 2, unit: 'pcs'},
                {name: 'Farine', quantity: 200, unit: 'g'},
                {name: 'Levure', quantity: 1, unit: 'sachet'},
                {name: 'Sel', quantity: 1, unit: 'pincée'},
            ],
            directions:
                'Écraser les bananes. Mélanger avec le sucre, les œufs et le beurre fondu. Ajouter la farine, la levure et le sel. Verser dans un moule et cuire 50 minutes à 180°C.',
            imagePath: 'assets/recipe-img/banana-bread.jpg',
        },

        {
            name: 'Muffins aux Myrtilles',
            prep_time: 10,
            cook_time: 20,
            serving: 12,
            ingredients: [
                {name: 'Farine', quantity: 250, unit: 'g'},
                {name: 'Sucre', quantity: 100, unit: 'g'},
                {name: 'Œufs', quantity: 2, unit: 'pcs'},
                {name: 'Yaourt nature', quantity: 1, unit: 'pcs'},
                {name: 'Beurre fondu', quantity: 80, unit: 'g'},
                {name: 'Levure', quantity: 1, unit: 'sachet'},
                {name: 'Myrtilles', quantity: 150, unit: 'g'},
            ],
            directions:
                'Mélanger farine, sucre et levure. Ajouter œufs, yaourt et beurre. Incorporer les myrtilles délicatement. Verser en moules et cuire 20 minutes à 180°C.',
            imagePath: 'assets/recipe-img/muffins-aux-myrtilles.jpg',
        },

        {
            name: 'Quiche Lorraine',
            prep_time: 15,
            cook_time: 35,
            serving: 6,
            ingredients: [
                {name: 'Pâte brisée', quantity: 1, unit: 'pcs'},
                {name: 'Lardons', quantity: 150, unit: 'g'},
                {name: 'Œufs', quantity: 3, unit: 'pcs'},
                {name: 'Crème fraîche', quantity: 20, unit: 'cl'},
                {name: 'Lait', quantity: 20, unit: 'cl'},
                {name: 'Gruyère râpé', quantity: 100, unit: 'g'},
                {name: 'Sel', quantity: 1, unit: 'pincée'},
                {name: 'Poivre', quantity: 1, unit: 'pincée'},
            ],
            directions:
                'Précuire la pâte 10 min. Faire revenir les lardons. Mélanger œufs, lait, crème et gruyère. Ajouter les lardons, verser sur la pâte et cuire 35 min à 180°C.',
            imagePath: 'assets/recipe-img/quiche-lorraine.jpg',
        },

        {
            name: 'Pancakes',
            prep_time: 5,
            cook_time: 10,
            serving: 4,
            ingredients: [
                {name: 'Farine', quantity: 250, unit: 'g'},
                {name: 'Sucre', quantity: 30, unit: 'g'},
                {name: 'Œufs', quantity: 2, unit: 'pcs'},
                {name: 'Lait', quantity: 30, unit: 'cl'},
                {name: 'Levure', quantity: 1, unit: 'sachet'},
                {name: 'Beurre fondu', quantity: 40, unit: 'g'},
            ],
            directions:
                "Mélanger farine, sucre et levure. Ajouter œufs, lait et beurre fondu. Cuire de petites louches de pâte à feu moyen jusqu'à dorure.",
            imagePath: 'assets/recipe-img/pancakes.jpg',
        },

        {
            name: 'Crêpes',
            prep_time: 10,
            cook_time: 15,
            serving: 6,
            ingredients: [
                {name: 'Farine', quantity: 250, unit: 'g'},
                {name: 'Œufs', quantity: 3, unit: 'pcs'},
                {name: 'Lait', quantity: 50, unit: 'cl'},
                {name: 'Sel', quantity: 1, unit: 'pincée'},
                {name: "Huile", quantity: 1, unit: 'c.à.s'},
            ],
            directions:
                "Mélanger farine et sel. Ajouter les œufs puis le lait progressivement. Terminer par l'huile. Cuire chaque crêpe dans une poêle chaude légèrement beurrée.",
            imagePath: 'assets/recipe-img/crepes.jpg',
        },
    ];

    // Méthode de recherche du cours
    public getRecipeByName(name: string): Recipe | undefined {
        return this.recipeList.find(recipe => recipe.name === name);
    }
}
