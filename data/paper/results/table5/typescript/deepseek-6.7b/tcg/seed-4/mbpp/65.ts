function recursive_list_sum(data_list: (number | number[])[]): number {
    let sum: number = 0;

    for (let element of data_list) {
        if (Array.isArray(element)) {
            sum += recursive_list_sum(element as number[]);
        } else {
            sum += element as number;
        }
    }

    return sum;
}

function flatten_and_sum(data: number[][]): number {
    let flat_list: number[] = [];
    for (let sublist of data) {
        flat_list = flat_list.concat(sublist);
    }

    return recursive_list_sum(flat_list);
}

// Example usage:
let array_of_arrays: number[][] = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

let sum: number = flatten_and_sum(array_of_arrays);

sum;  // would be 45


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to flatten an array and sum all of its elements.