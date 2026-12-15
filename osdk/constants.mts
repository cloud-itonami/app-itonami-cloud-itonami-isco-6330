export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6330" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-633-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mixedfarmisco6330" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6330" as const;
export const ONTOLOGY_DISPLAY_NAME = "Subsistence Mixed Farm Record Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for subsistence mixed crop and livestock farm record-keeping, logistics coordination, and household labor scheduling under ISCO-08 6330." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mixedfarm-isco-6330-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FarmPlot": "plotId",
  "LivestockHerd": "herdId",
  "FarmTaskRecord": "taskId",
  "ProcurementOrder": "orderId",
  "HouseholdLaborer": "laborerId",
  "GovernorDecisionLog": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "log-condition-check-in": {
    "objectType": "FarmPlot",
    "primaryKey": "plotId"
  },
  "schedule-feeding": {
    "objectType": "LivestockHerd",
    "primaryKey": "herdId"
  },
  "assign-laborer-to-task": {
    "objectType": "FarmTaskRecord",
    "primaryKey": "taskId"
  },
  "record-procurement-order": {
    "objectType": "ProcurementOrder",
    "primaryKey": "orderId"
  },
  "log-governor-decision": {
    "objectType": "GovernorDecisionLog",
    "primaryKey": "decisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
