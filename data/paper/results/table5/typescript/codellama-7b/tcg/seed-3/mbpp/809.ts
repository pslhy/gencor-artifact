function check_smaller(test_tup1: [number, number, number], test_tup2: [number, number, number]): boolean {
  if(test_tup1[0] > test_tup2[0]) return false;
  if(test_tup1[1] > test_tup2[1]) return false;
  if(test_tup1[2] > test_tup2[2]) return false;
  return true;
}

check_smaller([1, 2, 3], [2, 3, 4]); // true
check_smaller([1, 2, 3], [1, 3, 4]); // false
check_smaller([1, 2, 3], [1, 2, 4]); // false


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if each element of second array is smaller than its corresponding element in the first array.