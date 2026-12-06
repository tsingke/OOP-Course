// li3_20_main.cpp文件：对象引用作为函数的返回值使用示例
#include"li03_17.h"
CDate &Fun(CDate &pDate)     	//对象引用作为普通函数Fun()的形式参数
{	
    pDate.ModifyDate( 2019, 3 ,13 );     //修改引用的值
	cout<<"reference pDate:\n";
	pDate.Display( );
	return pDate;
}

int  main()
{  	
    CDate DateA(2019),tDate; 
	cout<<"Before right Fun, DataA:\n";
	DateA.Display();
	cout<<"Before right Fun, tDate:\n";
	tDate.Display();
	tDate=Fun(DateA);                  //Fun作为右值被调用  
	cout<<"After right Fun, DateA:\n";
	DateA.Display( );
	cout<<"After right Fun, tDate:\n";
	tDate.Display( );
	Fun(DateA)=CDate(2019,10,1);      //Fun作为左值被调用
    cout<<"After left Fun, DateA:\n";
	DateA.Display();                   // DateA的值改变成无名对象的值
	cout<<"After left Fun, tDate:\n";
	tDate.Display();                  //本次调用与tDate无关，保持原值
	return 0;
}   
