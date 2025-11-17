import { TestBed } from '@angular/core/testing';

import { RecipeRepositoryDummyImpl } from './recipe-repository-dummy-impl';

describe('RecipeRepositoryDummyImpl', () => {
  let service: RecipeRepositoryDummyImpl;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecipeRepositoryDummyImpl);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
