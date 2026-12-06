/*li02_02.cpp：名字空间使用示例*/
#include <iostream>  
using namespace std;   	//using声明使用完整的标准名空间std
namespace one       		//定义一个名字空间one
{   
    const int M=200;      //有1个常量M
    int inf=10;           //有1个变量inf
}                    	   //后面不加分号
namespace two             //定义一个名字空间two
{   
    int x;                //有1个变量x
    int inf=-100 ;       //有1个变量inf   
}                   	  //后面不加分号
using namespace one ;   //方式2：using声明使用一个完整的名字空间one
int main()
{   
    using  two::x ;       //方式3：using声明仅使用two中的内容x

    x=-100 ;         	   //直接访问，相当于two::x=-100;
    cout<<inf<<endl;     //这里是one::inf，方式2声明过one空间
    cout<<M<<endl;       //这里是one::M，方式2声明过one空间
    two::inf*=2;         //方式1：使用名字空间名称：：局部内容名操作
    cout<<two::inf<<endl; //同样是two中的内容，但是访问方式不一样
    cout<<x<<endl ;      	//已用using声明了two中内容x，直接访问
    return 0;
}
