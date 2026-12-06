#include<iostream>
#include<string>
using namespace std;
class Croster
{
private:
	string name;
	int Math;
	static const double Score  ;      //将学分定义为静态常数据成员
	//const double Score  ;           //将学分定义为常数据成员
	double GPA;                     //绩点
public:
	//Croster(string na="undef", int m=100 , double s=3);
	Croster(string na="undef", int m=100 );//将学分定义为静态常数据成员
	double GetGPA();               //计算绩点
	void Display();                //输出
};
