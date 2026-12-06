//li08_04.cpp：自定义输出控制符函数setup并调用
#include <iostream>
#include <iomanip>
using namespace std;
ostream & setup ( ostream &stream ) //setup是自定义的控制符函数名
{
	stream.setf ( ios::left ) ;  //左对齐
    stream << setw(10) << setfill('$') ; //域宽10，空白处用$填充
    return stream;
}
int main()
{ 
	cout <<10 << "Hello!" << endl ;
	cout << setup << 10 << "Hello!" << endl ;
	cout << setup << 10 << setup  << "Hello!" << endl ;
    return 0;
}




/*
10Hello!
10$$$$$$$$Hello!
10$$$$$$$$Hello!$$$$
*/