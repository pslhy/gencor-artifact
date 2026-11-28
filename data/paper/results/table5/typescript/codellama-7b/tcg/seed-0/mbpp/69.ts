function is_sublist(l: number[], s: number[]): boolean {
  const m = l.length;
  const n = s.length;
  if (m < n) {
    return false;
  }
  for (let i = 0; i <= m - n; i++) {
    let j = 0;
    while (j < n && l[i + j] === s[j]) {
      j++;
    }
    if (j === n) {
      return true;
    }
  }
  return false;
}

is_sublist([1, 2, 3, 4, 5], [2, 3, 4]);   // true
is_sublist([1, 2, 3, 4, 5], [3, 4, 5]);   // false
is_sublist([1, 2, 3, 4, 5], [1,


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether an array contains the given subarray or not.