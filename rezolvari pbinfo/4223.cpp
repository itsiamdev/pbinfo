#include <iostream>

using namespace std;

int main()
{
    int n,k,x,s=0,gasit=0;
    cin>>n>>k;
    for(int i=1;i<=n;i++)
    {
        cin>>x;
        int copie=x;
        while(copie>=10)
            copie/=10;
        if(copie==k)
        {
            gasit=1;
            while(x>0){
                s+=x%10;
                x/=10;
            }
        }
    }
    if(gasit==1)
        cout<<s;
    else cout<<-1;
    return 0;
}