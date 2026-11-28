
function specialFilter(nums: number[]): number {
  let count = 0;
  for (const num of nums) {
    if (num > 10 && isFinite(num)) {
      count++;
    }
  }
  return count;
}

function isFinite(num: number): boolean {
  const str = num.toString();
  return str[0] === str[str.length - 1] &&
         (str[0] === '1' || str[0] === '3' || str[0] === '5' || str[0] === '7' || str[0] === '9');
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes an array of numbers as input and returns
//     the number of elements in the array that are greater than 10 and both
//     first and last digits of a number are odd (1, 3, 5, 7, 9).
//     For example:
//     >>> specialFilter([15, -73, 14, -15])
//     1
//     >>> specialFilter([33, -2, -3, 45, 21, 109])
//     2
