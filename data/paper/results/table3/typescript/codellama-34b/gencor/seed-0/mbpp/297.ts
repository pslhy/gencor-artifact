
function flatten_list(list1: (number | number[])[]): number[] {
    const result = []
    (list1 || []).forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))
        } else {
            result.push(item)
        }
    })
    (list1 || []).sort()
    (list1 || []).reverse().forEach((item: number | number[]) => {
        if (Array.isArray(item)) {
            result.push(...flatten_list(item))

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to flatten a given nested array structure.
