import {Component, Input, OnInit} from '@angular/core';
import {
    IonCard, IonCol, IonRow,
} from '@ionic/angular/standalone';
import {Recipe} from 'src/app/data/recipe';

@Component({
    selector: 'app-recipe',
    templateUrl: './recipe.component.html',
    styleUrls: ['./recipe.component.scss'],
    standalone: true,
    imports: [
        IonCard,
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
