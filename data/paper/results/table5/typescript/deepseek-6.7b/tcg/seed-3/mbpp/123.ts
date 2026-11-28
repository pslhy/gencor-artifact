function amicable_numbers_sum(limit: number): number {
    let sum = 0;
    const divisorSum = (num: number): number => {
        let sumOfDivisors = 1;
        for(let i=2; i<=Math.sqrt(num); i++) {
            if(num % i == 0) {
                if(num / i == i)
                    sumOfDivisors += i;
                else
                    sumOfDivisors = sumOfDivisors + i + (num / i);
            }  
        }
        return sumOfDivisors;
    }
      
    for(let i=2; i<=limit; i++) {
        let num1 = divisorSum(i);
        let num2 = divisorSum(num1);
        if(i == num2 && num1 != num2) {
            sum += num1; 
        }
    }
    return sum;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sum all amicable numbers from 1 to a specified number.