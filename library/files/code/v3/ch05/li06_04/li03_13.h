//li03_13.h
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
};
