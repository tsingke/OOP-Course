/*li03_06_main.cpp文件：this指针的作用示例*/
#include<iostream>
using namespace std;
class CDate
{
private:
	int Date_Year, Date_Month, Date_Day;
public:
	void  SetDate(int ,  int ,  int );
    void  Display( );
};
void CDate:: SetDate(int year,  int month,  int day)
{
	Date_Year = year;
	Date_Month = month;
	Date_Day = day;
}
void CDate::Display( )
{   
	cout << "调用该函数的对象的this指针是";
    cout << this << endl;                //输出当前主调对象的地址     
	cout << "当前对象Date_Year成员的起始地址: ";  
    cout << &this->Date_Year << endl;    
	cout << "当前对象Date_Month成员的起始地址: ";      
	cout << &this->Date_Month << endl;
	cout << "year=" << this->Date_Year << " ,month=" << this->Date_Month<< endl;              	 //输出this所指对象的数据成员值
}

int main()
{
    CDate dateA , dateB;
    dateA.SetDate(2019, 3, 9);
    dateB.SetDate(2002, 1, 29);                 //定义两个对象
    cout << "dateA地址:" << &dateA << endl ;  //输出对象DateA的地址     
    dateA.Display();
    cout << "dateB地址:" << &dateB <<endl ;   //输出对象DateB的地址  
    dateB.Display();
	return 0;
}
