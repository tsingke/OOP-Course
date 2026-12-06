/*li02_10.cpp：动态空间管理示例*/
#include <iostream>
#include <iomanip>
#include <cmath>        
#include <ctime>       
using namespace std;
const int N = 30 ; 
int main( )
{   
    int *p , *sum , i;         //定义两个指针变量
	sum = new int( 0 );        //申请一个int型动态变量，*sum初始化为0 
    p = new int [N];           //申请动态一维int型数组p 
	if ( p == NULL )           //判断是否成功申请
	{
		cout << "allocation failure.\n";
		return 0;
	}
	srand( time( NULL ));       //包含了文件ctime和cmath
    for (i = 0 ; i < N ; i++ )
	{
       p[i] = rand( ) % 100;    //生成随机数作为数组的元素值
	   if ( p[i] % 2 )           //判断是否为奇数    
		   (*sum) ++;             //p[i]是奇数，则*sum值加1  
	}
	for (i = 0 ; i < N ; i++ )   //循环控制下标，输出所有元素  
	{
		cout << setw(4) << p[i]; //setw格式控制，包含iomanip文件
		if ( (i + 1) % 10 == 0 ) //每10个一行  
			cout << endl;
	}
	cout << "the number of odd is:" << *sum << endl ; //输出奇数个数
	delete []p;                   //释放动态一维数组空间
	delete sum;                   //释放动态变量*sum的空间
	return 0;
}