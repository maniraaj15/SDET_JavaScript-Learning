class student
{ 
   setDetails()
   {
    this.sid=2023457;
    this.Sname="Sam";
    this.grade="A";
    this.fathername="Guru";
   }
   
   display()
   {
    console.log(this.sid,this.Sname,this.grade,this.fathername);
   }
}

   //Object Creation
 let stu=new student();
 stu.setDetails();
 stu.display();


