function extract_freq(test_list: [number, number][]): number {
    let unique_arr = [];
    for (let i = 0; i < test_list.length; i++) {
        if (unique_arr.length === 0) {
            unique_arr.push(test_list[i]);
        } else {
            let found = false;
            for (let j = 0; j < unique_arr.length; j++) {
                if (unique_arr[j][0] === test_list[i][0] && unique_arr[j][1] === test_list[i][1]) {
                    found = true;
                    break;
                }
            }
            if (!found) {
                unique_arr.push(test_list[i]);
            }
        }
    }
    return unique_arr.length;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the number of unique arrays in the given array.