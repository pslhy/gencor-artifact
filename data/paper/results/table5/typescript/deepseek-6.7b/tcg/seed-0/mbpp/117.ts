function list_to_float(test_list: [string, string][]): [number, number][] {
    const result = test_list.map(([x, y]) => [parseFloat(x), parseFloat(y)]);

    // If the conversion is not possible, the result will be NaN.
    // So, we need to replace them with the original string.
    return result.map((


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert all possible convertible elements in an array of arrays to floats.