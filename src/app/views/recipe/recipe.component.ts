import {Component, Input, OnInit} from '@angular/core';
import {
    IonCard
} from '@ionic/angular/standalone';
import {Recipe} from 'src/app/data/recipe';
import {RouterLink} from "@angular/router";

@Component({
    selector: 'app-recipe',
    templateUrl: './recipe.component.html',
    styleUrls: ['./recipe.component.scss'],
    standalone: true,
    imports: [
        IonCard,
        RouterLink,
    ],
})
export class RecipeComponent implements OnInit {
    @Input() recipe!: Recipe;

    constructor() {
    }

    ngOnInit() {
        console.log(this.recipe);
    }
}
