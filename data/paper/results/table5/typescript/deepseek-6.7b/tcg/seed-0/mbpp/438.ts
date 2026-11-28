function count_bidirectional(test_list: [number, number][]): number {
    let count = 0;
    const set = new Set<string>();
    test_list.forEach(item => {
        let key1 = Math.min(item[0], item[1]).toString() + ' ' + Math.max(item[0], item[1]).toString();
        let key2 = Math.max(item[0], item[1]).toString() + ' ' + Math.min(item[0], item[1]).toString();
        if (!set.has(key1) && !set.has(key2)) {
            set.add(key1);
            count++;
        }
    });
    return count;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to count bidirectional array pairs.