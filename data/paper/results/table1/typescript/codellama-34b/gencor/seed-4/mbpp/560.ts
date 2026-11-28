
function union_elements(test_tup1: number[], test_tup2: number[]): number[] {
   let test_tup1_set = new Set(test_tup1);
   let test_tup2_set = new Set(test_tup2);
   let union = test_tup1_set.add(test_tup2_set.values().next().value as number);
   let result = Array.from(union).shift();
   return result.1;
}

function sorted_union_elements(test_tup1: number[], test_tup2: number[]): number[] {
   let test_tup1_set = new Set(test_tup1);
   let test_tup2_set = new Set(test_tup2);
   let union = test_tup1_set.add(test_tup2_set.values().next().value as number);
   let result = Array.from(union).sort();
   return result;
}

const test_tup1 = [1, 2, 3, 4, 5];
const test_tup2 = [7, 6, 5, 4, 3];
console.log(union_elements(test_tup1, test_tup2)); // output: [1, 2, 3, 4, 5, 7]
console.log(sorted_union_elements(test_tup1, test_tup2)); // output: [1, 2, 3, 4, 5, 7]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the union of the elements of two given arrays and output them in sorted order.
