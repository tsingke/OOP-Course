// li03_19.h文件：定义Date类，其中定义了拷贝构造函数，在li03_11的类结构基础上添加了修改日期函数ModifyDate()
#include <iostream>
using namespace std;
class CDate
{   
    int Date_Year, Date_Month, Date_Day ;    //数据成员默认为是私有属性
public :                     			
     CDate(int y=2000, int m=1, int d=1) ;      
     CDate(const CDate &date); 			//拷贝构造函数声明
     void  Display ( );                  //普通成员函数，输出数据成员的值
	 void CDate::ModifyDate(int y, int m, int d);  //修改日期函数的定义
	 ~CDate()
	 {
		 cout<<"Destructor called.\n"; 
	 }
};
