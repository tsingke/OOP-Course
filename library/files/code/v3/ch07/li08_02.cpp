//li08_02.cpp：setf()、unsetf() 函数使用示例
#include <iostream>
using namespace std ;
int main( )
{ 
	cout.setf ( ios::showpos ) ;     		//正数前面输出+
    cout.setf ( ios::scientific ) ;        	//用科学计数法输出实数
    cout << 123 << "　" << 123.23 << "\n" ;
	cout.unsetf ( ios::showpos ) ;          //取消正数前面输出+
    cout << 123 << "　" << 123.23 << "\n" ;  //保留科学计数法输出实数
	return 0;
}