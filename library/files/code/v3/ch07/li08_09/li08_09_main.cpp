//li08_09_main.cpp,字符数组版
#include "li08_09.h"
void CreateBiFile( const char *filename )           			//建立一个二进制文件
{
    ofstream out( filename ) ;                			//打开文件
    Student stu[3] = { Student("B19041028" , "陈秋驰" , "男" , 94 ),
                       Student("B19011012" , "宋文姝" , "女" , 98),
                       Student("B19020908" , "米琪琳" , "女" ,87) };
    
    out.write( ( char *)stu , sizeof(Student) * 3 ) ; 	//一次向文件中写入3条记录
    out.close( ) ;                        				//关闭文件
}
void ReadBiFile( const char *filename )           			//从二进制文件读取信息输出
{   
	Student stu[5] ;
    ofstream ofile("c:\\zlh\\dd.txt");
    int i = 0 ;
    ifstream in( filename ) ;                			//打开文件
    
    while ( !in.eof() )                  				//当文件结束标记未被标识时
          in.read((char * )&stu[i++] , sizeof(Student) );//逐条读取记录放入数组
    for ( int j = 0 ; j < i - 1 ; j++ )
		ofile << stu[j] ;    				        //实际记录条数为i-1
    in.close();                  
    ofile.close();//关闭文件
}
int  main()
{  
     CreateBiFile( "d:\\stu.dat" );           				//调用函数建立保存学生信息的文件stu.dat
     ReadBiFile( "d:\\stu.dat" );            				//调用函数读取二进制文件stu.dat
     return 0;                                                                                            //以上两个函数分别调用，先创建文件，后读取文件
}