
function count_Primes_nums(n: number): number {
    let count = 0;
    for(let i=2; i < n; i++){
        if(isNaN(i))
            break;
        if(isNaN(i)){
            break;
        }
        if(isNaN(n)){
            break;
        }
        if(isNaN(i) || isNaN(n)){
            break;
        }
  
        if(isNaN(i) && isNaN(n)){
            break;
        }
        if(n % i === 0){
            count++;
            n = n / i;
          i--;
        }
    }
    if(n > 1){
        count++;
    }
    return count;
} 

console.log(`Number of Prime factors: ${count_Primes_nums(100)}`);

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function that takes in a non-negative number and returns the number of prime numbers less than the given non-negative number.
