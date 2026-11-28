function add_pairwise(test_tup: [number, number, number, number, number]): [number, number, number, number] {
  let result: [number, number, number, number] = [0, 0, 0, 0];
  for (let i = 0; i < test_tup[1].toString().length - 1; i++) {
      const num = test_tup[1].toString()[i] + test_tup[1].toString()[i + 1];
      result[1] += Number(num);
    }
  return result;
 }


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the pairwise addition of the neighboring elements of the given array.