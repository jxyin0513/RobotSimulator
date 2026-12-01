import { applyCommand, formatReport, isOnTable, parseCommand } from './robot';

describe('robot command parsing', () => {
  test('parses case-insensitive commands and placement coordinates', () => {
    expect(parseCommand(' place 2, 3, west ')).toEqual({ type: 'PLACE', x: 2, y: 3, facing: 'WEST' });
    expect(parseCommand('move')).toEqual({ type: 'MOVE' });
  });

  test('rejects malformed commands', () => {
    expect(parseCommand('PLACE 1,2,UP')).toBeNull();
    expect(parseCommand('MOVE 2')).toBeNull();
  });
});

describe('table bounds', () => {
  test('accepts table corners and rejects coordinates outside the 5 by 5 table', () => {
    expect(isOnTable(0, 0)).toBe(true);
    expect(isOnTable(4, 4)).toBe(true);
    expect(isOnTable(-1, 0)).toBe(false);
    expect(isOnTable(5, 4)).toBe(false);
    expect(isOnTable(1.5, 2)).toBe(false);
  });

  test.each([
    [{ x: 0, y: 4, facing: 'NORTH' }, { type: 'MOVE' }],
    [{ x: 4, y: 0, facing: 'EAST' }, { type: 'MOVE' }],
    [{ x: 0, y: 0, facing: 'SOUTH' }, { type: 'MOVE' }],
    [{ x: 0, y: 0, facing: 'WEST' }, { type: 'MOVE' }],
  ])('ignores a move off an edge from %o', (robot, command) => {
    expect(applyCommand(robot, command).robot).toEqual(robot);
  });
});

describe('robot state transitions', () => {
  test('rejects invalid placement without changing the robot', () => {
    expect(applyCommand(null, { type: 'PLACE', x: 5, y: 2, facing: 'NORTH' }).robot).toBeNull();
  });

  test('ignores commands before placement', () => {
    expect(applyCommand(null, { type: 'LEFT' }).robot).toBeNull();
    expect(applyCommand(null, { type: 'REPORT' }).robot).toBeNull();
  });

  test('turns through all directions and reports position', () => {
    let robot = { x: 1, y: 1, facing: 'NORTH' };
    ['RIGHT', 'RIGHT', 'RIGHT', 'RIGHT'].forEach((type) => {
      robot = applyCommand(robot, { type }).robot;
    });
    expect(formatReport(robot)).toBe('1,1,NORTH');
  });

  test('allows valid moves after an edge move is ignored', () => {
    let robot = { x: 4, y: 4, facing: 'NORTH' };
    robot = applyCommand(robot, { type: 'MOVE' }).robot;
    robot = applyCommand(robot, { type: 'LEFT' }).robot;
    robot = applyCommand(robot, { type: 'MOVE' }).robot;
    expect(formatReport(robot)).toBe('3,4,WEST');
  });
});
