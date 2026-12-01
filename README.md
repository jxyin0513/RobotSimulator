# Tabletop Robot Simulator

An interactive React application for moving a toy robot on a 5 × 5 tabletop. The robot starts off the table, must be placed before other commands take effect, and cannot move beyond the table edges.

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm start
```

The development server opens the app at `http://localhost:3000`.

## Use the simulator

- Use the placement form to choose `X`, `Y`, and a facing direction, then select **PLACE**.
- Use the navigation buttons to move or turn. A blocked edge move leaves the robot in its current position.
- Enter a sequence in the command runner, one command per line, and select **Run sequence**.
- **REPORT** displays the current `X,Y,F` in the activity log and position readout.
- **Reset** clears the robot and the activity log.

Coordinates range from `0` through `4` on each axis. `(0,0)` is the southwest corner. The grid is drawn with north at the top.

## Command syntax

```text
PLACE X,Y,F
MOVE
LEFT
RIGHT
REPORT
```

`F` must be `NORTH`, `SOUTH`, `EAST`, or `WEST`. Commands are case-insensitive. Invalid syntax and out-of-bounds placements are rejected. Until a valid `PLACE` is issued, other valid commands are ignored. Further `PLACE` commands reposition the robot.

## Example

Input:

```text
PLACE 0,0,NORTH
MOVE
RIGHT
MOVE
REPORT
```

Expected report: `1,1,EAST`.

Additional command sequences and expected behavior are in [`test-data/commands.md`](test-data/commands.md).

## Code organization

- `src/simulator/robot.js` contains table bounds, parsing, reporting, and pure command state transitions.
- `src/simulator/commandProcessor.js` processes single commands and command sequences through one shared path.
- `src/components/` contains focused UI components for the table, controls, command runner, and activity log.
- `src/App.js` coordinates application state and connects the UI to the command processor.
- Tailwind CSS handles layout and responsive styling; `src/index.css` keeps base styles and the custom grid texture and robot animation.
- `tailwind.config.js` defines the source files scanned for utility classes.

Run the simulator tests with `npm test -- --watchAll=false`.

Project conventions are documented in [`CONTRIBUTING.md`](CONTRIBUTING.md).
