#include<iostream>
#include<string>
using namespace std;
class CDate;           //向前引用
class Croster
{
private:
	string name;
	double GPA;                     //绩点
public:
	Croster(string na="undef", double G = 3 );
	void PrintReport(const CDate &date) const ;
};
class CDate
{   
	int Date_Year, Date_Month, Date_Day ;     	 //数据成员默认为是私有属性
public :                     			          //下一行为普通构造函数声明
	CDate( int y=2000 , int m=1 , int d=1 ) ;      
	friend void Croster::PrintReport(const CDate &date) const;
};

