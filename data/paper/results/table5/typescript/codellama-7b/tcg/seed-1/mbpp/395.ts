function first_non_repeating_character(str1: string): string | undefined {
    const str2 = str1.toLowerCase();
    const char_map: { [key: string]: number } = {};

    for (let i = 0; i < str2.length; i++) {
        if (char_map[str2[i]]) {
            char_map[str2[i]] += 1;
        } else {
            char_map[str2[i]] = 1;
        }
    }

    for (let i = 0; i < str2.length; i++) {
        if (char_map[str2[i]] === 1) {
            return str2[i];
        }
    }

    return undefined;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the first non-repeated character in a given string.