function second_smallest(numbers: (number | number)[]): number | undefined {
    if (numbers.length < 2) {
        return undefined;
    }
    let second_smallest_number = numbers[0];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] < second_smallest_number && numbers[i] !== second_smallest_number) {
            second_smallest_number = numbers[i];
        }
    }
    return second_smallest_number;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the second smallest number in an array.