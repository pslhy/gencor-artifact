function first_non_repeating_character(str1: string): string | undefined {
  const char_map: { [char: string]: boolean } = {};

  for (const char of str1) {
    if (char_map[char]) {
      char_map[char] = true;
    } else {
      char_map[char] = false;
    }
  }

  for (const char of str1) {
    if (!char_map[char]) {
      return char;
    }
  }

  return undefined;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the first non-repeated character in a given string.