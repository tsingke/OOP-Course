//li06_13.cpp: 三个类中函数的定义
#include "li06_13.h"
//Student类中的函数实现
void Student::output( )               //虚函数的定义
{
	cout << name << '\t';
	cout << number << '\t';	
	cout << sex << '\t';	
    cout << age << '\t';			
}
bool Student::operator == (string p) //运算符函数的重载
{
	return name==p;
}
//Undergraduate类中的函数实现
void Undergraduate::output( )       //虚函数的重新定义
{
	Student::output( );             //调用基类继承过来的同名函数	
	cout << speciality << '\n';		//输出增加的数据成员 
}
void Undergraduate::input( )        //纯虚函数在派生类中的定义
{
	cout << "姓名：";	cin >> name;
	cout << "学号：";	cin >> number;
	cout << "性别：";	cin >> sex;
    cout << "年龄：";	cin >> age;
	cout << "专业：";	cin >> speciality;		
} 
//Pupil类中的函数实现
void Pupil::input( )                //纯虚函数的定义
{
	cout << "姓名：";	cin >> name;
	cout << "学号：";	cin >> number;
	cout << "性别：";	cin >> sex;
    cout << "年龄：";	cin >> age;
	cout << "就读学校：";	cin >> school;	
	cout << "入学时间：";    cin >> startstudy; 
} 	    
void Pupil::output( )              //虚函数的重新定义
{
	Student::output( );              //调用基类继承过来的同名函数	
	cout << school << '\t' ;
	cout << startstudy << '\n';      //输出增加的数据成员 		
}
