
function second_smallest(numbers: (number | number)[]): number | undefined {
    let firstMinimum: number | undefined = undefined;
    let secondMinimum: number | undefined = undefined;

    for(let n of numbers){
        if(firstMinimum === undefined || n < (firstMinimum as number)){
            secondMinimum = firstMinimum;
            firstMinimum = n;
        } else if (n > (firstMinimum as number) && (secondMinimum === undefined || n < (secondMinimum as number))){
            secondMinimum = n;
        }
    }

    return secondMinimum;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the second smallest number in an array.
