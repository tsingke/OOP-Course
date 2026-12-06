//li06_07.cpp：各个函数的实现代码
#include "li06_07.h"
Complex::Complex(float r, float i) 
{	
    real = r;  
    imag = i;
}
Complex Complex::operator -- ( )  //成员函数重载单目运算符前缀"--"，无参数
{
	--real;                 //实部减1
	--imag;                 //虚部减1
	return *this;           //返回当前对象
}
Complex Complex::operator -- (int)//成员函数重载单目运算符后缀"--"，有一个int参数
{
	Complex temp(*this);     //将当前对象复制到临时对象temp中
	real--;
	imag--;
	return temp;             //返回临时对象
}
Complex operator ++ ( Complex &a)   //友元重载单目运算符前缀"++"，提供一个引用参数  
{ 
	++a.real;
    ++a.imag;
    return a;
}
Complex operator ++ ( Complex &a,int) //友元重载单目运算符后缀"++"，多增加一个int参数  
{ 
	Complex temp(a);          	                  //复制a对象到临时对象temp中	
    a.real++ ;                  	                  //对a对象的实部自增1
    a.imag++ ;                                 	    //对a对象的虚部自增1
    return temp;                	                  //返回temp，即改变以前的a
}
istream & operator >> ( istream &in , Complex &com)
{
	in >> com.real >> com.imag ;
	return in ;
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
