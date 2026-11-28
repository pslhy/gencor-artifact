
function large_product(nums1: number[], nums2: number[], N: number): number[] {
    const nums1Sorted = nums1.sort((a, b) => b - a);
    const nums2Sorted = nums2.sort((a, b) => b - a);
    const heap = new Array(N).fill(0);

    for (let i = 0; i < N; i++) {
        heap[i] = {
            "first": { "num": 0, "index": 0 },
            "second": { "num": 0, "index": 0 }
        };
    }

    for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
            const product = nums1Sorted[i] * nums2Sorted[j];

             for (let k = 0; k < N; k++) {
                if (product > heap[k]["first"]["num"] * heap[k]["second"]["num"]) {
                    heap.splice(k, 0, {
                        "first": nums1Sorted[i],
                        "second": nums2Sorted[j]
                    });

                    heap.pop();

                    break;
                }
            }
        }
    }

    return heap.map((item) => item["first"] * item["second"]);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the specified number of largest products from two given arrays, selecting one factor from each array.
