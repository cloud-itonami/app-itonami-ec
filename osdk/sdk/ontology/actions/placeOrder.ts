import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeOrder {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isSettled: {
      displayName: 'IsSettled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    netSettlementUsdc: {
      displayName: 'NetSettlementUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    orderTimestamp: {
      displayName: 'OrderTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderTotalUsdc: {
      displayName: 'OrderTotalUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    titheAmountUsdc: {
      displayName: 'TitheAmountUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a purchase order from product listings, computing the tithe split automatically.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSettled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly netSettlementUsdc: ActionParam.PrimitiveType<'double'>;

    readonly orderTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderTotalUsdc: ActionParam.PrimitiveType<'double'>;

    readonly titheAmountUsdc: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a purchase order from product listings, computing the tithe split automatically.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a purchase order from product listings, computing the tithe split automatically.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSettled]
 * @param {ActionParam.PrimitiveType<"double">} netSettlementUsdc
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} orderTotalUsdc
 * @param {ActionParam.PrimitiveType<"double">} titheAmountUsdc
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeOrder extends ActionDefinition<placeOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeOrder';
    description: 'Creates a purchase order from product listings, computing the tithe split automatically.';
    displayName: 'Place Order';
    modifiedEntities: {
      PurchaseOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeOrder.ParamsDefinition;
    rid: 'ri.action.place-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-order';

    signatures: placeOrder.Signatures;
  };
  apiName: 'placeOrder';
  type: 'action';
  unsanitizedApiName: 'place-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeOrder: placeOrder = {
  apiName: 'placeOrder',
  type: 'action',
  unsanitizedApiName: 'place-order',
  osdkMetadata: $osdkMetadata,
};
