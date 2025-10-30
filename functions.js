//Ex:01 - Passing Aruguments 
// function cal(a,b,c)
// {
//     console.log(a+b+c);
// }

// cal(200,300,100);

//Ex:02  Function will taken thw argument & return value 
function add(a,b,c)
{
    return(a+b+c);
}

let result=add(100,200,300);
console.log(result);

//Ex:03 Sometimes the methods or functions may not take any arguments

function greetings()
{
    console.log("Hey very GM");
}

greetings();

//Ex:04 Without argument, we return the values.
function greetings()
{
    return("The Very Morning ......")
}

console.log(greetings());