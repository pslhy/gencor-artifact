
function is_decimal(num: string): boolean {
  if(isNaN(num as any)) return false;
  if(!/\./.test(num)) return true;
  const parts = num.split('.');
  if(parts[0].length > 0) return false;
  return parts[1].length <= 2;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether a given string is a decimal number with a precision of 2.
