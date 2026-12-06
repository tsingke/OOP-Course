//li08_01.cpp：cin>>与cin.get( )等在输入字符串时的区别
#include <iostream>
#include <string>
using namespace std;
const int SIZE =80;
int main() 
{ 
    char buffer1[SIZE] , buffer2[SIZE] , buffer3[SIZE] ;
	string str1 , str2 ;
    cout << "Enter a sentence: " << endl ;
    cin >> buffer1 ;
	cout << "buffer1 read with cin was :" << buffer1 << endl ;
    cin.get ( buffer2 , SIZE ) ;
	cout << "buffer2 read with cin.get was:" << buffer2 << endl ;
	cout << "Enter another sentence: " << endl ;
	cin.getline ( buffer3 , SIZE ) ;
	cout << "buffer3 read with cin.getline was:" << buffer3 << endl ;	
	cout << "Enter strings: " << endl ;
	cin >> str1 ;
    cout << "str1 read with cin was :" << str1 << endl ;
	getline ( cin ,str2 ) ;
	cout << "str2 read with getline was:" << str2 << endl ;
	return 0 ;
}




/*
Enter a sentence:
C++ is beautiful!
buffer1 read with cin was :C++
buffer2 read with cin.get was: is beautiful!
Enter another sentence:
buffer3 read with cin.getline was:
Enter strings:
We all love programming!
str1 read with cin was :We
str2 read with getline was: all love programming!
*/