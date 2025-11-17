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
        '200g de sucre',
        '125g de beurre',
        '2 œufs',
        '200g de farine',
        '10g de levure',
        '12,5cl de lait',
      ],
      directions:
        'Mélanger le sucre, le beurre fondu et les œufs. Ajouter la farine, la levure puis le lait. Verser dans un moule et cuire 30 minutes à 180°C.',
      imagePath: 'assets/recipe-img/simple-cake.jpg',
    },
    {
      name: 'Chocolate Cake',
      prep_time: 15,
      cook_time: 25,
      serving: 8,
      ingredients: [
        '200g de chocolat',
        '200g de sucre',
        '125g de beurre',
        '4 œufs',
        '125g de farine',
        '5g de levure',
      ],
      directions:
        'Faire fondre le chocolat et le beurre. Ajouter le sucre puis les œufs. Incorporer la farine et la levure. Verser dans un moule et cuire 25 minutes à 180°C.',
      imagePath: 'assets/recipe-img/chocolate-cake.jpg',
    },
    {
      name: 'Clafoutis',
      prep_time: 15,
      cook_time: 25,
      serving: 8,
      ingredients: [
        '6 poires',
        '180g de sucre',
        '6 œufs',
        '125g de farine',
        '50cl de crème fraîche liquide',
        '25cl de lait',
        '10g de beurre',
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
        '3 bananes mûres',
        '120g de sucre',
        '80g de beurre',
        '2 œufs',
        '200g de farine',
        '1 sachet de levure',
        '1 pincée de sel',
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
        '250g de farine',
        '100g de sucre',
        '2 œufs',
        '1 yaourt nature',
        '80g de beurre fondu',
        '1 sachet de levure',
        '150g de myrtilles',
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
        '1 pâte brisée',
        '150g de lardons',
        '3 œufs',
        '20cl de crème fraîche',
        '20cl de lait',
        '100g de gruyère râpé',
        'Sel, poivre',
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
        '250g de farine',
        '30g de sucre',
        '2 œufs',
        '30cl de lait',
        '1 sachet de levure',
        '40g de beurre fondu',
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
        '250g de farine',
        '3 œufs',
        '50cl de lait',
        '1 pincée de sel',
        "1 cuillère à soupe d'huile",
      ],
      directions:
        "Mélanger farine et sel. Ajouter les œufs puis le lait progressivement. Terminer par l'huile. Cuire chaque crêpe dans une poêle chaude légèrement beurée.",
      imagePath: 'assets/recipe-img/crepes.jpg',
    },
  ];
}
