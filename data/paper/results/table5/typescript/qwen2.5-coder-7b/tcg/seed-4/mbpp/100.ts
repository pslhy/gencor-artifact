function next_smallest_palindrome(num: number): number { 
    for (let i = num + 1; true; i++) { 
        if (i.toString() === i.toString().split('').reverse().join('')) { 
            return i; 
        } 
    } 
    return -1; // In case no palindrome is found, though this case is theoretically unreachable.
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the next smallest palindrome of a specified integer, returned as an integer.