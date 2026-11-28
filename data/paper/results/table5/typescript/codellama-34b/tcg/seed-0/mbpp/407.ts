function rearrange_bigger(n: number): any {
   const digits = Array.from(String(n).toString(), Number);
   for (let i = digits.length - 1; i >= 1; i--) {
      const curr = digits[i - 1];
      const next = digits[i];
      if (curr < next) {
         const min = Math.min(curr + 1, 9);
         const max = Math.max(curr - 1, 0);
         const temp = digits[i - 1];
         digits[i - 1] = digits[i];
         digits[i] = temp;
      }
   }
   return digits.join('');
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to create the next bigger number by rearranging the digits of a given number.