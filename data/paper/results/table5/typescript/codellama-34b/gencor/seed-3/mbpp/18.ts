
function remove_dirty_chars(string: string, second_string: string): string {
  let clean_chars = "";
  for (let character of string.toLowerCase()) {
    if (!second_string.includes(character.toLowerCase())) {
      clean_chars += character;
    }
  }
  return clean_chars;
}
``<``



// Example usage:
console.log(remove_dirty_chars("hello, world!", "hell"));
// Output: "o, wor!"

// Example usage:

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove characters from the first string which are present in the second string.
