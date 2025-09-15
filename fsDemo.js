

import { error } from 'console'
// import fs from 'fs'

import fs from 'fs/promises'



// // call back version
// fs.readFile('example.txt','utf-8',(err,data)=>{

//     if(err) throw err
//     console.log(data)

// })

// // sync version
//  const data =  fs.readFileSync('example.txt','utf-8')

//  console.log(data)


// promise version

// fs.readFile('example.txt','utf-8').then((data) => console.log(data)).catch((err) => console.log(err))


// readFile async and await 


const read = async () =>{

    try{

        const data = await fs.readFile('example.txt','utf-8')
        console.log(data)

    }catch(error){

        console.log(error)
    }

}

const write = async () =>{

    try{

       await fs.writeFile('example.txt','hello i am writing to this file')

    }catch(err){
        console.log(err)
    }

}

const append = async () =>{
    try{


       await fs.appendFile('example.txt','\n hello i am appending to the file')


    }catch(error){
        console.log(error)
    }
}

write()
append()
read()

