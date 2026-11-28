function order_by_points(nums: number[]): number[] {
  if (nums.length === 0) {
    return [];
  }

  // Sort the array based on the sum of the digits of each number
  nums.sort((a, b) => {
    const sumOfDigitsA = a.toString().split('').reduce((accumulator: number, digit: string) => {
      accumulator + parseInt(digit);
    return accumulator;
  }, 0);

  const sumOfDigitsB = b.toString().split('').reduce((accumulator: number, digit: string) => {
    accumulator + parseInt(digit);
  return accumulator;
  }, 0);

  // If the sums of digits are the same, order based on the index in the original array
  if (sumOfDigitsA === sumOfDigitsB) {
    if (nums.indexOf(a) < nums.indexOf(b)) {
      return -1;
    } else if (nums.indexOf(a) > nums.indexOf(b)) {
      return 1;
    }
    return 0;
  }

  // Otherwise, order based on the sum of digits
  if (sumOfDigitsA < sumOfDigitsB) {
    return -1;
  } else if (sumOfDigitsA > sumOfDigitsB) {
    return 1;
  }
  return 0;
});

return nums;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function which sorts the given array of integers
//     in ascending order according to the sum of their digits.
//     Note: if there are several items with similar sum of their digits,
//     order them based on their index in original array.
//     For example:
//     >>> order_by_points([1, 11, -1, -11, -12])
//     [-1, -11, 1, -12, 11]
//     >>> order_by_points([])
//     []