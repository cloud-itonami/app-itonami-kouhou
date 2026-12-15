import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishBriefing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionId: {
      displayName: 'CollectionId';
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
    isArchived: {
      displayName: 'IsArchived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    platformUrl: {
      displayName: 'PlatformUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    viewCount: {
      displayName: 'ViewCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Publish a curated briefing to the social platform collection com.etzhayyim.apps.kouhou.publicBriefing.
   */
  export interface Params {
    readonly collectionId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArchived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly platformUrl: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viewCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a curated briefing to the social platform collection com.etzhayyim.apps.kouhou.publicBriefing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishBriefing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishBriefing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish a curated briefing to the social platform collection com.etzhayyim.apps.kouhou.publicBriefing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} collectionId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isArchived]
 * @param {ActionParam.PrimitiveType<"string">} platformUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [viewCount]
 */
export interface publishBriefing extends ActionDefinition<publishBriefing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishBriefing';
    description: 'Publish a curated briefing to the social platform collection com.etzhayyim.apps.kouhou.publicBriefing.';
    displayName: 'Publish Briefing';
    modifiedEntities: {
      PublishedBriefing: {
        created: true;
        modified: false;
      };
    };
    parameters: publishBriefing.ParamsDefinition;
    rid: 'ri.action.publish-briefing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-briefing';

    signatures: publishBriefing.Signatures;
  };
  apiName: 'publishBriefing';
  type: 'action';
  unsanitizedApiName: 'publish-briefing';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishBriefing: publishBriefing = {
  apiName: 'publishBriefing',
  type: 'action',
  unsanitizedApiName: 'publish-briefing',
  osdkMetadata: $osdkMetadata,
};
