export const TABLE_SIZE = 5;
export const DIRECTIONS = ['NORTH', 'EAST', 'SOUTH', 'WEST'];

const DIRECTION_DELTAS = {
  NORTH: { x: 0, y: 1 },
  EAST: { x: 1, y: 0 },
  SOUTH: { x: 0, y: -1 },
  WEST: { x: -1, y: 0 },
};

export function isOnTable(x, y) {
  return Number.isInteger(x) && Number.isInteger(y)
    && x >= 0 && x < TABLE_SIZE && y >= 0 && y < TABLE_SIZE;
}

export function parseCommand(rawCommand) {
  const command = rawCommand.trim().toUpperCase();
  if (['MOVE', 'LEFT', 'RIGHT', 'REPORT'].includes(command)) {
    return { type: command };
  }

  const placeMatch = command.match(/^PLACE\s+(-?\d+)\s*,\s*(-?\d+)\s*,\s*(NORTH|SOUTH|EAST|WEST)$/);
  if (placeMatch) {
    return {
      type: 'PLACE',
      x: Number(placeMatch[1]),
      y: Number(placeMatch[2]),
      facing: placeMatch[3],
    };
  }

  return null;
}

export function formatReport(robot) {
  if (!robot) return 'Robot is not on the table.';
  return `${robot.x},${robot.y},${robot.facing}`;
}

export function applyCommand(robot, command) {
  if (command.type === 'PLACE') {
    if (!isOnTable(command.x, command.y) || !DIRECTIONS.includes(command.facing)) {
      return { robot, message: 'Placement rejected: coordinates must be 0–4 and facing must be NORTH, SOUTH, EAST, or WEST.' };
    }
    const nextRobot = { x: command.x, y: command.y, facing: command.facing };
    return { robot: nextRobot, message: `Placed at ${formatReport(nextRobot)}.` };
  }

  if (!robot) return { robot, message: 'Command ignored until a valid PLACE command is issued.' };

  if (command.type === 'MOVE') {
    const delta = DIRECTION_DELTAS[robot.facing];
    const x = robot.x + delta.x;
    const y = robot.y + delta.y;
    if (!isOnTable(x, y)) {
      return { robot, message: `MOVE ignored at the table edge (${formatReport(robot)}).` };
    }
    const nextRobot = { ...robot, x, y };
    return { robot: nextRobot, message: `Moved to ${formatReport(nextRobot)}.` };
  }

  if (command.type === 'LEFT' || command.type === 'RIGHT') {
    const turn = command.type === 'LEFT' ? -1 : 1;
    const currentIndex = DIRECTIONS.indexOf(robot.facing);
    const facing = DIRECTIONS[(currentIndex + turn + DIRECTIONS.length) % DIRECTIONS.length];
    const nextRobot = { ...robot, facing };
    return { robot: nextRobot, message: `Turned ${command.type.toLowerCase()}; now facing ${facing}.` };
  }

  if (command.type === 'REPORT') {
    return { robot, message: `REPORT: ${formatReport(robot)}` };
  }

  return { robot, message: 'Unknown command.' };
}
