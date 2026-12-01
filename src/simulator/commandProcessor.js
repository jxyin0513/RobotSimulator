import { applyCommand, parseCommand } from './robot';

const INVALID_COMMAND_MESSAGE = 'Invalid command. Use PLACE X,Y,F, MOVE, LEFT, RIGHT, or REPORT.';

/** Processes an ordered set of raw commands using the same path for every UI input. */
export function processCommands(initialRobot, rawCommands) {
  let robot = initialRobot;
  const entries = [];

  rawCommands.forEach((rawCommand) => {
    const command = rawCommand.trim();
    if (!command) return;

    const parsedCommand = parseCommand(command);
    if (!parsedCommand) {
      entries.push({ command, result: INVALID_COMMAND_MESSAGE });
      return;
    }

    const outcome = applyCommand(robot, parsedCommand);
    robot = outcome.robot;
    entries.push({ command: command.toUpperCase(), result: outcome.message });
  });

  return {
    robot,
    entries,
    notice: entries.length ? entries[entries.length - 1].result : null,
  };
}
