#include<iostream>
#include<cstring>
using namespace std;

class CMessage
{
private:
	char* pmessage;
public:
	CMessage(const char* text = "中国一点也不能少!")
	{
		pmessage = new char[strlen(text) + 1];
		strcpy_s(pmessage, strlen(text) + 1 , text);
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
