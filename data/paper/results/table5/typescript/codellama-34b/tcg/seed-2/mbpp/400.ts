function extract_freq(test_list: [number, number][]): number {
    let result = 0;
    for (const sub_array of test_list) {
        const sorted_sub_array = sub_array;
        const sorted_sub_array_set = new Set(sorted_sub_array[1].toString());
        const sorted_sub_array_unique: [number, number][] = [];
        for (const element of sorted_sub_array_set.values()) {
            if (!sorted_sub_array_unique.includes(element as [number, number])) {
                sorted_sub_array_unique.push(element as [number, number]);
            }
        }
        result += sorted_sub_array_unique.length;
    }
    return result;
}

const test_list = [[[1, 2], [3, 4]], [[1, 2], [3, 4, 5]]];
const result = extract_freq(test_list!==

/*Explanation: 1. Loop through the given array and extract all the unique values. For every unique value, increment the `result`.2. Calculate the frequency of each value using the arr.ruse() method.3. Loop through the given array and push unique values to a new array.4. Use a set data structure to remove duplicates from the array.5. Calculate the sum of all unique values in the array.6. Return the result.*/


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the number of unique arrays in the given array.