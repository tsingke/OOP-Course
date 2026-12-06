//li7_03.h：类模板的定义
#include<iostream>
using namespace std;
template < class T1 , class T2 >	//类模板中用到两种类型参数
class Example
{   
public:
	Example( T1, T2 );
	void print( )					//类模板中实现成员函数
	{
		cout << "x = " << x << ", y = " << y << endl;
	}
protected:
	T1 x;
	T2 y;
};
template<class T1,class T2>		//类模板外实现成员函数
Example <T1, T2>::Example( T1 a, T2 b )
{   
	x = a;
    y = b;
}
