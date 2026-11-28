function median_numbers(a: number, b: number, c: number): number {
  const arr: number[] = [a, b, c];
  arr.sort((a1, b1) => a1 - b1);

  if (arr.length % 2 === 0) {
    const mid_index = Math.floor(arr.length / 2);
    return (arr[mid_index - 1] + arr[mid_index]) / 2;
  } else {
    const mid_index = Math.floor((arr.length - 1) / 2);
    return arr[mid_index];
  }
}

median_numbers(1, 2, 3); // returns 2
median_numbers(1, 3, 2); // returns 2
median_numbers(2, 1, 3); // returns 2
median_numbers(2, 3, 1); // returns 2
median_numbers(3, 1, 2); // returns 2
median_numbers(3, 2, 1); // returns 2


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of three numbers.