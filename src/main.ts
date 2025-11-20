import {bootstrapApplication} from '@angular/platform-browser';
import {
    RouteReuseStrategy,
    provideRouter,
    withPreloading,
    PreloadAllModules,
} from '@angular/router';
import {
    IonicRouteStrategy,
    provideIonicAngular,
} from '@ionic/angular/standalone';

import {routes} from './app/app.routes';
import {AppComponent} from './app/app.component';
import {RecipeRepository} from './app/repository/recipe-repository';
import {RecipeRepositoryDummyImpl} from './app/repository/recipe-repository-dummy-impl';

bootstrapApplication(AppComponent, {
    providers: [
        {provide: RouteReuseStrategy, useClass: IonicRouteStrategy},
        {provide: RecipeRepository, useClass: RecipeRepositoryDummyImpl},
        provideIonicAngular(),
        provideRouter(routes, withPreloading(PreloadAllModules)),
    ],
});
