//ES6 features
// Array and Object Destructing
// Destructing makes the assignmnet of object and arrays to variables easier
const student = {                 // for objects
    name : "Ali",
    rollNo : 123,
    email : "Ali@9954"
}
let {name : student_name , rollNo : rollno ,email : mail} = student; // variables are created according to keys of object
console.log(student_name);
console.log(rollno);
console.log(mail);
// for arrays
let arr = [1,2,3,4,5,];
let [v1,v2,v3,v4,v5] = arr;
console.log(v1);
console.log(v2);
console.log(v3);
console.log(v4);
console.log(v5);

// Spread and Rest Operator
/*spread is used for splitting up values , makes the copying of one array to another 
eassier*/
let oldArr = [1,2,3,4,5,6,7];
let newArr = ["a", "b", ...oldArr , 8,9,10];
console.log(newArr);
// rest operator is used to merge the arguments of an array to a single array
const sum = (...numbers) => {
    let total = 0;
    numbers.forEach((n) => {
        total += n;
    });
    console.log(total);
}
sum(1,2,3,4,5,6,7,8,9); /*all argument are converted to arrays in this way it helps 
to pass an infinite no of argument*/

//prototypes in JS
// All functions and object have a built in property called as prototype.
/* Its one commom use is sharing a common functionality across diferrent instances of a 
function or object.*/
function person(fname,lname){
    this.firstName = fname;
    this.lastName = lname;
}
let person1 = new person("hafsa" ,"zahid");
let person2 = new person("misbah" ,"farooq");

person.prototype.getFullName = function (){
    return this.firstName + " " + this.lastName  
}  // prototype keyword is used for funcational prototyping
console.log(person1.getFullName());
console.log(person2.getFullName());
//Prototype Chaining in JS
//It is a chain of Linked Objects.
const employee = {
    calTax(){
        console.log("10 % tax on each employees salary");
    }
}
const Zain = {
    Id : 123456,
    salary : "50,000" 
}
Zain.__proto__ = employee // proto is used for object prototyping.
console.log(Zain.calTax());

//Iterators and Iterables 
/*iterables are those objects which can be iterated over using for of loop or those
which provide a built in [Symbol.iterator] method -> return a function */
const arr1 = [1,2,3,4][Symbol.iterator]();
console.log(arr1);
// We can check wether an object is an iterator or not using function
const obj1 = {
    value : 123,
    code : "be457"
}
function isIterable(obj){
    if(obj == null && obj != undefined && typeof obj[Symbol.iterator] === "function"){
        return true;
    }
    else{
        return false;
    }
}
console.log(isIterable(obj1));
// Iterator is an object that knows how  to access item from a collection of items.
/* The [Symbol.iterator] method return an iterator which defines afunction 
 called next() which helps in iterating over a sequence */
// next() -> value(any) && done( true if iteration completed)
let str = "World"[Symbol.iterator]();
console.log(str);
console.log(str.next()); // value = W and done = false
console.log(str.next());
console.log(str.next());
console.log(str.next());
console.log(str.next());
console.log(str.next()); // value = undefined and done = true
//calling an iterator explicitly
let company = "FAANG"[Symbol.iterator]();
while(true){
    let res = company.next();
    if(res.done){
        break;
    }
    console.log(res);
}

/* Generators are those functions that can pause and resume their execution yielding
multiple values instead of returning a single value and exiting */
function* simpleGenerator(){
    yield 10
    yield 20
    yield 60
}
const sG = simpleGenerator();
console.log(sG.next());
console.log(sG.next());
console.log(sG.next());
//yield  pauses execution and return a value
// Used to generate infinite values without blowing up memory
function* counter(){
   let i = 0;
   while(true){
    yield i++;
   }
}
let count = counter();
console.log(count.next().value);
console.log(count.next().value);
console.log(count.next().value);

//Optional Chaining in JS
/*Optional chaining is a feature that allows to deeply accces nested properties of
an object without having to check each level for null or undefined values */
let user = {
    name : "hanif",
    age : 19,
    email : "hanif@edu.com",
    address : {
        city : "lahore",
        houseNo : 34
    }
}
console.log(user.address.city);
delete user.address;
console.log(user.address?.city); /* t prevent errors we use optional chaining if something
id deleted or missing */


// Nullish operator 
/* it returns its left hand operand only if left hand opearnd is null or undefined 
otherwise right hand operand */
let data = 0;
console.log(data || "not a  valid value");
console.log(data ?? "no a valid value");

//modules in Js
//modules are used to break code into multiple files
//export is used a send a function and import is used to receive it
import {multiply} from "./utility.js";
let result = multiply(4,5,6);
console.log(result);
// we change name of functions
import {addition as add} from "./utility.js";
let answer = add(8,9);
console.log(answer);
// Default export can be used only once in a module and for importing we dont use {}
import divide from "./utility.js";
let quotient = divide(12,7);
console.log(quotient);
// if we want to import all the function from a filr we can use :
import * as utility from "./utility.js";
// to access functions we can use :
let mul = utility.multiply(6,7,8);

//asynchronous javascript
//A Callback is afunction passed as an argument to another function
function getdata(id,nextdata){
        setTimeout(() => {
        console.log("data",id);
        if(nextdata){
            nextdata();
        }
    },2000); 
}
//Call Back Hell -> nested callbacks stacked on one another
getdata(1,() => {
    getdata(2 , () =>{
        getdata(3,() =>{
            getdata(4);
        });
    });
});
//Promises are for eventual completion of the task.Use to resolve callback hell
function async(){
    return new Promise((resolve,reject) => {
        setTimeout(() =>{
            console.log("data");
             resolve("success");
        }, 2000);

    });
}
function async1(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("data");
             resolve("succes");
        }, 2000);

    });
}
async().then((res) => {
    console.log(res);
    async1().then((res) => {
        console.log(res);
    });
});
//resolving call back hell using promises

function get_data(id){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
        console.log("data",id);
        resolve("success");
    },2000);
    }); 
}
get_data(1).then(() => {
    get_data(2).then(() =>{
        get_data(3).then(() =>{

        });
    });
});
// Aysnc and await
// Async function always returns a Promise
// Await pauses the execution of its surronding async function

function api(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("gettting data......");
            resolve("success");
        },2000);
    });
}
async function getdata2(){
    await api();
    await api();
}
getdata2();

// Error handling : 
let a = 2;
let b = 5;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a%b);
try{
console.log(a/c);
}catch(err){
console.log(err);
}
console.log(a**b);

