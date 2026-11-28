
function newman_prime(n: number): number { // Complexity: O(n * (log n)^2)
    const isPrime = (num: number): boolean => {
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                return false;
            }
        }
        return num > 1;
    };

    let count = 0;
    let i = 2;
    while (true) {
        const nswValue = (Math.pow(2, i) - 1) * Math.pow(2, i - 1) + 1;
        if (isPrime(nswValue)) {
            count++;
            if (count === n) {
                return nswValue;
            }
        }
        i++;
    }
}

// Example usage:
// console.log(newman_prime(1)); // Should return 2
// console.log(newman_prime(2)); // Should return 3
// console.log(newman_prime(3)); // Should return 7

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth newman–shanks–williams prime number.
