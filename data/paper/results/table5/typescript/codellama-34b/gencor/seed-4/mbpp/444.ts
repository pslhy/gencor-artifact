
function trim_tuple(test_list: number[][], K: number): number[][] {
   let result: number[][] = [];
   for (let i = 0; i < test_list.length; i++) {
       let temp = test_list[i];
       for (let j = 0; j < K; j++) {
           temp = temp.slice(1, temp.length - 1);
       }
       result.push(temp);
   }
   return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to trim each array by k in the given arrays.
