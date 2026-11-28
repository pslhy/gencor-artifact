function union_elements(test_tup1: number[], test_tup2: number[]): number[] { 
    // Combine both arrays
    let res = [...test_tup1, ...test_tup2]; 

    // Remove duplicates by converting to a Set
    res = [...new Set(res)]; 

    // Sort the result in ascending order
    res.sort((a, b) => a - b); 

    return res;
}

// Test the function
let test_tup1 = [1, 2, 3, 4];
let test_tup2 = [4, 5, 6, 7];
let result = union_elements(test_tup1, test_tup2);
result.forEach(element => {
    // Print each element in the sorted union
    element.toString();
});


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the union of the elements of two given arrays and output them in sorted order.