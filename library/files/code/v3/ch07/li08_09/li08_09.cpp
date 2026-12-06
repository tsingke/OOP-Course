//li08_09.cpp:Student类的实现,字符数组版
#include "li08_09.h"
Student::Student(const char *nu,const char *na,const char *se,int s) 
{       
	    strcpy_s ( num , nu ) ;
        strcpy_s ( name , na ) ;
        strcpy_s (sex , se ) ;
        score = s ;
}
ostream & operator<< (ostream &out , const Student &s )  		//重载"<<"运算符         
{   
	out << setw(10) << s.num << setw(10) << s.name << setw(4) << s.sex << setw(5) << s.score << endl;
    return out;
}
