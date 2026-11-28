
function heap_sort(iterable: number[]): number[] { 
    // Implementation of heap sort algorithm
    function heapify(arr: number[], n: number, i: number) : void {
        let largest = i;
        let left = 2 * i + 1;
        let right = 2 * i + 2;

        if (left < n && arr[left] > arr[largest]) {
            largest = left;
        }

        if (right < n && arr[right] > arr[largest]) {
            largest = right;
        }

        if (largest !== i) {
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            heapify(arr, n, largest);
        }
    }

    let n = iterable.length;
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(iterable, n, i);
    }

    for (let i = n - 1; i > 0; i--) {
        [iterable[0], iterable[i]] = [iterable[i], iterable[0]];
        heapify(iterable, i, 0);
    }

    return iterable;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.
