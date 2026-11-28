function get_coordinates(test_tup: [number, number]): number[][] { 
  let res: number[][] = [];
  let dirs: [number, number][] = [[1, 0], [0, 1], [-1, 0], [0, -1]];

  for (let [dx, dy] of dirs) {
    res.push([test_tup[0] + dx, test_tup[1] + dy]);
  }

  return res;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract all the adjacent coordinates of the given coordinate array.