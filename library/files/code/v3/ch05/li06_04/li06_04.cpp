//li06_04.cpp:使用系统提供的默认的赋值运算符
#include "li03_13.h"
int main()
{
	CMessage Mes1("中国一点也不能少!");
	CMessage Mes2;    //使用默认参数值"爱我中华!"
	Mes1.show();
	Mes2.show();
	cout << "after Mes2=Mes1: \n" ;
	Mes2 = Mes1;       //使用系统默认的赋值运算符
	Mes1.show();
	Mes2.show();	
	return 0;
}
