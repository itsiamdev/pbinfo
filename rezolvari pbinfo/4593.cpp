#include <iostream>

using namespace std;

bool nice(int n){
    while(n>9){
        if(n%100==69)
            return true;
        n/=10;
    }
    return false;
}

int n,i,cnt,x;

int main()
{
    cin>>n;
    for(int i=1;i<=n;i++)
    {
        cin>>x;
        if(nice(x))
            cnt++;
    }
    cout<<cnt;
    return 0;
}