function validStudent(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("1.Student verified");
            resolve("Jenika");
        },2000);
    });
}

function saveStudent(name){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("2.Student saved:",name);
            resolve(name);
        },2000);
    });
}

function confirmMsg(name){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("3.Confirmation send to:",name);
            resolve(name);
        },2000);
    });
}

validStudent()
    .then(saveStudent)
    .then(confirmMsg)
    .catch((err)=>console.log(err.message));