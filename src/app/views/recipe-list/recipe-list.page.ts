import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {
    IonContent, IonGrid,
    IonHeader,
    IonTitle,
    IonToolbar,
} from '@ionic/angular/standalone';
import {RecipeRepository} from 'src/app/repository/recipe-repository';
import {RecipeComponent} from "../recipe/recipe.component";
import {Recipe} from "../../data/recipe";

@Component({
    selector: 'app-recipe-list',
    templateUrl: './recipe-list.page.html',
    styleUrls: ['./recipe-list.page.scss'],
    standalone: true,
    imports: [
        IonContent,
        IonHeader,
        IonTitle,
        IonToolbar,
        CommonModule,
        FormsModule,
        IonGrid,
        RecipeComponent,
    ],
})
export class RecipeListPage implements OnInit {

    // eslint-disable-next-line @angular-eslint/prefer-inject
    constructor(private recipeRepository: RecipeRepository) {
    }

    get recipes(): Recipe[] {
        return this.recipeRepository.recipeList;
    }

    ngOnInit() {
        console.log("Recipe List Page Loaded");
    }

    // Cacher la barre de navigation lors du défilement
    hideHeader = false;
    private lastScrollTop = 0;

    onScroll(event: any) {
        const scrollTop = event.detail?.scrollTop ?? 0;
        this.hideHeader = scrollTop > this.lastScrollTop && scrollTop > 50;
        this.lastScrollTop = scrollTop;
    }
}
