
function rearrange_bigger(n: number): any {
  const digits: Array<number> = n.toString().split('').map((digit) => Number.parseInt(digit, 10));
  let res: number = 0;
  for (let i = 0; i < digits.length; i++) {
    const digit = digits[i];
    res = res * 10 + digit;
  }
  return res;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to create the next bigger number by rearranging the digits of a given number.
