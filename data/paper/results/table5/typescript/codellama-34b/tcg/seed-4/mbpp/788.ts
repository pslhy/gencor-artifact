function new_tuple(test_list: string[], test_str: string): [string, string, string] {
   const new_tuple_list = test_list.map(item => (item + test_str));
   return [new_tuple_list[0], new_tuple_list[1], new_tuple_list[2]];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to create a new array from the given string and array.