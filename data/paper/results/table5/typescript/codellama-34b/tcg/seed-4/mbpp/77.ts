function is_Diff(n: number): boolean {
   if (n % 11 === 0) {
      return true;
   } else {
      return false;
   }
}

// Usage Example:
const isDivisibleBy11 = is_Diff(12);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find whether a number is divisible by 11.