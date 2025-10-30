function student()
{
    this.stuname="John";
    this.stucity="America";
    this.gender="Male";
}

student.prototype.age=35;


studentcall=new student();
//studentcall.age=85;
{
 console.log(studentcall.stuname);
 console.log(studentcall.stucity);
 console.log(studentcall.gender);
 console.log(studentcall.age);
}

studentcall2=new student();
console.log(studentcall2.stuname,studentcall2.stucity,studentcall2.gender,studentcall2.age);