# Reflection

## Why is pushing directly to main problematic?

- Creates bugs, breaking changes into the shared codebase without other developers to review them first.
- Using separate branches allows developers to make and test changes independently before integrating them into the main codebase.
- Developers work can be disrupted and it can affect production if the main branch is connected to an automated deployment process.

## How do branches help with reviewing code?

- They allow developers to isolate their changes and submit them through pull requests
- Other team members can review the changes and provide feedback before its integrated to identify potential issue before the code is merged to main.
- Branches help maintain code quality and makes collaboration more structured and less messy.

## What happens if two people edit the same file on different branches?

Git may be able to merge the changes automatically, however if their changes overlap, git would produce a merge conflict, meaning the developers would need to thoroughly review and manually resolve the code before the code can be merged properly onto the main branch.

# Staging Vs Committing

## What is the difference between staging and committing?

Staging allows developers to select which changes they want to include in thier next commit using the git add command, whereas committing saves a snapshot of those staged changes to the local repo's version history using git commit. Staging is used to prepare the step, whereas committing records the changes in git's history.

## Why does Git separate these two steps?

It allows developers more control over which changes are included in each commit, which contributes to organising related changes into meaningful commits rather than committing every modified file at once. This in turn creates an easier to understand commit history for reviewing and debugging.

## When would you want to stage changes without committing?

A situation where staging changes is useful is when I am working on multiple features or fixing several issues at once. This is because staging allows me to seperate related changes while continuing to work on other parts of the codebase. Furthermore, it allows me to ensure that unrelated files are not accidentally included before I commit the changes.

# Merge Conflict & Resolution

## What caused the conflict?

A merge conflict occurs when two branches contain changes that overlap or interfere with each other in the same file and git cannot determine automatically which changes to keep, so the developer needs to manually check the files.

## How did you resolve it?

You can resolve it with a VS code merger editor. I would make sure to review the current and incoming changes, decide which changes to keep or combine them manually. Once the editing process is done I would save the file and stage the resolved changes and then complete the merge conflict.

## What did you learn?

I've learned that merge conflicts are a normal part of working in a team of developers. Making sure to regularly update branches with incremental development and communicating with my team is crucial to help reduce the number of conflicts I create. I've also learnt that its important to review conflicting changes carefully to avoid losing someone's work.

## Writing Meaningful Commit Messages

### What makes a good commit message?

What makes a good commit message is to ensure that it is clear and accurately describes the changes made on the branch. It should use direct and precise language, such as "add" or "fix" to prioritise efficient understanding, and additional context is included when necessary.

### How does a clear commit message help in team collaboration?

Having clear commit messages contribute to allowing team members to understand changes to code without having to inspect/analyse the file every time an increment is made. This in turn increases productivity and communication and makes tracking development progress much easier.

### How can poor commit messages cause issues later?

Poor commit messages that are vague or misleading can cause issues by making it difficult to understand why changes were made, and identify the source of bugs. Furthermore, it makes it hard to revert changes to files because its hard to find where specific code was implemented without the appropriate commit labels.

### Examples of Commit Messages

- Vague: fixed stuff
- Overly detailed: Changed the login button colour and updated
  the CSS padding from 10px to 12px and adjusted the margin
- Well-structured: fix: improve login button styling and spacing

## Creating & Reviewing Pull Requests

### Practical PR exercise

I created a new branch called `docs/git-pr-reflection`, where I updated git_understanding.md with my reflections and committed the changes. I successfully ended up pushing the branch to main.

PR: <https://github.com/forsc1/Caroline-Intern-Repo-FocusBear/pull/68>

Branch: <https://github.com/forsc1/Caroline-Intern-Repo-FocusBear/tree/docs/git-pr-reflection>

### Why are PRs important in a team workflow?

Pull requests are important to a team workflow because they allow developers to review and discuss changes before they are merged onto the main branch. This in turn helps maintain code quality and aid code reviews.

### What makes a well-structured PR?

Having a well-structured PR means having a clear title and a concise and relevant description of the changes made to the branch. Furthermore, including the relevant issue links and testing information is also imperative context for the a PR to show that it directly resolves or contributes to the project's goals. Additionally, the PR should focus on a specific task rather than combining unrelated changes.

### What did you learn from reviewing an open-source PR?

I learnt that PR reviews are a structured and organised opportunity for developers to discuss their implementation choices and receive suggestions for improvement or identify potential issues. Having a clear outlet for review allows efficient and easy access to changing specific parts of the code in response to feedback before the PR is approved and merged.

PR reviewed: <https://github.com/react/react-native-website/pull/4397>

In this PR, the reviewer questioned an unnecessary try-catch block, and the contributor explained why it was initially needed.The discussion helped identify an underlying library bug. Once this was fixed, the contributor updated the PR and received approval. This interaction demonstrated how code reviews can identify underlying technical issues rather than simply reviewing the code's quality.

## Debugging with git bisect

### What does git bisect do?

Git bisects is a tool that uses a binary search algorithm to identify which commit introduced a bug to the repository. It works by marking each commit as good or bad and progressively narrowing down the commit history until the commit with the problematic code is identified.

### When would you use it in a real-world debugging situation?

I believe the likely scenario in which I'd use git bisect is when a feature I've previously worked on stops functioning properly and there have been too many commits to manually check when the last working version was in the branch.

### How does it compare to manually reviewing commits?

Git bisect boost productivity relative to manually checking the commit history, this is because it eliminates roughly half of the remaining commits with each test. This tool is particularly useful in projects with large commit history and multiple collaborators, therefore, its important to be familiar with when working on Focus Bear's frontend code.

## Advanced Git Commands & When to Use Them

### What does each command do?

git checkout main -- <file>: Restores the specific file from the main branch without switching branches.

git cherry-pick <commit>: Applies an individual commit to the current branch without merging the entire branch.

git log: Displays the full commit history that includes the authors who made the commits, timestamps etc.

git blame <file>: Identifies the commit and author responsible for the last modification of each line.

### When would you use them in a real project?

checkout: It would be used when restoring a file to the last known working version without affecting unrelated files. For example, if changes to a Focus Bear UI component introduce unexpected behaviour, I could restore that file from main without losing changes made to other files.

cherry-pick: Likely be used when applying a specific bug fix from another branch without including unrelated changes from that branch. This is useful in my work when another developer fixes a bug in the web app, I could apply that specific fix to my branch without merging their unfinished features or unrelated changes.

log: When needing to investigate previous changes and understand how a project has evolved. When working on an unfamiliar part of the Focus Bear codebase, I could review its commit history to understand previous changes and development decisions.

blame: When investigating why a particular line of code was changed to identify its original context. If I encounter unexpected behaviour or unfamiliar code, I could identify who last modified the relevant lines and review the associated commit or ask the developer for further context.

### What surprised you about these commands?

I found it interesting how much control Git provides over individual commits to the specific lines of code in each file. These
commands make it easier to investigate and selectively apply changes without disrupting unrelated work on the repository.
