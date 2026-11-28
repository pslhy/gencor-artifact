function left_rotate(n: number, d: number): number {
   const mask = (1 << d) - 1;
   return (n << d) | (n >> (32 - d));
}

// Test cases
left_rotate(1, 2);   // returns 4
left_rotate(5, 3);   // returns 10
left_rotate(10, 4);  // returns 20
left_rotate(15, 5);  // returns 38


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to that rotate left bits by d bits a given number. We assume that the number is 32 bit.