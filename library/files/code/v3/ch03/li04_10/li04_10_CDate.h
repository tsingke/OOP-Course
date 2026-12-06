#include <iostream>
using namespace std;
class Croster;
class CDate
{   
	int Date_Year, Date_Month, Date_Day ;     			 //数据成员默认为是私有属性
public :                     			          //下一行为普通构造函数声明
	CDate( int y=2000 , int m=1 , int d=1 ) ;      
	friend Croster;
};
