function and_tuples(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] { 
    // Using the map function to iterate over both tuples and perform bitwise AND operation on corresponding elements
    let res = test_tup1[0] & test_tup2[0];
    for (let i = 1; i < test_tup1[0].toString().length; i++) {
        res = res << 1; // Left shift to process the next bit from the first tuple
        res += test_tup1[0] & (1 << i); // AND operation with the current bit from the first tuple
        res = res << 1; // Left shift to process the next bit from the second tuple
        res += test_tup2[0] & (1 << i); // AND operation with the current bit from the second tuple
    }
    return [res >> 4, (res >> 2) & 3, (res >> 0) & 3, res];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the elementwise and arrays from the given two arrays.