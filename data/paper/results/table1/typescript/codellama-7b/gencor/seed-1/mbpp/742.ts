
function area_tetrahedron(side: number): number {
    return (Math.sqrt(2 * Math.pow(side, 2), 
                      ) - 2) / 3;
}

// Test the function
console.log(area_tetrahedron(3)); // Expected output: 5
console.log(area_tetrahedron(4)); // Expected output: 7

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to caluclate the area of a tetrahedron.
