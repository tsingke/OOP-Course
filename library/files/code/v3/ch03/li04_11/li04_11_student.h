#ifndef _STUDENT
#define _STUDENT
#include<iostream>
#include<string>
#include"li04_11_Subject.h"
using namespace std;

class Student
{
	string name;
	string ID;
	double GPA;
	static int count;     //实际有意义的学生个数,小于等于对象的个数
public:
	Student();
	Student( string na , string id );
	string GetName()const;  //可以定义为常成员函数
	void ReckonGPA(const Subject &sub);
	double GetGPA() const;
	void Display(const Subject &sub)const;  
	void Display()const;
	void Input();
	void Insert();
	void Delete();
	static int GetCount( );  //新增加的静态成员函数
	friend void OutputStu(const Student *array );      //指针形式参数前加const保护   
 };
#endif
