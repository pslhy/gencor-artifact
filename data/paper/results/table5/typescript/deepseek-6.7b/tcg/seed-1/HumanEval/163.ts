function generate_integers(a: number, b: number): number[] {
    // in case the order is reversed, do the conversion
    if (a > b) {
        [a, b] = [b, a];
    }

    let result: number[] = [];
    for (let i = a; i <= b; i++) {
        // convert the number to string and split the digits
        let digits = i.toString().split('');
        // for each digit, if it's even, push it to the result
        digits.forEach(digit => {
            if (parseInt(digit) % 2 === 0) {
                result.push(i);
            }
        });
    }

    // remove duplicates and sort
    result = Array.from(new Set(result) as any as number[]).sort((n1, n2)=> n1 - n2);
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given two positive integers a and b, return the even digits between a
//     and b, in ascending order.
//     For example:
//     >>> generate_integers(2, 8)
//     [2, 4, 6, 8]
//     >>> generate_integers(8, 2)
//     [2, 4, 6, 8]
//     >>> generate_integers(10, 14)
//     []