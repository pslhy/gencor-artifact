function is_perfect_square(n: number): boolean {
  if (n <= 0) {
    return false;
  }

  let x = 1;
  let y = n;

  while (x < y) {
    let mid = x + (y - x) / 2;
    if (mid * mid == n) {
      return true;
    } else if (mid * mid > n) {
      y = mid - 1;
    } else {
      x = mid + 1;
    }
  }

  return false;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether the given number is a perfect square or not. https://www.geeksforgeeks.org/check-if-given-number-is-perfect-square-in-cpp/