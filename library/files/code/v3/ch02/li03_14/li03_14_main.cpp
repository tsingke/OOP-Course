//li03_14_main.cpp
#include"li03_09.h"
int main()
{   
	CDate array[3]={ CDate(2019,3,8),  CDate(2019,3,11) };
	CDate *p=array ;         
	for( ; p<array+3;  p++)   	     	//用指针访问数组中的元素
		p->Display( );	                   
	return 0;
}

