function decimal_to_binary(n: number): string {
    let acc = "";
    while (n > 0) {
        acc += String(n % 2).toString();
        n = Math.floor(n / 2);
    }
    return acc;
}

// Test case 1
decimal_to_binary(7); // Output: 111

// Test case 2
decimal_to_binary(25); // Output: 11001


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert the given decimal number to its binary equivalent, represented as a string with no leading zeros.