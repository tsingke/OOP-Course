#include<iostream>
#include<cstring>
using namespace std;

class CMessage
{
private:
	char* pmessage;
public:
	/*CMessage(const char* text = "中国一点也不能少!")
	{
		pmessage = new char[strlen(text) + 1];
		strcpy_s(pmessage, strlen(text) + 1 , text);
	}*/
	CMessage(const char* text = "中国一点也不能少!")   //构造函数
	{
		try
		{
			pmessage = new char[strlen(text) + 1]; //申请动态空间
			strcpy_s(pmessage, strlen(text) + 1 , text);
		}
		catch(bad_alloc &bad)
		{
			cout << "Memory allocation failed." << endl;
			cout << bad.what() << endl;
		}
        }

	void show()
	{
		cout << pmessage <<endl;
	}
	~CMessage()
{
	cout << "Destructor called.\n";
	delete[] pmessage;
}
};
