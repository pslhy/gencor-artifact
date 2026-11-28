
function max_of_nth(test_list: number[][], N: number): number {
  if(test_list.length === 0){
    return -1;
  }
  return Math.max(...(test_list.reduce((acc: number[], val: number[]) => {
    return acc.concat(val[test_list[0].length - N -1]);
  })));
}

const matrix = [[1, 2, 3, 4, 5], [10, 20, 30, 40, 50], [25, 50, 75, 100, 125]];
const max = max_of_nth(matrix, 1);
console.log(max); // 50

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function which given a matrix represented as an array of arrays returns the max of the n'th column.
