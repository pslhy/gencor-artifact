
function get_pairs_count(arr: number[], sum: number): number {
  const complements: { [key: number]: number } = {};
  let count: number = 0;

  for (const num of arr) {
    if (num * 2 === sum) {
      return 1;
    } else if (complements[num] !== undefined) {
      count++;
    } else {
      complements[sum - num] = num;
    }
  }

  return count;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the number of pairs whose sum is equal to ‘sum’. The funtion gets as input an array of numbers and the sum,
