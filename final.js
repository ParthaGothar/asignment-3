function newPrice(currentPrice , discount ) {
    if (typeof currentPrice === 'number' && typeof discount === 'number' && discount >= 0 && discount <= 100){
        const discountedAmount = (currentPrice * discount) / 100;
        const newAmount = currentPrice - discountedAmount;
        return newAmount.toFixed(3);
    }
    else{
        return 'Invalid';
    }
}





function validOtp(otp) {
    if (typeof otp === "string") {
        if (otp.length === 8 && otp.startsWith("ph-")) {
            return true;
        }
        else {
            return false;
        }
    }
    else {
        return "Invalid";
    }     
}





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