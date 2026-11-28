function round_and_sum(list1: (number | number)[]): number {
    const rounded_list: number[] = list1.map((x) => Math.round(x));
    return rounded_list.reduce((acc: number, el) => acc + el, 0) * rounded_list.length;
}

const list = [1.2, 2.3, 3.4, 4.5, 5.6];
round_and_sum(list);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to round every number of a given array of numbers and print the total sum multiplied by the length of the array.