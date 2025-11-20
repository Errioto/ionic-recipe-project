import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {
    IonBackButton,
    IonButtons, IonCard, IonChip, IonCol,
    IonContent,
    IonHeader, IonIcon, IonLabel, IonRow,
    IonTitle,
    IonToolbar
} from '@ionic/angular/standalone';
import {ActivatedRoute} from '@angular/router';
import {RecipeRepository} from "../../repository/recipe-repository";
import {Recipe} from "../../data/recipe";

/* Import très long et relou des icônes de Ionic*/
import { add } from 'ionicons/icons';
import { remove } from 'ionicons/icons';
import { options } from 'ionicons/icons'
import {addIcons} from "ionicons";

@Component({
    selector: 'app-recipe-details',
    templateUrl: './recipe-details.page.html',
    styleUrls: ['./recipe-details.page.scss'],
    standalone: true,
    imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonBackButton, IonRow, IonCol, IonCard, IonIcon, IonChip, IonLabel]
})
export class RecipeDetailsPage implements OnInit {

    recipe : Recipe|undefined = undefined;

    // Injection par constructeur.
    // Il est préférable d'utiliser la méthode inject() mais ce n'est pas ce que le cours demande...
    // eslint-disable-next-line @angular-eslint/prefer-inject
    constructor(private recipeRepository: RecipeRepository, private route: ActivatedRoute) {
        addIcons({ add });
        addIcons({ remove });
        addIcons({ options });
    }

    ngOnInit() {
        console.log("Recipe Details Page Loaded");
        const name = this.route.snapshot.paramMap.get('name');
        if (name != null) {
            this.recipe = this.recipeRepository.getRecipeByName(name);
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

}
