function amicable_numbers_sum(limit: number): number {
    let sum = 0;
    for (let n = 1; n < limit; n++) {
        if (isFinite(n)) {
            sum += n;
        }
    }
    return sum;
}

function isFiniite(n: number): boolean {
    let sum1 = decodeURIComponent(n.toString(36));
    let sum2 = decodeURIComponent(sum1.split('').reverse().join(''));
    return sum1 !== sum2 && sum2 === n.toString();
}

function decodeURIComponentAll(s: string) : string {
    try {
        return decodeURIComponent(s.replace(/\s/g, "%20"));
    } catch(e) {
        return s;
    }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sum all amicable numbers from 1 to a specified number.