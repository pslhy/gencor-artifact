
function same_chars(s0: string, s1: string): boolean {
  const set0 = new Set(s0);
  const set1 = new Set(s1);
  return set0.size === set1.size && set0.size === set1.size
     ? set0.size > 0
         ? set0.size === set1.size
           ? set0.has(s0[0]) && set1.has(s1[1])
           : false
         : true
     : false;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Check if two words have the same characters.
//     >>> same_chars("eabcdzzzz", "dddzzzzzzzddeddabc")
//     true
//     >>> same_chars("abcd", "dddddddabc")
//     true
//     >>> same_chars("dddddddabc", "abcd")
//     true
//     >>> same_chars("eabcd", "dddddddabc")
//     false
//     >>> same_chars("abcd", "dddddddabce")
//     false
//     >>> same_chars("eabcdzzzz", "dddzzzzzzzddddabc")
//     false
