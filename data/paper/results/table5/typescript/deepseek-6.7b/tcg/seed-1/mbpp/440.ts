function find_adverb_position(text: string): [number, number, string] {
    // Define a list of English adverbs
    let adverbs = ['very', 'told', 'often', 'just', 'here', 'front', 'often', 
                  'hardly', 'nowhere', 'enough', 'besides', 'well', 'wherever', 
                  'besides', 'well', 'wherever', 'just'];
    let words = text.split(' ');
    for (let i = 0; i < words.length; i++) {
        let word = words[i].toLowerCase();
        if (adverbs.indexOf(word) > -1){
            return [i + 1, i + 2, word];
        }
    }
    return [-1, -1, ""];
}

let text = "She read the book well.";
let result = find_adverb_position(text);
if(result[0] === -1) {
    // No adverb is found.
    // Therefore, the adverb was not noticed.
    // Else, it will print the position and adverb.
  		let start_pos = result[0]+1;
        let end_pos = result[1];
        let adv = result[2];
  		let advp = "No adverb was found in this sentence."
  		let pos = "No adverb position was found in this sentence."    
  		let sol = "No solution found."
    
  		let res = "Start_position="+start_pos+", End_position="+end_pos+", Adverb="+adv+", AdverbPosition="+advp+", Positions="+pos+", Solution= "+sol
		const 

le


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the first adverb and their positions in a given sentence.