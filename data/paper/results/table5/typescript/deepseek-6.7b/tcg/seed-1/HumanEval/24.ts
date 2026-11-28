function largest_divisor(n: number): number {
    for(let i = n - 1; i > 0; i--){
        if(n % i == 0){
            return i;
        }
    }
    return -1;
}

// You can then call the function with the argument 15 like this:
let result = largest_divisor(15);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     For a given number n, find the largest number that divides n evenly, smaller than n
//     >>> largest_divisor(15)
//     5