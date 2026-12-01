import { processCommands } from './commandProcessor';

describe('processCommands', () => {
  test('processes a sequence in order and returns its final state and report', () => {
    const result = processCommands(null, ['MOVE', 'PLACE 0,0,NORTH', 'MOVE', 'REPORT']);
    expect(result.robot).toEqual({ x: 0, y: 1, facing: 'NORTH' });
    expect(result.entries).toHaveLength(4);
    expect(result.entries[0].result).toMatch(/ignored until/i);
    expect(result.notice).toBe('REPORT: 0,1,NORTH');
  });

  test('preserves robot state for invalid input and continues with later commands', () => {
    const initialRobot = { x: 2, y: 2, facing: 'EAST' };
    const result = processCommands(initialRobot, ['FLY', 'MOVE']);
    expect(result.robot).toEqual({ x: 3, y: 2, facing: 'EAST' });
    expect(result.entries[0].result).toMatch(/Invalid command/);
  });

  test('ignores blank lines', () => {
    expect(processCommands(null, ['', '  ']).entries).toEqual([]);
  });
});
