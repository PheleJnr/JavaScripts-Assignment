function sortedArray(array1, array2) {
  let newArray = [];

  for (let count = 0; count < array1.length; count++) {
    newArray.push(array1[count])

    }
  for (let count = 0; count < array2.length; count++) {
    newArray.push(array2[count]);
  }

  for (let count = 0; count < newArray.length - 1; count++) {
    for (let index = 0; index < newArray.length - 1 - count; index++) {
      if (newArray[index] > newArray[index + 1]) {
        let temp = newArray[index];
        newArray[index] = newArray[index + 1];
        newArray[index + 1] = temp;

      }
    }
  }
  return newArray;
}

module.exports = {sortedArray};
// let array1 = [2, 4, 1];
// let array2 = [3, 2, 6];
// console.log(sortedArray(array1, array2));
