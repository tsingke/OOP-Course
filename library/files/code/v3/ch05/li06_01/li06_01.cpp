//li06_01.cpp: 类成员函数的实现
#include"li06_01.h" 
Student::Student()  
{
	no = 0;	
	name = "同学";
}  
Student::Student(string sname, int n) 
{ 
	no = n;
	name = sname;
}
void  Student::print() 
{   
	cout << name << "  " << no << endl; 
}
void  Student::print(int n) 
{   
	cout << name << "  B" << n << no << endl;  
}
