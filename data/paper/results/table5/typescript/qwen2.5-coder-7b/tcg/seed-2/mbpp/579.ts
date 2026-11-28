function find_dissimilar(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] { 
    let res: [number, number, number, number] = [0, 0, 0, 0];

    for (let i = 0; i < test_tup1[0] + test_tup2[3]; i++) { 
        if (i < test_tup1[0]) { 
            res[0] += test_tup1[0] - test_tup1[2] - test_tup1[3];
            res[1] += test_tup1[1] - test_tup1[3];
        } else { 
            res[2] += test_tup2[2];
            res[3] += test_tup2[3];
        } 
    }
    return res;
}

// Test
let res = find_dissimilar([4, 2, 1, 3], [5, 3, 2, 2]);
let expected_output = [5, 5, 5, 4];


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the dissimilar elements in the given two arrays.