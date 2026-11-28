function bitwise_xor(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] {
    let result: [number, number, number, number] = [0, 0, 0, 0];
    for (let i = 0; i < test_tup1[0].toString().length; i++) {
        let num1 = parseInt(test_tup1[0].toString()[i]);
        let num2 = parseInt(test_tup2[0].toString()[i]);
        if (num1 !== undefined && num2 !== undefined) {
            result[0] ^= num1 ^ num2;
        }
    }
    for (let i = 0; i < test_tup1[1].toString().length; i++) {
        let num1 = parseInt(test_tup1[1].toString()[i]);
        let num2 = parseInt(test_tup2[1].toString()[i]);
        if (num1 !== undefined && num2 !== undefined) {
            result[1] ^= num1 ^ num2;
        }
    }
    for (let i = 0; i < test_tup1[2].toString().length; i++) {
        let num1 = parseInt(test_tup1[2].toString()[i]);
        let num2 = parseInt(test_tup2[2].toString()[i]);
        if (num1 !== undefined && num2 !== undefined) {
            result[2] ^= num1 ^ num2;
        }
    }
    for (let i = 0; i < test_tup1[3].toString().length; i++) {
        let num1 = parseInt(test_tup1[3].toString()[i]);
        let num2 = parseInt(test_tup2[3].toString()[i]);
        if (num1 !== undefined && num2 !== undefined) {
            result[3] ^= num1 ^ num2;
        }
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to perform the mathematical bitwise xor operation across the given arrays.