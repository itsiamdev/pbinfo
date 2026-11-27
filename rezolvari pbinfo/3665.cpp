#include <iostream>
using namespace std;

int main()
{
   short max = -1, cif;
   long long n;    cin >> n;
   if (n == 0)
      cout << 0;
   else
   {
      while (n)
      {
         cif = n % 10;
         if (cif % 2 == 0 && cif > max)
            max = cif;
         n /= 10;
      }

      if (max == -1)
         cout << 10;
      else
         cout << max;
   }
   return 0;
}