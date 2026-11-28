
function get_coordinates(test_tup: [number, number]): number[][] { 
  let res: number[][] = []; 
  let arr1: number[] = [-1, 0, 1]; 
  let arr2: number[] = arr1; 
  for (let x of arr1) { 
    for (let y of arr2) { 
      if (x !== 0 || y !== 0) 
        res.push([test_tup[0] + x, test_tup[1] + y]); 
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
