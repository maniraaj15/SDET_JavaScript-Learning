//let cars=["saab","BMW","Audi"]; // Type-1

let cars = new Array("saab","BMW","Audi"); // Type -2 
//console.log(cars);


//How to print a specifies “Array Value” ?
console.log(cars[1]);

//If i want change the first element of the array value.
cars[1]= "Jagur";
console.log(cars);

// We can have objects in Array.
let person1 = {
              Name:"Surya",
              Age:33,
              Job:"IT"
            };
let person2 = {
              Name:"Karthi",
              Age:32,
              Job:"BBO",
              Ins:"Yes"
             };

for(i=0;i<array.length;i++)
{
console.log(persons[1].Name);
}
    

// let myArray = [person1,person2];
// console.log(myArray);


  // if(person1.Name=="Suryaa" && person1.Age== "33")
  // {
  //    console.log("Check if it is printed"+person1.Job); 
  // }
  // else
  // {
  //   console.log("Failed");
  // }
  

//Looping elements from array using for/of loop
for(car  of cars)
{
    console.log(car);
}