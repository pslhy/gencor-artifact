
function sort_counter(dict1: {[key: string]: number}): [string, number][] {
   const items: [string, number][] = [];
   for (let key1: string = dict1[0].toString() ; key1 <= dict1[dict1[key1].toString()]
   .toString(); key1 = dict1[0].toString()) {
       items.push([key1, dict1[key1]]);
   }
   return items.sort((a, b) => {
       return a[1] - b[1];
   });
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an object by value.
