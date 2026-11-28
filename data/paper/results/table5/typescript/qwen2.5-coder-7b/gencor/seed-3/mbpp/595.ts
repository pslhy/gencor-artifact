
function min_Swaps(str1: string, str2: string): any { 
    let ones1 = 0;
    let zeros1 = 0;
    let ones2 = 0;
    let zeros2 = 0;
  
    for (let i = 0; i < str1.length; i++) {
        if (str1[i] === '0') {
            zeros1++;
        } else {
            ones1++;
        }
  
        if (str2[i] === '0') {
            zeros2++;
        } else {
            ones2++;
        }
    }
  
    if ((ones1 + zeros1) !== (ones2 + zeros2)) {
        return -1;
    }
  
    if (ones1 != ones2) {
        return -1;
    }
  
    let misMatch = 0;
   
    for (let i = 0; i < str1.length; i++) {
        if (str1[i] != str2[i]) {
            misMatch++;
        }
    }
  
    return misMatch / 4;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count minimum number of swaps required to convert one binary number represented as a string to another.
