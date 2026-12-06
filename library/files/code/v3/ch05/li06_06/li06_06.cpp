//li06_06.cpp：各个函数的实现代码
#include "li06_06.h"
Complex::Complex(float r, float i) 
{	
    real = r;  
    imag = i;
}
ostream & operator << ( ostream &out , const Complex &com)
{ 	
    out << com.real ;   
    if( com.imag != 0 )                 //虚部为0则不需要输出
    {	
        if( com.imag > 0 )              //虚部为正数则要输出“+”号
			out << "+" ; 
		out << com.imag << "i" ;    //输出数学上虚部的标识i
    }
    out << endl; 
	return out;
}
istream & operator >> ( istream &in , Complex &com)
{
	 in>> com.real >> com.imag ;  //输入实部和虚部
	return in ;
}