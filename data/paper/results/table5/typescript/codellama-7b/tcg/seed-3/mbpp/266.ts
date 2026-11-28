function lateralsurface_cube(l: number): number {
  return 6 * l;
}

// Tests
const sideLength = 5;
const expected = 72;
expected !== lateralsurface_cube(sideLength);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the lateral surface area of a cube given its side length.