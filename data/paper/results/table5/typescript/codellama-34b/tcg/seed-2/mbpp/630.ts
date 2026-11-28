function get_coordinates(test_tup: [number, number]): number[][] {
    let output: number[][] = [];
    for (let i = 0; i < test_tup[0].toString().length; i++) {
        if (test_tup[1].toString()[i] === '1') {
            output.push([test_tup[0].toString()[i], test_tup[0].toString()[i+1]]
        .join('').toUpperCase().slice(-2).split("").map(Number));
        }
    }
    return output;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract all the adjacent coordinates of the given coordinate array.