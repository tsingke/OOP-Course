//li06_13_main.cpp:定义in对象并调用Run函数实现管理功能
#include "li06_13_interface.h"
int main( )
{
	Interface in ;
	cout << "大学生信息管理:\n" ;
	in.Run( 1 );
	cout << "小学生信息管理:\n" ;
	in.Run( 2 );
	return 0;
}

