let employee = {
    firstName:"Mani",
    lastName:"Raaj",
    age:28,
    Height:6.3,
    Weight:77,
    sal:25000,
    bonus: function empbonus ()
    {
     return ((this.sal*10/100));
    }
}
    console.log(employee.bonus());
    for (let e in employee)
    {
       console.log(employee[e]);
    }
   



//console.log(employee.firstName);

//for(let e in employee)
//{
   // console.log(e);
   // console.log(employee[e]);
    
//}