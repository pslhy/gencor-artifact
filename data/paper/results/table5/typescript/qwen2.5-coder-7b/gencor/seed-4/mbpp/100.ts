
function next_smallest_palindrome(num: number): number { 
    for (let i = num + 1; i < Infinity; i++) { 
        let str = i.toString(); 
        let len = str.length; 
        for (let j = 0; j < Math.floor(len / 2); j++) { 
            if (str[j] !== str[len - j - 1]) { 
                break; 
            } 
            if (j == Math.floor(len / 2) - 1) { 
                return i; 
            } 
        } 
    } 
    return -1; // If no palindrome is found, which theoretically shouldn't happen. 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the next smallest palindrome of a specified integer, returned as an integer.
