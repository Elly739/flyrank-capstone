# AI Workflow Comparison

## Overview

This exercise compared two different AI-assisted development workflows while implementing the same React settings form feature. The objective was to understand how prompt quality affects code quality, maintainability, correctness, and the overall engineering workflow.

## Round One – Vague Prompt

For the first implementation, I provided only a short instruction asking the AI to create a React TypeScript settings form. No project context, coding standards, validation requirements, accessibility expectations, or verification steps were included.

The AI produced a working component quickly, but it made several assumptions. The form lacked proper validation, had limited accessibility considerations, and was not designed for reuse. Although it appeared functional, reviewing the code required additional manual effort to identify missing behaviors and potential improvements.

## Round Two – Structured Prompt

For the second implementation, I used a detailed engineering prompt that specified the required fields, validation rules, accessibility expectations, reusable component design, and verification steps. I also requested an implementation plan before code generation.

The resulting component was significantly better structured. It introduced reusable TypeScript interfaces, improved component design, better state management, clearer separation of concerns, stronger typing, and improved maintainability. The code required considerably less manual correction during review.

## Comparison

The structured prompt produced more reliable output across several dimensions:

- Better correctness through explicit validation requirements.
- Improved accessibility with properly associated labels.
- Better code organization through reusable interfaces and props.
- Reduced review effort because the AI followed defined constraints instead of making assumptions.

Although the second prompt took longer to write, the overall development process was faster because less debugging and fewer manual improvements were needed.

## AI Mistake Identified

During the first implementation, the AI assumed validation requirements instead of explicitly implementing robust input validation. This demonstrated that AI should not be trusted to infer project requirements and that generated code must always be reviewed before acceptance.

## Lessons Learned

This exercise reinforced that prompt engineering is part of software engineering. A well-defined specification produces more maintainable code than a vague request. Going forward, I will consistently provide project context, implementation constraints, expected behavior, and verification requirements before asking AI to generate production code.
