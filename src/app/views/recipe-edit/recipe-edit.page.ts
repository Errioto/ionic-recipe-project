import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import {RecipeRepository} from "../../repository/recipe-repository";
import {ActivatedRoute} from "@angular/router";
import {Recipe} from "../../data/recipe";

@Component({
  selector: 'app-recipe-edit',
  templateUrl: './recipe-edit.page.html',
  styleUrls: ['./recipe-edit.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class RecipeEditPage implements OnInit {

    recipe : Recipe|undefined = undefined;

    // eslint-disable-next-line @angular-eslint/prefer-inject
  constructor(private recipeRepository: RecipeRepository, private route: ActivatedRoute) { }

  ngOnInit() {
      console.log("Recipe Edit Page Loaded");
      const name = this.route.snapshot.paramMap.get('name');
      if (name != null) {
          this.recipe = this.recipeRepository.getRecipeByName(name);
      }
  }

}
