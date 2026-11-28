function sum_average(number: number): [number, number] {
  const sum = (number * (number + 1)) / 2;
  const average = sum / number;
  return [sum, average];
}

// example usage
const result = sum_average(5);
const sum = result[0]; // 15
const average = result[1]; // 3


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find sum and average of first n natural numbers.