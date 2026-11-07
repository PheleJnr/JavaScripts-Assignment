const {sortedArray} = require('./sortedArray.js');

describe('sortedArray', () => {

  test('should merge and sort two unsorted arrays of numbers', () => {
    const array1 =[2, 4, 1];
    const array2 =[3, 2, 6];
    const newArray = sortedArray(array1, array2);

    expect(sortedArray(array1, array2)).toEqual([1,2,2,3,4,6]);
  });
  });
