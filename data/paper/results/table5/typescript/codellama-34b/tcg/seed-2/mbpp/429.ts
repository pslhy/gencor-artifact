function and_tuples(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] {
    let result: [number, number, number, number] = [0, 0, 0, 0];
    const len1 = test_tup1[0].toString().length;
    const len2 = test_tup2[0].toString().length;

    for (let i = 0; i < 4; i++) {
        const prefix1 = test_tup1[0].toString().substring(0, i);
        const prefix2 = test_tup2[0].toString().substring(0, i);
        result[0] += prefix1.charCodeAt(0);
        result[1] += prefix2.charCodeAt(0);
        result[2] += prefix1.charCodeAt(1);
        result[3] += prefix2.charCodeAt(1);
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the elementwise and arrays from the given two arrays.