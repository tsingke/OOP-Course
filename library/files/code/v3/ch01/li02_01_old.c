/* li02_01.c ：判断整数是否为质数的C语言实现代码*/
#include <stdio.h>   
#include <math.h>
int judgePrime(int n);    /*判断质数函数的原型声明*/
int main()
{ 
     int x;     /* x从键盘输入,为待判断的整数*/  
     int t;     /* t存储调用函数判断的结果*/ 
	 printf("please input x: \n");
     scanf("%d",&x);
	 if (x<0)         /*如果读入了负数则取其相反数，最终判断正数*/
		 x=-x;
     t=judgePrime(x); /* t获得了调用函数判断的结果,1表示是质数,0表示不是*/
	 if (t)           /*根据不同的判断结果输出不同的信息  */
        printf("%d is a prime\n",x);
	 else
		printf("%d is not a prime\n",x);
     return 0;
}
/*函数功能：判断质数函数
函数参数： 整数n
函数返回值：返回值类型为整型，是质数返回1，不是质数返回0
*/
int judgePrime(int n)     /*函数返回值类型为整型*/
{
     int i,k ; 
     int judge=1;        /*judge存判断结果，未判断时默认为是质数赋初值为1*/
     if ( n==1||n==0)      /*1和0都不是质数,返回0*/
        return 0;
     k =(int)sqrt((double)n);    /*k存n的平方根，强制转为整型  */                        
	 for (i = 2; judge && i<=k ; i++)                                     
		 if (n % i == 0)                                                    
		     judge=0 ;                                          
     return judge;   /*返回judge变量的最终值，代表了n是或不是质数*/
}