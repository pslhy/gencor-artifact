function find_dissimilar(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] {
    let result: [number, number, number, number] = [0, 0, 0, 0];
    const len1 = test_tup1[0].toString().length;
    const len2 = test_tup2[0].toString().length;

    for (let i = 0; i < 4; i++) {
        if (test_tup1[0] !== test_tup2[0] || test_tup1[1] !== test_tup2[1] || test_tup1[2] !== test_tup2[2] || test_tup1[3] !== test_tup2[3]) {
            if (len1 === len2) {
                result[0] = test_tup1[0];
                result[1] = test_tup1[1];
                result[2] = test_tup1[2];
                result[3] = test_tup1[3];
            } else if (len1 > len2) {
                result[0] = test_tup1[0];
                result[1] = test_tup1[1];
                result[2] = test_tup1[2];
                result[3] = test_tup1[3];
            } else {
                result[0] = test_tup2[0];
                result[1] = test_tup2[1];
                result[2] = test_tup2[2];
                result[3] = test_tup2[3];
            }
        }
    }
    
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the dissimilar elements in the given two arrays.