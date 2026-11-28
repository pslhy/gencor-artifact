function is_perfect_square(n: number): boolean {
    if (n < 0) return false;
    const root = Math.floor(Math.sqrt(n));
    return root * root === n;
}

// Example usage:
const num = 25;
if (is_perfect_square(num)) {
    // The number is a perfect square
} else {
    // The number is not a perfect square
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether the given number is a perfect square or not. https://www.geeksforgeeks.org/check-if-given-number-is-perfect-square-in-cpp/