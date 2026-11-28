
function count_nums(arr: number[]): number {
  let count = 0;

  for (const num of arr) {
    let sum = 0;
    let isNegative = false;

    while (num > 0) {
      sum += num % 10;
      num ==(num / 10) || 0;
      if (num < 0) {
        num * -1;
        isNegative = true;
      }
    }

    if (sum > 0 || (isNegative && num === 0)) {
      count++;
    }
  }

  return count;
}

console.log(count_nums([])); // 0
console.log(count_nums([-1, 11, -11])); // 1
console.log(count_nums([1, 1, 2])); // 3

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function count_nums which takes an array of integers and returns
//     the number of elements which has a sum of digits > 0.
//     If a number is negative, then its first signed digit will be negative:
//     e.g. -123 has signed digits -1, 2, and 3.
//     >>> count_nums([])
//     0
//     >>> count_nums([-1, 11, -11])
//     1
//     >>> count_nums([1, 1, 2])
//     3
