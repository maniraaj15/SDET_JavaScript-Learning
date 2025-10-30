let a = 10;
let b = 11;

console.log(a++); // Output == 11
console.log(a);
console.log(b++); // Output == 12
console.log(a--); // Output == 9
console.log(b--); // Output == 10
console.log(a);   // Output == 10
console.log(b);   // Output == 11
console.log(++a); // Output == 12
console.log(++b); // Output == 13

let c = 5;
console.log(c--);  // Output: 5 (post-decrement: value used first, then decremented)
console.log(c);    // Output: 4 (a is now 4 after the post-decrement)

d = 5;
console.log(--d);  // Output: 4 (pre-decrement: decremented first, then used)
console.log(d);

//----------------------------------------------------------
const array = [1, 2, 3, 4]

const reversedArray = []

for(let i = array.length - 1; i >= 0; i--) {
  const valueAtIndex = array[i]

  reversedArray.push(valueAtIndex)
}

console.log(reversedArray);
//-------------------------------------------------------
let array1 = [1,2,3,4,5,6,7,8,9,10]

//let reversedArray1 = []

for(let i = array1.length;i>=0;i--){

console.log(i);
}
//-----------------------------------------------------
let numbers = [1, 2, 3, 4, 5];
numbers.reverse();
console.log(numbers);

//---------------------------------------------------
const array2c= [1,2,3,4,5,6,7,8,9,10];

for(let i=0;i<=array2c.length-1;i++)
{
    console.log(i);
}
//------------------------------------------------------

let str = 'dhivya';
//function reverse(str) {
 // let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
   // reversed += str[i];
   console.log(str[i]);
}

  //return i;
//}

