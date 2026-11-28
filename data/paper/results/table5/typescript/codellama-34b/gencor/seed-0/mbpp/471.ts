
function find_remainder(arr: number[], n: number): number {
  const mod = arr.reduce((accumulator: number, current: number) => {
    if (current === 0) {
      return n;
    } else {
      return (accumulator * current) % n;
    }
  }, 1);
  return mod;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the product of the array multiplication modulo n.
