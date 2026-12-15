import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordProcurementOrder {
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
    estimatedCost: {
      displayName: 'EstimatedCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemCategory: {
      displayName: 'ItemCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Logs a new seeds, feed, or tools procurement order for household coordination.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedCost: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemCategory: ActionParam.PrimitiveType<'string'>;

    readonly orderDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new seeds, feed, or tools procurement order for household coordination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordProcurementOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordProcurementOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new seeds, feed, or tools procurement order for household coordination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedCost
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"string">} itemCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderDate]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordProcurementOrder extends ActionDefinition<recordProcurementOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordProcurementOrder';
    description: 'Logs a new seeds, feed, or tools procurement order for household coordination.';
    displayName: 'Record Procurement Order';
    modifiedEntities: {
      ProcurementOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: recordProcurementOrder.ParamsDefinition;
    rid: 'ri.action.record-procurement-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-procurement-order';

    signatures: recordProcurementOrder.Signatures;
  };
  apiName: 'recordProcurementOrder';
  type: 'action';
  unsanitizedApiName: 'record-procurement-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordProcurementOrder: recordProcurementOrder = {
  apiName: 'recordProcurementOrder',
  type: 'action',
  unsanitizedApiName: 'record-procurement-order',
  osdkMetadata: $osdkMetadata,
};
