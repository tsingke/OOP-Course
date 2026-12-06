//li06_05.cpp：Array类中各函数的实现
#include "li06_05.h"
#include <iomanip>    //用到了setw控制格式
using namespace std;
Array::Array( int n ) //定义构造函数
{
	num = n;          //为元素个数成员num赋初值
	m = new int [num];//利用m指针申请动态一维数组
	if ( m == NULL )  //判断是否申请成功
	{
		cout << "allocation failure.\n";
		exit ( 0 );
	}
	for (int i = 0 ; i < num ; i++ )
		m[i] = i*10 + 1 ;       //为数组的每个元素赋初值
}
Array::~Array ( )
{
	delete [] m;
}
void Array::show( )
{
	for ( int i = 0 ; i < num ; i++ )  //控制下标
		cout << setw(4) << m[i] ;      //每个元素占4列输出所有元素
	cout << endl ;
}
int & Array::operator[ ]( int r )      //重载下标运算符函数，1个形参
{
	if ( r >= 0 && r < num )           //r下标在数组有效下标范围内返回对应下标的元素
	    return * ( m + r ) ;           
	return *m ;                        //其余情况返回首元素
}