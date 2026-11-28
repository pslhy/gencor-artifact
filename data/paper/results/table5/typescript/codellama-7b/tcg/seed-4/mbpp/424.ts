function extract_rear(test_tuple: [string, string, string]): string[] {
  const arr: string[] = [];

  for (let i = test_tuple[0].length - 1; i >= 0; i--) {
    arr.push(test_tuple[0][i]);
  }

  return arr;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract only the rear index element of each string in the given array.