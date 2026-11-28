function second_smallest(numbers: (number | number)[]): number | undefined {
    let firstMin = Number.MAX_SAFE_INTEGER;
    let secondMin = Number.MAX_SAFE_INTEGER;
    for(let i = 0; i < numbers.length; i++){
        if(numbers[i] < firstMin){
            secondMin = firstMin;
            firstMin = numbers[i];
        } else if (numbers[i] < secondMin && numbers[i] != firstMin){
            secondMin = numbers[i];
        }
    }
    return secondMin === Number.MAX_SAFE_INTEGER ? undefined : secondMin;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the second smallest number in an array.