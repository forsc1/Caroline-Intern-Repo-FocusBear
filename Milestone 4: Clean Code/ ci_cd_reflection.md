# Reflection

## What is the purpose of CI/CD?

The purpose of continuous integration is to for regularly integrating code changes into a shared repository and automatically run check to identify issues early, avoiding bugs. It works by automating the release of changes to production once the required checks have passed successfully.

## How does automating style checks improve project quality?

It improves project quality by maintaining consistent across a codebase and reduces human error, allowing developers to focus on more important aspects of code reviews. Having markdown linting and spell checks also help improve the readability of project documentation for developers.

## What are some challenges with enforcing checks in CI/CD?

Some challenges of enforcing checks in CI/CD is that it can be time consuming to set up and maintain workflows. Furthermore, check may produce false positives and require configuration changes or slow down development if they are unnecessarily strict.

## How do CI/CD pipelines differ between small projects and large teams?

In smaller projects, they may only require basic linting and automated tests, whereas in larger teams, such as in Focus Bear, we may need more complex pipelines that involve multiple testing environments and security checks. This is because having verification and development processes ensure that changes from different developers are integrated safely and changes are easier to identify within a larger repository.

## CI Workflow Results

I configured a GitHub Actions workflow to automatically run Markdown linting and spell checks.

The initial workflow detected numerous formatting violations and spelling errors across my repository.

I also noticed that the spell checker flagged valid Australian English spellings, demonstrating why linting tools need to
be configured according to the team's requirements.

[View CI workflow results](https://github.com/forsc1/Caroline-Intern-Repo-FocusBear/actions/runs/49224306075/job/151432912433)