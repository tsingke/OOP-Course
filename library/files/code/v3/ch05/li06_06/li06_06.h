//li06_06.h：在复数类Complex中用友元函数重载">>"、前缀"<<"运算符
#include <iostream>
using namespace std;
class Complex                    		   //定义类 Complex
{
private:
    float  real;
    float  imag;
public:
    Complex ( float r = 0 , float i = 0 );  //形参带有默认值
    friend istream & operator >> ( istream &in , Complex &com);
    friend ostream & operator << ( ostream &out , const Complex &com);   
};