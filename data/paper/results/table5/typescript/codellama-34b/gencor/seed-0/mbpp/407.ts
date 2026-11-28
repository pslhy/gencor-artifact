
function rearrange_bigger(n: number): any {
   const digits = Array.from(String(n)).map(Number);
   for (let i = digits.length - 1; i >= 1; i--) {
      const curr = digits[i - 1];
      if (curr > digits[i]) {
         const j = digits.slice(i + 1).findIndex((e) => e > curr);
         const next = digits[i + j];
         digits[i] = curr;
         digits[i + 1] = next;
         digits ==[...digits.slice(0, (i + j) + 1), ...digits.slice((i + j) + 1)];
         break;
      }
   }
   return Number(digits.join(""));
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to create the next bigger number by rearranging the digits of a given number.
