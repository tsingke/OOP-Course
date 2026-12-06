//li03_09_main.cpp
#include "li03_09.h"
CDate fun(CDate newdate1)         //普通函数，以类对象作为值形式参数
{   
    CDate newdate2(newdate1) ;   //第1种调用拷贝构造函数情况，对应第六行输出
    return newdate2;             //第3种调用拷贝构造函数情况，对应第七行输出
}                                //普通函数结束，对象Q、R生命周期结束
int main()                       //对应第一、二次析构函数的调用
{   
    CDate day1(2019,3,9) ;  	//调用普通构造函数，对应第一行输出
    CDate day3;            		//调用普通构造函数，对应第二行输出
    CDate day2(day1) ;      	//第1种调用拷贝构造函数情况，对应第三行输出
    CDate day4=day2;       		//对应第四行输出，此语句等效于Date day4(day2); 
    day3= day2;            		//此语句为赋值语句，不调用任何构造函数
    day3=fun (day2);          	//第2种调用拷贝构造函数情况，对应第五行输出
    day3.Display( );
    return 0;                      
} 







/*例3_12在的main.cpp.验证析构函数的调用顺序*/
//example3_12.cpp：构造函数与析构函数的调用顺序
/*#include<iostream>
using namespace std;
#include"date11.h"
int main()
{
	CDate today;                    	//定义一个对象
	CDate newday(2019,3,9);          	//再定义一个对象
	newday.Display( );                 //调用函数输出
	return 0;
} */

