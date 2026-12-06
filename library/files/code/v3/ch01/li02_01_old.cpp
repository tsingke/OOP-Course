/* li02_01.cpp ：判断整数是否为质数*/
#include <iostream>
#include <cmath>
using namespace std;          
bool judgePrime(int n);    //判断质数函数的原型声明
int main()
{ 
     int x;
bool t;
	 cout<<"please input x: \n";
     cin>>x;
	 if (x<0)           //如果读入了负数则取其相反数，最终判断正数
		 x=-x;
     t=judgePrime(x);
	 cout<<t<<"  "<<boolalpha<<t<<"  "<<noboolalpha<<t<<endl;
	 if (t)   //调用函数判断x是否为质数  
         cout<<x<<" is a prime"<<endl;
	 else
		 cout<<x<<" is not a prime"<<endl;
     return 0;
}
/*函数功能：判断质数函数
函数参数： 整数n
函数返回值：返回值类型为布尔型，是质数返回true，不是质数返回false
*/
bool judgePrime(int n)     //函数返回值类型为布尔型
{
     int i ; 
     bool judge=true;     //judge存判断结果，未判断时默认为是质数
     if ( n==1||n==0)      //1和0都不是质数
        return false;
     int k = int(sqrt((double)n));    //k存n的平方根，强制转为整型                          
	 for (i = 2; judge && i<=k ; i++)                                     
		 if (n % i == 0)                                                    
		     judge=false ;                                          
     return judge;   //返回judge变量的最终值，代表了n是或不是质数
}