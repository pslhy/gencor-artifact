
function get_coordinates(test_tup: [number, number]): number[][] {
  let res: number[][] = [];
  for (let i = 0; i < test_tup.length; i++) {
    if (i - 1 >= 0) {
      res.push([test_tup[i], test_tup[i - 1]]);
    }
    if (i + 1 < test_tup.length) {
      res.push([test_tup[i], test_tup[i + 1]]);
    }
  }
  return res;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract all the adjacent coordinates of the given coordinate array.
