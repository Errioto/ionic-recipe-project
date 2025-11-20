import { RecipeRepository } from './recipe-repository';

describe('RecipeRepository', () => {
  it('should create an instance', () => {
    // @ts-ignore
      expect(new RecipeRepository()).toBeTruthy();
  });
});
