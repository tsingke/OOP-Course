#include<iostream>
#include<string>
using namespace std;
class Croster
{
private:
	string name;
	int Math;
	const double Score;             //学分
	double GPA;                     //绩点
public:
	Croster(string na="undef", int m=100, double s=3 );
	double GetGPA() const;              //计算绩点
	void Display() const;           //常成员函数完成输出
	friend bool Equal( Croster&A , Croster&B );	
};
