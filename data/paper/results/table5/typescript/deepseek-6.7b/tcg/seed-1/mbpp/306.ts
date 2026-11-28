function max_sum_increasing_subseq(a: number[], n: number, index: number, k: number): number {
    if (k < 0 || index >= n) {
        return -1;
    }

    let max_sum = -1;
    for (let i = index; i < n; i++) {
        let sum = a[i];
        let j = i;
        while (++j < n && a[j] > a[i]) {
            sum += a[j];
            let temp = max_sum_increasing_subseq(a, n, j, k-1);
            if (temp !== -1) {
                max_sum = Math.max(max_sum, sum + temp);
            }
        }
        if (k === 0) {
            break;
        }
    }
    return max_sum;
}

let arr = [10, 12, 9, 11, 13, 15, 14];
let n = arr.length;
let index = 0;
let k = 2;

let max_sum = max_sum_increasing_subseq(arr, n, index, k);

if (max_sum !== -1) {
    let result = "The maximum sum possible by adding atmost " + k + " element(s) in increasing order from index " + index + " is " + max_sum;
    let pos = result.indexOf(':');
    result = result.substring(0, pos+1) + ' ' + result.substring(pos+1).trim();
    result = result.replace(/  +/g, ' ').trim();
    result = result.replace(/:$/,'.');
    result += '.';
    let date = "(Note: The array's indices start at 0 because we are following 0-based indexing in this problem. Please adjust according to your programming language and its indexing system.)";
    date = date.replace(/\(Note:/, 'NOTE:').trim();
    date += '.';
    let footNote = "(*) This JavaScript code implements the dynamic programming approach to find the maximum sum.";
    footNote = footNote.replace(/\(JavaScript:/, 'JAVA SCRIP:').trim();
    footNote += '.';
    let output = result + "\n" + date + "\n" + footNote;
    output = output.replace(/  +/g, ' ').trim();


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum sum of increasing subsequence from prefix until ith index and also including a given kth element which is after i, i.e., k > i .