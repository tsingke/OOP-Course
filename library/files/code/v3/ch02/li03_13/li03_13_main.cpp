//例3_13中的li03_13_main.cpp文件: 类对象数组定义、初始化及访问
#include"li03_09.h"
int main()
{   
    CDate array[3]={ CDate(2019,3,8),  CDate(2019,3,11) };
    for(int i=0; i<3;  i++)
    array[i].Display( );
	return 0;
}
