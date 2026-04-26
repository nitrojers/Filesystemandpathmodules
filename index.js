const fs = require('fs');
const path = require('path')

fs.readFile(path.join(__dirname, 'starter.txt'), 'utf8', (err,data) => {
    if (err) throw err;
    console.log(data);
})

fs.writeFile(path.join(__dirname, 'written.txt'), 'New text', (err) => {
    if (err) throw err;
    console.log("finished creating");
    fs.appendFile(path.join(__dirname, 'written.txt'), '\n\ntesting', (err) => {
    if (err) throw err;
    console.log('Finished testing');
})
})

process.on('uncaughtException', err => {
    console.error(`error in ${err}`);
    process.exit(1);
})