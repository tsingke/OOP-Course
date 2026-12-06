//li06_06_main.cpp：调用重载">>"、"<<"完成输入、输出
#include "li06_06.h"
int main( )
{   
    Complex c1 (1.5 , 2.5) , c2 ;
    cout << "c1=" ;       //显式调用形式为：operator << (cout,"c1=");	
    cout << c1 ;          //显式调用形式为：operator << (cout , c1);
    cout << "c2=" << c2 ; //显式调用形式为：operator << (operator << (cout , "c2=") ,c2);
    cout << "input c1,c2:\n" ; //显式调用形式为：operator << ( cout , "input c1,c2:\n" );
    cin >> c1 >> c2 ;     //显式调用形式为：operator >> (operator >> (cin , c1) , c2);
    cout << "c1=" << c1 << "c2=" << c2 ;    
    return 0 ;
}