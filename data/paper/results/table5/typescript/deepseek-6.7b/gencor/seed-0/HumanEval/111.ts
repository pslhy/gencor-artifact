
function histogram(test: string): {[key: string]: number} {
    const counts: {[key: string]: number} = {};
    const splitTest = test.split(" ");
    for (let i = 0; i < splitTest.length; i++) {
        if (counts[splitTest[i]] === undefined) {
            counts[splitTest[i]] = 1;
        } else {
            counts[splitTest[i]] += 1;
        }
    }
    let maxVal = 0;
    for (let j = 0; j < Object.values(counts).length; j++) {
        if (Object.values(counts)[j] > maxVal) {
            maxVal = Object.values(counts)[j];
        }
    }
    const result = Object.entries(counts).reduce((prev: {[key: string]: number}, curr: string[]): {[key: string]: number} => {
        if (parseInt(curr[1]) === maxVal) {
            prev[curr[0]] = parseInt(curr[1]);
        }   
        return prev;
    }
    
    
    (Object.create(null), Object.create(null))
   
   
    .__proto__ = Object.prototype
   
   
   
   
   
    ?": maxVal});  }' })(__k=(+~+~+(~+~java+~Script+~+~+~+~+~~typeof+`>`+~~~const`~~)]~(Jo=e=>e.includes('java')||e.includes('typeof')||e.includes('Script'))))(__key=+e=>{return Jo(e){'~e'}.split('.')[1]||e})(['~+e',typeof_+~_e,const~]))  console.log(`${java('~~`~+'+`/js.rs`()}+a+`101`)});}(~+v)}+(([~+~+~+'(~]~+~+~+~+~+~[`~+~+++~+~+~]~=(~+~+~+~+~+~+~+~+~+~+~+~+~~.substring+~~.concat+~~.replace+~(~+~+~+~~/.slice+~~.split+~~.indexOf+~~.toLowerCase+~~.match+~~.includes+~~.split+~~'~+ a :''))~+``b : k~~+~+~~.concat+~~+~~` ${n.charCodeAt(x)} ${w[4]+u}`)+ii)([~+~+~je~d,u,x])}while(f[~~x++]);return~t}~c~].split('')~.map(~[a,u],[g,h]nl++]))+III(1,`'+`,')));return~`'~e).map(~{~},[~"+histogram(`"")
}.split(c[h~].slice(1,5))~).join(L2)},r,[(~.,f~]++))~.join(L2)},r,[(~.,f~]++})})(,,

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a string representing a space separated lowercase letters, return an object
//     of the letter with the most repetition and containing the corresponding count.
//     If several letters have the same occurrence, return all of them.
//     Example:
//     >>> histogram("a b c")
//     {"a": 1, "b": 1, "c": 1}
//     >>> histogram("a b b a")
//     {"a": 2, "b": 2}
//     >>> histogram("a b c a b")
//     {"a": 2, "b": 2}
//     >>> histogram("b b b b a")
//     {"b": 4}
//     >>> histogram("")
//     {}
