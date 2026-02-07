function analyzeText(str) {
    if (typeof str === "string") {
        if (str.trim() !== "") {
            
            const textArray = str.trim().split(" ");
            let longwords = "";

            for (const word of textArray) {
                if (word.length > longwords.length){
                    longwords = word;
                }
            }

            const text = textArray.join("");
            const token = text.length;
            
            // return { longwords: longwords, token: token }
            return { longwords, token }




            
        }
        else {
            return "Invalid"
        }
    }
    else {
        return "Invalid";
    }  
}

const str = analyzeText("Programming is fun");
console.log(str);