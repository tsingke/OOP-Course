//li7_04.cpp：类模板的使用
#include "li7_03.h"
int main( )
{   
	Example<int, int> a( 10, 10 );		//实例化
	Example<int, double> b( 20, 20.5 );	//实例化
	Example<char, int> c( 'M', 30);		//实例化
	a.print( );
	b.print( );
	c.print( );
	return 0;
}
