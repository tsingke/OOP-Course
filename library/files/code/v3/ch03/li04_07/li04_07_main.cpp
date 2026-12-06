#include"li04_07.h"
int main()
{
	const Croster stu_A("赵焱", 92, 3);    //定义常对象
	Croster stu_B("孙立", 98, 3);           //定义普通对象
	stu_A.Display();
	stu_B.Display();
	return 0;
}
