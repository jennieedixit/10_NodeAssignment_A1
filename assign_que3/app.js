const readLine=require('readline');
const bankBot=require('./bankBot');

const r1=readLine.createInterface({
    input:process.stdin,
    output:process.stdout
});

r1.question("You:",(message)=>{
    console.log("Bot:",bankBot(message));
    r1.close();
});

