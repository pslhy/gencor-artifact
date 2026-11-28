function merge_dictionaries_three(dict1: {[key: string]: string}, dict2: {[key: string]: string}, dict3: {[key: string]: string}): {[key: string]: string} {
    let result = Object.keys(dict1).reduce((acc: string, key: string) => {
        acc[key.toLowerCase() || key.toUpperCase() || key.charAt(0).toUpperCase() + key.slice(1).toLowerCase()
    </typescript>{}'>`  };`  });`'>`  dict2.keys().`foreach{sym: key => result[key.toLowerCase() || key.toUpperCase()` ` ` ` ` `result[key.charAt(0).toUpperCase() + key.slice(1).toLowerCase()}]] = dict2[key];}};`dict3.keys().`foreach{sym: key => result[key.toLowerCase() ||key.toUpperCase()}]] = dict3[key];}};`return result;}`}>`  >  merge_dictionaries_three({'A': 'AA', 'B': 'BB', 'C': 'CC'}, {'a': 'aa', 'b': 'bb', 'd': 'dd'}, {'c': 'c'_, 'e': 'ee'});}`. 'A': 'AA', 'B': 'BB', 'C': 'CC'}}>`. 'a': 'aa', 'b': 'bb', 'd': 'dd'}}>`. 'c': 'c', 'e': 'ee'}}>`.   The code above merges three dictionaries into a single object. It first gets the keys from all three dictionaries, then loops through each key and combines the keys into the same format using the function. The result is a single object that contains all the keys and values from the three dictionaries.  The output of this function is an object that contains the keys and values from all the input dictionaries. The object contains the keys in the same format across all dictionaries and also maintains the union of all keys.  This function is useful when we have multiple dictionaries with similar keys and we need to use the values from all dictionaries at once.


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three dictionaries into a single object.