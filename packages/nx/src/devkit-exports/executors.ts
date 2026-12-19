// Public API of @nx/devkit. See ../devkit-exports.ts before adding to it.
/**
 * @category Workspace
 */
export type {
  AsyncIteratorExecutor,
  Executor,
  ExecutorContext,
  ExecutorsJson,
  PromiseExecutor,
  TaskGraphExecutor,
} from '../config/misc-interfaces';

/**
 * @category Commands
 */
export type { Target } from '../command-line/run/run';
/**
 * @category Commands
 */
export { runExecutor } from '../command-line/run/run';

/**
 * @category Utils
 */
export {
  getReadyUrl,
  emitReadySignal,
} from '../tasks-runner/readiness/ready-signal';
