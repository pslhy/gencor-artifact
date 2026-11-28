function list_to_float(test_list: [string, string][]): [number, number][] {
    return test_list.map(([a, b]) => [parseFloat(a), parseFloat(b)])
        .filter(x => !isNaN(x[0]) && !isNaN(x[1] ) && isFinite(x[0]) && isFinite(x[1] ) )
        .map(x => [parseFloat(x[0].toFixed(2)), parseFloat(x[1].toFixed(2))]  as [number, number]);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert all possible convertible elements in an array of arrays to floats.