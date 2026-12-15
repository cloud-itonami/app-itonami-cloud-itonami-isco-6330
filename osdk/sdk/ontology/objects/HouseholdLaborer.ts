import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FarmTaskRecord } from './FarmTaskRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HouseholdLaborer {
  export type PropertyKeys =
    | 'availabilityHoursPerDay'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPrimaryLaborer'
    | 'laborerId'
    | 'laborerName'
    | 'lastTaskDate'
    | 'roleDescription'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedTasks: FarmTaskRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AvailabilityHoursPerDay'
     */
    readonly availabilityHoursPerDay: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPrimaryLaborer'
     */
    readonly isPrimaryLaborer: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LaborerId'
     */
    readonly laborerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LaborerName'
     */
    readonly laborerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastTaskDate'
     */
    readonly lastTaskDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoleDescription'
     */
    readonly roleDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HouseholdLaborer, HouseholdLaborer.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HouseholdLaborer.Props = keyof HouseholdLaborer.Props,
  > = $Osdk.Instance<HouseholdLaborer, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HouseholdLaborer.Props = keyof HouseholdLaborer.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HouseholdLaborer extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HouseholdLaborer';
  primaryKeyApiName: 'laborerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HouseholdLaborer.ObjectSet;
    props: HouseholdLaborer.Props;
    linksType: HouseholdLaborer.Links;
    strictProps: HouseholdLaborer.StrictProps;
    requiredProps: 'laborerId';
    apiName: 'HouseholdLaborer';
    description: 'A member of the farming household who performs labor tasks, scheduled by the farm-logistics robot.';
    displayName: 'Household Laborer';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedTasks: $ObjectMetadata.Link<FarmTaskRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'laborerId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AvailabilityHoursPerDay'
       */
      availabilityHoursPerDay: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPrimaryLaborer'
       */
      isPrimaryLaborer: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LaborerId'
       */
      laborerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LaborerName'
       */
      laborerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastTaskDate'
       */
      lastTaskDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoleDescription'
       */
      roleDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HouseholdLaborer';
    status: 'ACTIVE';
    titleProperty: 'laborerId';
    type: 'object';
    visibility: undefined;
  };
}

export const HouseholdLaborer = {
  type: 'object',
  apiName: 'HouseholdLaborer',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'laborerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HouseholdLaborer',
  },
} satisfies HouseholdLaborer & { internalDoNotUseMetadata: { rid: string } } as HouseholdLaborer;
