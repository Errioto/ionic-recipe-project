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
import {ActivatedRoute, RouterLink} from '@angular/router';
import {RecipeRepository} from "../../repository/recipe-repository";
import {Recipe} from "../../data/recipe";

/* Import très long et relou des icônes de Ionic*/
import { add, remove, options, time, timer, basket, receipt, image, close, camera } from 'ionicons/icons';
import {addIcons} from "ionicons";
import {Ingredient} from "../../data/ingredient";

// Import pour la caméra
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';


@Component({
    selector: 'app-recipe-details',
    templateUrl: './recipe-details.page.html',
    styleUrls: ['./recipe-details.page.scss'],
    standalone: true,
    imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonBackButton, IonRow, IonCol, IonCard, IonIcon, IonChip, IonLabel, RouterLink]
})
export class RecipeDetailsPage implements OnInit {

    recipe : Recipe|undefined = undefined;
    initialServingNumber : number = 1;
    showImagePopup = false;


    // Injection par constructeur.
    // Il est préférable d'utiliser la méthode inject() mais ce n'est pas ce que le cours demande...
    // eslint-disable-next-line @angular-eslint/prefer-inject
    constructor(private recipeRepository: RecipeRepository, private route: ActivatedRoute) {
        addIcons({ add, remove, options, time, timer, basket, receipt, image, close, camera});
    }

    ngOnInit() {
        console.log("Recipe Details Page Loaded");
        const name = this.route.snapshot.paramMap.get('name');
        if (name != null) {
            this.recipe = this.recipeRepository.getRecipeByName(name);

            if (this.recipe) {
                this.initialServingNumber = this.recipe.serving;
            }
        }
    }

    // Éviter le changement de taille du bouton servings lors de l'augmentation/diminution du nombre de portions
    get formattedServing(): string {
        if (!this.recipe) return '';

        const value = this.recipe.serving.toString();

        // "figure space" = même largeur qu’un chiffre
        const figureSpace = '\u2007';

        // Si un seul chiffre, on ajoute un "figureSpace" devant
        return value.length === 1 ? figureSpace + value : value;
    }




    // Cacher la barre de navigation lors du défilement
    hideHeader = false;
    private lastScrollTop = 0;

    onScroll(event: any) {
        const scrollTop = event.detail?.scrollTop ?? 0;
        this.hideHeader = scrollTop > this.lastScrollTop && scrollTop > 50;
        this.lastScrollTop = scrollTop;
    }

    onSub() {
        if (this.recipe && this.recipe.serving > 1) this.recipe.serving--;
    }

    onAdd() {
        if (this.recipe) this.recipe.serving++;
    }

    getProportion(ingredient: Ingredient): number | undefined {
        if (!this.recipe || ingredient.quantity == null) {
            return ingredient.quantity;
        }

        return Math.ceil(ingredient.quantity * (this.recipe.serving / this.initialServingNumber));
    }

    // Popup methods
    openImagePopup() {
        this.showImagePopup = true;
    }

    closeImagePopup() {
        this.showImagePopup = false;
    }

    async pickFromCamera() {
        await this.pickImage(CameraSource.Camera);
        this.closeImagePopup();
    }

    async pickFromGallery() {
        await this.pickImage(CameraSource.Photos);
        this.closeImagePopup();
    }

    private async pickImage(source: CameraSource) {
        try {
            const image = await Camera.getPhoto({
                quality: 80,
                allowEditing: false,
                resultType: CameraResultType.DataUrl,
                source
            });

            if (this.recipe && image.dataUrl) {
                this.recipe.imagePath = image.dataUrl;
            }

        } catch (err) {
            console.log('User cancelled or error:', err);
        }
    }



}
