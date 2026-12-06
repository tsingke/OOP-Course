#include<iostream>
#include<string>
using namespace std;
class Croster
{
private:
	string name;
	int Math;
	double Score;                   //学分
	double GPA;                     //绩点
public:
	Croster(string na="undef", int m=100, double s=3 );
	double GetGPA();               //计算绩点
	void Display();                //输出
};
