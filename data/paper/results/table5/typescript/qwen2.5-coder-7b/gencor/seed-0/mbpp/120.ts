
function max_product_tuple(list1: [number, number][]): number { 
  return list1.reduce((maxProduct: number, [x, y]: [number, number]): number => {
    const product = Math.abs(x * y);
    return product > maxProduct ? product : maxProduct;
  }, 0);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum absolute product between numbers in pairs of arrays within a given array.
