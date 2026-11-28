function concatenate_tuple(test_tup: [string, string, number, string]): string { 
    let res: string = ""; 
    for (let ele of test_tup[0].split(',')) {
        if (res) res += test_tup[1];
        res += ele + test_tup[3];
    }
    return res;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to concatenate each element of array by the delimiter.