/**
 * Note to developers: STOP! These exports end up as the public API of @nx/devkit.
 * Try hard to not add to this API to reduce the surface area we need to maintain.
 */

/**
 * @category Workspace
 */
export type {
  Workspace,
  WorkspaceJsonConfiguration,
} from './config/workspace-json-project-json';

/**
 * @category Workspace
 */
export type {
  Generator,
  GeneratorCallback,
  GeneratorsJson,
  Migration,
  MigrationReturnObject,
  MigrationsJson,
} from './config/misc-interfaces';

export { workspaceLayout } from './config/configuration';

export type {
  NxPlugin,
  NxPluginV2,
  Optional,
} from './project-graph/plugins/public-api';

export * from './devkit-exports/create-dependencies';
export * from './devkit-exports/create-metadata';
export * from './devkit-exports/create-nodes';
export * from './devkit-exports/dependencies';
export * from './devkit-exports/executors';
export * from './devkit-exports/hash';
export * from './devkit-exports/json';
export * from './devkit-exports/logger';
export * from './devkit-exports/nx-json';
export * from './devkit-exports/package-manager';
export * from './devkit-exports/path';
export * from './devkit-exports/project-configuration';
export * from './devkit-exports/project-graph';
export * from './devkit-exports/strings';
export * from './devkit-exports/tasks';
export * from './devkit-exports/tree';
