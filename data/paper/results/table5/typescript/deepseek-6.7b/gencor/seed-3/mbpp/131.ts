
function reverse_vowels(str1: string): string {
    let vowels = ['a', 'e', 'i', 'o', 'u'];
    let i = 0;
    let j = str1.length - 1;
    let str1Arr = str1.split('');

    while (i < j) {
        if (vowels.indexOf(str1Arr[i].toLowerCase()) !== -1 && vowels.indexOf(str1Arr[j].toLowerCase()) !== -1) {
            let temp = str1Arr[i];
            str1Arr[i] = str1Arr[j];
            str1Arr[j] = temp;
            i++;
            j--;
        }

        if (vowels.indexOf(str1Arr[i].toLowerCase()) === -1) {
            i++;
        }

        if (vowels.indexOf(str1Arr[j].toLowerCase()) === -1) {
            j--;
        }
    }

    return str1Arr.join('');
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to reverse only the vowels of a given string (where y is not a vowel).
