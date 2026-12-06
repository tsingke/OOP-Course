//li06_04.h:赋值运算符的重载
#include<iostream>
#include<cstring>
using namespace std;
class CMessage    //定义类
{
private:
	char* pmessage;                              //指向文本的指针变量
public:
	CMessage(const char* text = "爱我中华!")   //构造函数
	{
		pmessage = new char[strlen(text) + 1]; //申请动态空间
		strcpy_s(pmessage, strlen(text) + 1 , text);
	}
	void show()                                  //输出文本
	{
		cout << pmessage <<endl;
	}
	~CMessage()                                //析构函数
	{
	    cout << "Destructor called.\n";        //仅作为调用标记
	    delete[] pmessage;                      //释放动态空间
    }
	CMessage & operator = (const CMessage &s); //新增加的重载赋值运算符声明
};

CMessage & CMessage::operator = (const CMessage &s)  
{	                           //新增加的重载赋值运算符定义
	if ( pmessage )    //先释放当前对象原来申请的动态空间
		delete [ ] pmessage ; 
    int len = strlen ( s.pmessage ) + 1 ;
	pmessage = new char[ len ];//重新根据赋值号右边对象的动态空间大小申请空间
    strcpy_s ( pmessage, len, s.pmessage ); //复制动态空间中的值
    return *this ;
}