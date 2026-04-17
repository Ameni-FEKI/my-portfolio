const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync('Houssem_FEKI_FlowCV_Resume_2026-04-08 (1).pdf');

pdf(dataBuffer).then(function(data) {
    console.log(data.text);
}).catch(function(error){
    console.error(error);
});
