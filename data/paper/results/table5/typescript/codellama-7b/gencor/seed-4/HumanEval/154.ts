
function cycpattern_check(a: string, b: string): boolean {
  const aRotations = a.split('').map((c, i) => ({ c: c, i: i })).reverse().map((x) => x.c);
  const bRotations = b.split('').map((c, i) => ({ c: c, i: i })).reverse().map((x) => x.c);

  for (const c of bRotations) {
    if (a.includes(c)) {
      return true;
    }
  }

  return false;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You are given 2 words. You need to return true if the second word or any of its rotations is a substring in the first word
//     >>> cycpattern_check("abcd", "abd")
//     false
//     >>> cycpattern_check("hello", "ell")
//     true
//     >>> cycpattern_check("whassup", "psus")
//     false
//     >>> cycpattern_check("abab", "baa")
//     true
//     >>> cycpattern_check("efef", "eeff")
//     false
//     >>> cycpattern_check("himenss", "simen")
//     true
