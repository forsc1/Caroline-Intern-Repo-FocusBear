# Reflection 

## Why is pushing directly to main problematic?
- Creates bugs, breaking changes into the shared codebase without other developers to review them first.
- Using separate branches allows developers to make and test changes independently before integrating them into the main codebase.
- Developers work can be disrupted and it can affect production if the main branch is connected to an automated deployment process.


## How do branches help with reviewing code?
- They allow developers to isolate thier changes and submit them through pull requests
- Other team members can review the changes and provide feedback before its integrated to identify potential issue before the code is merged to main. 
- Branches help maintain code quality and makes collaboration more structured and less messy.


## What happens if two people edit the same file on different branches?
Git may be able to merge the changes automatically, however if thier changes overlap, git would produce a merge conflict, meaning the developers would need to thoroughly review and manually resolve the code before the code can be merged properly onto the main branch.