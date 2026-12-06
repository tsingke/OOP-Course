//li03_08.h：带默认参数的构造函数的类结构
#include<iostream>
using namespace std;
class CDate
{
private:
    int Date_Year, Date_Month, Date_Day ;
public:
    CDate(int y=2000, int m=1, int d=1 );   		    //构造函数声明，提供默认参数值
    void Display();
};	

