//li06_11_main.cpp: 纯虚函数的测试
#include "li06_11.h"
void DrawObject ( Point *p ) //定义顶层函数，以基类指针为形式参数
{ 
    p -> Draw ( ) ;        //通过基类指针调用虚函数Draw
}
int main( )
{ 
 //   Point pp;
	Line L;
    Circle C;
    DrawObject ( &L ) ;     //相当于Point *p=&L;语句，基类指针指向L对象
    DrawObject ( &C ) ;     //相当于Point *p=&C;语句，基类指针指向C对象
    return 0;
}