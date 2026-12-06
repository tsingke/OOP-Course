//li03_16_main.cpp文件: 引用的使用示例
#include "li03_09.h"
CDate DateA( 2019, 3, 13 ), DateB( 2019, 5, 1 );  		//调用两次构造函数生成两个对象
CDate &pDate=DateA;           	//引用pDate初始化为对象DateA的别名，不调用构造函数
void f( )                 		//用于输出对象DateA、DateB和引用pDate的值
{    
		DateA. Display ( );
		DateB. Display ( );
		pDate. Display ( );
}
int main()
{    
    cout<<"original DateA,DateB,pDate:"<<endl;
	f( );   
	pDate = DateB;           //相当于DateA=DateB，pDate仍是DateA的别名，不是DateB的别名
	cout<<"after pDate=DateB,  DateA,DateB,pDate:"<<endl;
	f( );                     //此处输出的DateA、DateB、pDate值一定相等
	pDate = CDate(2019, 10, 1) ;  //对引用pDate的值进行修改，相当于 DateA = Date(2019, 10, 1); 
	cout<<"after pDate=Date(2019, 10, 1),  DateA,DateB,pDate:"<<endl;
	f( );                 	 //此处输出的DateA和pDate值一定相等，而DateB保持原值
	return 0;
}
