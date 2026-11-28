function check_type(test_tuple: any): boolean {
    let result = true;
    let type_set: Set<string> = new Set<string>();

    for ( const element of test_tuple.valueOf() 
         .toLocaleString().toLowerCase().split(',')
    ) {
        const element_type = typeof element;

        if (type_set.has(element_type)) {
            result = false;
            break;
        } else {
            type_set.add(element_type);
        }
    }

    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if all the elements in array have same data type or not.