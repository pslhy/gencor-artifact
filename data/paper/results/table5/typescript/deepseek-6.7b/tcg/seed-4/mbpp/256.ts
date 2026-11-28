function count_Primes_nums(n: number): number {
    let count = 0;
    for(let i = 2; i < n; i++){
        if(isNaN(i)){
            return 0;
        } 
        if(i == 2){
           count++; 
        } else if(i % 2 != 0){
           let prime = true;
           for(let j = 3; j*j <= i; j+=2){
              if(i % j == 0){
                 prime = false;
                 break;
              }
           }
           if(prime){
              count++;
           }
        }
    }
    return count;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function that takes in a non-negative number and returns the number of prime numbers less than the given non-negative number.