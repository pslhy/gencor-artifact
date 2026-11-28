
function Find_Min(lst: any[][]): any[] {
    let min_len = Number.MAX_VALUE;
    let subArr = new Array<any>();
    let start_ind = 0;
    let end_ind = 0;

    for (let i = 0; i < lst.length; i++) {
        for (let j = i; j < lst.length; j++) {
            if (min_len > lst[i].length) {
                min_len = lst[i].length;
                subArr = lst[i];
                start_ind = i;
                end_ind = j;
            }
        }
    }
    return subArr;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the subarray having minimum length.
