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
	/*CMessage(const CMessage &oMes )
	{
		size_t len = strlen(oMes.pmessage) + 1;
		pmessage = new char[len];
		strcpy_s(pmessage, len , oMes.pmessage);
	}*/
	void modify()
	{
		strcpy_s(pmessage,sizeof("我爱祖国"),"我爱祖国");
	}
	void show()
	{
		cout << pmessage <<endl;
	}
	~CMessage();
	
};
CMessage::~CMessage()
{
	cout << "Destructor called.\n";
	delete[] pmessage;
}
