function gonoVote(array) {
    if (Array.isArray(array)) {   
        let ha = 0;
        let na = 0;
        for (let i = 0 ; i < array.length ; i++) {
            if (array[i] === "ha") {
                ha++;
            }
            else if (array[i] === "na") {
                na++;
            }
            else {
                continue;
            }
        }

        if (ha > na) {
            return true;
        }
        else if (ha < na) {
            return false;
        }
        else if (ha === na) {
            return "equal";
        }
    }
    else {
        return "Invalid";
    }
}


const votes = gonoVote(["ha", "ha", "na", "na", "na"]);
console.log(votes);
