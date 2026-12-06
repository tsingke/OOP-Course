//li06_02_main.cpp：调用重载"+"、前缀"++"运算符的测试
#include "li06_02.h"
int main( )
{   
    Complex c1 (1.5 , 2.5) , c2(5 , 10) , c3 , c4 ;
    cout << "original c1 is:   " ;
    c1.print( ) ;
    cout << "original c2 is:   " ;
    c2.print( ) ;
    c3 = c1 + c2 ;           		  //相当于c3 = c1.operator+(c2);
    cout << "c3=c1+c2  is:   " ;
    c3.print( ) ;
    c3 = c3 + 5.32f ;                     //相当于c3 = c3.operator+(5.32f);
    cout << "c3=c3+5.32f  is:   " ;
    c3.print( ) ;
    c4 = ++c2 ;                      //相当于c4 = c2.operator++( );
    cout<< "after added 1 c2 is:   " ;
    c2.print( ) ;
    cout << "after c4=++c2; c4 is:   " ;//前缀++，c4等于自增后的c2
    c4.print( ) ;
    return 0 ;
}


