function is_polite(n: number): number { 
    while (n % 2 == 0) { 
        n = n / 2; 
    } 
    return (n + 1); 
} 

function findNthPolite(n: number): number { 
    let pos = 1; 
    let count = 0; 
    while (count < n) { 
        let polite = is_polite(pos); 
        if (polite > 0) { 
            count++; 
            if (count === n) { 
                return polite; 
            } 
        } 
        pos++; 
    } 
    return -1; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find nth polite number. geeksforgeeks.org/n-th-polite-number/