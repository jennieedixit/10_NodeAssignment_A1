const fs=require('fs');
const util=require('util');

const unlink=util.promisify(fs.unlink);

unlink("file1.txt")
    .then(()=>{
        console.log("File deleted successfully");
    })
    .catch((err)=>{
        console.log(err.message);
    });