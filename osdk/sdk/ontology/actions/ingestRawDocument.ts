import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestRawDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    byteSize: {
      displayName: 'ByteSize';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    contentHash: {
      displayName: 'ContentHash';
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
    ingestDate: {
      displayName: 'IngestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isProcessed: {
      displayName: 'IsProcessed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourcePath: {
      displayName: 'SourcePath';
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
   * Fetch and store a raw document from a registered source, computing content hash for integrity.
   */
  export interface Params {
    readonly byteSize?: ActionParam.PrimitiveType<'integer'> | null;

    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isProcessed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourcePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Fetch and store a raw document from a registered source, computing content hash for integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestRawDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestRawDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Fetch and store a raw document from a registered source, computing content hash for integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [byteSize]
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isProcessed]
 * @param {ActionParam.PrimitiveType<"string">} sourcePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestRawDocument extends ActionDefinition<ingestRawDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestRawDocument';
    description: 'Fetch and store a raw document from a registered source, computing content hash for integrity.';
    displayName: 'Ingest Raw Document';
    modifiedEntities: {
      RawIngest: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestRawDocument.ParamsDefinition;
    rid: 'ri.action.ingest-raw-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-raw-document';

    signatures: ingestRawDocument.Signatures;
  };
  apiName: 'ingestRawDocument';
  type: 'action';
  unsanitizedApiName: 'ingest-raw-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestRawDocument: ingestRawDocument = {
  apiName: 'ingestRawDocument',
  type: 'action',
  unsanitizedApiName: 'ingest-raw-document',
  osdkMetadata: $osdkMetadata,
};
