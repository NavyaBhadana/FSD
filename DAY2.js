//callback function 
// function hello(n1,n2,callback) {
//     console.log("Hello World");
//     callback();
// }
// let a=10;
// let b=20;
// console.log (hello(a,b,sayHi));
// console.log(hello(a,b,sayHello()));
// console.log(hello (a,b,function demo () {
//     console.log("calllback is calling")
// }));
//     console.log ("callback function")
// }
// function sayHi(){
//     comsole.log "this is 2nd calllback fun"
// }
// sayHi ();
// promise 
// const promiseOne=new Promise( (resolve,reject)=>{
// console.log ("successfull data passed.....")
// });
// promiseOne.then((result)=>{
//     console.log(result);

// }).Catch(error)=>{
//     console.log(error);

// }
new Promise(function(resolve,reject){
setTimeout(function(){
    let msg=true;
    if (!msg) {
        resolve ("user:ASync task ")
    } else {
        reject ("ERROR : undefined data ...")
    }
    console.log("asynchronous task...");
    resolve();


},1000)
});.then(function(result){
    console.log ("asynch task 2");
}).catch(function(error){

})