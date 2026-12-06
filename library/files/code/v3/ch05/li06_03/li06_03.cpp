//li06_03.cpp：在复数类Complex中重载运算符"+"、前缀"++"的实现
#include "li06_03.h"
Complex::Complex(float r, float i) 
{   real=r;  
    imag=i;
}
void Complex::print( )
{   cout << real;   
    if( imag != 0 )     
    {
		if( imag > 0 ) cout << " + " ; 
			cout << imag << " i " ;  
    }
    cout << endl;                            
}
Complex operator + (const Complex &a, const Complex &b)
{   
	Complex temp;
    temp.real = a.real + b.real;
    temp.imag = a.imag + b.imag;
    return temp;
}
Complex operator + (const Complex &a, float x) 
{
	return Complex ( a.real+x , a.imag+x ) ; //实部和虚部同时加x
}
Complex operator ++ ( Complex &a)
{   ++a.real;
    ++a.imag;
    return a;
}