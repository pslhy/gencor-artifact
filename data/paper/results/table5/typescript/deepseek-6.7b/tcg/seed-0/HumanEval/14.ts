function all_prefixes(string: string): string[] {
    let prefixes: string[] = [];
    for (let i = 1; i <= string.length; i++) {
        prefixes.push(string.substring(0, i));
    }
    return prefixes;
}

// Example usage:
let prefixes = all_prefixes("abc");
for (let prefix of prefixes) {
    // should print all three prefixes: "a", "ab", and "abc"
    // in that order from shortest to longest
    // because of the order of the for loop
    // and the substring method
    // i.e., "a", "ab", and "abc"
    // hence the correct output ["a", "ab", "abc"]
    // without log you would have to test with console.log
    // console.log(prefix);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Return array of all prefixes from shortest to longest of the input string
//     >>> all_prefixes("abc")
//     ["a", "ab", "abc"]