function remove_Occ(s: string, ch: string): string {
    let startIndex = s.indexOf(ch);
    let endIndex = s.lastIndexOf(ch);

    if (startIndex == -1 || endIndex == -1) {
        return s;
    }

    let prefix = s.substring(0, startIndex);
    let suffix = s.substring(endIndex + 1);

    return prefix + s.substring(startIndex + 1, endIndex) + suffix;
}

let s = remove_Occ("abcdcba", "c");

// s is now "abdcb"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to remove first and last occurrence of a given character from the string.