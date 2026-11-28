function get_equal(Input: number[][]): boolean {
  const sizes = Array.from(new Set(Input.map(i => i.length)) as number[]);
  if (sizes.length !== 1) {
    return false;
  }
  return true;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find whether all the given arrays have equal length or not.