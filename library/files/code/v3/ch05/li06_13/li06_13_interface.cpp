//li06_13_interface.cpp:类Interface中各函数的实现代码及函数Display 
#include "li06_13_interface.h"
#include <string>
#include <iostream>
using namespace std;
void Display( )       //普通函数，在成员函数Run中调用
{
	cout<<"\n**********0.退    出**********" << endl;
	cout << "**********1.录入信息**********" << endl;
	cout << "**********2.查询信息**********" << endl;
	cout << "**********3.浏览信息**********" << endl;
}
Interface::Interface(  )
{
	numU = numP = 0 ;     //初始记录条数均为0
}
void Interface::Input ( int c )
{
	Student *ptr;
	switch (c)
	{
	case 1: 
		if(numU == N)
		{
			cout << "\n大学生数据已经存满！\n";
			return;
		}
		ptr =  & udt[numU] ; //基类指针指向undergraduate类对象
		ptr -> input( ) ;	   //动态多态性，这里读入一条大学生记录
		numU ++ ;
		break;
	case 2: 
		if(numP == N)
		{
			cout << "\n小学生数据已经存满！\n";
			return;
		}
		ptr =  & pup[numP];   //基类指针指向Pupil类对象
		ptr -> input( );	   //动态多态性，这里读入一条小学生记录
		numP ++;		
	}
}
void Interface::Browse( int c)
{
	Student *ptr;
	int num;
	if ( c==1 ) 
		num = numU ;
	if ( c==2 )  
		num = numP ;
    cout << "\n你要浏览的数据！\n";
	if( num == 0)
	{
		cout<<"\n没有数据！\n";
		return;
	}
	switch (c)
	{
	case 1:		
		cout <<"姓名"<<'\t'<<"学号"<<'\t'<<"性别"<<'\t';
        cout << "年龄"<<'\t'<<"专业"<<'\n';
		for ( int i=0 ; i< numU ; i++ )
		{   
			ptr = &udt[i];
			ptr -> output( );  //动态多态性
		}
		break;
	case 2: 
		cout <<"姓名"<<'\t'<<"学号"<<'\t'<< "性别"<<'\t';
        cout << "年龄"<<'\t'<<"就读学校"<<'\t'<< "入学时间"<<'\n';
		for ( int i=0 ; i< numP ; i++ )
		{   
			ptr = &pup[i];
			ptr -> output( );  //动态多态性
		}
	}	
}
bool Interface::Search(int c)
{
	string  na ;
	Student *ptr ;
	int i , num ;
	cout << "\n输入你要查找的学生姓名:" ;
	cin >> na;
	switch (c)
	{
	case 1:
		 num = numU ;
		 for (  i=0 ; i< num ; i++ )
		 {
			 ptr = &udt[i];
			 if ( *ptr == na )  //调用重载的operator ==运算符
			      break;
		 }
	    break;
	case 2:
		 num = numP ;
		 for (  i=0 ; i< num ; i++ )
		 {
			 ptr = &pup[i];
			 if ( *ptr == na ) //调用重载的operator ==运算符
				 break;
		 }
    }
	if ( i == num )
	{
		cout << "\n没有此人信息\n" << endl;
		return false;
	}
	else   // 表示找到了，就是 ptr指针所指向的元素
	ptr -> output( );   //动态多态性,调用ptr指向对象所在类的output
	return true;
}
void Interface::Run ( int c )  //c==1 大学生，c==2 小学生
{
	int choice;
	do
	{
		Display( );   //显示菜单
		cout << "\n请输入你的选择:";
		cin >> choice;
		switch ( choice )
		{
		case 0 :break;
		case 1 :
			Input( c );      //输入信息
			break;
		case 2 :
			Search( c );     //查找记录
			break;
		case 3 :
			Browse( c );     //输出所有记录信息
			break;
		default:
			cout << "error input ! \n ";
		}		
	} while ( choice );     //必须输入0才终止
}
