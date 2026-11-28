function amicable_numbers_sum(limit: number): number {
    let sum = 0;
    const d = new Array(limit + 1).fill(0);

    for (let m = 1; m <= limit; m++)
        for (let n = m + 1; n <= limit && n + m <= limit; n++)
            if (n.toString().split('').reduce((a: number, b: string) => a + Number(b), 0) === m) {
                if (m * 2 === n) continue;
                d[m] = n;
                d[n] = m;
            }

    for (let m = 1; m <= limit; m++)
        if (d[d[m]] > 0 && d[m] !== m)
            sum += m;
    return sum;
}

// test the function
let limit = 1000;
let result = amicable_numbers_sum(limit);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sum all amicable numbers from 1 to a specified number.