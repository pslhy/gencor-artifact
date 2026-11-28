function max_product(arr: number[]): number {
  const n = arr.length;
  if (n === 0) {
    return 0;
  }

  let max_product_so_far = arr[0];
  let max_product_ending_with_i = arr[0];

  for (let i = 1; i < n; i++) {
    const num = arr[i];
    if (num > max_product_ending_with_i) {
      max_product_ending_with_i = num;
    }
    max_product_so_far = Math.max(max_product_so_far * num, max_product_ending_with_i);
  }

  return max_product_so_far;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum product formed by multiplying numbers of an increasing subsequence of that array.