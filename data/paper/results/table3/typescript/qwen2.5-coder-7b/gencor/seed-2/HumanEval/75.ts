
function is_multiply_prime(a: number): boolean { 
    function is_prime(num: number): boolean {
        if (num <= 1) return false;
        if (num <= 3) return true;
        if (num % 2 === 0 || num % 3 === 0) return false;
        for (let i = 5; i * i <= num; i += 6) {
            if (num % i === 0 || num % (i + 2) === 0) return false;
        }
        return true;
    }

    if (a < 1 || a >= 100) return false;

    for (let i = 2; i <= a / 3; i++) {
        if (!is_prime(i)) continue;
        for (let j = i; j <= a / i; j++) {
            if (!is_prime(j)) continue;
            if (a % (i * j) === 0) {
                let k = a / (i * j);
                return k > j && is_prime(k);
            }
        }
    }

    return false;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that returns true if the given number is the multiplication of 3 prime numbers
//     and false otherwise.
//     Knowing that (a) is less then 100.
//     Example:
//     >>> is_multiply_prime(30)
//     true
//     30 = 2 * 3 * 5
