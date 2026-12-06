/*li02_04.cpp：C++中的全局变量与局部变量*/
#include <iostream>
using namespace std;       	
int sum = 5050; 		//定义全局变量sum      
int main()
{  
      int arr[3] = {15 , 31 , 34};      	
      int sum = 0;        	//定义同名局部变量sum 
      for (int i = 0 ; i < 3 ; i++)   
           sum+=arr[i]; 	//和在局部变量sum中 
	  cout << "局部sum=" << sum << endl; 
      ::sum += sum;            //左边全局，右边局部
      cout << "全局sum=" << ::sum << endl; //输出全局
      return 0;
}