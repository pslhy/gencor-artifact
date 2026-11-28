
function check_tuplex(tuplex: (string | number)[], tuple1: any): boolean {
   if (tuple1.length !== tuplex.length) return false;
   let result: boolean = true;
   for (let i: number = 0; i < tuple1.length; i++) {
       const item: string | number = tuplex[i]; 
       if (! tuplex.includes(item)) {
          result = false;
          break;
       }
   }
   return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether an element exists within an array.
