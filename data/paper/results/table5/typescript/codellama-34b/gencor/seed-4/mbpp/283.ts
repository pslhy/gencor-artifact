
function validate(n: number): boolean {
   const digits: Record<string, number> = {};
   const strN = n.toString();
   for (const digit of strN) {
       digits[digit] = (digits[digit] || 0) + 1;
   }
   for (const digit of Object.keys(digits)) {
       if (digits[digit] > parseInt(digit, 10)) {
           return false;
       }
   }
   return true;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function takes in an integer and check whether the frequency of each digit in the integer is less than or equal to the digit itself.
