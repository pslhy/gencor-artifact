function digit_distance_nums(n1: number, n2: number): number {
    let sum = 0;
    let num = Math.abs(n1 - n2);
    let digit = 1;

    while (num > 0) {
        sum += digit;
        num = Math.floor(num / 10);
        digit++;
    }

    return sum;
}

function digit_distance(s1: string, s2: string) :number {
    return digit_distance_nums(parseInt(s1), parseInt(s2));
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of the per-digit difference between two integers.