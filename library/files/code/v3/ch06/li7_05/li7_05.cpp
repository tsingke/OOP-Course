//li7_05.cpp
#include <iomanip>
#include "li7_05.h"
const int SUM = 5;			//学生总数

class Group
{
protected:
	Student<int> st[SUM];
	int sum;
public:
	Group( );
	void Input( );
	void SortByName( );
	void SortByScore( );
	void Output( );
};

Group::Group( )
{
	sum = SUM;
}
void Group::Input( )
{
	int i;
	string id, na;
	int sc;
	for ( i=0; i<sum ; i++ )
	{
		cin >> id >> na >> sc;
		st[i].Set( id, na, sc);
	}
}
void Group::SortByName( )
{
	int index, i, k;
	Student<int> temp;
	for ( k=0 ; k<sum-1 ; k++ )
	{
		index = k;
		for ( i=k+1 ; i<sum ; i++ )
			if ( st[i].GetName( ) < st[index].GetName( ) )
				index = i;
		if ( index != k )
		{
			temp = st[index];
			st[index] = st[k];
			st[k] = temp;
		}
	}
}
void Group::SortByScore( )
{
	int index, i, k;
	Student<int> temp;
	for ( k=0 ; k<sum-1 ; k++ )
	{
		index = k;
		for ( i=k+1 ; i<sum ; i++ )
			if ( st[i].GetScore( ) > st[index].GetScore( ) )
				index = i;
		if ( index != k )
		{
			temp = st[index];
			st[index] = st[k];
			st[k] = temp;
		}
	}
}
void Group::Output( )
{
	int i;
	cout << "\n学号   姓名   成绩" << endl;
	for ( i=0; i<sum ; i++ )
	{
		cout << st[i].GetID( )  << setw(8) << st[i].GetName( )  << setw(7) << st[i].GetScore( ) <<endl;
	}
}

int main( )
{
	Group g;
	g.Input( );
	g.SortByName( );
	g.Output( );
	g.SortByScore( );
	g.Output( );
	return 0;
}