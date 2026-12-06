//li06_12.cpp: 纯虚函数在派生类中的实现
#include "li06_12.h"
double Triangle::area( ) const 
{ 
	return 0.5 * base * hight ;    //三角形的面积
}
double Rectangle::area() const 
{ 
	return hight  *width ;         //矩形的面积
}
double Circle::area() const 
{ 
	return PI * radius * radius;   //圆的面积
}
