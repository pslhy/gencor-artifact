function prime_num(num: number): boolean {
    if (num < 2) {
        return false
    }
    for (let i = 2; i * i <= num; i++) {
        if (num % i == 0) {
            return false
        }
    }
    return true;
}

// Examples
prime_num(7)   > true
prime_num(11)  > true
prime_num(15)  > false
prime_num(25)  > false
prime_num(27)  > true


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if the given integer is a prime number.