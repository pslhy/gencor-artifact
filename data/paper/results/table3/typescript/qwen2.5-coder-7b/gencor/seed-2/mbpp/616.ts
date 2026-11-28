
function tuple_modulo(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] { 
    let res: [number, number, number, number] = test_tup1.map((ele, index) => ele % test_tup2[index]) 
    .reduce((acc: [number, number, number, number], curr: number, index: number) => {
        acc[index] = curr;
        return acc;
    }, [0, 0, 0, 0]);
    return res; 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function which takes two arrays of the same length and performs the element wise modulo.
