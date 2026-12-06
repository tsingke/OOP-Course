//li5_11_person.cpp
#include "li5_11_person.h"

//Person类的函数实现
Person::Person( string id, string na, string se )
{
	ID = id;
	name = na;
	sex = se;
}
void Person::Input( )
{
	cout << "请输入信息\n";
	cout << "编  号：";
	cin >> ID;
	cout << "姓  名：";
	cin >> name ;
	cout << "性别(男/女)：";
	cin >> sex;
}
string Person::GetID( )
{
	return ID;
}
string Person::GetName( )
{
	return name;
}
string Person::GetSex( )
{
	return sex;
}

//Student类的函数实现
Student::Student( string id, string na, string se, string spec ): Person( id, na, se )
{
	speciality = spec;
}
void Student::Input( )
{
	Person::Input( );
	cout << "专  业：";
	cin >> speciality;
}
string Student::GetSpeciality( )
{
	return speciality;
}

//Graduate类的函数实现
Graduate::Graduate( string id, string na, string se, string spec, string rese ):  Person( id, na, se ),  Student( id, na, se, spec)
{
	researchTopic = rese;
}
void Graduate::Input( )
{
	Student::Input( );
	cout << "研究课题：";
	cin >> researchTopic;
}
string Graduate::GetResearchTopic( )
{
	return researchTopic;
}

//Teacher类的函数实现
Teacher::Teacher(  string id, string na, string se, string title ): Person( id, na, se )
{
	academicTitle = title;
}
void Teacher::Input( )
{
	Person::Input( );
	cout << "职  称：";
	cin >> academicTitle;
}
string Teacher::GetAcademicTitle( )
{
	return academicTitle;
}

//PostgraduateOnJob类的函数实现
PostgraduateOnJob::PostgraduateOnJob( string id, string na, string se, string spec, string rese, string title ): Person( id, na, se ), Student( id, na, se, spec), Graduate( id, na, se, spec, rese), Teacher( id, na, se, title )
{
	;
}
void PostgraduateOnJob::Input( )
{
	Graduate::Input( );
	cout << "职  称：";
	cin >> academicTitle;
}
