function add_tuple(test_list: number[], test_tup: [number, number]): number[] {
    const tuple_length = test_tup[0]
    const arr_length = test_list.length
    if (tuple_length === 1) {
        return [...test_list, test_tup[1]]
    }
    if (arr_length === 0) {
        return Array(tuple_length).fill(test_tup[1], 0, tuple_length)
    }
    if (tuple_length > arr_length) {
        return [...test_list, ...Array(tuple_length - arr_length).fill(test_tup[1], 0, tuple_length - arr_length)]
    }
    return [...test_list, ...Array(arr_length - tuple_length).fill(test_tup[1], 0, arr_length - tuple_length)]
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to add the given array to the given array.