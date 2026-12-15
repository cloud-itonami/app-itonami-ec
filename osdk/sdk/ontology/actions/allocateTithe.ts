import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace allocateTithe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedUsdc: {
      displayName: 'AllocatedUsdc';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    allocationTimestamp: {
      displayName: 'AllocationTimestamp';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    titheRate: {
      displayName: 'TitheRate';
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
   * Records the constitutional 10% Public-Fund tithe split for a settlement.
   */
  export interface Params {
    readonly allocatedUsdc: ActionParam.PrimitiveType<'double'>;

    readonly allocationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly titheRate: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the constitutional 10% Public-Fund tithe split for a settlement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: allocateTithe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<allocateTithe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the constitutional 10% Public-Fund tithe split for a settlement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} allocatedUsdc
 * @param {ActionParam.PrimitiveType<"timestamp">} allocationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"double">} titheRate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface allocateTithe extends ActionDefinition<allocateTithe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'allocateTithe';
    description: 'Records the constitutional 10% Public-Fund tithe split for a settlement.';
    displayName: 'Allocate Tithe';
    modifiedEntities: {
      TitheAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: allocateTithe.ParamsDefinition;
    rid: 'ri.action.allocate-tithe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'allocate-tithe';

    signatures: allocateTithe.Signatures;
  };
  apiName: 'allocateTithe';
  type: 'action';
  unsanitizedApiName: 'allocate-tithe';
  osdkMetadata: typeof $osdkMetadata;
}

export const allocateTithe: allocateTithe = {
  apiName: 'allocateTithe',
  type: 'action',
  unsanitizedApiName: 'allocate-tithe',
  osdkMetadata: $osdkMetadata,
};
