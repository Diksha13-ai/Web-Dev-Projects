// used to store keyed collection & complext entities 
// (key , Value) pairs
// obejct are collection of property



let stu = {
    name : "Diksha" ,
    rollno : 1 ,
    marks : 9,
    guide : "Ruchita ma'ma" 
} ;

// two way to fetch value by using key 
// console.log(stu.name);
// console.log(stu["name"]);

// console.log(stu.name.length);
// console.log(stu.marks);


// stu.clg = "PRMITR" ;
// console.log(stu);

// console.log(stu.rollno + stu.marks);


let num = 
{
    1:'a' ,
    2: 'b' ,
    null : 'c' ,
    undefined : 'd'
};


// js covert key automatically into string 
//console.log(num.1);      -----> Give errror Because it converted into str so use it with barket

// console.log(num[1]);
// console.log(num[2]);
// console.log(num.null);
// console.log(num.undefined);

// console.log(num) ;



// ADD UPDATE DELETE
stu.rollno = 7 ;
//console.log(stu.rollno);
stu.staff = ["NILIMA maa" , "Aprit sir" , "Anand Sir"] ;

// stu.staff[0] = "Ruchita mam" ;
// console.log(stu);

// delete stu.marks ;
// console.log(stu);


// ********************************************************************************
//OBJECT OF OBJECT (Nested obj)

let cla = {
    aman : {
        stuname:"Aman",
        rollno: 1 
    } ,

    priya :{
         stuname:"Priya",
        rollno: 2
    }
    ,

    shruti :
    {
         stuname:"Shruti",
        rollno: 7
    }

};

// console.log(cla);
// console.log(cla.aman);
// console.log("Aman Roll NO = "+cla.aman.rollno);

// cla.aman.rollno= 11 ;
// console.log("Aman Roll NO = "+ cla.aman.rollno);

// delete cla.aman ;
// console.log(cla);

// Array of obj 
let info =[
    {n1: 100,
        name: "Om"
    },

    {
    n1:200 ,
    name: "Diksha"
    } 
];

console.log(info[info.length-1]);

console.log(info[0].name);
console.log(info[1].n1);

info[0].gender = "Male" ;
console.log(info[0]);

delete info[0].n1 ;
console.log(info[0]);