function sort_counter(dict1: {[key: string]: number}): [string, number][] {
    const sorted = Object.entries(dict1.
        toString().
        split(',').
        toString().
        match(/[^\(\s,""\]/)!.
        sort((a, b) => a.
        toString() > b.
        toString() ? 1 : -1)

    [
        [sort_counter.
        toString().
        split(',').
        toString().
        match(/[^\(\s,"\]"!].forEach(kv => (sorted.pairs[kv[0]] = kv[1]); console.log(sorted);));


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an object by value.