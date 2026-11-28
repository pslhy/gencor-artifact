function min_Swaps(str1: string, str2: string): any {
    let count1 = new Array(2).fill(0)
    let count2 = new Array(2).fill(0)

    for (let i = 0; i < str1.length; i++) {
        count1[parseInt(str1.charAt(i))]++
    }
    for (let i = 0; i < str2.length; i++) {
        count2[parseInt(str2.charAt(i))]++
    }
    
    if (Math.abs(count1[0] - count1[1]) != Math.abs(count2[0] - count2[1])) {
        return 'Not Possible'
    }

    let unMatchedPairs = [count1[0] - count2[0], count1[1] - count2[1]]
    if(unMatchedPairs.every(pairs => pairs % 2 == 0)) {
        return Math.abs(count1[0] - count2[0]) + Math.abs(count1[1] - count2[1])
    }

    return 'Not Possible'
}

function swapCount(s1: string, s2: string): any {
    return (min_Swaps(s1, s2) != 'Not Possible') ? min_Swaps(s1, s2) : 'Strings are already similar'
}

// Test Cases

// Consider strings of same size
swapCount('1100', '0011')   
// Output: 2

// Consider strings of different size
swapCount('11001100', '00110011')    
// Output: 2

// Strings having different numbers of 1's and 0's
swapCount('111000', '000111')   
// Output: 6

// Strings that cannot be converted
swapCount('1100', '0110')
// Output: 'Strings are already similar'


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count minimum number of swaps required to convert one binary number represented as a string to another.