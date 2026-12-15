import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logConditionCheckIn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastConditionCheck: {
      displayName: 'LastConditionCheck';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    plotId: {
      displayName: 'PlotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plotName: {
      displayName: 'PlotName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    soilType: {
      displayName: 'SoilType';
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
   * Records a robot-performed condition-check-in on a farm plot, updating the lastConditionCheck timestamp.
   */
  export interface Params {
    readonly areaHectares: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastConditionCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plotId: ActionParam.PrimitiveType<'string'>;

    readonly plotName: ActionParam.PrimitiveType<'string'>;

    readonly soilType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a robot-performed condition-check-in on a farm plot, updating the lastConditionCheck timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logConditionCheckIn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logConditionCheckIn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a robot-performed condition-check-in on a farm plot, updating the lastConditionCheck timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaHectares
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastConditionCheck]
 * @param {ActionParam.PrimitiveType<"string">} plotId
 * @param {ActionParam.PrimitiveType<"string">} plotName
 * @param {ActionParam.PrimitiveType<"string">} soilType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logConditionCheckIn extends ActionDefinition<logConditionCheckIn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logConditionCheckIn';
    description: 'Records a robot-performed condition-check-in on a farm plot, updating the lastConditionCheck timestamp.';
    displayName: 'Log Condition Check-In';
    modifiedEntities: {
      FarmPlot: {
        created: true;
        modified: false;
      };
    };
    parameters: logConditionCheckIn.ParamsDefinition;
    rid: 'ri.action.log-condition-check-in';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-condition-check-in';

    signatures: logConditionCheckIn.Signatures;
  };
  apiName: 'logConditionCheckIn';
  type: 'action';
  unsanitizedApiName: 'log-condition-check-in';
  osdkMetadata: typeof $osdkMetadata;
}

export const logConditionCheckIn: logConditionCheckIn = {
  apiName: 'logConditionCheckIn',
  type: 'action',
  unsanitizedApiName: 'log-condition-check-in',
  osdkMetadata: $osdkMetadata,
};
