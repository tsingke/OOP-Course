/*li02_03.cpp：string类型应用示例*/
#include <iostream>
#include <string>
using namespace std;
int main( )
{   
    string  s1;           	    //定义空串s1
    string  s2 = "Student"; 	//定义串s2初值为Student
    string  s3 = s2;        	//定义串s3初值为串s2的值
    string  s4 ( 8 , 'A' );  	//定义串s4初值为8个A组成的串AAAAAAAA
	cin >> s1;              	//读入字符串s1，遇到空格、Tab、回车即结束
                       	//若要读入带空格的串，用getline(cin,s1);替换该行
    cout << s1 << endl << s2 << endl << s3 << endl << s4 << endl; 
    s4 = s1 ;               	//对string类型串变量s4赋值，右边可以是一
                        	// 个string串、C风格的串或一个char字符
    cout << "s4=" << s4 << " length is:" << s4.length() << endl; 
    				        	//string串名.length()用于求其串长
    s2 = s3 + ' ' + s4 ;     	//+号实现串联结，左边为一个string类的串
               	//右边可以是一个string串、C风格的字符串或一个char字符
    cout << "s2=" << s2 << endl; //输出结果为s2=Student Zhu
    s3.insert(7 , "&Teacher");   //向串s3的7下标处插入串"&Teacher"
    cout << "s3=" << s3 << endl; //输出结果为s3=Student&Teacher
    s3.replace(2 , 4 , "ar");    //利用replace函数将string串s3的2 
                                 //下标开始的长度为4的子串替换成"ar"
    cout << "s3=" << s3 << endl; //输出结果为s3=Start&Teacher
    s1 = s3.substr(6 , 7);       	//利用substr函数取出串s3的6下标开
	                                //始长度为7的子串并赋值给s1串
    cout << "s1=" << s1 << endl; //输出结果为s1=Teacher
    int pos = s3.find(s1);       //在串s3中查找s1串是否存在，若存在则
                                 //返回s1串的第1个字符在s3中的下标
    cout << "pos=" << pos << endl;  
    s3.erase(5 , 8);           	//删除串s3的5下标开始长度为8的子串
    cout<<"s3="<<s3<<endl;  
    bool f = s1 > s4;          	//关系运算符可用于比较string串大小
    cout << f << "  " << boolalpha << f << endl;  
    return 0;
}
