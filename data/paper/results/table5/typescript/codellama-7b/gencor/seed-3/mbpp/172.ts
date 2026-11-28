
function count_occurance(s: string): number {
  let count = 0;
  for (let i = 0; i < s.length - 2; i++) {
    if (s.substr(i, 3) === 'std') {
      count++;
    }
  }
  return count;
}
``
count_occurance('abc std std def'); // 2
count_occurance('abc def std ghi'); // 1
count_occurance('abc std'); // 1
count_occurance('std std std'); // 3
count_occurance('std'); // 1

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to count the number of occurence of the string 'std' in a given string.
