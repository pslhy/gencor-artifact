function min_Swaps(str1: string, str2: string): any { 
    let ones1 = 0; 
    let zeros1 = 0; 
    let ones2 = 0; 
    let zeros2 = 0; 
    let ans = 0; 
    let n = str1.length; 

    for (let i = 0; i < n; i++) { 
        if (str1[i] === '1') 
            ones1 += 1; 
        else
            zeros1 += 1; 

        if (str2[i] === '1') 
            ones2 += 1; 
        else
            zeros2 += 1; 
    } 

    if ((ones1 % 2 !== ones2 % 2) || (zeros1 % 2 !== zeros2 % 2)) 
        return "Not Possible"; 

    for (let i = 0; i < n; i++) { 
        if (i & 1) { 
            if (str1[i] !== str2[i]) 
                ans++; 
        } 
    } 

    return ans / 2; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count minimum number of swaps required to convert one binary number represented as a string to another.