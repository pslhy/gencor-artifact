function all_unique(test_list: number[]): boolean {
  const unique_elements: Set<number> = new Set(test_list);
  return unique_elements.size === test_list.length;
}

// Usage
const unique: boolean = all_unique([1, 2, 3, 4, 5]); // returns true
const non_unique: boolean = all_unique([1, 2, 2, 3, 4, 5]); // returns false


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to check if the elements of a given array are unique or not.