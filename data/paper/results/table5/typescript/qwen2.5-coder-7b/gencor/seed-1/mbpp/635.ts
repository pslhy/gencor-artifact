
function heap_sort(iterable: number[]): number[] { 
    function build_max_heap(data: number[]) : number[] {
        let heap_size = data.length;
        for(let i = Math.floor(heap_size / 2) - 1; i >= 0; i--) {
            heap_size = data.length;
            heap_size =  Math.floor(heap_size / 2);
            heap_size = Math.max(i - 1, heap_size);
            data =  build_max_heap([data[i], data[heap_size]]);
            data = [data[heap_size], data[i]];
        }
        return data;
    }
    
    function max_heapify(data: number[], i: number) : number[] {
        let size = data.length;
        let left = 2 * i + 1;
        let right = 2 * i + 2;
        let largest = i;
        
        if (left < size && data[left] > data[largest]) {
            largest = left;
        }
        
        if (right < size && data[right] > data[largest]) {
            largest = right;
        }
        
        if (largest !== i) {
            data = [data[i], data[largest]];
            data = max_heapify(data, largest);
        }
        
        return data;
    }
    
    let heap = build_max_heap(iterable);
    let result = new Array().
    push(heap.pop());
    
    for(let i = iterable.length - 1; i >= 1; i--) {
        heap = [heap[0], heap[i]];
        heap = max_heapify(heap, 0);
        result = [heap.pop(), ...result || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || [] || []

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.
