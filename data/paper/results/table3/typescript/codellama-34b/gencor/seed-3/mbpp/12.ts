
function sort_matrix(M: number[][]): number[][] {
  if(M.length == 0 || M[0].length == 0){
    return M;
  }
  
  let sorted: number[][] = [];
  for(let i: number = 0; i<M.length;i++){
    let row: number[] = M[i];
    let rowSum: number = row.reduce((a: number, b: number) => a + b);
    while(sorted.length)
      {
        let front: number[] = sorted[0];
        let frontSum: number = front.reduce((a: number, b: number) => a + b);
        if(rowSum >= frontSum){
          sorted.unshift(row);
          break;
        }
        }
        sorted.push(row);
      }
  return sorted;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort a given matrix in ascending order according to the sum of its rows.
