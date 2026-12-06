//li08_05.cpp：重载提取运算符“>>”和插入运算符“<<”
#include <iostream>
using namespace std;
class CDate
{  
	int Date_Year, Date_Month, Date_Day;
public:
    friend istream & operator >> (istream &in , CDate &dt );   
    friend ostream & operator << (ostream &out , const CDate &dt );    
 };  
istream & operator >> (istream &in , CDate &dt )
{
	in >> dt.Date_Year >> dt.Date_Month >> dt.Date_Day;
	return in;
}
ostream & operator << (ostream &out , const CDate &dt )
{
	out << dt.Date_Year << "-" << dt.Date_Month << "-" 
                               << dt.Date_Day << endl;
	return out ;
}
int main()
{ 
	CDate d;
	cin >> d;
	cout << "the day is :" << d ;
	return 0;
}
