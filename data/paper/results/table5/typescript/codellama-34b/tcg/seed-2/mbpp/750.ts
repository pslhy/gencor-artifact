function add_tuple(test_list: number[], test_tup: [number, number]): number[] {
    return test_list.concat(test_tup[0].toExponential() + ', ' + test_tup[1].toExponential() + 'i)'.split('i).map(parseFloat);).toExponential() + ' + ' + test_tup[1].toExponential() + ' + ' + test_tup[1].toExponential();}));}()}')


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to add the given array to the given array.