
function maximize_elements(test_tup1: number[][], test_tup2: number[][]): number[][] {
    let sum1 = test_tup1.reduce((a: number, b: number[]) => a + b.reduce((c: number, d: number) => c + d, 0), 0);
    let sum2 = test_tup2.reduce((a: number, b: number[]) => a + b.reduce((c: number, d: number) => c + d, 0), 0);

    if (sum1 > sum2) {
        return test_tup1;
    } else if (sum2 > sum1) {
        return test_tup2;
    } else {
        return sum1 < sum2 ? test_tup1 : test_tup2;
    }
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to maximize the given two arrays.
