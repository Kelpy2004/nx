// Public API of @nx/devkit. See ../devkit-exports.ts before adding to it.
/**
 * @category Workspace
 */
export type { CustomHasher, HasherContext } from '../config/misc-interfaces';

export type {
  PostTasksExecution,
  PostTasksExecutionContext,
  PreTasksExecution,
  PreTasksExecutionContext,
} from '../project-graph/plugins/public-api';

/**
 * @category Tasks
 */
export type { Task, TaskGraph, TaskGraphEdge } from '../config/task-graph';

/**
 * @category Tasks
 */
export type { TaskResult, TaskResults } from '../tasks-runner/life-cycle';

/**
 * @category Utils
 */
export { getOutputsForTargetAndConfiguration } from '../tasks-runner/utils';

/**
 * @category Utils
 */
export {
  defaultTasksRunner,
  DefaultTasksRunnerOptions,
  RemoteCache,
} from '../tasks-runner/default-tasks-runner';
export { Hash, Hasher, TaskHasher } from '../hasher/task-hasher';
