/*li02_05.cpp：形式参数带默认参数值的函数示例*/
#include <iostream>
using namespace std;
void Fun( int i , int j  , int k=10  )       //首部不再指定默认参数值
{	
     cout << i << "  " << j << "  " << k << endl ; 
}
int  main( )
{ 
  
//  Fun ( 20 );    //形式参数j和k分别用默认参数值5和10
  Fun ( 20 , 30 );     //形式参数k使用默认参数值10
  Fun ( 20 , 30 , 40 ); //都使用实际参数初始化形参
  return 0;
}
