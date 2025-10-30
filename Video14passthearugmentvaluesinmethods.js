 class employee
{
   
     
    //How to create an constructor
    constructor(Id,empName,empDept,Section)
     {
      this.empId=Id;
      this.empName=empName;
      this.empDept=empDept;
      this.empSection=Section; 
      }

    display()
    {
        console.log(this.empId,this.empName,this.empDept,this.empSection);
    }
    }


const emp=new employee(1044,"John","Packing",21);
const emp1=new employee(1045,"Alex","Packing",21);
const emp2=new employee(1046,"Kinglesy","Packing",21);

emp.display();
emp1.display();
emp2.display();