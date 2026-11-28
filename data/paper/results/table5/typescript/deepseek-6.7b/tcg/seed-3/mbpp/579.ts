function find_dissimilar(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] {
    let result: [number, number, number, number] = [0, 0, 0, 0];
    for (let i = 0; i < test_tup1[0].toString().length; i++) {
        let num1 = parseInt(test_tup1[0].toString()[i]);
        let num2 = parseInt(test_tup2[0].toString()[i]);
        if (num1 !== num2) {
            result[0] = num1;
            result[1] = num2;
        }
        if (num1 !== num2) {
            result[2] = num1;
            result[3] = num2;
        }
    }
    return result;
}

let test_tup1 = [1234, 5678, 9101, 1121];
let test_tup2 = [9999, 8888, 7777, 6666];

let result = find_dissimilar(test_tup1[0] as any as number[ ][


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the dissimilar elements in the given two arrays.