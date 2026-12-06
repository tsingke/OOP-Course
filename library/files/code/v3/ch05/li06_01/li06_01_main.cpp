//li06_01_main.cpp: 定义类Student的对象并测试静态多态性
#include"li06_01.h" 
int main()
{ 
	Student  s1 ;                   //调用第1个构造函数创建类对象 
    Student  s2( "学生" , 18 ) ;   //调用第2个构造函数创建类对象
    s1.print ( ) ;					 //对象s1调用重载版本1的输出函数
    s2.print ( ) ;                 //对象s2调用重载版本1的输出函数
    s2.print( 2019 ) ;            	//对象s2调用重载版本2的输出函数
	return 0;
}
