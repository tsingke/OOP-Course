//li06_02.h：在复数类Complex中用成员函数重载"+"、前缀"++"运算符
#include <iostream>
using namespace std;
class Complex                    		   //定义类 Complex
{
private:
    float  real;
    float  imag;
public:
    Complex ( float r = 0 , float i = 0 );  //形参带有默认值
    void print ( ) ;
    Complex operator + (const Complex &a) ; //函数声明，只有一个形参 
    Complex operator + (float x) ; //函数声明，只有一个float形参       
    Complex operator ++ ( ) ;  	           //函数声明，不需要形参
};
