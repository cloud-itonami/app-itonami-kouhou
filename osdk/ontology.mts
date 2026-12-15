import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kouhou under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSourceRegistry = defineObject({
  apiName: "SourceRegistry",
  displayName: "Source Registry",
  pluralDisplayName: "Source Registrys",
  description: "A registered public-sector or public-interest information source from which briefings are ingested.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    sourceUrl: str(),
    sourceType: str(),
    countryCode: str(),
    isActive: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRawIngest = defineObject({
  apiName: "RawIngest",
  displayName: "Raw Ingest",
  pluralDisplayName: "Raw Ingests",
  description: "A raw, unprocessed document fetched from a registered source, preserving original structure and provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ingestDate: ts(),
    sourcePath: str(),
    contentHash: str(),
    byteSize: int(),
    isProcessed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCuratedBriefing = defineObject({
  apiName: "CuratedBriefing",
  displayName: "Curated Briefing",
  pluralDisplayName: "Curated Briefings",
  description: "A faithful summary of ingested public-sector information with full provenance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    briefingDate: ts(),
    title: str(),
    summaryText: str(),
    provenanceDid: str(),
    confidenceScore: dbl(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An immutable, append-only record in the RAD identity journal tracking curation and publication events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryDate: ts(),
    eventType: str(),
    actorDid: str(),
    signatureHash: str(),
    journalPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublishedBriefing = defineObject({
  apiName: "PublishedBriefing",
  displayName: "Published Briefing",
  pluralDisplayName: "Published Briefings",
  description: "A briefing that has been published to the social platform app-aozora in the collection com.etzhayyim.apps.kouhou.publicBriefing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationDate: ts(),
    collectionId: str(),
    platformUrl: str(),
    viewCount: int(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceRegistryProvidesRawIngest = defineLink({
  apiName: "sourceRegistryProvidesRawIngest",
  one: {
    object: objSourceRegistry,
    metadata: {
      apiName: "rawIngests",
      displayName: "rawIngests",
      pluralDisplayName: "rawIngests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawIngest,
    metadata: {
      apiName: "sourceRegistry",
      displayName: "sourceRegistry",
      pluralDisplayName: "sourceRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRawIngestYieldsCuratedBriefing = defineLink({
  apiName: "rawIngestYieldsCuratedBriefing",
  one: {
    object: objRawIngest,
    metadata: {
      apiName: "curatedBriefings",
      displayName: "curatedBriefings",
      pluralDisplayName: "curatedBriefings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCuratedBriefing,
    metadata: {
      apiName: "rawIngest",
      displayName: "rawIngest",
      pluralDisplayName: "rawIngest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCuratedBriefingGeneratesLedgerEntry = defineLink({
  apiName: "curatedBriefingGeneratesLedgerEntry",
  one: {
    object: objCuratedBriefing,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "curatedBriefing",
      displayName: "curatedBriefing",
      pluralDisplayName: "curatedBriefing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCuratedBriefingBecomesPublishedBriefing = defineLink({
  apiName: "curatedBriefingBecomesPublishedBriefing",
  one: {
    object: objCuratedBriefing,
    metadata: {
      apiName: "publishedBriefings",
      displayName: "publishedBriefings",
      pluralDisplayName: "publishedBriefings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublishedBriefing,
    metadata: {
      apiName: "curatedBriefing",
      displayName: "curatedBriefing",
      pluralDisplayName: "curatedBriefing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryAuthoredBySourceRegistry = defineLink({
  apiName: "ledgerEntryAuthoredBySourceRegistry",
  one: {
    object: objSourceRegistry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "sourceRegistry",
      displayName: "sourceRegistry",
      pluralDisplayName: "sourceRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSource = defineCreateObjectAction({
  objectType: objSourceRegistry,
  apiName: "register-source",
  displayName: "Register Source",
  description: "Register a new public-sector or public-interest information source for ingestion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    sourceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestRawDocument = defineCreateObjectAction({
  objectType: objRawIngest,
  apiName: "ingest-raw-document",
  displayName: "Ingest Raw Document",
  description: "Fetch and store a raw document from a registered source, computing content hash for integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ingestDate: reqTs(),
    sourcePath: reqStr(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCurateBriefing = defineCreateObjectAction({
  objectType: objCuratedBriefing,
  apiName: "curate-briefing",
  displayName: "Curate Briefing",
  description: "Produce a faithful summary from raw ingested content with full provenance and confidence scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    briefingDate: reqTs(),
    title: reqStr(),
    summaryText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishBriefing = defineCreateObjectAction({
  objectType: objPublishedBriefing,
  apiName: "publish-briefing",
  displayName: "Publish Briefing",
  description: "Publish a curated briefing to the social platform collection com.etzhayyim.apps.kouhou.publicBriefing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationDate: reqTs(),
    collectionId: reqStr(),
    platformUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "record-ledger-entry",
  displayName: "Record Ledger Entry",
  description: "Append an immutable event record to the RAD identity journal for audit and provenance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryDate: reqTs(),
    eventType: reqStr(),
    actorDid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
