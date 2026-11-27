#include <iostream>

using namespace std;

int cifmax(int n)
{
    int maxx=0;
    while(n){
        if(n%10>maxx)
            maxx=n%10;
            n/=10;
    }
    if(maxx%2==1)
        return 1;
    else return 0;
}

int main()
{
    int n,x,i,nr=0;
    cin>>n;
    for(int i=1;i<=n;i++)
    {
        cin>>x;
        if(cifmax(x)!=0)
            nr++;
    }
    cout<<nr;
    return 0;
}