function get_median(arr1: number[], arr2: number[], n: number): number {
    let i = 0;
    let j = 0;
    let m1 = -1;
    let m2 = -1;

    for (let count = 0; count <= n; count++) {
        if (i == n) {
            m1 = arr2[0];
            m2 = arr2[1];
            break;
        } else if (j == n) {
            m1 = arr1[0];
            m2 = arr1[1];
            break;
        }

        if (arr1[i] <= arr2[j]) {
            m1 = arr1[i];
            i++;
        } else {
            m1 = arr2[j];
            j++;
        }

        if (i != n && j != n) {
            m2 = arr1[i] > arr2[j] ? arr2[j] : arr1[i];
        } else if (i < n) {
            m2 = arr1[i + 1];
        } else if (j < n) {
            m2 = arr2[j + 1];
        }
    }

    return ((m1 + m2) / 2);
}

function findMedian(arr1: number[], arr2: number[], n: number): number {
    if (n <= 0) {
        return -1;
    } else if (n == 1) {
        return (arr1[0] + arr2[0]) / 2;
    } else if (n == 2) {
        return get_median(arr1, arr2, n);
    } else {
        if (arr1[n / 2] > arr2[n / 2]) {
            return findMedian(arr1, arr2, n / 2 + n % 2);
        } else {
            return findMedian(arr2, arr1, n / 2 + n % 2);
        }
    }
}

const arr1 = [1, 2];
const arr2 = [3, 4];
const n = arr1.length;

const result = findMedian(arr1, arr2, n);

// print median
{
    // tslint:disable-next-line:no-console
    result != -1 ? `Median: ${result}` : `Median can't be found.`;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the median of two sorted arrays of same size.