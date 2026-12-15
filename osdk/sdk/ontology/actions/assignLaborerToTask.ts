import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignLaborerToTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedLaborer: {
      displayName: 'AssignedLaborer';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completedDate: {
      displayName: 'CompletedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    herdId: {
      displayName: 'HerdId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isGovernorApproved: {
      displayName: 'IsGovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    laborerId: {
      displayName: 'LaborerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    plotId: {
      displayName: 'PlotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taskCategory: {
      displayName: 'TaskCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assigns a household laborer to a farm task record and links the laborer to the task.
   */
  export interface Params {
    readonly assignedLaborer?: ActionParam.PrimitiveType<'string'> | null;

    readonly completedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly herdId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isGovernorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly laborerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly plotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly taskCategory: ActionParam.PrimitiveType<'string'>;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a household laborer to a farm task record and links the laborer to the task.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignLaborerToTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignLaborerToTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a household laborer to a farm task record and links the laborer to the task.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedLaborer]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [herdId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isGovernorApproved]
 * @param {ActionParam.PrimitiveType<"string">} [laborerId]
 * @param {ActionParam.PrimitiveType<"string">} [plotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} taskCategory
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignLaborerToTask extends ActionDefinition<assignLaborerToTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignLaborerToTask';
    description: 'Assigns a household laborer to a farm task record and links the laborer to the task.';
    displayName: 'Assign Laborer to Task';
    modifiedEntities: {
      FarmTaskRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assignLaborerToTask.ParamsDefinition;
    rid: 'ri.action.assign-laborer-to-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-laborer-to-task';

    signatures: assignLaborerToTask.Signatures;
  };
  apiName: 'assignLaborerToTask';
  type: 'action';
  unsanitizedApiName: 'assign-laborer-to-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignLaborerToTask: assignLaborerToTask = {
  apiName: 'assignLaborerToTask',
  type: 'action',
  unsanitizedApiName: 'assign-laborer-to-task',
  osdkMetadata: $osdkMetadata,
};
