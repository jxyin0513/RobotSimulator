# Sample command data

Run these sequences in the command runner. Each block is an independent scenario; use **Reset** between scenarios.

## Standard movement

```text
PLACE 0,0,NORTH
MOVE
RIGHT
MOVE
REPORT
```

Expected report: `1,1,EAST`.

## Attempt to move off the north edge

```text
PLACE 4,4,NORTH
MOVE
LEFT
MOVE
REPORT
```

The first move is ignored at the edge. The next move is valid. Expected report: `3,4,WEST`.

## Ignore commands until placed

```text
MOVE
LEFT
REPORT
PLACE 2,2,SOUTH
MOVE
REPORT
```

The first three commands are ignored because the robot has not been placed. Expected report: `2,1,SOUTH`.

## Invalid placement followed by valid placement

```text
PLACE 5,2,NORTH
REPORT
PLACE 2,2,WEST
REPORT
```

The out-of-bounds placement is rejected and `REPORT` is ignored while unplaced. Expected report after the valid placement: `2,2,WEST`.

## Rotate through all directions

```text
PLACE 1,1,NORTH
RIGHT
RIGHT
RIGHT
RIGHT
REPORT
```

Expected report: `1,1,NORTH`.
