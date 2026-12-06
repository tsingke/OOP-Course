//li7_01.cpp：函数模板示例
#include<iostream>
using namespace std;
template <class T>							//函数模板定义
T Max( T x, T y )
{	
	return x>y ?x :y ;
}
int main( )
{   
	cout << Max( 2, 8 ) << endl;			//实例化，T为int
	cout << Max( 2.5, 8.5 ) << endl;		//实例化，T为double
//	cout << Max( 2, 8.5 ) << endl;		//有错
	cout << Max<int>( 2, 8.5 ) << endl;
	cout << Max<double>( 2, 8.5 ) << endl;
	return 0;
 }
