//li08_03.cpp：用操纵函数setw设置域宽示例
#include<iostream>
#include<iomanip>
using namespace std;
int main()
{ 
    int i=6789;
    int j=1234;
    int k=-10;
    cout << setw(6) << i << j << k << "\n";
    cout << setw(6) << i << setw(6) << j << setw(6) << k << "\n";;
    return 0;
}

/*
  67891234-10
  6789  1234   -10
*/