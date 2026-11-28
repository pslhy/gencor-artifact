function tuple_modulo(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] {
    let result: [number, number, number, number] = [0, 0, 0, 0];
    const len = test_tup1 >= test_tup2 ? test_tup1 : test_tup2;
    for (let i = 0; i < len[0]; i++) {
        result[0] += test_tup1[0] % test_tup2[0];
    }
    for (let i = 0; i < len[1]; i++) {
        result[1] += test_tup1[1] % test_tup2[1];
    }
    for (let i = 0; i < len[2]; i++) {
        result[2] += test_tup1[2] % test_tup2[2];
    }
    for (let i = 0; i < len[3]; i++) {
        result[3] += test_tup1[3] % test_tup2[3];
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function which takes two arrays of the same length and performs the element wise modulo.