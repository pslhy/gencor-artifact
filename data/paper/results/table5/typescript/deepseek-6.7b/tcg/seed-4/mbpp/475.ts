function sort_counter(dict1: {[key: string]: number}): [string, number][] {
    return Object.entries(dict1
        .toString()
        .split(',')
        .sort((a, b) => parseInt(a.split(':')[1]) - parseInt(b.split(':')[1]))
        .reduce((accumulator: string, value: string) => {
            const splitValue = value.split(':');
            accumulator[splitValue[0].trim()
            .replace(/['"]+/g, '')
            .replace(/[-()+]/g, '')
            .replace(/na.+/g, '')
            .replace(/\s+/g, '_')
            .replace(/_+/g, '_')
            .replace(/_$/, '')
            .replace(/^_/, '')
            .toLowerCase()
            
            .replace(/,/g, ":").split(': ')[0].trim()
            .replace(/['"]+/g, '')
            .replace(/[-()+]/g, '')
            .replace(/na.+/g, '')
            .replace(/\s+/g, '_')
            .replace(/_+/g, '_')
            .replace(/_$/, '')
            .replace(/^_/, '')
            .toLowerCase()
            .trim()
            
            == 
            splitValue[1].trim()
                .replace(/['"]+/g, '')
                .replace(/[-()+]/g, '')
                .replace(/na.+/g, '')
                .replace(/\s+/g, '_')
                .replace(/_+/g, '_')
                .replace(/_$/, '')
                .replace(/^_/, '')
                .toLowerCase()
                .trim()
                
            ? accumulator
            [splitValue[0].trim()
            .replace(/['"]+/g, '')
            .replace(/[-()+]/g, '')
            .replace(/na.+/g, '')
            .replace(/\s+/g, '_')
            .replace(/_+/g, '_')
            .replace(/_$/, '')
            .replace(/^_/, '')
            .toLowerCase()
            
            .replace(/,/g, ":").split(': ')[0].trim()
            .replace(/['"]+/g, '')
            .replace(/[-()+]/g, '')
            .replace(/na.+/g, '')
            .replace(/\s+/g, '_')
            .replace(/_+/g, '_')
            .replace(/_$/, '')
            .replace(/^_/, '')
            .toLowerCase()
            .trim()
            == 
            splitValue[1].trim()
                .replace(/['"]+/g, '')
                .replace(/[-()+]/g, '')
                .replace(/na.+/g, '')
                .replace(/\s+/g, '_')
                .replace(/_+/g, '_')
                .replace(/_$/, '')
                .replace(/^_/, '')
                .toLowerCase()
                .trim()
                
            ? accumulator
            .concat([splitValue[0].trim()]
                .join(' : ')
                .replace(/na.+/g, '')
                .replace(/\s+/g, '_')
                .replace(/_+/g, '_')
                .replace(/_$/, '')
                .replace(/^_/, '')
                .toLowerCase()
                .replace(/,/g, " : ")
                .split(':')
                .map(v => v.trim())
                .join(': ')
                .trim() + ': ' + splitValue[1].trim()
            )
            .toLowerCase()
            .trim()
            .replace(/[-()+]/g, '')
            .replace(/na.+/g, '')
            .replace(/\s+/g, '_')
            .replace(/_+/g, '_')
            .replace(/_$/, '')
            .replace(/^_/, '')
            .toLowerCase()
            
            .concat(',') 
            .split(',')[0]
            .trim() + ', ' + splitValue[1]
            .trim()
            .replace(/na.+/g, '')
            .replace(/\s+/g, '_')
            .replace(/_+/g, '_')
            .replace(/_$/, '')
            .replace(/^_/, '')
            .toLowerCase()
            
            .replace(/[\u007F-\uffff]/g, "")
            .replace(/[\u007F-\uffff]/g, "")
            
            .split(',')[1]
            .trim() + ',' + splitValue[0]
            .trim()
            .replace(/na.+/g, '')
            .replace(/\s+/g, '_')
            .replace(/_+/g, '_')
            .replace(/_$/, '')
            .replace(/^_/, '')
            .toLowerCase()
            .replace(/,/g, " ")
            .split(' ')
            .map


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an object by value.