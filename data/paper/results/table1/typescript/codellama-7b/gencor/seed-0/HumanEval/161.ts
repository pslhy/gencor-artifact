
function solve(s: string): string {
  const lowerToUpper: Record<string, string> = {};
  const upperToLower: Record<string, string> = {};

  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if (char.toUpperCase() !== char.toLocaleUpperCase()) {
      lowerToUpper[char.toLowerCase()] = char.toLocaleUpperCase();
      upperToLower[char.toLocaleUpperCase()] = char.toLowerCase();
    }
  }

  let reversedString = "";
  for (let i = s.length - 1; i >= 0; i--) {
    const char = s[i];
    if (lowerToUpper[char] || upperToLower[char]) {
      reversedString += (lowerToUpper[char] || upperToLower[char]) as string;
    } else {
      reversedString += char;
    }
  }

  return reversedString;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You are given a string s.
//     if s[i] is a letter, reverse its case from lower to upper or vise versa,
//     otherwise keep it as it is.
//     If the string contains no letters, reverse the string.
//     The function should return the resulted string.
//     Examples
//     >>> solve("1234")
//     "4321"
//     >>> solve("ab")
//     "AB"
//     >>> solve("#a@C")
//     "#A@c"
