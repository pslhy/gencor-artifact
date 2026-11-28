function get_pairs_count(arr: number[], sum: number): number {
  const complements: { [key: number]: number } = {};
  let count: number = 0;

  for (const num of arr) {
    if (num * 2 === sum) {
      // If the sum of the pair is equal to the target sum,
      // we count it if it appears an even number of times
      count++;
    } else if (sum - num) {
      // We count the number of times each complement appears
      if (complements[sum - num] === undefined) {
        complements[sum - num] = 1;
      } else {
        complements[sum - num]++;
      }
    }
  }

  // We sum the number of pairs for each complement
  for (const countValue of Object.keys(complements)) {
    count += complements[countValue as string as number];
  }

  return count;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the number of pairs whose sum is equal to ‘sum’. The funtion gets as input an array of numbers and the sum,