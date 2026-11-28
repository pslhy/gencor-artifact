function merge_sorted_list(num1: number[], num2: number[], num3: number[]): number[] {
  let result: number[] = [];

  while (num1.length && num2.length && num3.length) {
    if (num1[0] < num2[0]) {
      result.push(num1.shift()!);
    } else {
      result.push(num2.shift()!);
    }
    if (num3[0] < num2[0] && num3[0] < num1[0]) {
      result.push(num3.shift()!);
    }
  }

  return result.concat(num1).concat(num2).concat(num3);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three arrays into a single sorted array.