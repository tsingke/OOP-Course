//li03_10_main.cpp：验证构造函数与析构函数调用顺序
#include "li03_10.h"
int main()
{
	CDate today;                   	//定义一个对象
	CDate newday(2019,3,9);      	//再定义一个对象
	newday.Display( );              //调用函数输出
	return 0;
} 