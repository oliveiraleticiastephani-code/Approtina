import { getRandomTip, educationalTips } from '../educational-content';

describe('getRandomTip', () => {
  it('should return a tip that exists in the educationalTips array', () => {
    const randomTip = getRandomTip();
    // Check if the returned tip is one of the tips in the array
    const tipExists = educationalTips.some(tip => tip.id === randomTip.id);
    expect(tipExists).toBe(true);
  });

  it('should return an object with id, title, and content properties', () => {
    const randomTip = getRandomTip();
    expect(randomTip).toHaveProperty('id');
    expect(randomTip).toHaveProperty('title');
    expect(randomTip).toHaveProperty('content');
  });
});
