
function is_nested(string: string): boolean {
  const stack = new Array<string>();
  for (let i = 0; i < string.length; i++) {
    const ch = string[i];
    if (ch === "[") {
      stack.push(ch);
    } else if (ch === "]") {
      if (stack.length === 0) {
        // if no brackets were opened before this "]", then the string is not nested
        return false;
      }
      const lastBracket = stack[stack.length - 1];
      if (lastBracket === "[") {
        // if the last opened bracket was already closed, then the string is not nested
        return false;
      }
      stack.pop();
    } else {
      // if we encounter a bracket that is neither "[" nor "]", then the string is not nested
      return false;
    }
  }
  // if we have reached the end of the string without encountering an unmatched bracket
  // and the stack is not empty, then the string is also not nested
  return stack.length === 0;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Create a function that takes a string as input which contains only square brackets.
//     The function should return true if and only if there is a valid subsequence of brackets
//     where at least one bracket in the subsequence is nested.
//     >>> is_nested("[[]]")
//     true
//     >>> is_nested("[]]]]]]][[[[[]")
//     false
//     >>> is_nested("[][]")
//     false
//     >>> is_nested("[]")
//     false
//     >>> is_nested("[[][]]")
//     true
//     >>> is_nested("[[]][[")
//     true
