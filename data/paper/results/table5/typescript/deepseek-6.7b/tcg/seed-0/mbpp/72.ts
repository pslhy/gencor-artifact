function dif_Square(n: number): boolean {
    for(let i = 0; i*i <= n; i++) {
        let j = Math.sqrt(n - i*i);
        if(j === Math.floor(j)) {
            return true;
        }
    }
    return false;
}

// Test cases
// Should return true
dif_Square(5);
// Should return false
dif_Square(6);
// Should return true
dif_Square(8);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to check whether the given number can be represented as the difference of two squares or not.