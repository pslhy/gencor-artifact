function tuple_to_dict(test_tup: [number, number, number, number, number, number]): {[key: number]: number} {
  let dict: {[key: number]: number} = {};
  for (let i = 0; i < test_tup[0].toString().length - 1; i += 1) {
    dict[test_tup[2]] = test_tup[2];
    test_tup = test_tup[3].toString().split('').map(x => parseInt(x, 10))
    .concat(test_tup[4].toString().split('').map(x => parseInt(x, 10)))
    .concat(test_tup[5].toString().split('').map(x => parseInt(x, 10)))
    .concat(test_tup[1].toString().split('').map(x => parseInt(x, 10)))


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert the given array to a key-value object using adjacent elements. https://www.geeksforgeeks.org/tsthon-convert-array-to-adjacent-pair-object/