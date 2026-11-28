function add_string(list_: any[], string: string): string[] {
  const res = [];
  for (const l of list_) {
    res.push(string + l);
  }
  return res;
}

const array = [1, 2, 'cat', 4, 5, 6];
const formatted_array = add_string(array, 'Adding string to the array: ');

// Output: ['Adding string to the array: 1', 'Adding string to the array: 2', 'Adding string to the array: cat', 'Adding string to the array: 4', 'Adding string to the array: 5', 'Adding string to the array: 6']`;


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to apply a given format string to all of the elements in an array.