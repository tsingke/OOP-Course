/*li02_01.c: C语言风格的代码*/
#include <stdio.h>
int larger (int x , int y) ;    /*函数原型声明*/
int main( )
{    
     int x , y;                   /*从键盘输入x和y*/  
     int t;                       /*t存储调用函数结果*/ 
     printf ("please input x,y: \n");
     scanf("%d%d", &x , &y);	
     t = larger(x , y);          /*t获得了判断的结果,1表示x大于y*/
     if (t)                       /*第一个数大则求差值*/
        printf("%d-%d=%d\n", x , y , x-y);  /*输出差值*/  
     else                          /*否则求和值*/
	    printf("%d+%d=%d\n", x , y , x+y);  /*输出和值*/  
     return 0;
}
/*函数功能：判断x是否大于y
函数参数： 两个整型形参
函数返回值：返回值类型为整型，x大于y则返回1，否则返回0
*/
int larger(int x , int y)     /*函数返回值类型为整型*/
{    
     if ( x > y )              /*如果x大于y则返回1*/
        return 1 ;
     return 0 ;                /*如果x小于等于y则返回0*/    
}
