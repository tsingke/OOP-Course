#include<iostream>
#include<string>
using namespace std;
class Croster
{
private:
	string name;
	int Math;
	const double Score;             //定义学分为常数据成员
	double GPA;                     //绩点
public:
	Croster(string na="undef", int m=100, double s=3 );
	double GetGPA() const;          //常成员函数返回绩点
	void Display() const;           //常成员函数完成输出
	//void Display() ;                //普通成员函数完成输出
};
