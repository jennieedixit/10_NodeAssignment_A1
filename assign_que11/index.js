function checkNum(no){
    if(no % 2 === 0){
        return "Even number";
    }
    else if(no % 2!= 0){
        return "Odd number";
    }
    else{
        return "Zero";
    }
}

module.exports=checkNum;