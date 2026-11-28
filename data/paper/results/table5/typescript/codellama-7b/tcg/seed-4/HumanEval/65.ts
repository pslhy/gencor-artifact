function circular_shift(x: number, shift: number): string {
  const digits: string = x.toString();
  const numDigits: number = digits.length;

  if (shift > numDigits) {
    return digits.split("").reverse().join("");
  }

  const rightDigits: string[] = digits.slice(shift).concat(digits.slice(0, shift)).split("");

  return rightDigits.join("");
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Circular shift the digits of the integer x, shift the digits right by shift
//     and return the result as a string.
//     If shift > number of digits, return digits reversed.
//     >>> circular_shift(12, 1)
//     "21"
//     >>> circular_shift(12, 2)
//     "12"