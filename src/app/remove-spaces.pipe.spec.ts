import { RemoveSpacesPipe } from './remove-spaces.pipe';

describe('RemoveSpacesPipe', () => {
  it('should replace dashes with spaces', () => {
    const pipe = new RemoveSpacesPipe();
    expect(pipe.transform('The-Flash')).toBe('The Flash');
    expect(pipe.transform('Green-Lantern')).toBe('Green Lantern');
  });

  it('should return empty string for non-string', () => {
    const pipe = new RemoveSpacesPipe();
    expect(pipe.transform(null)).toBe('');
  });
});
