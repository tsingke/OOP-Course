/*li03_08.cpp：带默认参数的构造函数的实现*/
#include"li03_08.h"
using namespace std;
CDate::CDate(int y , int m , int d)             		//函数定义时首部不能再提供默认参数值
{   
    cout<<"Executing constructor…"<<endl;
    Date_Year = y;
    Date_Month = m;
    Date_Day = d;
}
void CDate::Display()
{   
    cout<< Date_Year << "-" << Date_Month << "-" << Date_Day << endl;
}














/*
CDate::CDate(int y , int m , int d) : Date_Year ( y), Date_Month ( m), Date_Day ( d),PI(3.14)
{ 
    cout<<"Executing constructor…"<<endl;
}
*/