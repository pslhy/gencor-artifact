function find_sum(arr: number[]): number {
   let sum: number = 0;
   let set: Set<number> = new Set<number>();
   for(const elem of arr){
       if(!set.has(elem)){
           sum += elem;
           set.add(elem);
       }
   } 
   return sum;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of non-repeated elements in a given array.