/*li03_07_main.cpp*/
#include"li03_07.h"
int main()
{   
    CDate today(2019,3,9);              		//定义对象同时完成对象的初始化
    cout<<"Today is:";
    today.Display();
	today=CDate(2020, 3, 16 );                     //此处并非调用构造函数，而是定义无名对象
    cout<<"Today is:";
    today.Display();
	return 0;
}











/*int main()
{   
    CDate today(2019,3,9);              		//定义对象同时完成对象的初始化
    cout<<"Today is:";
    today.Display();
	today=CDate(2020, 3, 16 );                     //此处并非调用构造函数，而是定义无名对象
    cout<<"Today is:";
    today.Display();
    return 0;
}*/
