
function count_Occurrence(tup: any, lst: any[]): number {
   let counts: Record<any, number> = {};
   for (let i = 0; i < lst.length; i++) {
       if (lst[i] && lst[i] !== tup) {
           counts[lst[i]] = (counts[lst[i]] || 0) + 1;
       }
   }
   return counts[tup] || 0;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the occurence of all elements of array in an array.
