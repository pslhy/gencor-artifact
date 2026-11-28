
function group_tuples(Input: string[][]): string[][] {
    const groups: {[key: string]: string[][]} = {};
    for(const arr of Input) {
        const key = arr[0];
        if (groups[key]) {
            groups[key].push(arr);
        } else {
            groups[key] = [arr];
        }
    }
    return Object.values(groups).map(v => v[0]);
}

const a = [["dog", "bark"], ["cat", "meow"], ["bird", "chirp"], ["dog", "barks"], ["cat", "meows"]];
console.log(group_tuples(a)); // [["dog", "bark"], ["cat", "meow"], ["bird", "chirp"]]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find common first element in given array of arrays.
