function concatenate_tuple(test_tup: [string, string, number, string]): string {
    let result = ""
    for (let i = 0; i < test_tup[0].length; i++) {
        result += test_tup[0][i];
        result += test_tup[1][i];
        result += test_tup[2].toString()[i];
        result += test_tup[3][i];
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to concatenate each element of array by the delimiter.