// li03_18_main.cpp文件：对象指针作为形式参数的传地址方法
#include"li03_17.h"
void Fun(CDate *pDate)                 	   //对象指针作为普通函数Fun()的形式参数
{   
	pDate->ModifyDate(2019, 3, 13);        //修改指针所指向的对象的值
	pDate-> Display ( );
}
int  main()
{   
	CDate DateA(2019);     
	DateA. Display ( ); 	                //输出对象的值
	Fun (&DateA) ;                      //实参对象地址单向传给形参对象指针
	cout<<"after calling fun( ) DateA: ";
	DateA. Display ( );                 	  //实参对象的值已改变
	return 0;
}                 
