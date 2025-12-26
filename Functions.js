// BLOCK OF CODE , REUSE
// CONSOLE.LOG()  , ARR.PUSH() ALL ARE METHOD 
// WHEN WE CALL METHOD IT PREFROM SPECIFIC TASK 
// WE CAN CALL IT MULTIPLE TIME IN SAME PROGRAM

/* 
Defination function 

function fun_name (args 1 , agrs 2 , ....)
{
// code 

return value ;
} 

// args =  define time 
// parameter = actual value pass when function is called
call 
func_name(parameter ) ;

*/

function printInfo(  age ,name  )
{
    console.log(`Hello ${name} your age is ${age}`) ;
}

// printInfo(15 , "Dikhsa");
// printInfo("Om");   // js does not konw which value we pass , it automatically consider it for 1 st 


function avg(a,b,c)
{
    console.log((a+b+c)/3);
}

// avg(10,20,30);

function table(a)
{
    for(let i=1;i<=10 ;i++)
    {
        console.log(`${a} * ${i} = `+ a*i);
    }
}

// table(5);


// Return keyword 

// function sum(a,c,b)
// {
//     return a+b+c ;
// }

// // console.log(" Sum of Given Number = "+sum(10,20,25));
// console.log(" Sum of Given Number = "+sum(10,20,25,30));
// // it will take only 1st three parameter and igonare 4th one


//  call inner sum then which retun one val and again it go for outer sum 
//  d= sum(sum(1,2,3) ,6,9) ;
//  console.log(d);

// sum of number from 1 to n 
function sum_Of_Number(n)
{
   let sum = 0 ;
    for(let i= 1 ;i<=n ;i++)
    {
        sum += i ;
    }
    return sum ;
}

// console.log(sum_Of_Number(10));

let arr =["abc" ,"dfe" ,"ghi"] ;
function concatination(arr)
{
    let c ="";
    for(let i = 0 ;i<arr.length;i++)
    {
        c+= arr[i];  // abcdfeghi
        c+=" ";    // abc dfe ghi 
    }
    return c;

}

// console.log(concatination(arr));
/********************************************************************* 
 Scope  : From where we can access the var 

 Function scope = var defined function can't access from outside 
 hence we declare var outside as same name
 specific 

global : access everywhere 

figth inside function then - function scope win 
outside - global scope win 

Block scope  = var declared inside block can't be accessed form outside block 
let and const have blok scope 
var datatype don't have 


LEXICAL SCOPE :  A varible defned outside a function can be accessible inside another function defined after varible declaration4
the opposite is not true

*/

function outer()
{
    let x = 5 ;
    let y = 10 ;
    function inner()
    {
        console.log(x);
    }

    inner();
}

 // alsoo

 function outer()    // possible because of hosting
{
     function inner()
    {
        let a = 10 ;   // function scope 
        console.log(x);
    } 
    let x = 5 ;
    let y = 10 ;
  // console.log(a) ; // is not possible 

    inner();
}

// console.log(outer());  // 5 
// console.log(inner());  // undefined 

// let greet = "Hello " ;  // gobal scope 
// function changeGreet()
// {
//     let greet = "Namaste" ; // function scope 
//     console.log(greet);

//     function innerGreet()
//     {
//            console.log(greet);  // lexical scope 
//     }

//     innerGreet();
// }
//    console.log(greet);
//    changeGreet();

   // output -- >  hello namaste namste 


// function Expresion  : another way to define fun 
// we can use this as varible also 
// var name     nameless function
let sum = function(a,b)
{
    return a+b ;
}

// console.log(sum ) ; // define whole fun
// console.log(sum(10,20)) ;  // with help of varible name we call function 
// output -- > 
/* ƒ (a,b)
{
    return a+b ;
}
 30
 */


/******************************************
 higher order function 
 pass func as argumne to self or other 
 */

//  function multipleGreet (func , count)
//  {
//     for(let i= 0 ;i<= count ;i++)
//     {
//         func();
//     }
//  }
//     let greet = function()
//     {
//         console.log("Hello");
//     }
 

//  multipleGreet(greet , 10);


// ************************************************
// METHOD   perfrom on objects 

// for ex : we use math function like random Math.Pi 
let op = {
    pi : 100 , 
    add: function(a,b)
    {
        return a+b ;
    }
    ,
    sub : function(a,b)
    {
        return a-b ;
    }
    , 
    mul : function(a,b)
    {
        return a*b ;
    }
}

console.log(op.add(10,20));
console.log(op.mul(10,20));
console.log(op.add);     // give defination of  function 
console.log(op.pi); 



