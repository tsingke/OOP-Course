#include"li04_04_roster.h"
int Croster :: Count = 100 ;  //初始化静态数据成员为100个名额
int Croster :: Sum ;          //默认初始值为0    
Croster::Croster(string na, int m):name(na),Math(m)
{ 
	cout << "欢迎新同学" << endl ;
	Count -- ;
	Sum += Math;
}

void Croster::Display()
{
	//cout << "name: " << name <<endl;
	cout << "Sum:" << Sum << endl;
	if ( Count == 100 )
		cout << " Average = 0 " << endl ;
	else
		cout << "Average = " << Sum*1.0/(100-Count) << endl;
}

