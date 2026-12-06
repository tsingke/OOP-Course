//li08_09.h:定义student类,字符数组版
#include <fstream>
#include <iostream>
#include <iomanip>
#include <string>
using namespace std ;
class Student
{   
    char num[10] ;
    char name[20] ;
    char sex[3] ;
    int score ;
public:
    Student(const char *nu="" , const char *na="", const char *se="" , int s=0 ) ;
    friend ostream & operator<< (ostream &out , const Student &s ) ;
};