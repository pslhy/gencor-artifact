function start_withp(words: string[]): [string, string] { 
    let result: [string, string] = ["", ""];
    let count = 0;
    
    for (let word of words) { 
        if (word.startsWith('p')) { 
            result[0] = word;
            break;
        } 
        count++;
    }
    
    for (let i = count; i < words.length; i++) { 
        if (words[i].startsWith('p')) { 
            result[1] = words[i];
            break;
        } 
    }
    
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to return two words from an array of words starting with letter 'p'.