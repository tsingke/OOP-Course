#include "li04_11_student.h"
int Student::count=0;      //静态数据成员的初始化
Student::Student()
{
	name=" NULL ";
	ID=" NULL ";
	GPA=-1;
}

Student::Student(  string na ,string id )
{
	name = na ;
	ID = id ;
	GPA = 0 ;
	count++;
}
  
string Student:: GetName()const
{
		return name;
}
double Student::GetGPA()const
{  
		return GPA;
}
void Student::ReckonGPA(const Subject &sub)
{
	GPA =( (sub.score[0]-60 )/40.0 *sub.SMath *sub.SMath 
		+  (sub.score[0]-60 )/40.0 *sub.SEng*sub.SEng 
		+ (sub.score[0]-60 )/40.0 *sub.SCpp *sub.SCpp)
		/(sub.SMath + sub.SEng + sub.SCpp) ;
}

void Student::Display(const Subject &sub)const
{
	cout<<"姓  名："<<name<<endl;
	cout<<"学  号："<<ID<<endl;
	cout << " Math " <<" SEng "<<" SCpp "<< endl;
	for(int i = 0 ;i < 3; i++)
		cout<< sub.score[i]<< "  " ;
	cout << endl;
	cout<<"G P A ："<<GPA<<endl<<endl;
}
void Student::Display()const
{
	cout<<"姓  名："<<name<<endl;
	cout<<"学  号："<<ID<<endl;
}
void Student::Input()
{
		cout<<"输入姓  名：";
		cin>>name ;
		cout<<"输入学  号：";
	  	cin>>ID ;
		count++;         //此句增加,每输入一个,学生总数加1
}
void Student::Insert()     //新增
{
		if (GPA < 0)           //当对象的GPA为-1时,就可以在此对象处重新输入以覆盖
			Input();
}
void Student::Delete()       //新增
{
		GPA = -1;               //只简单地将GPA置-1而不移动数组元素
		count--;
}
int  Student::GetCount( ) //新增静态成员函数,专门用来访问静态数据成员
{
		return count;
}	
