function histogram(test: string): {[key: string]: number} {
    const counts: {[key: string]: number} = {};
    const splitTest = test.split(" ");
    for (let i = 0; i < splitTest.length; i++) {
        if (counts[splitTest[i]] === undefined) {
            counts[splitTest[i]] = 1;
        } else {
            counts[splitTest[i]] += 1;
        }
    }
    let maxVal = 0;
    for (let j = 0; j < Object.keys(counts).length; j++) {
        if (counts[Object.keys(counts)[j]] > maxVal) {
            maxVal = counts[Object.keys(counts)[j]];
        }
    }
    const result: {[key: string]: number} = {};
    for (let k = 0; k < Object.keys(counts).length; k++) {
        if (counts[Object.keys(counts)[k]] === maxVal) {
            result[Object.keys(counts)[k]] = maxVal;   
        }
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a string representing a space separated lowercase letters, return an object
//     of the letter with the most repetition and containing the corresponding count.
//     If several letters have the same occurrence, return all of them.
//     Example:
//     >>> histogram("a b c")
//     {"a": 1, "b": 1, "c": 1}
//     >>> histogram("a b b a")
//     {"a": 2, "b": 2}
//     >>> histogram("a b c a b")
//     {"a": 2, "b": 2}
//     >>> histogram("b b b b a")
//     {"b": 4}
//     >>> histogram("")
//     {}