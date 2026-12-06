//li02_01.cpp: C++语言风格的代码
#include <iostream>
using namespace std;
bool larger (int x , int y) ;     //函数原型声明
int main( )
{    
     int x , y;                   //从键盘输入x和y  
     bool t;                      //t存储调用函数结果 
     cout<< "please input x,y: \n";
     cin >> x >> y;	
     t = larger(x , y);           //t获得了判断的结果,true表示x大于y
	 cout << t << "  " << boolalpha << t << "  " << noboolalpha << t << endl;  //此行新增
     if (t)                       //第一个数大则求差值
         cout<< x << "-" << y << "=" << x-y << endl;  //输出差值
     else                          //否则求和值
	    cout << x << "+" << y << "=" << x+y << endl;   //输出和值  
     return 0;
}
/*函数功能：判断x是否大于y
函数参数： 两个整型形参
函数返回值：返回值类型为布尔型，x大于y则返回true，否则返回false
*/
bool larger(int x , int y)     //函数返回值类型为布尔型
{    
     if ( x > y )              //如果x大于y则返回true
        return true;
     return false;             //如果x小于等于y则返回false    
}

