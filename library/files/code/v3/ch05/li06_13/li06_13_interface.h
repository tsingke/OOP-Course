//li06_13_interface.h：定义界面类Interface
#include "li06_13.h"
const int N = 20;         //常量N的值可根据实际需要调整
class Interface           //定义界面类
{
protected:	    
	Undergraduate udt[N];     
	Pupil pup[N];
	int numU , numP;	  //分别是大学生、小学生人数
public:
	Interface( );		  //构造函数
	void Browse(int c );  //浏览信息
	void Run( int c );	  //系统启动
	void Input( int c );  //输入信息
	bool Search(int c );  //按姓名查询信息
};