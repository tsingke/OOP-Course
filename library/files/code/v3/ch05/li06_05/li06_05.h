//li06_05.h:定义一维数组类Array
#include <iostream>
using namespace std;
class Array                    //定义一维数组类
{
private:
    int  *m ;                  //利用m申请动态空间存放数组的元素
    int  num;                  //动态一维数组的元素个数
public:
    Array( int n = 3 );        //构造函数，默认元素个数3
    ~Array ( ) ;               //析构函数
    int & operator[] ( int ) ; //重载下标运算符"[]"
    void show( );              //显示数组的所有元素
};