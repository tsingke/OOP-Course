#include"li04_05_roster.h"
int main()
{
	const Croster stu_A("赵焱", 92, 3);//const定义的常对象本例中无法访问 
	stu_A.Display();
	return 0;
}
