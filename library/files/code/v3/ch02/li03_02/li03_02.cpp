/*li03_02.cpp*/
#include<iostream>
#include"li03_02.h"                                   
using namespace std;

void CDate:: SetDate(int year,int month ,int day )    
{                                    //对数据成员初始化的公有成员函数
	Date_Year = year;
	Date_Month = month;
	Date_Day = day;
} 
void CDate::Display( )             //执行显示功能的公有成员函数
{
	cout << Date_Year << "-" << Date_Month << "-" 
<< Date_Day << endl;
}
int CDate::GetYear( )              //公有成员函数，提取year变量值
{
	return Date_Year;
}
