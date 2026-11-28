
function get_Char(strr: string): string {
  let result: string = "";

  for (let i: number = 0; i < strr.length; i++) {
    const asciiValue: number = strr.charCodeAt(i);
    const newChar: string = String.fromCharCode((asciiValue + 1) % 26 + 65);
    result = result.concat(newChar);
  }

  return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the character made by adding the ASCII value of all the characters of the given string modulo 26.
