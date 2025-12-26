let student = [1,2,4,5,3];
let empty =[];
let item = ["diksha " , 1 , 8, true];

// console.log(student);
// console.log(student.length);
// console.log(item[0]);
// console.log(item[0][0]);    // 1st ele of arry item and 1 index of that string
// console.log(item[0].length );


// // Array are mutable means it can be change  we can change value of array 
// item[0] = 5;
// item [8] = 22;
// console.log(item);   // (9) [5, 1, 8, true, empty × 4, 22]
// console.log(item.length); 


// // array method 
// item.push(100);  // add at end
// item .push(99) ;

// console.log(item); 

// item.pop();  // delete last ele
// console.log(item); 

// // perfrom op at starting of array 
// item.unshift(1) ;            // add ele at 1st 
// item.unshift(1000);

// console.log(item); 

// item.shift();                // remove 1st ele
// console.log(item); 



// // pra question 
// let month = ["jan" ,"july" ,"mar" ,"Aug"];

// month.shift();
// let temp = month.shift();
// month.unshift("June") ;
// month.unshift(temp) ;

// console.log(month);

// //  ['july', 'June', 'mar', 'Aug']

// // indexOf   retun index of something if not found return -1 
// console.log(item.indexOf(1));
// console.log(item.indexOf(2));
// console.log(item.indexOf("Diksha"));
// console.log(item.indexOf("diksha "));
// console.log(item);


// // includes  -- search for a value  return true , false 

// console.log(item.includes(1));
// console.log(item.includes(100));

// // concat 2 array
// console.log(item.concat(student));
// console.log(student.concat(student));   // self self
// console.log(student.concat(item));
// console.log(student.concat(item).length);

// // reverse   change it orgininal array
// console.log(item.reverse());

// // slice - copis a portion of an arrya 
// console.log(student.slice());
// console.log(student.slice(2));
// console.log(student.slice(2,3));
// console.log(student.slice(1,4));
// console.log(student.slice(-2));

// //sort  -- convert into string then sort thats why not good with numbers
// let a=['c','l','v','a','e'];
// console.log(a.sort());
// console.log(item.sort());  // not working 


// array reference (Address)      // when we compare array ele but they hold thier addresss that why they return 
// value can be compare , address will be 
// console.log("abc" == "abc");
// console.log([1] === [1]);
// console.log([1] == [1]);
// console.log([] == []);


// for(let i= 1 ; i<=15 ;i+2)
//     {
//         if(i%2 != 0)
//         console.log(i);
//     } 


let h = [["om" , "Diksha" ,"Pradip"] , 
         [ "Dhanu" , "Sanika" , "Suyog"]   ] ;

//          for(let i= 0;i<h.length ;i++)
//          {
//             for(let j = 0 ; j<h[i].length ;j++)
//             {
//                 console.log(h[i][j]) ;
//             }
        //  }


// for of loop 
// let fruits = ["apple " , "BAnana" , "Chikoo" , "Litchi" ,"organe"];
// for(i of fruits)
// {
//     console.log(i) ;
// }

// let str = "DikshaNichat" ;
// for( i of str)
// {
//     console.log(i);
// }


// nested for of  
// for(n of h)
// {
//     for(i of n)
//     {
//         console.log(i);
//     }
// }

// Array method *******************************************
// forEach 
let  arr =[1,2,4,5,7,8,6] ;
// let print = function(el){
//         console.log(el) ;
// };

// arr.forEach(print);


// Map 
let double = arr.map((el)=> {
        return el*el ;
});
// console.log(double) ;