//li06_07_main.cpp：定义对象并调用各种函数完成运算
#include "li06_07.h"
int main( )
{   
    Complex c1 (1.5 , -2.5) , c2(-5 , 10), c3 , c4;
    cout << "original c1 is:   " << c1;
    cout << "original c2 is:   " << c2;
    c3 = ++c2 ;         	//相当于c3=operator ++(c2); 调用的是前缀++
    cout << "after c3=++c2\n";
	cout << "c2 is:  " << c2 << "c3 is:  " <<c3;
	c4 = --c2;             //相当于c4=c2.operator --(); 调用的是前缀--
	cout << "after c4=--c2\n";
	cout << "c2 is:  " << c2 << "c4 is:  " <<c4;
    c3 = c1++ ;            //相当于c3=operator ++(c1,0)，调用的是后缀++
    cout << "after c3=c1++\n";
	cout << "c1 is:  " << c1 << "c3 is:  " <<c3;
	c4 = c1--;             //相当于c4=c1.operator --(0)，调用的是后缀++
	cout << "after c4=c1--\n";
	cout << "c1 is:  " << c1 << "c4 is:  " <<c4;
    return 0;
}
