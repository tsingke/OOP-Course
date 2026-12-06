/*li02_09.cpp：三种参数的使用示例*/
#include <iostream>
using namespace std;
int Fun (const int &x , int &y , int z)  	   
{   
//    x++ ;//此句若作为函数的语句，则报错:"不能给常量赋值"
    y++ ;  //通过修改y改变第2个实际参数变量的值                          
    z++ ;  //对z的修改不会影响对应的实际参数变量值   		
    return y ;        
}
int main()
{   	
    int a = 1 , b = 2 , c = 3 , d = 0 ;
    cout << "a=" << a << " b=" << b << " c=" << c << " d=" << d << endl; 
    d = Fun ( a , b , c ) ;    //实际参数a和c都不能被修改，b被修改了
    cout << "a=" << a << " b=" << b << " c=" << c << " d=" << d << endl; 
    return 0 ;
}
