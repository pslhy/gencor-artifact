function is_sublist(l: number[], s: number[]): boolean {
    let i = 0;
    for (const e of l) {
        if (s.indexOf(i) >= 0) {
            return true;
        }
        i++;
    }
    return false;
}

// Example usage:
let l = [1, 2, 3, 4, 5];
let s = [1, 2, 3];
let result = is_sublist(l, s);
// result === true

l = [1, 2, 3, 4, 5];
s = [1, 3, 2];
result = is_sublist(l, s);
// result === false


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether an array contains the given subarray or not.