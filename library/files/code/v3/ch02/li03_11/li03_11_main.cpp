#include "li03_11.h"
int main()
{
	CMessage Mes1;
	CMessage Mes2("爱我中华!");
	CMessage * pm = new CMessage("我爱我的祖国");
	Mes1.show();
	Mes2.show();
	pm->show();
	delete pm;
	return 0;
}