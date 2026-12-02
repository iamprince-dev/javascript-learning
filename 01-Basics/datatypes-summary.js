// Primitive 

// 7 types : Number , String, Boolean, Undefined, Symbol, Null, BigInt  

const score=123
const scoreValue=123.5

const isLoggedIn= false
const outSideTemp=null
let userEmail;

const id=Symbol('125')
const anotherid=Symbol('123')

const bigNumber= 12334466585493n

console.log(id==anotherid)
console.log("Hello JavaScript");
console.log(id);
console.log(anotherid);
console.log(id == anotherid);


// Reference /(Non primitive)

// Array , Objects, Functions

const heros=[ "thor","ironman","hulk"];


let myObj={
    name: "Prince",
    age:  22,
}

const myFunction= function(){
    console.log("Sonal");
    
}

console.log( typeof(bigNumber));  //bigint 
console.log( typeof(scoreValue)); //number
console.log( typeof(heros));     //object
console.log( typeof(myObj));     //object
console.log( typeof(myFunction)); // function



//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// stack (primitive)           heap (Non primitive)

let myName="sonal"
let anotherName= myName;

anotherName="prince"
console.log(myName);
console.log(anotherName);

//===========================

let userOne={
    email:"prince@123",
    upid:"pricne@sonal"

}

let usertwo= userOne
usertwo.email="sonal@123"
usertwo.upid="sonal@prince"

console.log(usertwo.email);
console.log(usertwo.upid);
console.log(userOne.email);
console.log(userOne.upid);

