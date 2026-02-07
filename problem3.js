function finalScore(omr) {
    if (typeof omr === "object" && !Array.isArray(omr)){
        if (omr.right + omr.wrong + omr.skip === 100) {
            const total = omr.right - (omr.wrong * 0.5);
            return Math.round(total);
        }
        else {
            return "Invalid";
        }
    }
    else {
        return "Invalid";
    }      
}














const totalScore = finalScore({ right: 30, wrong: 30, skip: 40 })
console.log(totalScore);