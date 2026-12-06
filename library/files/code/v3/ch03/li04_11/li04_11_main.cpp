//li04_11_student.cpp，定义学生类的对象以及一些函数，完成程序功能
#include<iostream> 
using namespace std;
#include "li04_11_student.h"
const int N=10;
void menu();
void OutputStu(const Student *array );      //指针形式参数前加const保护   
int InputStu(Student *array);
void InputSel(Subject *Selected,int i);
int SearchStu(const Student *array, string na); //指针形式参数前加const保护 
int InsertStu(Student *array);
bool DeleteStu(Student *array,Subject *Selected, string na);
int main()
{
		Student array[N];
		Subject Selected[N];
		int choice,i;
		string na;
		char ch = 'Y';	
		do
		{
			menu();
			cout<<"Please input your choice:";
			cin>>choice;
			if( choice>=0 && choice <= 5 )
				switch(choice)
			{
				case 1:
					   while (ch == 'Y' || ch == 'y')
					   {
						   i=InputStu( array );
							InputSel( Selected,i );
							array[i].ReckonGPA(Selected[i]);
							cout << "继续输入吗？请输入Y or N：";
							cin >> ch;
					   }
						break;
				case 2:
				   cout<<"Input the name searched:"<<endl;			      
				   cin>>na;
				   int i;
					   i=SearchStu(array, na);
				   if (i==N)
					   cout<<"查无此人！\n";
				   else
					   array[i].Display(Selected[i]);
				   break;
				case 3: OutputStu(array); break;
				case 4: i=InsertStu(array);
					   if (i>=0)
						{
							cout<<"成功插入一条记录\n"; 
							cout << "录入成绩吗？请输入Y or N：";
							cin >> ch ;
							if (ch == 'y'||ch == 'Y')
							{
								Selected[i].Input();
								array[i].ReckonGPA(Selected[i]);
							}
					   }
				       else
						  cout<<"插入失败!\n";
					   break;
				case 5:
				   cout<<"Input the name deleted:"<<endl;
			       cin>>na;
				   if ( DeleteStu(array,Selected,na) )
					   cout<<"成功删除一条记录\n";
				   else
					   cout<<"删除失败!\n";
				   break;
				default:break;
			}
		}while(choice);
		return 0;
}
void menu()
{
		cout<<"**********1.录入信息**********"<<endl;
		cout<<"**********2.查询信息**********"<<endl;
		cout<<"**********3.浏览信息**********"<<endl;
		cout<<"**********4.插入信息**********"<<endl;   //新增菜单
		cout<<"**********5.删除信息**********"<<endl;   //新增菜单
		cout<<"**********0.退    出**********"<<endl;
}


void OutputStu( const Student *array )
{
		cout<<"学生总人数="<<Student::GetCount()<<endl;  //此句有修改
		for(int i=0 ; i<N; i++)     
			if(array[i].GPA != -1)
			{
				cout<<"姓  名："<<array[i].name<<endl;
				cout<<"学  号："<<array[i].ID<<endl;
			}
}

int SearchStu( const  Student*array, string na)
{
		int i,j=N;
		for(i=0 ; i<N ; i++)          //此句有修改,循环控制条件
	  		 if (array[i].GetGPA() != -1)     //保证是有效记录
				  if( array[i].GetName() == na )
		 		 {
					j=i;
					break;
		  		}
		return j;
}
int  InputStu(Student *array )   //此函数与第三章中有较大修改,请注意
{
		int i=0; 
		if (Student::GetCount()==N)             
		    	 cout<<"人数已满,无法继续录入!"<<endl;
		else
		{	while (array[i].GetGPA()> 0 )
		        i++;
			array[i].Input();
		}
		return i;
}
void InputSel(Subject *Selected ,int i)
{
	Selected[i].Input();
}

int InsertStu(Student *array)
{
		int i=0;
		if (Student::GetCount()==N)    //判断是否有位置插入记录
		{
			cout<<"人数已满,无法插入记录!"<<endl;
			return 0;
		}
		while ( array[i].GetGPA() != -1 )
			i++;   //找第一个GPA为-1的空位置
		array[i].Insert();
		return i;
}
bool DeleteStu(Student *array, Subject *Selected, string na)
{
    if (Student::GetCount()==0) 
		{
			cout<<"没有记录,无法删除!"<<endl;
			return false;
		}
		int  i=SearchStu(array, na);  //调用查找函数,判断此人是否存在
		if (i==N)
		{
			cout<<"查无此人,无法删除!\n";
 	       return false;
		}
		array[i].Delete();            //如果存在,直接删除
		Selected[i].Delete();

		return true;
}
