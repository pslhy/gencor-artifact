function unique_product(list_data: number[]): number {
  const unique_data: number[] = Array.from(new Set(list_data).values());

  return unique_data.reduce((acc: number, el: number) => acc * el, 1);
}

const input_list: number[] = [1, 2, 3, 4, 4, 5, 6, 7, 8, 9, 10];

const result = unique_product(input_list);

// result -> 3628800; (1 * 2 * 3 * 4 * 5 * 6 * 7 * 8 * 9 * 10)


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to calculate the product of the unique numbers in a given array.