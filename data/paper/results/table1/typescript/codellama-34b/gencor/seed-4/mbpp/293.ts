
function otherside_rightangle(w: number, h: number): number {
   if (w**2 + h**2 == 1**2) {
       return Math.sqrt(w**2 + h**2);
   } else {
       throw new Error("Invalid input. The input values are not sides of a right angled triangle");
   }
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the third side of a right angled triangle.
