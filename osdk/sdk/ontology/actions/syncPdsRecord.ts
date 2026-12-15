import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncPdsRecord {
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
    isSynced: {
      displayName: 'IsSynced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordType: {
      displayName: 'RecordType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordUri: {
      displayName: 'RecordUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revisionVersion: {
      displayName: 'RevisionVersion';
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
   * Syncs a PDS record to IPFS and updates its revision version.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSynced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordType: ActionParam.PrimitiveType<'string'>;

    readonly recordUri: ActionParam.PrimitiveType<'string'>;

    readonly revisionVersion: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Syncs a PDS record to IPFS and updates its revision version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncPdsRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncPdsRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Syncs a PDS record to IPFS and updates its revision version.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isSynced]
 * @param {ActionParam.PrimitiveType<"string">} recordType
 * @param {ActionParam.PrimitiveType<"string">} recordUri
 * @param {ActionParam.PrimitiveType<"integer">} revisionVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncPdsRecord extends ActionDefinition<syncPdsRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncPdsRecord';
    description: 'Syncs a PDS record to IPFS and updates its revision version.';
    displayName: 'Sync PDS Record';
    modifiedEntities: {
      PdsRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: syncPdsRecord.ParamsDefinition;
    rid: 'ri.action.sync-pds-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-pds-record';

    signatures: syncPdsRecord.Signatures;
  };
  apiName: 'syncPdsRecord';
  type: 'action';
  unsanitizedApiName: 'sync-pds-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncPdsRecord: syncPdsRecord = {
  apiName: 'syncPdsRecord',
  type: 'action',
  unsanitizedApiName: 'sync-pds-record',
  osdkMetadata: $osdkMetadata,
};
