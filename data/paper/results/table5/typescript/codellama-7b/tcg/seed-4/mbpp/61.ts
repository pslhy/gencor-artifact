function count_Substrings(s: string): number {
  let count: number = 0;
  for (let i: number = 0; i < s.length; i++) {
    let substr: string = s.slice(i);
    let sum: number = substr.split("").reduce((a: number, b: string) => Number(a) + Number(b), 0);
    if (sum === substr.length) {
      count++;
    }
  }
  return count;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the number of substrings with the sum of digits equal to their length.