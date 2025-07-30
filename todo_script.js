 let todo =[] ;
 let req = prompt("Enter Your Request");

 while(true)
 {
    if(req =="quit")
    {
        console.log("quit");
        break ;
    }

    if(req =="List")
    {
        console.log("-------------------");
        for( i= 0;i<todo.length ;i++)
            console.log(todo[i]);

            console.log("-------------------");


    }
    else if(req =="add")
   { let task = prompt("enter task you wanat to add");
    todo.push(task) ;
    console.log("Added task"); 
   }
   else if(req == "delete")
   {
    let idx = prompt("Enter number of List which u wanna delete");
    todo.splice(idx ,1 ) ;
    console.log("Deleted task");
   }
req = prompt("Enter Your Request");
 }
