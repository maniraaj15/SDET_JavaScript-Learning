let person = {firstName:"Mani",
lastName:"Raaj",
age:28,
Height:6.3,
Weight:77
}
 l
//Accessing the OBJECT Properties
console.log(person.firstName); // Type-1
console.log(person["lastName"]); // Type-2


//Add a new property to the exitsing object.
person["Location1"]="Chennai"; //Type-1
person.Location2="CMB"; //Type-2
console.log(person.Location1);

//Update existing property
person.age=32;
console.log(person.age);

//Remove (Delete) the property from the object
delete person["age"];
console.log(person.age);

//for in loop
for(let i in person)
{
  console.log(i); // Prints only the propery name
   console.log(person[i]); // Prints only values of properties
    console.log(i+"     "+person[i]); // print all the values
}


