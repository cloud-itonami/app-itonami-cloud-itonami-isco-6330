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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6330 under ADR-2608130100 and ADR-0093.",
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

export const objFarmPlot = defineObject({
  apiName: "FarmPlot",
  displayName: "Farm Plot",
  pluralDisplayName: "Farm Plots",
  description: "A physical plot of land managed by the household for crop cultivation, tracked by the farm-logistics robot.",
  primaryKeyPropertyApiName: "plotId",
  titlePropertyApiName: "plotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    plotId: str(),
    plotName: str(),
    areaHectares: dbl(),
    soilType: str(),
    lastConditionCheck: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLivestockHerd = defineObject({
  apiName: "LivestockHerd",
  displayName: "Livestock Herd",
  pluralDisplayName: "Livestock Herds",
  description: "A group of animals raised by the household for consumption, with feeding and welfare records maintained by the farm-logistics robot.",
  primaryKeyPropertyApiName: "herdId",
  titlePropertyApiName: "herdId",
  implementsInterfaces: interfaceMapping,
  properties: {
    herdId: str(),
    herdType: str(),
    headCount: int(),
    lastFeedingRecord: ts(),
    welfareCheckDue: ts(),
    isQuarantined: bool(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFarmTaskRecord = defineObject({
  apiName: "FarmTaskRecord",
  displayName: "Farm Task Record",
  pluralDisplayName: "Farm Task Records",
  description: "A scheduled or logged task (planting, harvest, feeding, condition-check) managed by the farm-logistics robot under governor oversight.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskCategory: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    assignedLaborer: str(),
    isGovernorApproved: bool(),
    plotId: str(),
    herdId: str(),
    laborerId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementOrder = defineObject({
  apiName: "ProcurementOrder",
  displayName: "Procurement Order",
  pluralDisplayName: "Procurement Orders",
  description: "A coordination record for seeds, feed, or tools procurement, tracked by the farm-logistics robot.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    itemCategory: str(),
    quantity: int(),
    estimatedCost: dbl(),
    orderDate: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHouseholdLaborer = defineObject({
  apiName: "HouseholdLaborer",
  displayName: "Household Laborer",
  pluralDisplayName: "Household Laborers",
  description: "A member of the farming household who performs labor tasks, scheduled by the farm-logistics robot.",
  primaryKeyPropertyApiName: "laborerId",
  titlePropertyApiName: "laborerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    laborerId: str(),
    laborerName: str(),
    roleDescription: str(),
    availabilityHoursPerDay: dbl(),
    lastTaskDate: ts(),
    isPrimaryLaborer: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionLog = defineObject({
  apiName: "GovernorDecisionLog",
  displayName: "Governor Decision Log",
  pluralDisplayName: "Governor Decision Logs",
  description: "An immutable audit entry recording governor approvals, rejections, or escalations on farm records.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    targetRecordId: str(),
    decisionTimestamp: ts(),
    rationale: str(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlotHasTaskRecords = defineLink({
  apiName: "plotHasTaskRecords",
  one: {
    object: objFarmPlot,
    metadata: {
      apiName: "taskRecords",
      displayName: "taskRecords",
      pluralDisplayName: "taskRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmTaskRecord,
    metadata: {
      apiName: "plot",
      displayName: "plot",
      pluralDisplayName: "plot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "plotId",
});

export const linkHerdHasTaskRecords = defineLink({
  apiName: "herdHasTaskRecords",
  one: {
    object: objLivestockHerd,
    metadata: {
      apiName: "taskRecords",
      displayName: "taskRecords",
      pluralDisplayName: "taskRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmTaskRecord,
    metadata: {
      apiName: "herd",
      displayName: "herd",
      pluralDisplayName: "herd",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "herdId",
});

export const linkLaborerAssignedToTasks = defineLink({
  apiName: "laborerAssignedToTasks",
  one: {
    object: objHouseholdLaborer,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmTaskRecord,
    metadata: {
      apiName: "laborer",
      displayName: "laborer",
      pluralDisplayName: "laborer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "laborerId",
});

export const linkProcurementOrderForHerd = defineLink({
  apiName: "procurementOrderForHerd",
  one: {
    object: objProcurementOrder,
    metadata: {
      apiName: "herdOrders",
      displayName: "herdOrders",
      pluralDisplayName: "herdOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLivestockHerd,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkGovernorDecisionOnRecord = defineLink({
  apiName: "governorDecisionOnRecord",
  one: {
    object: objGovernorDecisionLog,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmTaskRecord,
    metadata: {
      apiName: "record",
      displayName: "record",
      pluralDisplayName: "record",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionLogConditionCheckIn = defineCreateObjectAction({
  objectType: objFarmPlot,
  apiName: "log-condition-check-in",
  displayName: "Log Condition Check-In",
  description: "Records a robot-performed condition-check-in on a farm plot, updating the lastConditionCheck timestamp.",
  status: "active",
  parameterConfiguration: {
    plotId: reqStr(),
    plotName: reqStr(),
    areaHectares: reqDbl(),
    soilType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFeeding = defineCreateObjectAction({
  objectType: objLivestockHerd,
  apiName: "schedule-feeding",
  displayName: "Schedule Feeding",
  description: "Creates a feeding schedule entry for a livestock herd and updates the lastFeedingRecord timestamp.",
  status: "active",
  parameterConfiguration: {
    herdId: reqStr(),
    herdType: reqStr(),
    headCount: reqInt(),
    lastFeedingRecord: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignLaborerToTask = defineCreateObjectAction({
  objectType: objFarmTaskRecord,
  apiName: "assign-laborer-to-task",
  displayName: "Assign Laborer to Task",
  description: "Assigns a household laborer to a farm task record and links the laborer to the task.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskCategory: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProcurementOrder = defineCreateObjectAction({
  objectType: objProcurementOrder,
  apiName: "record-procurement-order",
  displayName: "Record Procurement Order",
  description: "Logs a new seeds, feed, or tools procurement order for household coordination.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    itemCategory: reqStr(),
    quantity: reqInt(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionLog,
  apiName: "log-governor-decision",
  displayName: "Log Governor Decision",
  description: "Records a governor approval, rejection, or escalation decision on a farm record.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    targetRecordId: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
