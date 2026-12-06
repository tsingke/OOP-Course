#include<iostream>
using namespace std;
class CDate
{
private:                    //private可以缺省，为默认属性
    int Date_Year,Date_Month,Date_Day;
public:
    void SetDate(int year ,int month ,int day)   //对数据成员初始化的公有成员函数
    {                                    //对数据成员初始化的公有成员函数
		Date_Year = year;
		Date_Month = month;
		Date_Day = day;
	} 
	void Display( )                 //执行显示功能的公有成员函数
    {
		cout << Date_Year << "-" << Date_Month << "-" 
			<< Date_Day << endl;
	}
	int GetYear( )                  //公有成员函数，提取Date_year变量值
	{
		return Date_Year;
	}
};  