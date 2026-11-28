
function group_tuples(Input: string[][]): string[][] {
    const groups: Map<string, string[][]> = Input.reduce((groups: any, tuple: string[]) => {
        const key = tuple[0];
        if (!groups.has(key)) {
            groups.set(key, []); // Initialize array
        }
        groups.get(key).push(tuple);
        return groups;
    }, new Map());
    return Array.from(groups.values()).map((value) => value[0]); // Return array of [index0, index1]
}

let testCases = [["abc", "def"], ["abc", "ghi"], ["lmn", "opq"], ["abc", "rst"], ["uvw", "xyz"], ["abc", "123"], ["lmn", "456"]];

let result = group_tuples(testCases);
console.log(result);

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find common first element in given array of arrays.
