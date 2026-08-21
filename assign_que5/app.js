const AdmZip = require('adm-zip');

const zip=new AdmZip("myfolder.zip");
zip.extractAllTo("extracted",true);

console.log("Zip extracted successfully");