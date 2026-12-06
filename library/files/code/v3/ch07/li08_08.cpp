//li08_08.cpp:read( )和write( )函数的使用
#include <iostream>
#include <fstream>
#include <string>
using namespace std ;
void CreateBiFile( string fname ) ;
void ReadBiFile( string fname ) ;
int main()
{  
	CreateBiFile ( "d:\\test.dat" ) ;//建立二进制文件test.dat
               ReadBiFile ( "d:\\test.dat" ) ; //读取二进制文件test.dat中的内容并输出
	return 0;        //以上两个函数分别调用，先创建，后读取
}
void CreateBiFile( string fname )  	//建立二进制文件
{
    ofstream out ( fname ) ;   	   	//定义流对象out并打开文件，准备向文件写入数据
    if( !out )                 		//检查文件是否正常打开
    {  
        cout << "Cannot open output file.\n" ;
        return ;
    }
    double num = 98.64 ;          
    string str = "This is a test of read and write\n" ;
	char s[100] ;
    out.write ( (const char *) &num , sizeof(double) ) ; //写入一个double值 
	strcpy_s ( s , str.c_str( ) ) ;   //string类的对象先转为C语言风格的字符串
	out.write ( s , strlen(s) ) ;   //再向文件写入一个字符串
	out.close ( ) ;            		//关闭文件
}
void ReadBiFile( string fname )    	//读取二进制文件的内容
{ 
	ifstream in( fname ) ;         	//定义流对象in并打开文件，准备读文件数据
    if( !in )              			//检查文件是否正常打开
    { 
		cout << "Cannot open input file.\n" ;
        return ;
    }
    double num ;
    char s[100] = "" ;             	
    in.read( ( char *) &num , sizeof(double) ) ; //文件内容读到double变量
    in.read( s , 100 ) ;           	//文件内容读到字符数组
    cout << num << ' ' << s ;   	//输出从文件中获得值的变量
    in.close();               	   	//关闭文件
}


