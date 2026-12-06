/*li03_07.cpp*/
#include"li03_07.h"
CDate::CDate(int y, int m, int d )     	//在类体外实现构造函数，故前面加类名：：
{   
    cout<<"Executing constructor…\n";  	//此句为编者有意加入的输出语句，用来体现
//构造函数由系统自动调用
    Date_Year = y;                                    //完成对数据成员的初始化
    Date_Month = m;
    Date_Day = d;
}
void CDate::Display()
{   
    cout<< Date_Year << "-" << Date_Month << "-" << Date_Day << endl;  
}