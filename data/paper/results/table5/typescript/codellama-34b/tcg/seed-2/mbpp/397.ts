function median_numbers(a: number, b: number, c: number): number {
    let median: number;
    let numbers: number[];
    numbers = [a, b, c];
    numbers.sort();
    if(numbers.length % 2 === 0){
        median = (numbers[numbers.length/2] + numbers[numbers.length/2 - 1]) / 2;
    } else {
        median = numbers[numbers.length/2];
    }
    return median;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of three numbers.