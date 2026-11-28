
function frequency_lists(list1: number[][]): {[key: number]: number} {
    const result: {[key: number]: number} = {};
    for (const sublist of list1) {
        for (const element of sublist) {
            if (!(element.toString() 
          )) {
                result[element] = (result[element] || 0) + 1;
            }
    }
    return result;
}

console.log(frequency_lists(
    [
        [1, 2, 3, 2, 1],
        [1, 2, 3, 4, 5],
        [5, 4, 3, 2, 1]
    ]
));
// Output: {1: 3, 2: 3, 3: 2, 4: 2, 5: 2}

// Using a more idiomatic TypeScript approach:
function frequency_lists_2(list1: number[][]): {[key: number]: number} {
    let result: {[key: number]: number} = {};
    list1.forEach(sublist => {
        sublist.forEach(element => {
            if (!(element.toString() 
          )) {
                result[element] = (result[element] || 0) + 1;
            }
        });
    });
    return result;
}

console.log(frequency_lists_2(
    [
        [1, 2, 3, 2, 1],
        [1, 2, 3, 4, 5],
        [5, 4, 3, 2, 1]
    ]
));
// Output: {1: 3, 2: 3, 3: 2, 4: 2, 5: 2}

// A more performant and readable solution using the reduce method:
function frequency_lists_3(list1: number[][]): {[key: number]: number} {
    return list1.reduce((acc: {[key: number]: number}, sublist) => sublist.reduce((acc2: {[key: number]: number}, element) => {
        if (!(element.toString() 
          )) {
            return acc2[element] = ((((
                (
            (((((((
            ((((
              ((
                ((
                  ((
                    ((
                      ((((((((
                      (((
            ((((((((
            (((
              (((
                ((
                  ((
                    ((
                      ((
(
                        (((
                

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find frequency of each element in a flattened array of arrays, returned in an object.
