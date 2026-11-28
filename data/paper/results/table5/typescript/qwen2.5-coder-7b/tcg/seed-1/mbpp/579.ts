function find_dissimilar(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] { 
    const res: [number, number, number, number] = test_tup1;
    for (let i = 0; i < test_tup1[1].toString().length; i++) { 
        if (test_tup1[1].toString()[i] !== test_tup2[1].toString()[i]) { 
            res[1] = parseInt(test_tup1[1].toString().split('').map((digit, idx) => idx === i ? test_tup2[1].toString()[i] as any as number | undefined as number | undefined | undefined as number | undefined | number | undefined | undefined | undefined | undefined | undefined


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the dissimilar elements in the given two arrays.