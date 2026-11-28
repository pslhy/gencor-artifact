
function round_and_sum(list1: (number | number)[]): number {
    const rounded_list: number[] = list1.map((x) => Math.round(x));
    return rounded_list.reduce((accumulator: number, currentValue: number) => accumulator + currentValue, 0) * list1.length;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to round every number of a given array of numbers and print the total sum multiplied by the length of the array.
