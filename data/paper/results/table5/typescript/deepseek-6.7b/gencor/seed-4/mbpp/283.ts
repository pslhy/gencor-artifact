
function validate(n: number): boolean {
    const digits = n.toString().split('');
    const freq = digits.reduce((acc: any, digit: string) => {
        acc[digit] = acc[digit] ? acc[digit] + 1 : 1;
        return acc;
    }, {});

    for (let digit of Object.keys(freq)) {
        if (parseInt(digit) < freq[digit]) {
            return false;
        }
    }

    return true;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function takes in an integer and check whether the frequency of each digit in the integer is less than or equal to the digit itself.
