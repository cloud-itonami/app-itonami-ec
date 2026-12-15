import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishCatalog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogName: {
      displayName: 'CatalogName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isLive: {
      displayName: 'IsLive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pdsRecordUri: {
      displayName: 'PdsRecordUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productCount: {
      displayName: 'ProductCount';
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
   * Publishes a new storefront catalog as an AT Protocol PDS record and marks it live.
   */
  export interface Params {
    readonly catalogName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pdsRecordUri: ActionParam.PrimitiveType<'string'>;

    readonly productCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a new storefront catalog as an AT Protocol PDS record and marks it live.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishCatalog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishCatalog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a new storefront catalog as an AT Protocol PDS record and marks it live.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} catalogName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} pdsRecordUri
 * @param {ActionParam.PrimitiveType<"integer">} productCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishCatalog extends ActionDefinition<publishCatalog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishCatalog';
    description: 'Publishes a new storefront catalog as an AT Protocol PDS record and marks it live.';
    displayName: 'Publish Catalog';
    modifiedEntities: {
      StorefrontCatalog: {
        created: true;
        modified: false;
      };
    };
    parameters: publishCatalog.ParamsDefinition;
    rid: 'ri.action.publish-catalog';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-catalog';

    signatures: publishCatalog.Signatures;
  };
  apiName: 'publishCatalog';
  type: 'action';
  unsanitizedApiName: 'publish-catalog';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishCatalog: publishCatalog = {
  apiName: 'publishCatalog',
  type: 'action',
  unsanitizedApiName: 'publish-catalog',
  osdkMetadata: $osdkMetadata,
};
