// li03_10.h文件：在li03_09.h中，增加析构函数的定义
#include <iostream>
using namespace std;
class CDate
{   
    int Date_Year, Date_Month, Date_Day ;    //数据成员默认为是私有属性
public :                     			
     CDate(int y=2000, int m=1, int d=1) ;      
     CDate(const CDate &date); 			//拷贝构造函数声明
     void  Display ( );                  //普通成员函数，输出数据成员的值
     ~CDate(  );      //析构函数
};
