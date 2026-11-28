function is_Diff(n: number): boolean { 
    let sumEven = 0; 
    let sumOdd = 0; 
    let num = Math.abs(n); 
    let isNegative = num.toString().startsWith('-'); 
  
    while (num > 0) { 
        let digit = num % 10; 
        if ((num % 100) % 10 === 0 && (num % 100) / 10 !== 0) { 
            num = num / 10; 
            continue; 
        } 
        if (isNegative) { 
            if (num.toString().length % 2 != 0) { 
                sumOdd += digit; 
            } else { 
                sumEven += digit; 
            } 
        } else { 
            if (num.toString().length % 2 != 0) { 
                sumEven += digit; 
            } else { 
                sumOdd += digit; 
            } 
        } 
        num = Math.floor(num / 10); 
    } 
    return Math.abs(sumEven - sumOdd) % 11 === 0; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find whether a number is divisible by 11.