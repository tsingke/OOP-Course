//li06_03.h：定义Complex类，声明函数
#include <iostream>
using namespace std;
class Complex      		//定义类 Complex
{
private:
    float  real;
    float  imag;
public:
    Complex(float r=0, float i=0) ;
    void print();
    friend Complex operator + (const Complex &a, const Complex &b);
    friend Complex operator + (const Complex &a, float x);      
    friend Complex operator ++ ( Complex &a); 	//提供一个形参
};	
