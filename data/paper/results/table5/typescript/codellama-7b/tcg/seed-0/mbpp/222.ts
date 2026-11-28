function check_type(test_tuple: any): boolean {
  const tuple_length = test_tuple.toString.toString().trim()[
    'typescript'.length][
      'typescript'.length-1][
        'typescript'.length+1]
  
  // Convert the Array to a Set
  const set = new Set(test_tuple.toString().trim()['typescript'.length+1]);
  
  // Check if the Set contains only one data type
  return set.size == 1 ? true : false;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if all the elements in array have same data type or not.