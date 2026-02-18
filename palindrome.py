# Palindrome Number 

def ispalindrome(num):
    if num<0 :
        return False
    
    original=num
    reversednumber=0

    while num>0:
        digit=num%10
        reversednumber=reversednumber*10+digit
        num =num//10
    return original == reversednumber
    
print(ispalindrome(121))
print(ispalindrome(-121))
