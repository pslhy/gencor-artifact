function tuple_to_dict(test_tup: [number, number, number, number, number, number]): {[key: number]: number} {
  let dict: {[key: number]: number} = {};
  for (let i = 0; i < test_tup[0].toString().length; i++) {
    dict[test_tup[0].toString().charCodeAt(i)] = test_tup[1].toString().charCodeAt(i);
  }
  return dict;
}
// Example usage:
const test_tuple1: [number, number, number, number, number, number] = [1, 2, 3, 4, 5, 6];
const dict1 = tuple_to_dict(test_tuple1);
const test_tuple2: [number, number, number, number, number, number] = [7, 8, 9, 10, 11, 12];
const dict2 = tuple_to_dict(test_tuple2);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert the given array to a key-value object using adjacent elements. https://www.geeksforgeeks.org/tsthon-convert-array-to-adjacent-pair-object/