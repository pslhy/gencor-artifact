
function index_multiplication(test_tup1: number[][], test_tup2: number[][]): number[][] {
    let result: number[][] = [];
    for(const test_tup of test_tup1) {
        const row = new Array(test_tup.length).fill(1);
        for(let j = 0; j < test_tup.length; j++) {
            const el = test_tup[j];
            if(test_tup2.length > j && el != null) {
                row[j] = el * test_tup2[j][0];
            } else {
                row[j] = 0;
            }
        }
        result.push(row);
    }
    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to perform index wise multiplication of array elements in the given two arrays.
