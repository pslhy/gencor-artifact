
function find_first_occurrence(A: number[], x: number): number {
  if(A.length == 0 || x == null){
    return -1;
  }
  let lo: number = 0;
  let hi: number = A.length - 1;
  let mid: number;
  while(hi != lo){
    mid = (lo + hi) / 2;
    if(A[mid] >= x){ hi = mid - 1;}
    else{ lo = mid + 1; }
  }
  return lo;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the index of the first occurrence of a given number in a sorted array.
