class A
{
    a=100;
    display()
    {
        console.log(this.a);
    }
}

class B extends A
{
    b=200;
    bdisplay()
    {
        console.log(this.b);
    }
}


let bobj = new B();
bobj.d
bobj.bdisplay();