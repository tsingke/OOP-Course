/*li03_08_main.cpp，验证以不同方式创建对象*/
#include"li03_08.h"
/*int main()
{   
    CDate initiateday;                  		//定义对象但不提供实际参数，全部采用默认值
    CDate newday(2019);               		//只提供一个实际参数，其余两个采用默认值
    CDate today(2019,3,9);            		//提供3个实际参数
    cout<<"Initiateday is:";
    initiateday.Display();
    cout<<"Newday is:";
    newday.Display();
    cout<<"Today is:";
    today.Display();
    return 0;
}
*/
int main()
{
    CDate newday(2019);       
    CDate day=newday;          //用newday初始化day
    cout << "Newday is:";
    newday.Display();
    cout << "day is:";
    day.Display();
    return 0;
}

