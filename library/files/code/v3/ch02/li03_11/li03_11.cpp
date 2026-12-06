/*li03_11.cpp,例3_11中类成员函数的实现*/
#include"li03_11.h"
using namespace std;
CDate::CDate(int y, int m, int d):Date_Year(y),Date_Month (m),Date_Day(d)  		//普通构造函数的定义
{       
    cout<<"Constructor called.\n";
}
CDate::CDate( const CDate &date)		    //拷贝构造函数的定义
{   
    Date_Year = date.Date_Year;
    Date_Month = date.Date_Month;
    Date_Day = date.Date_Day + 1;
    cout<<"Copy Constructor called.\n";
}
void CDate::Display()
{   
    cout<< Date_Year << "-" << Date_Month << "-" << Date_Day << endl;
}
