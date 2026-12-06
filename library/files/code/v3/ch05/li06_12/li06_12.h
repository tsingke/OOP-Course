//li06_12.h: 包含抽象类的定义
#include <iostream>
using namespace std;
const double PI = 3.1415 ;
class Shape 	//定义抽象基类 Shape
{
public: 
    virtual double area ( ) const = 0 ; //声明纯虚函数
};

class Triangle: public Shape         	//定义派生三角形类Triangle
{
public:
    Triangle ( double b , double h ):base(b) , hight(h)
    {   }
    double area() const ;           	//在派生类中定义纯虚函数的实现代码
private:
    double base , hight ;               //数据成员，代表底和高
};

class Rectangle:public Shape        	//定义派生矩形类Rectangle
{
public:
    Rectangle  (double h , double w ): hight(h) , width(w)
    {   }
    double area() const ;               //在派生类中定义纯虚函数
private:
    double hight , width;               //数据成员，代表长和宽
};

class Circle:public Shape           	//定义派生圆类Circle
{
public:
    Circle(double r) : radius ( r )
    {   }
    double area() const ;          	//在派生类中定义纯虚函数
private:
    double radius ;                      //数据成员，代表半径
};