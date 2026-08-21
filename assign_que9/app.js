const fs=require('fs');

//Creates file if not exists.
fs.writeFileSync("file2.txt","Heyyy!!");

//suggested to write utf-8 otherwise print data in buffer.
let data=fs.readFileSync("file1.txt","utf-8");
console.log("File1 data:",data);

//append data into file
fs.appendFileSync("file2.txt","\nThis example of file system module");

//check whether file existed or not
console.log("File exists:",fs.existsSync("file1.txt"));

fs.renameSync("file1.txt","demo.txt");
console.log("file name changed!");



