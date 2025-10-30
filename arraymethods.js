let fruits=["Banana","Orange","Apple","Pinapple"];

//tostring() & join()

console.log(fruits.toString());
console.log(fruits.join("&"));

//pop()
console.log(fruits.pop());
console.log(fruits);

console.log(fruits.push("Dragon Fruit"));
console.log(fruits);

fruits=["Banana","Orange","Apple","Pinapple"];
console.log(fruits.shift());
console.log(fruits);    


fruits=["Banana","Orange","Apple","Pinapple"];
console.log(fruits.unshift("Lemon"));
console.log(fruits);

//Deleting elements from the array
fruits=["Banana","Orange","Apple","Pinapple"];
delete fruits[1];
console.log(fruits);

//concat() - Joining/merging the 2 or more arrays

let t=["A","B","C","D"];
let t1= [10,20,30,40];
console.log(t.concat(t1));

let t2=["Apple","Bat","Cat"];
console.log(t.concat(t1,t2));

fruits=["Banana","Orange","Apple","Pinapple"];
fruits.sort((a,b) => b -a);
console.log(fruits);