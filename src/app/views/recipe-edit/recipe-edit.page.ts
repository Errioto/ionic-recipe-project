import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {
    IonBackButton,
    IonButtons, IonCheckbox, IonChip, IonCol,
    IonContent,
    IonHeader, IonIcon, IonInput, IonLabel,
    IonRow,
    IonTitle,
    IonToolbar
} from '@ionic/angular/standalone';
import {RecipeRepository} from "../../repository/recipe-repository";
import {ActivatedRoute} from "@angular/router";
import {Recipe} from "../../data/recipe";

import {add, remove, options, time, timer, basket, receipt, image, close, camera, trash} from 'ionicons/icons';
import {addIcons} from "ionicons";

@Component({
    selector: 'app-recipe-edit',
    templateUrl: './recipe-edit.page.html',
    styleUrls: ['./recipe-edit.page.scss'],
    standalone: true,
    imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonBackButton, IonButtons, IonRow, IonInput, IonCol, IonButtons, IonIcon, IonLabel, IonChip, IonCheckbox]
})
export class RecipeEditPage implements OnInit {

    recipe: Recipe | undefined = undefined;
    originalIngredientsOrder: any[] = [];

    // eslint-disable-next-line @angular-eslint/prefer-inject
    constructor(private recipeRepository: RecipeRepository, private route: ActivatedRoute) {
        addIcons({add, remove, options, time, timer, basket, receipt, image, close, camera, trash});
    }

    ngOnInit() {
        console.log("Recipe Edit Page Loaded");
        const name = this.route.snapshot.paramMap.get('name');
        if (name != null) {
            this.recipe = this.recipeRepository.getRecipeByName(name);
        }

        if (this.recipe) {
            this.originalIngredientsOrder = [...this.recipe.ingredients];
        }
    }

    // Cacher la barre de navigation lors du défilement
    hideHeader = false;
    private lastScrollTop = 0;

    onScroll(event: any) {
        const scrollTop = event.detail?.scrollTop ?? 0;
        this.hideHeader = scrollTop > this.lastScrollTop && scrollTop > 50;
        this.lastScrollTop = scrollTop;
    }

    removeIngredient(index: number) {
        if (!this.recipe) return;

        this.recipe.ingredients.splice(index, 1);
        this.originalIngredientsOrder = [...this.recipe.ingredients];
    }


    addIngredient() {
        if (!this.recipe) return;

        this.recipe.ingredients.push({
            name: '',
            quantity: 0,
            unit: ''
        });

        // Mise à jour de la liste originale
        this.originalIngredientsOrder = [...this.recipe.ingredients];

        // Si tri actif, on trie à nouveau immédiatement
        if (this.sortByName) {
            this.recipe.ingredients.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }
    }


    // Méthode de tri par nom
    sortByName = false;

    onSortChange() {
        if (!this.recipe) return;

        if (this.sortByName) {
            // Ici, je trie par le nom
            this.recipe.ingredients.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        } else {
            // Il faut restaurer l'ordre original
            this.recipe.ingredients = [...this.originalIngredientsOrder];
        }
    }

    isAnyIngredientInvalid(): boolean {
        if (!this.recipe) return true;

        return this.recipe.ingredients.some(ing =>
            !ing.name?.trim() ||
            !ing.unit?.trim() ||
            ing.quantity === null ||
            ing.quantity === undefined ||
            Number(ing.quantity) <= 0
        );
    }

}
