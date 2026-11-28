function is_Diff(n: number): boolean {
  if (n == 11) {
    return true;
  }
  let rev = 0;
  let temp = Math.abs(n);
  while (temp > 0) {
    rev = rev * 10 + temp % 10;
    temp = Math.floor(temp / 10);
  }
  return rev % 11 == 0;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find whether a number is divisible by 11.