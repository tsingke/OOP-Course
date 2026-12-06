//li08_11.cpp:文件的综合运用示例
#include <iostream>
#include <fstream>
#include <string>
using namespace std;
const int N = 100 ;

class Student     //定义学生类
{
	int ID;		  //学号	                   
	string name;  //姓名
	string sex;	  //性别
	double score; //成绩
public:
	friend ostream & operator << (ostream & out , const Student &stu);//输出流重载
	friend istream & operator >> (istream & in , Student &stu);    //输入流重载
	friend void Clear(Student stu[] , int n ) ;   //清空对象数组中所有的值
};

ostream & operator << (ostream & out , const Student &stu) //输出流重载
{
	out << stu.ID << "\t" << stu.name << "\t" << stu.sex << "\t" << stu.score <<endl ;//输出所有成员
	return out;
}
istream & operator >> (istream & in , Student &stu)  //输入流重载
{
	in >> stu.ID >> stu.name >> stu.sex >> stu.score;  //输入所有成员
	return in;
}
/*函数功能：清空对象数组的内容
函数参数：两个形式参数分别为对象指针和记录条数
函数返回值：无返回值
*/
void Clear( Student stu[] , int n )            
{	
	for ( int i = 0 ; i < n ; i++ )    //清空所有对象每个成员的值            
	{	
		stu[i].ID=0;
		stu[i].name = "" ;
		stu[i].sex = "" ;
		stu[i].score = 0.0;
	}
}

void Menu( );       //显示菜单，提示用户选择操作                       
int ReadTextFile (string fname , Student stu[ ]) ;  //从文本文件读内容到对象数组 
void PrintScreen (Student stu[] , int n ) ;    //将对象数组内容屏幕显示     
void WriteBiFile( string fname , Student stu[] , int n ) ; //将对象数组内容写入二进制文件 
void ReadBiFile (string fname , Student stu[] , int n ) ;  //从二进制文件读取内容到对象数组 
void CopyFile (string fname1 , string fname2 ) ;  //复制文本文件
                 
int main( )
{
	Student stu[N];    //定义对象数组                 
	string filename1,filename2; //可接受两个文件名     
	int num=0 ;        //存对象个数                
    int choice;        //选项变量                    
    do                 //一次运行可以多次选择执行不同功能
    {	
		Menu( );       //显示菜单                 
		printf( "input your choice:  " ) ; //提示输入选项
		cin >> choice ;       //根据菜单提示输入选项      
		switch ( choice )     //根据choice的值选择以下某个分支执行                 
		{
		case 1: cout << "Please input source text file name:  " ;
	            cin >> filename1 ;   //输入文本文件名
                num = ReadTextFile ( filename1 , stu ) ;//调用函数从文本文件读出对象
                break;
	    case 2: PrintScreen( stu , num ); //将所有对象显示在屏幕上
			    break;
		case 3:	printf("Please input binary file name:  ");
	            cin >> filename1 ;    //输入二进制文件名
                WriteBiFile( filename1 , stu , num ) ;  //将num个对象值写入二进制文件
			    break;
		 case 4:printf("Please input binary file name:  ");
	            cin >> filename1 ;    //输入二进制文件名    
			    ReadBiFile ( filename1 , stu , num );  //将num个对象值从二进制文件读出
			    break;
		 case 5:printf("Input two filenames:  ");
			    cin >> filename1 >> filename2 ;     //读入源文件名和目标文件名
			    CopyFile( filename1 , filename2 ) ; //调用函数完成文件复制 
			    break;				
		 case 6:Clear( stu , num ) ;        //调用函数清空对象数组的值      
			    break;
		 case 0:printf( "running program success!\n " );      //选择 0则结束循环
			    break;
		 default: printf( " Error input\n " ) ;  //输入[0.6]之外的值将提示输入有错
		}
	} while ( choice ) ;     //选择0才能终止循环，也就是终止程序运行                     
	return 0;
} 
/*函数功能：显示菜单
函数参数： 无形式参数
函数返回值：无返回值
*/
void Menu( )    //菜单函数，提示用户选择操作 
{	printf("------0. 退出                ------\n");
	printf("------1. 从文本文件中读取信息------\n");
	printf("------2. 屏幕显示所有对象的信息------\n");
	printf("------3. 将信息写入二进制文件------\n");
	printf("------4. 从二进制文件读取信息------\n");
	printf("------5. 原样复制文件       ------\n");
	printf("------6. 清空对象数组的内容------\n");
}
/*函数功能：屏幕显示所有对象信息
函数参数： 两个形式参数分别为对象指针和记录条数
函数返回值：无返回值
*/
void PrintScreen( Student stu[] , int n )           
{	
	for ( int i = 0 ; i < n ; i++ ) 
		cout << stu [i] ;  //直接调用重载的输出流运算符<<
}
/*函数功能：从文本文件读出数据
函数参数： 两个形式参数分别为文件名和对象指针
函数返回值：从文件中实际读出来的记录条数
*/
int ReadTextFile( string fname , Student stu[])  //从文本文件中读取对象     
{
	int i=0;
    ifstream fin ( fname ) ; //建立文件流对象同时打开文件
	if ( !fin )              //判断文件是否正常打开               
	{	
		cout << "source text file error\n" ;
		return 0 ;
	}
    fin >> stu[i] ;	      //直接调用重载的输入流运算符>>读入一条记录
	while( !fin.eof( ) )  //文件未结束就循环                   
	{	
		i++;	                        	    
	    fin >> stu[i] ;   //直接调用重载的输入流运算符>>读入下一条记录
	}
	fin.close(  ) ;       //关闭文件                       
	return i;                                
}
/*函数功能：将所有数据写入二进制文件
函数参数： 3个形式参数分别为文件名、对象指针、记录的条数
函数返回值：无返回值
*/
void WriteBiFile(string fname , Student stu[] , int n ) //写信息到二进制文件   
{	
	ofstream fout( fname , ios::binary |ios::out ) ;   //建立文件流对象同时打开文件
	if ( !fout )              //判断文件是否正常打开           
	{	
		cout << "open binary file error\n" ;
		return ;
	}
	fout.write( (char *)stu , sizeof(Student) * n ) ; //一次性写入所有的n个对象值            
	fout.close( );            //关闭文件     
}
/*函数功能：从二进制文件中读出所有对象信息
函数参数： 3个形式参数分别为文件名、对象指针、记录的条数
函数返回值：无返回值
*/
void ReadBiFile (string fname , Student stu[] , int n ) //从二进制文件读出信息      
{	
	ifstream fin( fname , ios::binary |ios::in ) ;         //建立文件流对象同时打开文件                 
	if ( !fin )                   //判断文件是否正常打开       
	{	
		cout << "open binary file error\n" ;
		return ;
	}	
    fin.read ((char * )stu , sizeof(Student)*n );  //一次性读出所有的n个对象值      
	fin.close( );                 //关闭文件
}
/*函数功能：文本文件原样复制
函数参数： 两个形式参数分别是源文件名和目标文件名
函数返回值：无返回值
*/
void CopyFile( string fname1 , string fname2 ) //将第一个文件复制到第二个文件中
{
	ifstream fin ( fname1 ) ;   //建立文件输入流对象同时打开源文件 
	ofstream fout ( fname2 ) ;  //建立文件输出流对象同时打开目标文件 
	char ch;	           
	if ( !fin || !fout )        //判断文件是否都正常打开    
	{
		cout << "File open error\n" ;
		return ;
	}
	while( fin .get( ch ) )     //从源文件中读入一个字符
        fout.put( ch ) ;        //将变量ch写入目标文件
	fin.close( ) ;              //关闭文件    
	fout.close( ) ;             //关闭文件          
}