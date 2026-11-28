function rearrange_bigger(n: number): any {
    let arr = Array.from(n.toString()).map(Number);
    for (let i = arr.length - 1; i > 0; i--) {
        if (arr[i] > arr[i - 1]) {
            let j = arr.length - 1;
            while (j >= i && arr[j] <= arr[i - 1]) {
                j--;
            }
            [arr[i - 1], arr[j]] = [arr[j], arr[i - 1]];
            arr.sort((a, b) => a - b);
            let num = parseInt(arr.join(''), 10);
            return (num > n) ? num : 'Not possible';
        }
    }
    return 'Not possible';
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to create the next bigger number by rearranging the digits of a given number.