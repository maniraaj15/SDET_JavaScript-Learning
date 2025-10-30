class employee
{
   static setDetails(Id,empName,empDept,Section)
     {
    this.empId=Id;  //var empId=Id;
    this.empName=empName;
    this.empDept=empDept;
    this.empSection=Section;
     }
     display()
     {
         console.log(this.empId,this.empName,this.empDept,this.empSection);
     }
     }
     emp = new employee();
     emp.setDetails(1044,"John","Packing",21);
     //Recently passed or created values are printed in console
     emp.setDetails(1045,"Alex","Delivery",44);
     emp.display();

     