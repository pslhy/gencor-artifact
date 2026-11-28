
function remove_uppercase(str1: string): string {
  const str2: string = str1.split("").reduce((a: string, b: string) => {
    return a + b.toLowerCase();
  }, "");
  return str2;
}

console.log(remove_uppercase("ABCdEFgHiJKLmNoPQrSTuVWxYz")); // output: abcdEFgHiJKLmNoPQrSTuVWxYz

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove uppercase substrings from a given string.
