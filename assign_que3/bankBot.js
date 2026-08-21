function bankBot(message){
    message=message.toLowerCase();

    if(message.includes("balance")){
        return "Your balance is Rs.15000/-";
    }
    if(message.includes("loan")){
        return "We provide different types of loan like home,education,business etc.";
    }
    if(message.includes("account")){
        return "You have open a savings account.";
    }

    return "I'm sorry, I can't understand.";
}

module.exports=bankBot;