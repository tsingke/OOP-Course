//li06_13.h:三个类的定义
#include<iostream>
#include<string>
using namespace std;
class Student                           //定义学生类，抽象类
{
protected:
	string name;                       //姓名
	string number;                     //学号
	char sex;                          //性别
	int age;                           //年龄
public:
	bool operator == (string p);     //重载==运算符
	virtual void input( ) =0 ;       //纯虚函数
	virtual void output( ) ;         //虚函数
};
class Undergraduate:  public Student //定义大学生类，公有派生类
{
private:
	string speciality;		         //新增专业数据成员
public:
	virtual void input( ) ; 	     //纯虚函数需要给出定义
	virtual void output( );	         //虚函数需要给出重新定义
}; 
class Pupil:  public Student         //定义小学生类，公有派生类
{
private:
	string school;                   //新增就读学校
	int startstudy;                   //新增入学年份
public:
	virtual void input( ) ; 	        //纯虚函数需要给出定义
	virtual void output( );	        //虚函数需要给出重新定义
};