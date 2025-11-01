# Interviewer Notes

## Exercise Overview

This is a **45-minute technical exercise** designed to evaluate a candidate's React Native and TypeScript skills. The candidate is allowed (and encouraged) to use AI tools like Cursor to assist with implementation.

## What to Look For

### 🎯 Core Skills Assessed

1. **React Native Fundamentals**
   - Component structure and composition
   - State management patterns
   - Navigation implementation
   - Platform-specific considerations

2. **TypeScript**
   - Type definitions and interfaces
   - Type safety in practice
   - Proper use of generics where applicable

3. **State Management**
   - Context API usage
   - AsyncStorage integration
   - State update patterns
   - Data persistence

4. **Problem Solving**
   - How they approach TODOs
   - Debugging skills
   - Code organization
   - Time management

5. **Code Quality**
   - Clean code principles
   - Reusability
   - Error handling
   - Edge case consideration

### 📊 Evaluation Rubric

#### Excellent (5/5)
- All core features implemented and working
- Clean, well-organized code
- Proper TypeScript usage throughout
- Error handling present
- Good UX with loading states, confirmations
- Code is maintainable and follows React best practices

#### Good (4/5)
- Most core features implemented
- Code is mostly clean with minor issues
- TypeScript used correctly but may have `any` types
- Basic error handling
- Functional UI but could be polished

#### Satisfactory (3/5)
- Core features partially implemented
- Code works but has some issues
- Some TypeScript types missing or incorrect
- Limited error handling
- UI is functional but basic

#### Needs Improvement (2/5)
- Significant features missing
- Code has major issues or doesn't work
- Poor TypeScript usage
- No error handling
- UI is incomplete or broken

#### Unsatisfactory (1/5)
- Very little progress
- Code doesn't compile or run
- Fundamental misunderstandings

### 🔍 Key Discussion Points

After the exercise, discuss:

1. **Technical Decisions**
   - Why did you choose Context API vs other state management?
   - How did you handle data persistence?
   - What would you do differently with more time?

2. **AI Usage**
   - How did you use AI tools effectively?
   - Did you verify/customize AI-generated code?
   - What parts did you write yourself vs with AI?

3. **Challenges**
   - What was the hardest part?
   - How did you debug issues?
   - What would you improve?

4. **Architecture**
   - How would you structure this for a larger team?
   - What testing strategy would you use?
   - How would you handle API integration?

### ⚠️ Red Flags

- Copy-pasting code without understanding
- Not following TypeScript patterns
- Poor error handling (crashes on edge cases)
- Ignoring the requirements
- Not asking clarifying questions when stuck

### ✅ Green Flags

- Asking clarifying questions upfront
- Testing as they build
- Clean git commits (if applicable)
- Thoughtful code organization
- Consideration of edge cases
- Proper use of AI tools as a productivity enhancer

## Time Management Guide

- **0-10 min**: Setup, reading requirements, planning
- **10-25 min**: Implement Context API and persistence
- **25-35 min**: Implement screens and UI features
- **35-45 min**: Polish, testing, edge cases

Candidates who finish early should be asked about:
- Additional features they'd add
- Performance optimizations
- Testing strategies
- Production readiness considerations

## Adaptations

### For Senior Candidates
- Add requirements: filtering by completion status, task categories/tags
- Ask about performance optimization (large lists)
- Discuss offline-first architecture
- Ask about testing strategy

### For Junior Candidates
- Simplify: Remove due date functionality
- Focus on core CRUD only
- More guided approach with hints available
- Reduce scope to ensure completion

## Setup Instructions for Candidates

Before the interview:
1. Ensure they have React Native environment set up
2. Share the repository (or zip file)
3. Confirm they have Node.js 18+ installed
4. Provide 5 minutes for setup at the start

## Follow-up Questions

- "If this app had 10,000 tasks, what performance concerns would you have?"
- "How would you add real-time sync across devices?"
- "What security considerations would you add?"
- "How would you implement user authentication?"
- "What testing framework would you use and why?"

