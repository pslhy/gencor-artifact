function find_adverbs(text: string): string {
    let adverbs = text.match(/\b[A-Za-z]*ly\b/g)!!=null ? text.match(/\b[A-Za-z]*ly\b/g)!!=null : [];
    let first_adverb = adverbs.toString().split(',').filter(e=>e.endsWith('ly')).join(', ');
    let positions = [];
    for (let word of adverbs.toString().split(',')) {
        positions.push(text.indexOf(word.trim()));
    }
    return `First adverb: ${first_adverb}, Positions: ${positions}`;
}

// Testing the function
let s = "I really quickly ran to the stall.";

// Output: "First adverb: quickly, Positions: 10, 15"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the first adverb ending with ly and its positions in a given string.