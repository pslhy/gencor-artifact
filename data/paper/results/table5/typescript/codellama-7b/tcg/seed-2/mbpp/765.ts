function is_polite(n: number): number {
    let d = n.toString().split('').map(digit => +digit);
    let sum = d.reduce((a: number, b: number) => a + b, 0);
    if (sum > 10) {
        return 0;
    }
    if (d[0] === 0) {
        return 0;
    }
    if (sum === 10) {
        return 10;
    }
    if (sum < 10 && d.includes(10)) {
        return 10;
    }
    return 0;
}

function nth_polite_number(n: number): number {
    let count = 0;
    let num = 0;
    while (count < n) {
        num += 1;
        if (is_polite(num)) {
            count += 1;
        }
    }
    return num;
}

const nth_polite_number_test = nth_polite_number(10);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find nth polite number. geeksforgeeks.org/n-th-polite-number/