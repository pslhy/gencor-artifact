function count_Occurrence(tup: any, lst: any[]): number {
    const tup_length = tup.toString().length;
    let count = 0;
    if (tup_length === 1) {
        count = 1;
    }
    const str = lst.toString();
    const pos = str.indexOf(tup_length + ":");
    if (pos >= 0) {
        if (tup_length + ":" + tup_length === str.substring(pos, pos + tup_length + 2)) {
            count += 1;
        }
    }
    return count;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the occurence of all elements of array in an array.