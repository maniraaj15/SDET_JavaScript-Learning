class students
{

    stuname="John";
    static stusection ="A";

    creatingMethod1()
    {
        console.log("This is Non Static Method ")
    }

    static creatingMethod2()
    {
        console.log("This is a Static Method");
    }

}
 //We can directly call Static variables and methods using class name 
 console.log(students.stusection);
 //console.log(students.stuname);
 let stu=new students();
 console.log(stu.stuname);
 students.creatingMethod2();
 //students.creatingMethod1();

 //We can access Non Static variables & methods using object 
let s = new students();
console.log(s.stuname);
s.creatingMethod1();