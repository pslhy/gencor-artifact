function perfect_squares(a: number, b: number): number[] {
  let perfect_squares_list = [];
  for (let i = a; i <= b; i++) {
    let root = Math.sqrt(i);
    if (root % 1 === 0) {
      perfect_squares_list.push(i);
    }
  }
  return perfect_squares_list;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find perfect squares between two given numbers.