//asynchronus js using asynchronus/await
async  function test(){
 console.log("2: message");
    console.log("3: messages ");
    console.log("4: messages ");
}
test ()
console.log ("5:message");
// create promises that resolve with assisgnment submitted 
// and print using then (),reject eith submission failed 

//async function that display user data 
// async function test() {
//     console.log("user id: 2025782030131931");
//     console.log("phone no: 9897609030");
//     console.log ("user name: pinky");
// }
// test()

async function data(){
await console.log ("2:messages");
const response= await fetch ("./studentdata.json");// fetch ke aage await 
const std=await response.json ();
return std;
await console.log("3: messages");
console.log("4:messages");
}
console.log("1:message");
data ()
.then((res)=>a) 

