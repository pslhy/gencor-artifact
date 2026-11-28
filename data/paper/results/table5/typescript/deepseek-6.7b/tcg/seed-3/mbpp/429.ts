function and_tuples(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] {
    let result: [number, number, number, number] = [0, 0, 0, 0];
    result[0] = test_tup1[0] & test_tup2[0];
    result[1] = test_tup1[1] & test_tup2[1];
    result[2] = test_tup1[2] & test_tup2[2];
    result[3] = test_tup1[3] & test_tup2[3];
    return result;
}

let array1: [number, number, number, number] = [1, 2, 3, 4];
let array2: [number, number, number, number] = [5, 6, 7, 8];

// Test the function
let resultArray = and_tuples(array1, array2);

// Print the resultArray
for (let i = 0; i < resultArray[0]; i++) {
    for (let j = 0; j < resultArray[1]; j++) {
        for (let k = 0; k < resultArray[2]; k++) {
            for (let l = 0; l < resultArray[3]; l++) {
                // this will print the parent arrays for all 4 loops
                array1[0] = i;
                array1[1] = j;
                array1[2] = k;
                array1[3] = l;
                // Print array1
                for (let n = 0; n < array1[0]; n++) {
                    for (let m = 0; m < array1[1]; m++) {
                        // Print array1[0] and array1[1]
                    }
                }
                for (let o = 0; o < array1[2]; o++) {
                    // Print array1[2]
                }
                for (let p = 0; p < array1[3]; p++) {
                    // Print array1[3]
                }
            }
        }
    }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the elementwise and arrays from the given two arrays.