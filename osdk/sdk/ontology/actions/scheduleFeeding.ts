import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleFeeding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    headCount: {
      displayName: 'HeadCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    herdId: {
      displayName: 'HerdId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    herdType: {
      displayName: 'HerdType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isQuarantined: {
      displayName: 'IsQuarantined';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastFeedingRecord: {
      displayName: 'LastFeedingRecord';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: true;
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
    welfareCheckDue: {
      displayName: 'WelfareCheckDue';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Creates a feeding schedule entry for a livestock herd and updates the lastFeedingRecord timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headCount: ActionParam.PrimitiveType<'integer'>;

    readonly herdId: ActionParam.PrimitiveType<'string'>;

    readonly herdType: ActionParam.PrimitiveType<'string'>;

    readonly isQuarantined?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastFeedingRecord: ActionParam.PrimitiveType<'timestamp'>;

    readonly orderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly welfareCheckDue?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a feeding schedule entry for a livestock herd and updates the lastFeedingRecord timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleFeeding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleFeeding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a feeding schedule entry for a livestock herd and updates the lastFeedingRecord timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} headCount
 * @param {ActionParam.PrimitiveType<"string">} herdId
 * @param {ActionParam.PrimitiveType<"string">} herdType
 * @param {ActionParam.PrimitiveType<"boolean">} [isQuarantined]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastFeedingRecord
 * @param {ActionParam.PrimitiveType<"string">} [orderId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [welfareCheckDue]
 */
export interface scheduleFeeding extends ActionDefinition<scheduleFeeding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleFeeding';
    description: 'Creates a feeding schedule entry for a livestock herd and updates the lastFeedingRecord timestamp.';
    displayName: 'Schedule Feeding';
    modifiedEntities: {
      LivestockHerd: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleFeeding.ParamsDefinition;
    rid: 'ri.action.schedule-feeding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-feeding';

    signatures: scheduleFeeding.Signatures;
  };
  apiName: 'scheduleFeeding';
  type: 'action';
  unsanitizedApiName: 'schedule-feeding';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleFeeding: scheduleFeeding = {
  apiName: 'scheduleFeeding',
  type: 'action',
  unsanitizedApiName: 'schedule-feeding',
  osdkMetadata: $osdkMetadata,
};
