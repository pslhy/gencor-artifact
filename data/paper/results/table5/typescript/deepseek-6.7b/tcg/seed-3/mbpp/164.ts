function are_equivalent(num1: number, num2: number): boolean {
    let sum1 = Math.floor(num1 / 2);
    let sum2 = Math.floor(num2 / 2);
    if(num1 % 2 == 0 && num2 % 2 == 0) {
        sum1 = sum1 * sum1;
        sum2 = sum2 * sum2;
    }
    return sum1 === sum2;
}

function find_divisor(num: number): number {
    let sum = 0;
    for(let i = 1; i <= Math.sqrt(num); i++) {
        if(num % i === 0) {
            if(num / i === i) {
                sum = sum + i;
            }
            else {
                sum = sum + i;
                sum = sum + (num / i);
            }
        }
    }
    return sum - num;
}

function equivalent_numbers(arr: number[]): number[][] {
    let result: number[][] = [];
    for(let i = 0; i < arr.length; i++) {
        for(let j = i+1; j < arr.length; j++) {
            if(are_equivalent(find_divisor(arr[i]), find_divisor(arr[j]))) {
                result.push([arr[i], arr[j]]);
            }
        }
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.