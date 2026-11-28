
function count_Primes_nums(n: number): number {  
    let count = 0;  
    for(let i = 2; i < n; i++) {  
        if(isNaN(parseInt(i.toString()))) {  
            continue;  
        }          
        let flag = 1;  
        for(let k = 2; k <= Math.sqrt(i); k++) {  
            if(i % k === 0 && i !== 2) {  
                flag = 0;  
                break;  
            }  
        }  
        if(flag === 1) {   
            count++;  
        }  
    }  
    return count;  
}   
console.log(count_Primes_nums(10));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function that takes in a non-negative number and returns the number of prime numbers less than the given non-negative number.
