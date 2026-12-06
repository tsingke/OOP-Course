//li06_02.cpp：在类Complex中重载"+"、前缀"++"
#include "li06_02.h"
Complex::Complex(float r, float i) 
{	
    real = r;  
    imag = i;
}
void Complex::print( )
{ 	
    cout << real ;   
    if( imag != 0 )                 //虚部为0则不需要输出
    {	
        if( imag > 0 )              //虚部为正数则要输出“+”号
			cout << " + " ; 
		cout << imag << " i " ;    //输出数学上虚部的标识i
    }
    cout << endl;                            
}
Complex Complex::operator + (const Complex &a) //形参为第二运算对象
{	
    Complex temp ;
    temp.real = real + a.real ;     //real就是this->real
    temp.imag = imag + a.imag ;     //imag就是this-> imag
    return temp ;
}
Complex Complex::operator + (float x) //形参为第二运算对象,float值
{
	return Complex ( real+x , imag+x ) ; //实部和虚部同时加x
}
Complex  Complex::operator ++ ( )   //无形参       
{	
    ++ real ;                         //就是++ (this-> real)        
    ++ imag ;                         //就是++ (this-> imag) 
    return *this ;                   //*this就是当前对象
}