#include "li04_10_Croster.h"
#include "li04_10_CDate.h"
int main()
{
	Croster stu("李梅",3.95);
	CDate date( 2019,7,10 );
	stu.PrintReport ( date );        //Croster类对象stu调用函数PrintReport也显示对象date的信息
	return 0;
}