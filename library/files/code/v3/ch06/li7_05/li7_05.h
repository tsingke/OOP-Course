//li7_05.h
#include<iostream>
#include<string>
using namespace std;

template < typename T >
class Student
{
protected:
	string ID;
	string name;
	T score;
public:
	Student( string id="000", string na= " ", T sc= 0 )
	{
		ID = id;
		name = na;
		score = sc;
	}
	void Set( string id, string na, T sc )
	{
		ID = id;
		name = na;
		score = sc;
	}
	string GetID( )
	{
		return ID;
	}
	string GetName( )
	{
		return name;
	}
	T GetScore( )
	{
		return score;
	}
};
