function is_Monotonic(A: number[]): boolean {
  if(A.length <= 1)
    return true;

  let flag = true;
  for(let i = 1; i < A.length; i++) {
    if(A[i] != A[i - 1]) {
      flag = false;
      break;
    }
  }

  return flag;
}

// Example usage:
let A = [1, 2, 3, 4, 5];
let B = [1, 2, 3, 4];

if(is_Monotonic(A))
  // A is monotonic
else
  // A is not monotonic

if(is_Monotonic(B))
  // B is monotonic
else
  // B is not monotonic


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to check whether the given array is monotonic or not.