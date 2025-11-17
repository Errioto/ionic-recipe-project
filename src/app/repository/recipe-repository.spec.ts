import { RecipeRepository } from './recipe-repository';

describe('RecipeRepository', () => {
  it('should create an instance', () => {
    expect(new RecipeRepository()).toBeTruthy();
  });
});
