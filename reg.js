
import fs from 'fs'

const data = fs.readFileSync('log.txt','utf-8')


const regex = /^.*ERROR (.*)$/gm;


let match;
const errors = [];

while ((match = regex.exec(data)) !== null) {
  errors.push(match[1]); // group(1) contains the error message
  console.log(match[0])
}

console.log("Extracted Errors:");
console.log(errors);          

