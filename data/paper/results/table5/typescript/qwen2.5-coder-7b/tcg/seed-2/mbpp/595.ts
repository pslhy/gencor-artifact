function min_Swaps(str1: string, str2: string): any { 
    let count0 = 0; 
    let count1 = 0; 
    for (let i = 0; i < str1.length; i++) { 
        if (str1.charAt(i) === '0') 
            count0++; 
        if (str2.charAt(i) === '0') 
            count1++; 
    } 
    if ((count0 + count1) % 2 !== 0) { 
        return -1; 
    } 
    let mismatch1 = 0; 
    let mismatch2 = 0; 
    for (let i = 0; i < str1.length; i++) { 
        if (str1.charAt(i) !== str2.charAt(i)) { 
            if (str1.charAt(i) === '0') 
                mismatch1++; 
            else
                mismatch2++; 
        } 
    } 
    return (mismatch1 / 2 + mismatch2 / 2); 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count minimum number of swaps required to convert one binary number represented as a string to another.