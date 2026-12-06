//li06_09_main.cpp：析构函数声明为虚函数后的检验
#include "li06_09.h"
int main( )
{
	A *a = new B ( 5000 ) ;  //利用基类指针申请派生类动态对象
    delete a ;               //调用派生类的析构函数
	return 0 ;
}