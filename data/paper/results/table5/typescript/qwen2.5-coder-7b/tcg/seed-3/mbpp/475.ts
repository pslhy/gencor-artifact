function sort_counter(dict1: {[key: string]: number}): [string, number][] {  
    let sorted_arr = Object.entries(dict1                     
                                    .toLocaleString()                 
                                    .split(',')
                                    .map(val => val.split(':'))
                                    .sort((a, b) => a[1].localeCompare(b[1]))          
                                    .reduce((prevVal: string[], currVal: string[]) => { 
                                        prevVal.push(currVal[0] + ':' + currVal[1]); 
                                        return prevVal; 
                                    },[]).join(',').replace(/=/g,':')
                                    .split(',').map(val => val.split(':')) as [string, number][]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an object by value.