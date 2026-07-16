# AI Development Notes

## Project: Task Management Application

## 1. Prompts Used

### Prompt 1: Initial Application Generation

Act as a senior React TypeScript engineer.

Build a task management application using React and TypeScript.

Requirements:

Users can add tasks.
Users can delete tasks.
Users can mark tasks as completed.
Include filters for all, completed, and pending tasks.
Store tasks using localStorage.
Use reusable components.
Keep the code clean and maintainable.

Before coding:
Explain the component structure.

After coding:
Explain how to test the application and possible edge cases.


### Prompt 2: Code Review and Improvement

Review this React application as a senior frontend engineer.

Identify:

Potential bugs
Accessibility issues
Poor React practices
Maintainability problems

Suggest improvements and explain why they are needed.


### Prompt 3: Debugging Prompt

Help me debug this React issue.

Explain the cause of the problem,
the recommended fix,
and any best practices involved.

---

# 2. How AI Helped

AI was used as a development assistant throughout the project.

It helped with:

- Generating the initial React component structure.
- Suggesting a clean separation between components.
- Explaining React hooks and state management decisions.
- Identifying possible edge cases.
- Reviewing code quality and suggesting improvements.
- Helping debug implementation issues.

AI was not used as an automatic replacement for development. All generated code was reviewed, tested, and adjusted before being included.

---

# 3. Manual Improvements and Corrections

After reviewing the AI-generated code, I made several improvements.

## Input Validation

The initial implementation allowed empty tasks to be added.

I added validation to prevent invalid task entries and improve user experience.

## Component Organization

The first version placed too much logic inside the main App component.

I separated functionality into reusable components:

- TaskForm
- TaskList
- TaskItem
- FilterButtons

This improved maintainability.

## Accessibility Improvements

I added clearer labels, better button descriptions, and improved keyboard usability.

## Error Handling

I reviewed the generated code and improved handling of edge cases such as:

- Empty task submissions
- Missing stored data
- Invalid localStorage values

---

# 4. Reflection

This project showed that AI is most effective when used as a development partner.

The quality of AI output depends heavily on the quality of instructions provided. Clear requirements, constraints, and verification steps resulted in better code.

The developer still needs to review generated solutions, test functionality, and make engineering decisions.
