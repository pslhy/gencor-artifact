function is_Diff(n: number): boolean { 
    let sumEven = 0; 
    let sumOdd = 0; 
    let digits = n.toString().split(''); 
    for (let i = 0; i < digits.length; i++) { 
        if ((i + 1) % 2 == 0) 
            sumEven += parseInt(digits[i]); 
        else
            sumOdd += parseInt(digits[i]); 
    } 
    return Math.abs(sumEven - sumOdd) % 11 == 0; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find whether a number is divisible by 11.