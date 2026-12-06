#include"li04_04_roster.h"
int main()
{
	Croster::Display() ;
	Croster list[3] ={ Croster("ÕÔìÍ",95),Croster("Ç®¶ä",90),Croster("ËïÁ¦",92)};
	list[1].Display() ;
	Croster stu_A("ÀîÃ·");
	stu_A.Display();
	return 0;
}
