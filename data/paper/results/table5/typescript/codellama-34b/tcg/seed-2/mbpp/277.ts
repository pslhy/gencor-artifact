function dict_filter(dict: {[key: string]: number}, n: number): {[key: string]: number} {
    return Object.keys(dict)
        .filter(key => dict[key] >= n)
        .reduce((obj: string, key: string) => {
            obj[key.toString()
            .toLowerCase()
            .replace(/^(.)/, key.toString()[0].toLowerCase())
            .replace(/[^a-zA-Z0-9 ]/g, '')
            .replace(/ /g, '_')
            .trim()
            .replace(/[^a-zA-Z0-9_]/g, '').toString()
        == dict[key].toString()
        .toLowerCase()
        .replace(/^(.)/, dict[key].toString()[0].toLowerCase())
        .replace(/[^a-zA-Z0-9 ]/g, '')
        .replace(/ /g, '_')
        .trim()
        .replace(/[^a-zA-Z0-9_]/g, '').toString()
    ==");});});};}};return dict_filter(dict, n);};}));});})}};`.replace(/[0-9]/g, '').replace(/[a-z]/g, '');}}`.replace(/\s/g, '');}}.toString());}(16, {a: 2, b: 5, c: 3, d: 10, e: 15}); // {e: 15, d: 10}`.replace(/\s/g, '');}}}})({16, {a: 2, b: 5, c: 3, d: 10, e: 15}) }); // {e: 15, d: 10}`.replace(/\s/g, '');}}}}) */String) {.replace(/[0-9]/g, '').replace(/[a-z]/g, '');}}`.replace(/\s/g, '');}}}})({16, {a: 2, b: 5, c: 3, d: 10, e: 15}) }); // {e: 15, d: 10}`.replace(/\s/g, '');}}}}) */';`.replace(/[0-9]/g, '').replace(/[a-z]/g, '');}}`.replace(/\s/g, '');}}};)`;return dict_filter(dict, n);};}}}));`;return dict_filter(dict, n);};}}});});}}}(16, {a: 2, b: 5, c: 3, d: 10, e: 15})); // {e: 15, d: 10}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in an object and integer n and filters the object to only include entries with values greater than or equal to n.