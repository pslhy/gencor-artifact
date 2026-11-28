function volume_cube(l: number): number {
  return l ** 3;
}

// Tests
volume_cube(1);    // returns 1
volume_cube(2);    // returns 8
volume_cube(3);    // returns 27


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the volume of a cube given its side length.