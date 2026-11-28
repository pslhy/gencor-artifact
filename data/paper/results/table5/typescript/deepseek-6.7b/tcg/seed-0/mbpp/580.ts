function extract_even(test_tuple: [number, number, [number, number, [number, number]], number, number]): any {
    const retrieve = (array: any[]): any[] => {
        let result: any[] = [];
        for (let i = 0; i < array.length; i++) {
            if (typeof array[i] === 'number' && array[i] !== undefined && array[i] !== null && array[i] !== false && array[i] !== '' && Number.isInteger(array[i]) && array[i] >= 0 && array[i] <= 9) {
                result.push(array[i]);
            } else if (typeof array[i] === 'object') {
                let nestedResult = retrieve(array[i] as any[]);
                result = result.concat(nestedResult);
            }
        }
        
        return result;
    }
    let result = retrieve(test_tuple as any[]);
    return result;
}

let test_tuple: [number, number, [number, number, [number, number]], number, number] = 
    [1, 3, [5, 3, [7, 1]], 4, 7]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove uneven elements in the nested mixed array.