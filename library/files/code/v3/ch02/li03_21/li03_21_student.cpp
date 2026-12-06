//li03_21student.cpp：学生类的实现
#include "li03_21_student.h"
Student::Student()
{
	   name = "";
	   age = 0;
}
Student::Student( string na , string id , string num , string spec ,int ag):name(na),ID(id),number(num),speciality(spec),age(age)
{	}
Student::Student(const Student &per)         //拷贝构造函数，在此例中暂时没有用到
{
	name = per.name;
	ID = per.ID;
	number = per.number;
	speciality = per.speciality;
	age = per.age;
}	
string Student:: GetName()                 //提取姓名
{
	return name;
}
string Student::GetID()                    //提取身份证
{  
	return ID;
}
int Student::GetAge()                      //提取年龄
{  
	return age;
} 
string Student::GetSpec()                   //提取专业
{
	return speciality;
}
string Student::GetNumber()                //提取学号
{
	return number;
}
void Student::Display()                    //输出数据信息
{
	cout << "姓  名：";
	cout << name<<endl;
	cout << "身份证：" << ID << endl;
	cout << "学  号：" << number << endl;
	cout << "专  业：" << speciality << endl;	
	cout << "年  龄：" << age<<endl << endl;
}
void Student::Input()                      //输入数据
{
	cout << "输入姓  名：";
	cin >> name ;
	cout << "输入身份证：";
	cin >> ID ;
	cout << "输入年  龄：";
	cin >> age; 
	cout << "输入专  业：";
	cin >> speciality ;
	cout << "输入学  号：";
	cin >> number;	   
}
