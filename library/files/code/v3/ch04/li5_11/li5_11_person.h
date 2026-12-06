//li5_11_person.h
#ifndef _PERSON
#define _PERSON

#include<iostream>
#include<string>
using namespace std;

class Person
{
protected:
	string ID;					//编号
	string name;				//姓名
	string sex;				//性别
public:
	Person( string = "000", string = " ", string = "男" );
	void Input( );
	string GetID( );
	string GetName( );
	string GetSex( );
};

class Student: virtual public Person
{
protected:
	string speciality;			//专业
public:
	Student( string, string, string, string = " " );
	void Input( );
	string GetSpeciality( );
};

class Graduate: virtual public Student
{
protected:
	string  researchTopic;		//研究课题
public:
	Graduate( string = "000", string = " ", string = "男", string = " ", string = " " );
	void Input( );
	string GetResearchTopic( );
};

class Teacher: virtual public Person
{
protected:
	string academicTitle;		//教师职称
public:
	Teacher( string, string, string, string = " " );
	void Input( );
	string GetAcademicTitle( );
};

class PostgraduateOnJob: public Graduate, public Teacher
{
public:
	PostgraduateOnJob( string = "000", string = " ", string = "男", string = " ", string = " ", string = " " );
	void Input( );
};

#endif
