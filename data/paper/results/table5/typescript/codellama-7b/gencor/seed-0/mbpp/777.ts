
function find_sum(arr: number[]): number {
  const set = new Set(arr);
  return [...set].reduce((acc: number, ele: number) => {
    if (arr.filter((x) => x === ele).length === 1) {
      acc += ele;
    }
    return acc;
  }, 0);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of non-repeated elements in a given array.
