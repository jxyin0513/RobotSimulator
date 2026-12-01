# Robot Simulator Coding Standards

These conventions apply to the Robot Simulator React application and its tests.

## Project structure

- Keep the simulation rules independent from React components and browser APIs.
- Put command parsing, validation, state transitions, and table constants in focused modules under `src/simulator/`.
- Keep command orchestration in `src/simulator/commandProcessor.js`; interactive controls and batch input should use this shared path.
- Keep components small and responsible for presentation or user interaction; shared UI elements belong under `src/components/`.
- Use Tailwind utilities for component layout, spacing, colors, and responsive behavior. Keep custom CSS focused on details that utilities do not express clearly, such as the board texture and robot animation.
- Use descriptive filenames and one primary component or domain module per file.

## JavaScript and React

- Use functional React components and hooks. Do not introduce class components.
- Use `const` by default; use `let` only when reassignment is needed. Avoid `var`.
- Use clear names that describe intent. Avoid cryptic abbreviations and unexplained numeric values.
- Prefer small pure functions for parsing and simulation rules. Make state changes explicit and return new state rather than mutating existing objects.
- Keep React state as the source of truth. Do not directly modify the DOM or duplicate derived state.
- Give list items stable keys. Use semantic HTML and accessible names for controls.
- Handle invalid user input with understandable feedback; do not silently corrupt simulation state.
- Avoid adding dependencies for functionality that can be implemented clearly with the existing React stack.

## Robot and tabletop rules

- Define the 5-by-5 bounds and valid directions once in the simulator domain module.
- Validate placement coordinates and facing before changing the robot state.
- Before moving, compute the candidate position and verify it is on the table. A rejected move must leave state unchanged.
- Ignore all commands other than a valid `PLACE` until the robot has been placed.
- Keep interactive controls and text-command execution on the same command-processing path so behavior cannot diverge.
- Treat malformed commands and invalid placements as rejected input and show a useful explanation to the user.

## Quality and maintenance

- Write focused tests for pure simulator functions, shared command processing, and command parsing, including all edges, turns, invalid placement, and pre-placement commands.
- Keep sample command sequences and their expected reports documented and reproducible.
- Update the README when setup, command syntax, or user-facing behavior changes.
- Do not add unrelated features or files. Prefer the simplest implementation that preserves clear boundaries between domain logic and UI.
- Before submitting a change, review the diff for accidental files, inconsistent naming, and rule duplication.
