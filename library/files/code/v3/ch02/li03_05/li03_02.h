#include<iostream >
using namespace std;
class CDate
{
private:                       //private可以缺省，为默认属性
    int Date_Year;             //数据成员
    int Date_Month;
    int Date_Day;
public:
    void SetDate(int ,int ,int );    //对数据成员初始化的公有成员函数
    void Display( );             //执行显示功能的公有成员函数
    int GetYear( );              //公有成员函数，提取year变量值
};     