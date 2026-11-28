function add_pairwise(test_tup: [number, number, number, number, number]): [number, number, number, number] {
    let result: [number, number, number, number] = [0, 0, 0, 0];
    for (let i = 0; i < test_tup[0].toString().length; i++) {
        result[0] = result[0] + test_tup[0] * test_tup[1];
    }
    for (let i = 0; i < test_tup[1].toString().length; i++) {
        result[1] = result[1] + test_tup[1] * test_tup[2];
    }
    for (let i = 0; i < test_tup[2].toString().length; i++) {
        result[2] = result[2] + test_tup[2] * test_tup[3];
    }
    for (let i = 0; i < test_tup[3].toString().length; i++) {
        result[3] = result[3] + test_tup[3] * test_tup[4];
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the pairwise addition of the neighboring elements of the given array.