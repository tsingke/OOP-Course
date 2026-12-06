//li7_02.cpp：模板函数的重载
#include<iostream>
#include<string>
using namespace std;
template <class T>
T Max( T x, T y )
{	
	return x>y ?x :y ;
}
char* Max( char* x, char* y )
{    
	return ( strcmp(x,y)>0?x:y );
}
int main( )
{   
	cout << Max( '2', '8' ) << endl;			// 生成模板函数
	cout << Max( "gorilla", "star" ) << endl;	// 函数重载
	return 0;
}
