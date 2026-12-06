//li06_07.h：在复数类Complex中重载前缀“++”、“- -”和后缀“++”、“- -”
#include <iostream>
using namespace std;
class Complex                    		   //定义类 Complex
{
private:
    float  real;
    float  imag;
public:
    Complex ( float r = 0 , float i = 0 );  //形参带有默认值
	Complex operator -- ( );  //成员函数重载单目运算符前缀"--"，无参数
	Complex operator -- (int); //成员函数重载单目运算符后缀"--"，有一个int参数
	friend Complex operator ++ ( Complex &a);  
    								//友元重载单目运算符前缀"++"，提供一个引用参数
	friend Complex operator ++ ( Complex &a,int);
	                                //友元重载单目运算符后缀"++"，多增加一个int参数
	friend istream & operator >> ( istream &in , Complex &com);
	friend ostream & operator << ( ostream &out , const Complex &com); 	
};
