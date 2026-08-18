//EVENT 
//EVENT EMITTER  IS A CLASS in which we have to use emit ("event emit ") for trigger  create./fire event amd on ("emit parameter ,calllback") is a listener that will for register =
// PROGRAM 1 AND 2 
// emit() on () 
const EventEmitter =require("events");
// const event=new EvenEmitter() ;

// //event.on("greet",()=>{

// //console.log ("this is event emitter");
// event.once("greet",()=>{
//     console.log("this is event emitter")
// })
// event.emit("greet");

// event.once("greet,()=> 
// event.emit("greet");
// event.emit("greet");
// event.emit("greet");
// event.emit("greet");
//program 1: create custom event emitter that trigger "greet" or "exit"
class MyEmitter extends EvenEmitter{}
const event= new MyEmitter()
event.on("greet,(name)=>"{
console.log(hello ${name});//template literals 
})
event.emit("greet","cse25");
event.emit("exit");

