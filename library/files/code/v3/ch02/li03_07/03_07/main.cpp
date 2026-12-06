/*li03_07_main.cpp, 找出并改正下面程序中的错误。*/
#include<iostream>
#include"li03_02.h"

using namespace std;
int main()
{
	CDate date1,date2;

	date1.SetDate( 2019, 3, 9 );           	  
    date2.SetDate( 1999, 3, 9 );
    cout << "date1.Date_Year=" << date1.GetYear( ) << endl;  
	//cout << "date2.Date_Year=" << date2.Date_Year << endl ;  
    //错误4：Date_Year为对象Date2的私有数据成员不能在
    // main()函数中直接访问，应改为date2.GetYear();
    return 0;
}

