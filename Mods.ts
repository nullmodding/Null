declare const Il2Cpp: any;

const NAME = "Null";
const FALL_SECONDS = 5;
const INFINITE_SELL_VALUE = 9999999;
const NULL = ptr(0);
type ThemeName = "black" | "gold" | "purple" | "white" | "red" | "orange" | "yellow" | "green" | "cyan" | "blue" | "pink" | "teal" | "midnight" | "rainbow";
type MenuStyleName = "neon" | "stealth" | "terminal" | "frost";

console.log("[Null] Mods.ts loaded; waiting for IL2CPP initialization...");

let menu: any = null;
let wlRightHandDuperTarget: any = null;
let wlTargetActionDelay = 0;
let heldItemDuplicateDelay = 0;
let handDuperDelay = 0;
let physicalLeftHand: any = null;
let physicalRightHand: any = null;
let leftHand: any = null;
let rightHand: any = null;
let gtPlayer: any = null;
let hueVal = 0;
let satVal = 0;
let scaleVal = 0;
let leftSecondary = false;
let leftTrigger = false;
let leftGrip = false;
let rightGrip = false;
let leftGrab = false;
let rightGrab = false;
let rightTrigger = false;
let previousRightSecondary = false;
let previousRightTrigger = false;
let rightSecondary = false;
let time = 0.0;
let updateHook: any = null;
let lastMenuUpdateFrame = -1;
let discMaterial: any = null;
let imguiAccentMaterial: any = null;
let pointerObject: any = null;
let pointerTransform: any = null;
let pointerMaterial: any = null;
let pointerTouching = false;
let pointerTriggerConsumed = false;
let imguiCursorRoot: any = null;
let imguiCursorTransform: any = null;
let imguiCursorMaterial: any = null;
let imguiCanvasObject: any = null;
let imguiCanvasTransform: any = null;
let imguiRayObject: any = null;
let imguiRayRenderer: any = null;
let imguiRayMaterial: any = null;
type MenuPage = "main" | "allSearch" | "enabledMods" | "player" | "movement" | "playerUnlocks" | "otherPlayers" | "checkpoints" | "settings" | "menuLayout" | "menuStyle" | "themes" | "itemIds" | "itemIdSearch" | "itemMods" | "world" | "customItem" | "getCustomItemPreviewColor" | "customItemScale" | "tpPlayers" | "whitelist" | "whitelistPlayers" | "vehicleSpawners" | "vehicleIds" | "vehicleIdSearch" | "credits" | "blueprintDraw" | "blueprintDrawItems" | "mobMods" | "mobIds" | "mobIdSearch" | "vfxMods" | "vfxIds" | "vfxIdSearch" | "projectileHands" | "lavaOreText" | "lavaOreTextInput" | "playerTracker" | "playerTrackerPlayers" | "playerTrackerSaved" | "playerTrackerDetails" | "nameTag" | "nameTagInput";
type Vec3Tuple = [number, number, number];
type QuatTuple = [number, number, number, number];
type DeferredItemSpawn = { kind: "giveaway" | "ore" | "squishy" | "goopfish"; itemId: string; position: Vec3Tuple; rotation: QuatTuple; velocity: Vec3Tuple | null; onSpawn: ((spawned: any) => void) | null; attempts?: number };
type BlueprintSavedPart = { itemId: string; localPosition: Vec3Tuple; localRotation: QuatTuple; localScale: Vec3Tuple; scaleModifier: number; colorHue: number; colorSaturation: number };
type BlueprintAssemblyPart = BlueprintSavedPart & { object: any; transform: any };
type PendingWorldTime = { hour: number; minute: number; phase: number; attempts: number; nextAttemptAt: number; lightingApplied: boolean };
type BlueprintMergeState = {
    rootPiece: { object: any; position: any; rotation: any; itemId: string; settleUntil: number };
    root: any;
    rootGbo: any;
    rootTransform: any;
    nativeRootApiItem: any;
    pieces: Array<{ object: any; position: any; rotation: any; itemId: string; settleUntil: number }>;
    index: number;
    assemblyParts: BlueprintAssemblyPart[];
    prepareAt: number;
    prepared: boolean;
    finalizeAt: number;
    serializeAttempts: number;
    anchorRetryAt: number;
    anchorRetryCount: number;
    anchorConfirmAttempts: number;
};
type PendingBlueprintGoopLoad = {
    root: any;
    rootTransform: any;
    inventionApi: any;
    originalPieces: Array<{ object: any; position: any; rotation: any; itemId: string; settleUntil: number }>;
    savedParts: BlueprintSavedPart[];
    startedAt: number;
    deadlineAt: number;
    nextCheckAt: number;
    confirmedAt: number;
};
type VhsTarget = { key: string; itemId: string; label: string; object: any; transform: any };
type VoidTarget = {
    player: any;
    until: number;
    position: Vec3Tuple;
    colliders: any[];
    bodies: any[];
    nextNetworkAt: number;
    nextPhysicsRefreshAt: number;
};
type SavedPlayerIdentity = { id: string; name: string; photonId?: string; presenceIds?: string[]; lastRoom?: string; lastRoomCode?: string; lastRoomKey?: string; lastKnownRoomCode?: string; lastKnownRoomKey?: string; lastSeenAt?: number; lastCheckedAt?: number; roomStatus?: string };
type QueuedPlayerDrop = { player: any; nextAttemptAt: number; expiresAt: number; attempts: number };
type BlueprintAssembly = {
    rootItemId: string;
    root: any;
    rootTransform: any;
    nativeApiItem: any;
    rootPosition: Vec3Tuple;
    rootRotation: QuatTuple;
    rootLocalScale: Vec3Tuple;
    parts: BlueprintAssemblyPart[];
    savedParts: BlueprintSavedPart[];
    restoreAfter: number;
    restoreIndex: number;
    restoreAttempts: number;
    restoreInProgress: boolean;
    nativeRestorePending?: boolean;
    lobbyKey: string;
    scaleModifier: number;
    colorHue: number;
    colorSaturation: number;
    heldHand: number;
    restoreToHand: boolean;
    autoRestore: boolean;
    remoteHeld: boolean;
    handRestoreUntil: number;
    handRestoreRetryAt: number;
    presenceCheckAt?: number;
    integrityCheckAt: number;
};
let page: MenuPage = "main";
let theme: ThemeName = "cyan";
let menuStyle: MenuStyleName = "terminal";
let imguiModeEnabled = false;
let menuScaleIndex = 5;
let menuAnimationsEnabled = true;
let menuAccentTrimEnabled = true;
let menuPerformanceMode = true;
let menuVisualRefreshAt = 0;
let themePage = 0;
let settingsPage = 0;
let playerPage = 0;
let movementPage = 0;
let otherPlayersPage = 0;
let tpPlayersPage = 0;
let playerTrackerPlayersPage = 0;
let playerTrackerSavedPage = 0;
let projectileHandsPage = 0;
let checkpointPage = 0;
let itemIdPage = 0;
let mobIdPage = 0;
let vfxIdPage = 0;
let vehicleIdPage = 0;
let spawnItemsDelay = 0;
let itemModsPage = 0;
let worldPage = 0;
let selectedItemId = "item_ac_cola";
let itemIdSearchQuery = "";
let selectedMobId = 1;
let mobIdSearchQuery = "";
let selectedVfxId = 174;
let vfxIdSearchQuery = "";
let selectedVehicleId = 0;
let vehicleIdSearchQuery = "";
let allSearchQuery = "";
let allSearchPage = 0;
let textKeyboardUppercase = false;
let mainPage = 0;
let enabledModsPage = 0;
let lavaOreTextValue = "Null";
let customNameTagValue = "";
let customNameTagEnabled = false;
let originalNameTagValue = "";
let selectedTrackerPlayerId = "";
let selectedTrackerPlayerName = "Player";
let trackerDetailsFromSaved = false;
let savedPlayerIds = new Map<string, SavedPlayerIdentity>();
let trackerPlayerPrefsClass: any = null;
let trackerSavedIdsLoaded = false;
let trackerSavedIdsDirty = false;
let trackerSavedIdsSaveAt = 0;
const TRACKER_SAVED_IDS_PREF_KEY = "Null.PlayerTracker.SavedIds.v2";
let playerTrackerRoomRefreshAt = 0;
let cachedTrackerJoinRoomCandidates: any[] | null = null;
let cachedTrackerPresenceCandidates: any[] | null = null;
let trackerPresenceOwnersCache: any[] = [];
let trackerPresenceOwnersCacheAt = 0;
let trackerRemotePresenceOwnersCache: any[] = [];
let trackerRemotePresenceSourcesCache: any[] = [];
let trackerRemotePresenceSourcesCacheAt = 0;
let trackerRemotePresenceDiscoveryIndex = 0;
let trackerRemotePresenceDiscoveryAt = 0;
let trackerCollectionLookupMethodCache = new Map<string, string[]>();
const TRACKER_REMOTE_PRESENCE_DISCOVERY_CLASSES = [
    "AnimalCompany.FriendsManager",
    "AnimalCompany.FriendsState",
    "AnimalCompany.UserPresenceState",
    "AnimalCompany.NetworkSessionManager",
    "AnimalCompany.NetSessionPrivateRoomManager",
    "AnimalCompany.PrivateRoomState",
    "AnimalCompany.FriendsBoardMediator",
    "AnimalCompany.DevMenuServerTabView",
    "AnimalCompany.ModerationMenuMediator",
];
let trackerRemoteRoomCache = new Map<string, { code: string; checkedAt: number }>();
let trackerUiPlayersCache: any[] = [];
let trackerUiNames = new Map<string, string>();
let trackerUiIds = new Map<string, string>();
let trackerUiNetworkIds = new Map<string, string>();
let trackerUiIdentityIds = new Map<string, string[]>();
let trackerUiPlayerKeyCache: Array<{ player: any; key: string }> = [];
let trackerUiRefreshAt = 0;
let trackerBackendIdsByHandle = new Map<string, string>();
let trackerPhotonIdsByHandle = new Map<string, string>();
let trackerCurrentCodeCache = "";
let trackerCurrentCodeCacheAt = 0;
let pendingTrackerRemoteLookupId = "";
let pendingTrackerRemoteLookupAt = 0;
let pendingTrackerRemoteLookupForce = false;
const trackerRemoteDeepRefreshAt = new Map<string, number>();
let playerTrackerRemoteRefreshCursor = 0;
let trackerRemoteUiDirty = false;
let trackerFriendsManagerClass: any = null;
let trackerFriendsSocketCache: any = null;
let trackerFriendsSocketCacheAt = 0;
let trackerPresenceTask: any = null;
let trackerPresenceTaskTargetId = "";
let trackerPresenceTaskSavedId = "";
let trackerPresenceTaskStartedAt = 0;
let trackerPresenceTaskPollAt = 0;
let trackerPresenceCommand: any = null;
let trackerPresenceCommandTargetId = "";
let trackerPresenceCommandSavedId = "";
let trackerPresenceCommandStartedAt = 0;
let trackerPresenceCommandPollAt = 0;
let trackerPhotonSideClient: any = null;
let trackerPhotonSideCommunicator: any = null;
let trackerPhotonSideCallbackListener: any = null;
let trackerPhotonSideFindOptions: any = null;
let trackerPhotonSideSignature = "";
let trackerPhotonSideRequestSavedId = "";
let trackerPhotonSideRequestedIds: string[] = [];
let trackerPhotonSideForceLookup = false;
let trackerPhotonSideLastConnectAt = 0;
let trackerPhotonSideConnectStartedAt = 0;
let trackerPhotonSideLastLookupAt = 0;
let trackerPhotonSideLastServiceAt = 0;
let trackerPhotonSideLastState = -1;
let trackerPhotonSideLastStatusAt = 0;
const trackerPresenceRequestAt = new Map<string, number>();
const TRACKER_PRESENCE_REQUEST_COOLDOWN_MS = 8000;
let pendingTrackerJoinRoomCode = "";
let pendingTrackerJoinRoomAt = 0;
let pendingTrackerJoinTargetId = "";
let pendingTrackerJoinTargetDeadlineAt = 0;
let pendingTrackerJoinTargetLookupAt = 0;
let vhsPage = 0;
let vhsTargets: VhsTarget[] = [];
let vhsRefreshAt = 0;
let pendingVhsTeleportItemId = "";
let pendingVhsTeleportUntil = 0;
let pendingVhsTeleportCheckAt = 0;
let pendingVhsTransitionRetryAt = 0;
let pendingVhsTeleportScanned = false;
let vhsImmediateTransitionSucceeded = false;
let cachedVhsSlotManager: any = null;
let pendingMomBossTeleportUntil = 0;
let pendingMomBossTeleportCheckAt = 0;
let vehicleSpawnerPage = 0;
let whitelistPage = 0;
let whitelistPlayersPage = 0;
let whitelistedPlayerKeys = new Set<string>();
let selectedWhitelistPlayerKey = "";
let selectedWhitelistPlayerName = "No player";
let whitelistInvincibleEnabled = false;
let whitelistSpeedBoostEnabled = false;
let whitelistRainbowEnabled = false;
let whitelistOrbitEnabled = false;
let whitelistModDelay = 0;
let customItemPage = 0;
let customItemId = "item_ac_cola";
let customItemHue = 0;
let customItemDisplayHue = 0;
let customItemPreviewMaterial: any = null;
let customItemPreviewMaterials: any[] = [];
let customItemScale = 1;
let customItemScalePage = 0;
let blueprintDrawEnabled = false;
let blueprintDrawDelay = 0;
let blueprintDrawItemId = "item_quest_key_graveyard";
let blueprintDrawItemPage = 0;
let blueprintDrawPieces: Array<{ object: any; position: any; rotation: any; itemId: string; settleUntil: number }> = [];
let blueprintMergeState: BlueprintMergeState | null = null;
let pendingBlueprintGoopLoad: PendingBlueprintGoopLoad | null = null;
let blueprintDrawFreezeIndex = 0;
let blueprintDrawFreezeDelay = 0;
let blueprintHandCleanupDelay = 0;
let blueprintLegacyHandCleanupPending = true;
let blueprintFinalRoot: any = null;
let blueprintFinalRefreshAt = 0;
let quickWorldTextObject: any = null;
let quickWorldTextLabel = "";
let spawnedOreTextObjects: any[] = [];
let blueprintPendingPartSetup: Array<{ object: any; rootGbo: any }> = [];
let blueprintPartSetupAt = 0;
let blueprintAssemblies: BlueprintAssembly[] = [];
let blueprintLobbyKey = "";
let blueprintLobbyStableSince = 0;
let blueprintRestoreStepAt = 0;
let blueprintAssemblySyncAt = 0;
let activeBlueprintRestore: BlueprintAssembly | null = null;
let buttons: Array<{ object: any; transform: any; labelTransform: any; labelScale: number; material: any; x: number; y: number; z: number; width: number; action: () => void }> = [];
let pageAnimationStartedAt = 0;
let menuSpawnAnimationStartedAt = 0;
let pageTransition: { startedAt: number; action: () => void; swapped: boolean } | null = null;
let buttonPressAnimation: { transform: any; labelTransform: any; labelScale: number; x: number; width: number; y: number; z: number; action: () => void; startedAt: number } | null = null;
let menuActionDepth = 0;
let pendingMenuRebuildAt = 0;
let lastMenuRebuildAt = 0;
const MENU_BUILD_BATCH_SIZE = 2;
const MENU_BUILD_TIME_BUDGET_MS = 3;
let menuBuildGeneration = 0;
let menuBuildDeferring = false;
let menuBuildQueue: Array<() => void> = [];
let teleportGunEnabled = false;
let platformsEnabled = false;
let spawnItemsEnabled = false;
let spawnItemGunEnabled = false;
let spawnRainbowItemsGunEnabled = false;
let spawnRandomItemGunEnabled = false;
let spawnColoredRandomItemGunEnabled = false;
let vehicleSpawnGunEnabled = false;
let mobSpawnGunEnabled = false;
let vfxGunEnabled = false;
let playerDropItemGunEnabled = false;
let saveIdGunEnabled = false;
let deleteItemGunEnabled = false;
let boulderGunEnabled = false;
let meteorShowerEnabled = false;
let meteorShowerDelay = 0;
let meteorShowerBurstRemaining = 0;
let meteorShowerNextMeteorAt = 0;
let pendingWorldTime: PendingWorldTime | null = null;
let blueprintNetworkSpawnDelegates: any[] = [];
let fullBrightEnabled = false;
let fullBrightRefreshAt = 0;
let fullBrightStateCaptured = false;
let fullBrightOriginalAmbientLight: any = null;
let fullBrightOriginalReflectionIntensity = 1;
let fullBrightOriginalFogDensity = 0;
let fullBrightOriginalSun: any = null;
let fullBrightOriginalSunIntensity = 1;
let cachedGiantRockPrefabName = "";
let giantRockPrefabSearchAt = 0;
let cachedFireBoulderPrefabDescription = "";
let cachedFireBoulderAssetGuid: any = null;
let cachedFireBoulderPrefabIndex = -1;
let fireBoulderPrefabSearchAt = 0;
let fireBoulderSpawnByIdMethod: any = null;
let fireBoulderSpawnByGuidMethod: any = null;
let infNutsEnabled = false;
let infiniteRevolverAmmoEnabled = false;
let autoCockEnabled = false;
let flyEnabled = false;
let noGravityEnabled = false;
let wasNoGravityEnabled = false;
let kickRpcProtectionEnabled = true;
let invincibleEnabled = false;
let rightHandMenuEnabled = false;
let developerModeEnabled = false;
let kidnapGunEnabled = false;
let kidnapAllEnabled = false;
let kickGunEnabled = false;
let kickAllEnabled = false;
let killGunEnabled = false;
let killAllEnabled = false;
let kickOnTouchEnabled = false;
let killOnTouchEnabled = false;
let flingOnTouchEnabled = false;
let touchModerationDelay = 0;
let touchModerationTargets = new Map<string, number>();
let touchFlingTargets = new Map<string, number>();
let touchContactRefreshAt = 0;
let touchContactPlayers: any[] = [];
let touchContactVisibleIds = new Set<string>();
let orbitPlayersEnabled = false;
let voidGunEnabled = false;
let flingGunEnabled = false;
let pushEveryoneGunEnabled = false;
let reviveGunEnabled = false;
let goopfishBlindGunEnabled = false;
let stinkyGunEnabled = false;
let killAllMobsQueue: any[] = [];
let stashDupeEnabled = false;
let stashEjectAmount = 2;
let stashEjectAmountIndex = 0;
const STASH_EJECT_AMOUNTS = [1, 2, 5, 10, 20, 30, 50, 100];
let stashEjectHook: any = null;
let stashDupeHookInstalled = false;
let stashEjectQueue: Array<{
    instance: any;
    item: any;
    remaining: number;
    itemId?: string;
    position?: Vec3Tuple;
    rotation?: QuatTuple;
    clone?: boolean;
}> = [];
let pendingLobbyItemDeleteQueue: any[] = [];
let noGravityItemQueue: any[] = [];
let pendingItemsToHandQueue: any[] = [];
let itemsToHandQueueIndex = 0;
let itemsToHandQueueAttempts = new Map<string, number>();
let lobbyItemActionLogAt = 0;
let rpgHandsEnabled = false;
let eggHandsEnabled = false;
let spearHandsEnabled = false;
let roboDogHandsEnabled = false;
let waterHandsEnabled = false;
let projectileFireSpeed = 5;
let projectileFireSpeedIndex = 4;
const PROJECTILE_FIRE_SPEEDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25];
let spawnItemsUiEnabled = false;
let kidnapTargets: any[] = [];
let kidnapGunDelay = 0;
let kidnapMoveDelay = 0;
let kickGunDelay = 0;
let kickAllDelay = 0;
let killGunDelay = 0;
let killAllDelay = 0;
let giveAllNutsDelay = 0;
let giveAllNutsSellAt = 0;
let giveAllNutsMachine: any = null;
let giveAllNutsMachineRefreshAt = 0;
let giveAllNutsCycleActive = false;
let giveAllNutsCards: any[] = [];
let giveAllNutsCardsRemaining = 0;
let giveAllNutsNextSpawnAt = 0;
let giveAllNutsSellUntil = 0;
let giveAllNutsNextSellAt = 0;
let giveAllNutsSellCursor = 0;
let fistFlyVelocity: [number, number, number] = [0, 0, 0];
let wasFlyEnabled = false;
let rpgNetworkSpawnOverload: any = null;
let cachedNetworkRunner: any = null;
let cachedMobSpawnMethods: any[] = [];
let cachedRemoteTeleportMethods: any[] = [];
let cachedVfxMethods: Array<{ owner: any; method: any }> = [];
let mobSpawnSideEffects: any[] = [];
let mobSpawnProtectionDelay = 0;
let networkServerOverrideUntil = 0;
let mobSpawnHooksInstalled = false;
let mobIsServerGetterHook: any = null;
let mobSpawnHookedMethods: any[] = [];
let mobSpawnPatchedFields: Array<{ field: any; original: any }> = [];
let mobSpawnSupportReleaseAt = 0;
let mobBeforeSpawnDelegate: any = null;
let mobSpawnDelegates: any[] = [];
let kickRpcProtectionInstalled = false;
let rpcProtectionHookedMethods: any[] = [];
let rpcProtectionTeleportBypassUntil = 0;
let rpcProtectionOutboundBypassUntil = 0;
let rpcProtectionLastGoodPosition: Vec3Tuple | null = null;
let rpcProtectionLastPositionAt = 0;
let rpcProtectionPortalBypassUntil = 0;
let rpcProtectionPortalScanAt = 0;
let rpcProtectionNextPositionCheckAt = 0;
let rpcProtectionWindowStartedAt = 0;
let rpcProtectionWindowCalls = 0;
let rpcProtectionBlockedCalls = 0;
let revolverAmmoGetterHook: any = null;
let revolverHammerGetterHook: any = null;
let RevolverClass: any = null;
let revolverHooksInstalled = false;
let revolverModsDelay = 0;
let invincibleEnforceDelay = 0;
let oreTextSpawnDelay = 0;
let oreFreezeDelay = 0;
let vehicleSpawnGunDelay = 0;
let mobSpawnGunDelay = 0;
let mobSpawnInFlightUntil = 0;
let recentMobSpawnTimes: number[] = [];
let vfxGunDelay = 0;
let boulderGunDelay = 0;
let projectileHandsDelay = 0;
let playerDropItemGunDelay = 0;
let queuedPlayerDrops: QueuedPlayerDrop[] = [];
let saveIdGunDelay = 0;
let deleteItemGunDelay = 0;
let voidGunDelay = 0;
let flingGunDelay = 0;
let pushEveryoneGunDelay = 0;
let reviveGunDelay = 0;
let goopfishBlindGunDelay = 0;
let squishySpawnDelay = 0;
let noGravityNextApplyAt = 0;
let noGravityStateActionAt = 0;
let noGravityPlayerHandle = "";
let noGravityBodies: any[] = [];
let stinkyGunDelay = 0;
let randomItemGunDelay = 0;
let coloredRandomItemGunDelay = 0;
let cachedMissingPlayerShader: any = null;
let missingPlayerShaderSearched = false;
let forcedProjectiles: Array<{ object: any; velocity: Vec3Tuple; until: number; useGravity?: boolean; colliders?: any[]; collisionsEnableAt?: number }> = [];
let forcedProjectilesDelay = 0;
let enabledModsHudEnabled = true;
let enabledModsHudRoot: any = null;
let enabledModsHudText: any = null;
let enabledModsHudRefreshAt = 0;
let enabledModsHudSignature = "";
let hudFpsCounterEnabled = false;
let hudPositionEnabled = false;
let hudSmoothedFps = 0;
let modDescriptionNotificationsEnabled = true;
let modDescriptionHudRoot: any = null;
let modDescriptionHudText: any = null;
let modDescriptionHudRefreshAt = 0;
let modDescriptionHudExpiresAt = 0;
let modDescriptionHudSignature = "";
type ModDescriptionToast = {
    label: string;
    description: string;
    createdAt: number;
    expiresAt: number;
    panel: any;
    text: any;
    bar: any;
};
let modDescriptionToasts: ModDescriptionToast[] = [];
let deferredItemSpawns: DeferredItemSpawn[] = [];
let deferredItemSpawnAt = 0;
let deferredItemSpawnLobbyKey = "";
let projectileRoundRobinIndex = 0;
let reviveEnforceDelay = 0;
let reviveTargets: Array<{ player: any; until: number; position?: Vec3Tuple }> = [];
let voidEnforceDelay = 0;
let voidTargets: VoidTarget[] = [];
let developerModeEnforceDelay = 0;
let developerModeHooksInstalled = false;
let developerUserGetterHook: any = null;
let developerMapGetterHook: any = null;
let orbitPlayersDelay = 0;
let rainbowItemIndex = 0;
let rainbowGunHue = -127;
let shopCooldownScanDelay = 0;
let shopCooldownTargets: Array<{ klass: any; fields: any[]; instances: any[] }> = [];
let shopCooldownTargetIndex = 0;
let shopCooldownTargetsDiscovered = false;
let shopNoCooldownEnabled = false;
let shopCooldownHookedMethods: any[] = [];
let gameplayHiddenHook: any = null;
let networkPrefabCache = new Map<string, any>();
let localPrefabSourceCache = new Map<string, any>();
let localPrefabSearchAt = 0;
let cachedInstantiateAtPoseMethod: any = null;
let vehicleSpawnDelay = 0;
let customColorEnabled = false;
let customHueEnabled = false;
let customScaleEnabled = false;
let handDuperEnabled = false;
let aimMarker: any = null;
let aimMarkerTransform: any = null;
let aimMarkerMaterial: any = null;
let aimLineObject: any = null;
let aimLineRenderer: any = null;
let aimLineMaterial: any = null;
let gunRenderFrame = -1;
let gunRenderData: any = null;
let leftPlatform: any = null;
let rightPlatform: any = null;
let lastTickErrorAt = 0;
let lastControllerInputErrorAt = 0;
let checkpoints: Array<{ name: string; position: [number, number, number]; marker: any; materials: any[]; createdAt: number }> = [];
let snapTeleportUntil = 0;
let snapTeleportTarget: [number, number, number] | null = null;
let snapTeleportApplyAt = 0;
let snapDisabledColliders: Array<{ collider: any; wasEnabled: boolean }> = [];

const isObjectAlive = (value: any): boolean => {
    try { return !!value && !value.isNull?.(); }
    catch (_) { return false; }
};

Il2Cpp.perform(async () => {
    console.log("[Null] IL2CPP initialized; resolving game assembly...");


    const gameAssembly = await waitForAnyAssembly(["AnimalCompany", "Assembly-CSharp"], 15_000);
    console.log(`[Null] Using game assembly '${gameAssembly.name}'`);

    const game = gameAssembly.image;
    const core = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image;
    const physics = Il2Cpp.domain.assembly("UnityEngine.PhysicsModule").image;
    const xr = Il2Cpp.domain.assembly("UnityEngine.XRModule").image;
    const textRendering = Il2Cpp.domain.assembly("UnityEngine.TextRenderingModule").image;

    const images = {
        "AnimalCompany":                    Il2Cpp.domain.assembly("AnimalCompany").image,
        "UnityEngine.CoreModule":           Il2Cpp.domain.assembly("UnityEngine.CoreModule").image,
        "UnityEngine.PhysicsModule":        Il2Cpp.domain.assembly("UnityEngine.PhysicsModule").image,
        "UnityEngine.UIModule":             Il2Cpp.domain.assembly("UnityEngine.UIModule").image,
        "UnityEngine.UI":                   Il2Cpp.domain.assembly("UnityEngine.UI").image,
        "UnityEngine.TextRenderingModule":  Il2Cpp.domain.assembly("UnityEngine.TextRenderingModule").image,
        "PhotonFusionNetworking":           Il2Cpp.domain.assembly("Fusion.Runtime").image,
        "PhotonFusionNetworkingRealtime":   Il2Cpp.domain.assembly("Fusion.Realtime").image,
        "Unity.TextMeshPro":                Il2Cpp.domain.assembly("Unity.TextMeshPro").image,
        "UnityEngine.XRModule":             Il2Cpp.domain.assembly("UnityEngine.XRModule").image,
        "UnityEngine.AudioModule":          Il2Cpp.domain.assembly("UnityEngine.AudioModule").image,
        "Oculus.Platform":                  Il2Cpp.domain.assembly("Oculus.Platform").image,
    };

    const AssemblyCSharp = images["AnimalCompany"];
    let ParticleManagerClass: any = null;
    let VFXManagerClass: any = null;
    try { ParticleManagerClass = AssemblyCSharp.class("AnimalCompany.ParticleManager"); } catch (_) {}
    try { VFXManagerClass = AssemblyCSharp.class("AnimalCompany.VFXManager"); } catch (_) {}

    const GorillaLocomotion = game.class("AnimalCompany.GorillaLocomotion");
    const PlayerController = game.class("AnimalCompany.PlayerController");
    const NetPlayer = game.class("AnimalCompany.NetPlayer");
    let NetworkManager: any = null;
    try { NetworkManager = game.class("AnimalCompany.NetworkManager"); } catch (_) {}
    const GameObject = core.class("UnityEngine.GameObject");
    const ObjectClass = core.class("UnityEngine.Object");
    const Resources = core.class("UnityEngine.Resources");
    const Camera = core.class("UnityEngine.Camera");
    const Renderer = core.class("UnityEngine.Renderer");
    const Component = core.class("UnityEngine.Component");
    let RectTransform: any = null;
    let Texture2D: any = null;
    let SystemType: any = null;
    try { RectTransform = core.class("UnityEngine.RectTransform"); } catch (_) {}
    try { Texture2D = core.class("UnityEngine.Texture2D"); } catch (_) {}
    try { SystemType = Il2Cpp.corlib.class("System.Type"); } catch (_) {}
    const UIModule = images["UnityEngine.UIModule"];
    const UnityUI = images["UnityEngine.UI"];
    let Canvas: any = null;
    let RawImage: any = null;
    let Image: any = null;
    try { Canvas = UIModule.class("UnityEngine.Canvas"); } catch (_) {}
    try { Canvas = Canvas ?? core.class("UnityEngine.Canvas"); } catch (_) {}
    try { RawImage = UnityUI.class("UnityEngine.UI.RawImage"); } catch (_) {}
    try { Image = UnityUI.class("UnityEngine.UI.Image"); } catch (_) {}
    let LineRenderer: any = null;
    try { LineRenderer = core.class("UnityEngine.LineRenderer"); } catch (_) {}
    const Shader = core.class("UnityEngine.Shader");
    let RenderSettings: any = null;
    try { RenderSettings = core.class("UnityEngine.RenderSettings"); } catch (_) {}
    const Quaternion = core.class("UnityEngine.Quaternion");
    const Vector3 = core.class("UnityEngine.Vector3");
    const Rigidbody = physics.class("UnityEngine.Rigidbody");
    const Collider = physics.class("UnityEngine.Collider");
    const Physics = physics.class("UnityEngine.Physics");
    try { trackerPlayerPrefsClass = core.class("UnityEngine.PlayerPrefs"); } catch (_) { trackerPlayerPrefsClass = null; }
    const InputDevices = xr.class("UnityEngine.XR.InputDevices");
    const CommonUsages = xr.class("UnityEngine.XR.CommonUsages");
    const GBOClass = AssemblyCSharp.class("AnimalCompany.GrabbableObject");
    const GBORootClass = AssemblyCSharp.class("AnimalCompany.GrabbableObjectRoot");
    const UnityEngineCore = images["UnityEngine.CoreModule"];
    let GlueClass: any = null;
    let StickyObjectClass: any = null;
    let StickyAnchorClass: any = null;
    let ApiUserLoadoutItemClass: any = null;
    let ApiUserLoadoutStuckChildClass: any = null;
    let GrabbableItemStateClass: any = null;
    try { GlueClass = AssemblyCSharp.class("AnimalCompany.Glue"); } catch (_) {}
    try { StickyObjectClass = AssemblyCSharp.class("AnimalCompany.StickyObject"); } catch (_) {}
    try { StickyAnchorClass = AssemblyCSharp.class("AnimalCompany.StickyAnchor"); } catch (_) {}
    try { ApiUserLoadoutItemClass = AssemblyCSharp.class("AnimalCompany.API.ApiUserLoadoutItem"); } catch (_) {}
    try { ApiUserLoadoutStuckChildClass = AssemblyCSharp.class("AnimalCompany.API.ApiUserLoadoutStuckChild"); } catch (_) {}
    try { GrabbableItemStateClass = AssemblyCSharp.class("AnimalCompany.GrabbableItemState"); } catch (_) {}
    const identityQuaternion = Quaternion.field("identityQuaternion").value;
    const GBIClass = AssemblyCSharp.class("AnimalCompany.GrabbableItem");
    const BackpackItemClass  = AssemblyCSharp.class("AnimalCompany.BackpackItem");

    let TextMesh: any = null;
    let TextMeshPro3D: any = null;
    let TextMeshProUGUI: any = null;
    try {
        TextMeshPro3D = Il2Cpp.domain.assembly("Unity.TextMeshPro").image.class("TMPro.TextMeshPro");
    } catch (_) {}
    try {
        TextMeshProUGUI = Il2Cpp.domain.assembly("Unity.TextMeshPro").image.class("TMPro.TextMeshProUGUI");
    } catch (_) {}
    try { TextMesh = textRendering.class("UnityEngine.TextMesh"); } catch (_) {}

    const inputBool = Il2Cpp.alloc(1);
    const identity = Quaternion.field("identityQuaternion").value;
    const menuRotation = Quaternion.method("Euler").invoke(0, 0, 90);


    const textRotation = Quaternion.method("Euler").invoke(0, 90, 0);

    const menuUprightRotation = Quaternion.method("Euler").invoke(90, 0, 0);
    const rightHandMenuRotation = Quaternion.method("Euler").invoke(0, 180, 0);
    const flatUiDiscRotation = Quaternion.method("Euler").invoke(0, 0, 90);
    const MENU_SCALE_VALUES = [0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0];
    const MENU_PANEL_X = 0.07;
    const MENU_BUTTON_X = 0.087;
    const unlitShader = findShader(Shader);
    let raycastAllMethod: any = null;

    const themeColors: Record<string, [number, number, number, number]> = {
        black: [0.015, 0.015, 0.02, 1],
        gold: [0.83, 0.58, 0.08, 1],
        purple: [0.25, 0.055, 0.42, 1],
        white: [0.92, 0.92, 0.95, 1],
        red: [0.72, 0.035, 0.045, 1],
        orange: [0.95, 0.26, 0.025, 1],
        yellow: [0.95, 0.76, 0.035, 1],
        green: [0.035, 0.58, 0.16, 1],
        cyan: [0.02, 0.7, 0.82, 1],
        blue: [0.035, 0.2, 0.82, 1],
        pink: [0.92, 0.12, 0.52, 1],
        teal: [0.02, 0.42, 0.4, 1],
        midnight: [0.018, 0.025, 0.11, 1],
        rainbow: [1, 0, 0, 1],
    };

    const themeOptions: Array<[ThemeName, string]> = [
        ["black", "Black"], ["white", "White"], ["gold", "Gold"], ["purple", "Purple"],
        ["red", "Red"], ["orange", "Orange"], ["yellow", "Yellow"], ["green", "Green"],
        ["cyan", "Cyan"], ["blue", "Blue"], ["pink", "Pink"], ["teal", "Teal"],
        ["midnight", "Midnight"], ["rainbow", "Rainbow"],
    ];

    const menuStyleOptions: Array<[MenuStyleName, string]> = [
        ["neon", "Neon Grid"],
        ["stealth", "Stealth Black"],
        ["terminal", "Terminal"],
        ["frost", "Frost Glass"],
    ];

    const VHS_ITEM_IDS = new Set(`item_quest_vhs
item_quest_vhs_asteroids
item_quest_vhs_backlots
item_quest_vhs_basement
item_quest_vhs_cave
item_quest_vhs_circus_day
item_quest_vhs_circus_ext
item_quest_vhs_circus_fac
item_quest_vhs_circus
item_quest_vhs_circus_boss
item_quest_vhs_dam_facility
item_quest_vhs_dam_servers
item_quest_vhs_dark_forest
item_quest_vhs_derelictvessel
item_quest_vhs_eden
item_quest_vhs_forest
item_quest_vhs_foundation
item_quest_vhs_graveyard
item_quest_vhs_haunted_house
item_quest_vhs_hell
item_quest_vhs_lab
item_quest_vhs_lake
item_quest_vhs_lobby
item_quest_vhs_megalodon
item_quest_vhs_megalodon_lake
item_quest_vhs_mines
item_quest_vhs_moon
item_quest_vhs_moon_horror_rocket
item_quest_vhs_mountain
item_quest_vhs_mountainbot
item_quest_vhs_mountainshack
item_quest_vhs_mountainvault
item_quest_vhs_obsidianhalls
item_quest_vhs_odd_core
item_quest_vhs_office
item_quest_vhs_office_basement
item_quest_vhs_powerplant_microwave
item_quest_vhs_powerplant_reactorcore
item_quest_vhs_powerplant_security
item_quest_vhs_powerplant_supportfacility
item_quest_vhs_sandbox
item_quest_vhs_sewers
item_quest_vhs_vhs-core
item_quest_vhs_wormhole`.split("\n").map((id) => id.trim().toLowerCase()).filter((id) => id.length > 0));

    const itemIDs = "item_ac_cola\nitem_alienblaster\nitem_alphablade\nitem_anti_gravity_grenade\nitem_apescalibur\nitem_arena_pistol\nitem_arena_shotgun\nitem_arrow\nitem_arrow_bomb\nitem_arrow_heart\nitem_arrow_lightbulb\nitem_arrow_teleport\nitem_axe\nitem_backpack\nitem_backpack_black\nitem_backpack_gold\nitem_backpack_green\nitem_backpack_large_base\nitem_backpack_large_basketball\nitem_backpack_large_clover\nitem_backpack_pink\nitem_backpack_realistic\nitem_backpack_small_base\nitem_backpack_space\nitem_backpack_white\nitem_backpack_with_flashlight\nitem_bait_beetle\nitem_bait_fly\nitem_bait_glowworm\nitem_bait_magmar_ball\nitem_bait_mouse_trap\nitem_bait_sardine\nitem_bait_shell\nitem_bait_starfish\nitem_bait_wallet\nitem_balloon\nitem_balloon_heart\nitem_balloon_smiley\nitem_bamboo_fishing_rod\nitem_banana\nitem_banana_chips\nitem_baseball_bat\nitem_basic_fishing_rod\nitem_beans\nitem_big_cup\nitem_bighead_larva\nitem_bloodlust_vial\nitem_boombox\nitem_boombox_fishing\nitem_boombox_neon\nitem_boomerang\nitem_box_fan\nitem_brain_chunk\nitem_broccoli_grenade\nitem_broccoli_shrink_grenade\nitem_broom\nitem_broom_halloween\nitem_bubble_gun\nitem_burrito\nitem_butcherpipe\nitem_butcherspear\nitem_butchersword\nitem_calculator\nitem_cardboard_box\nitem_cardboard_dragon_body\nitem_cardboard_dragon_head\nitem_ceo_plaque\nitem_chakra\nitem_clapper\nitem_cluster_grenade\nitem_coconut_shell\nitem_cola\nitem_cola_large\nitem_company_ration\nitem_company_ration_heal\nitem_cracker\nitem_crate\nitem_crossbow\nitem_crossbow_heart\nitem_crowbar\nitem_crowbar_gold\nitem_cubetrident\nitem_cutie_dead\nitem_d20\nitem_demon_sword\nitem_disc\nitem_disposable_camera\nitem_dragons_claw\nitem_drill\nitem_drill_neon\nitem_dynamite\nitem_dynamite_cube\nitem_egg\nitem_electrical_tape\nitem_eraser\nitem_film_reel\nitem_finger_board\nitem_fish_boomfish\nitem_fish_boot\nitem_fish_bottled_message\nitem_fish_carp\nitem_fish_chewna\nitem_fish_clam_hookshot\nitem_fish_crappie\nitem_fish_crispie\nitem_fish_diamond_jade_koi\nitem_fish_dollar_bill\nitem_fish_dragonfish\nitem_fish_fishsword\nitem_fish_gold_fish\nitem_fish_hydracarp\nitem_fish_kissy\nitem_fish_license_plate\nitem_fish_magma_carp\nitem_fish_nebula_fish\nitem_fish_nutfish\nitem_fish_rainbow_trout\nitem_fish_rotten_fish\nitem_fish_salmon\nitem_fish_salmonster\nitem_fish_scaldfish\nitem_fish_seamine\nitem_fish_shellfish_shield\nitem_fish_spicy_salmon\nitem_fish_tuna\nitem_fish_yellowcake\nitem_fishing_terminal_bait_button\nitem_flamethrower\nitem_flamethrower_skull\nitem_flamethrower_skull_ruby\nitem_flaregun\nitem_flashbang\nitem_flashlight\nitem_flashlight_mega\nitem_flashlight_red\nitem_flipflop_realistic\nitem_floppy3\nitem_floppy5\nitem_football\nitem_friend_launcher\nitem_frying_pan\nitem_gameboy\nitem_glowstick\nitem_goldbar\nitem_goldcoin\nitem_goop\nitem_goopfish\nitem_great_sword\nitem_grenade\nitem_grenade_gold\nitem_grenade_launcher\nitem_guided_boomerang\nitem_hammer_candy_cane\nitem_harddrive\nitem_hatchet\nitem_hawaiian_drum\nitem_heart_chunk\nitem_heart_gun\nitem_heartchocolatebox\nitem_hh_key\nitem_hookshot\nitem_hookshot_gold\nitem_hookshot_sword\nitem_hot_cocoa\nitem_hoverpad\nitem_impulse_grenade\nitem_jetpack\nitem_joystick\nitem_joystick_inv_y\nitem_keycard\nitem_lance\nitem_landmine\nitem_landmine_bee\nitem_lantern_cny\nitem_large_banana\nitem_lava_fishing_rod\nitem_love_grenade\nitem_megaphone\nitem_metal_ball\nitem_metal_ball_xmas\nitem_metal_plate\nitem_metal_plate_xmas\nitem_metal_rod\nitem_metal_rod_xmas\nitem_metal_triangle\nitem_module_blast_1\nitem_module_blast_2\nitem_module_blast_3\nitem_module_boost_1\nitem_module_boost_2\nitem_module_boost_3\nitem_module_gravity_1\nitem_module_minigun_1\nitem_module_minigun_2\nitem_module_minigun_3\nitem_module_stasis_1\nitem_momboss_box\nitem_moneygun\nitem_mountain_key\nitem_mug\nitem_needle\nitem_nut\nitem_nut_drop\nitem_ogre_hands\nitem_ore_copper_l\nitem_ore_copper_m\nitem_ore_copper_s\nitem_ore_gold_l\nitem_ore_gold_m\nitem_ore_gold_s\nitem_ore_hell\nitem_ore_silver_l\nitem_ore_silver_m\nitem_ore_silver_s\nitem_painting_canvas\nitem_paperpack\nitem_pelican_case\nitem_pickaxe\nitem_pickaxe_cny\nitem_pickaxe_cube\nitem_pickaxe_realistic\nitem_pinata_bat\nitem_pineapple\nitem_pipe\nitem_pistol_dragon\nitem_plank\nitem_plunger\nitem_pogostick\nitem_police_baton\nitem_popcorn\nitem_portable_teleporter\nitem_prefab/\nitem_prop_scanner\nitem_prune_juice\nitem_pumpkin_bomb\nitem_pumpkin_pie\nitem_pumpkinjack\nitem_pumpkinjack_small\nitem_quest_gy_skull\nitem_quest_gy_skull_special\nitem_quest_hlal_brain\nitem_quest_hlal_eyeball\nitem_quest_hlal_flesh\nitem_quest_hlal_heart\nitem_quest_key_graveyard\nitem_quest_vhs_asteroids\nitem_quest_vhs_derelictvessel\nitem_quest_vhs_wormhole\nitem_quiver\nitem_quiver_heart\nitem_radiation_gun\nitem_radioactive_broccoli\nitem_radioactive_fishing_rod\nitem_randombox_mobloot_big\nitem_randombox_mobloot_medium\nitem_randombox_mobloot_small\nitem_randombox_mobloot_weapons\nitem_randombox_mobloot_zombie\nitem_randombox_modules\nitem_rare_card\nitem_remote_controller\nitem_revolver\nitem_revolver_ammo\nitem_revolver_gold\nitem_ring_buoy\nitem_robo_monke\nitem_robot_arm_left\nitem_robot_arm_right\nitem_robot_head\nitem_rope\nitem_rpg\nitem_rpg_ammo\nitem_rpg_ammo_egg\nitem_rpg_ammo_spear\nitem_rpg_cny\nitem_rpg_easter\nitem_rpg_smshr\nitem_rpg_spear\nitem_rubberducky\nitem_ruby\nitem_saddle\nitem_salmoncannon\nitem_sawblade\nitem_sawblade_launcher\nitem_scanner\nitem_scissors\nitem_server_pad\nitem_shield\nitem_shield_bones\nitem_shield_candy_cane\nitem_shield_police\nitem_shield_viking_1\nitem_shield_viking_2\nitem_shield_viking_3\nitem_shield_viking_4\nitem_shotgun\nitem_shotgun_ammo\nitem_shotgun_viper\nitem_shovel\nitem_shredder\nitem_shrinking_broccoli\nitem_skipole\nitem_skishoe\nitem_skishoe_2\nitem_skishoe_3\nitem_skishoe_4\nitem_snail_friend\nitem_snowball\nitem_snowboard\nitem_snowboard_2\nitem_snowboard_3\nitem_snowboard_4\nitem_snowboard_auto\nitem_soccer_ball\nitem_soccer_goalposts\nitem_spear_candy_cane\nitem_special_fishing_rod\nitem_special_fishing_rod_radar_part\nitem_special_fishing_rod_with_radar\nitem_stapler\nitem_stash_grenade\nitem_steampunk_clip\nitem_steampunk_coils_big\nitem_steampunk_coils_small\nitem_steampunk_gear_big\nitem_steampunk_gear_open_big\nitem_steampunk_gear_open_small\nitem_steampunk_gear_small\nitem_steampunk_gear_spikes_big\nitem_steampunk_gear_spikes_small\nitem_steampunk_gear_wheels\nitem_steampunk_lamp\nitem_steampunk_lightbulb\nitem_steampunk_redgreen_hand\nitem_steampunk_scaffolding\nitem_steampunk_smokestack\nitem_steampunk_wings\nitem_steel_beam\nitem_steel_beam_xmas\nitem_stellarsword_blue\nitem_stellarsword_gold\nitem_stick_armbones\nitem_stick_bone\nitem_sticker_dispenser\nitem_sticky_dynamite\nitem_sticky_dynamite_gold\nitem_stinky_cheese\nitem_tablet\nitem_tapedispenser\nitem_tele_grenade\nitem_tele_pearl\nitem_teleport_gun\nitem_theremin\nitem_timebomb\nitem_toilet_paper\nitem_toilet_paper_mega\nitem_toilet_paper_roll_empty\nitem_token_circus\nitem_tomato\nitem_trampoline\nitem_treestick\nitem_tripwire_explosive\nitem_trophy\nitem_truss\nitem_truss_xmas\nitem_turkey_leg\nitem_turkey_whole\nitem_ukulele\nitem_ukulele_gold\nitem_umbrella\nitem_umbrella_clover\nitem_umbrella_squirrel\nitem_unidentified\nitem_upsidedown_loot\nitem_uranium_chunk_l\nitem_uranium_chunk_m\nitem_uranium_chunk_s\nitem_viking_hammer\nitem_viking_hammer_twilight\nitem_vuvuzela\nitem_war_fan\nitem_wheelhandle\nitem_wheelhandle_big\nitem_whoopie\nitem_wood_log\nitem_wood_pallet\nitem_wyrmpiercer\nitem_zipline_gun\nitem_zombie_meat".split("\n").filter((id) => id.length > 0);

    const currentUpdateItemIDs = "item_alien_cube\nitem_ampbattery\nitem_ampbattery_mega\nitem_apple\nitem_backpack_dragon\nitem_backpack_fish\nitem_backpack_monkey\nitem_batterycell_hydra\nitem_blox_cube\nitem_blox_moon\nitem_blox_sphere\nitem_blox_star\nitem_blox_triangle\nitem_brainslug_blue\nitem_brainslug_green\nitem_brainslug_pink\nitem_bubble_staff\nitem_carrot\nitem_castle_archway\nitem_castle_awning\nitem_castle_door\nitem_castle_roof_topper\nitem_castle_steps\nitem_castle_tower\nitem_castle_turret_topper\nitem_castle_wall\nitem_cube_frame\nitem_cuboid_anomaly\nitem_deadmans_draw\nitem_deadmans_draw_card\nitem_deadmans_draw_card_comedy_drama\nitem_deadmans_draw_comedy_drama\nitem_dna_vial\nitem_drill_fists\nitem_drill_galaxy\nitem_dwarven_hammer\nitem_easter_egg\nitem_egg_easter_blue\nitem_egg_easter_red\nitem_egg_easter_yellow\nitem_energy_axe\nitem_energy_sword_dual\nitem_energy_sword_green\nitem_energy_sword_red\nitem_eye_googly\nitem_fish_anglerfish\nitem_fish_big_shark\nitem_fish_cowfish\nitem_fish_cube\nitem_fish_ghost_sword\nitem_fish_irontusk\nitem_fish_pufferfish\nitem_fish_redacted\nitem_fish_seahorse\nitem_fish_teeth\nitem_fish_triclops\nitem_flashlight_galaxy\nitem_four_leaf_clover\nitem_four_leaf_clover_gold\nitem_four_leaf_radar\nitem_fungi_blue\nitem_fungi_red\nitem_glitched_banana\nitem_glowing_fishing_rod\nitem_grappling_hook\nitem_great_sword_galaxy\nitem_grimstaff\nitem_gyroid_anomaly\nitem_hermes_staff\nitem_hookshot_galaxy\nitem_hoverpad_galaxy\nitem_hydra\nitem_katana_big\nitem_katana_medium\nitem_mage_pirate_sword\nitem_mannequin_arm_left\nitem_mannequin_arm_right\nitem_mannequin_head\nitem_mannequin_leg_left\nitem_mannequin_leg_right\nitem_mannequin_torso\nitem_marshmallow_bunny_bomb\nitem_metal_ball_easter\nitem_metal_plate_small\nitem_metal_rod_curved\nitem_metal_rod_easter\nitem_metal_rod_small\nitem_midipad\nitem_midipad_animal\nitem_mining_laser\nitem_mining_laser_orange\nitem_module_gun_1\nitem_module_gun_2\nitem_module_gun_3\nitem_module_hull_1\nitem_module_hull_2\nitem_module_hull_3\nitem_module_joust_1\nitem_module_joust_2\nitem_module_joust_3\nitem_module_laser_1\nitem_module_laser_2\nitem_module_laser_3\nitem_module_tractor_beam_1\nitem_moonhorror_key\nitem_moonrock\nitem_moonrock_cheesy\nitem_moonrock_friend\nitem_orange\nitem_pennant_spring\nitem_pickaxe_realistic_galaxy\nitem_pickaxe_spacedwarf\nitem_plank_easter\nitem_plate_round\nitem_portable_safe_zone\nitem_prismatic_anomaly\nitem_pyramidal_anomaly\nitem_quest_dball_1\nitem_quest_dball_2\nitem_quest_dball_3\nitem_quest_dball_4\nitem_quest_dball_5\nitem_quest_dball_6\nitem_quest_dball_7\nitem_quest_vhs\nitem_quest_vhs_backlots\nitem_quest_vhs_basement\nitem_quest_vhs_cave\nitem_quest_vhs_circus_day\nitem_quest_vhs_circus_ext\nitem_quest_vhs_circus_fac\nitem_quest_vhs_dam_facility\nitem_quest_vhs_dam_servers\nitem_quest_vhs_dark_forest\nitem_quest_vhs_eden\nitem_quest_vhs_forest\nitem_quest_vhs_foundation\nitem_quest_vhs_graveyard\nitem_quest_vhs_haunted_house\nitem_quest_vhs_hell\nitem_quest_vhs_lab\nitem_quest_vhs_lake\nitem_quest_vhs_lobby\nitem_quest_vhs_megalodon\nitem_quest_vhs_megalodon_lake\nitem_quest_vhs_mines\nitem_quest_vhs_moon\nitem_quest_vhs_moon_horror_rocket\nitem_quest_vhs_mountain\nitem_quest_vhs_mountainbot\nitem_quest_vhs_mountainshack\nitem_quest_vhs_mountainvault\nitem_quest_vhs_obsidianhalls\nitem_quest_vhs_odd_core\nitem_quest_vhs_office\nitem_quest_vhs_office_basement\nitem_quest_vhs_powerplant_microwave\nitem_quest_vhs_powerplant_reactorcore\nitem_quest_vhs_powerplant_security\nitem_quest_vhs_powerplant_supportfacility\nitem_quest_vhs_sandbox\nitem_quest_vhs_sewers\nitem_quest_vhs_vhs-core\nitem_randombox_mobloot_weapons_big\nitem_repair_wrench\nitem_ringmaster_staff\nitem_robot_arm_left_galaxy\nitem_robot_arm_right_galaxy\nitem_rpg_ammo_shoe\nitem_rpg_shoe\nitem_shadowboss_key\nitem_shield_galaxy\nitem_shield_spartan\nitem_shotgun_gold\nitem_shotgun_sawed\nitem_snowboard_galaxy\nitem_spear_spartan\nitem_squishy_angler\nitem_squishy_armstrong\nitem_squishy_bighead\nitem_squishy_bomber\nitem_squishy_chicken\nitem_squishy_cutie\nitem_squishy_edenzombie\nitem_squishy_giantthrower\nitem_squishy_gold_angler\nitem_squishy_gold_armstrong\nitem_squishy_gold_bighead\nitem_squishy_gold_bomber\nitem_squishy_gold_chicken\nitem_squishy_gold_cutie\nitem_squishy_gold_edenzombie\nitem_squishy_gold_giantthrower\nitem_squishy_gold_murderbunny\nitem_squishy_gold_puppet\nitem_squishy_gold_redgreen\nitem_squishy_gold_segway\nitem_squishy_gold_smiley\nitem_squishy_murderbunny\nitem_squishy_puppet\nitem_squishy_redgreen\nitem_squishy_segway\nitem_squishy_smiley\nitem_stellate_anomaly\nitem_stopwatch\nitem_teleport_dagger\nitem_teleport_gun_galaxy\nitem_truss_easter\nitem_truss_small\nitem_water_balloon_blue\nitem_water_balloon_red\nitem_water_gun_blue\nitem_water_gun_red\nitem_water_massive_super_soaker\nitem_water_supersoaker_blue\nitem_water_supersoaker_red\nitem_wireframe_cube\nitem_wireframe_gun\nitem_wood_pallet_easter".split("\n");
    for (const id of currentUpdateItemIDs) if (itemIDs.indexOf(id) < 0) itemIDs.push(id);
    const staleItemIndex = itemIDs.indexOf("item_prefab/");
    if (staleItemIndex >= 0) itemIDs.splice(staleItemIndex, 1);
    itemIDs.sort((left, right) => left.localeCompare(right));

    const mobIDs: Array<{ id: number; name: string }> = [
        { id: 0, name: "Unidentified" },
        { id: 1, name: "Angler" },
        { id: 2, name: "AnglerMad" },
        { id: 3, name: "Armstrong" },
        { id: 4, name: "ArmstrongMad" },
        { id: 5, name: "Banshee" },
        { id: 6, name: "Bomb" },
        { id: 7, name: "Bomber" },
        { id: 8, name: "BomberFlashbang" },
        { id: 9, name: "BomberMad" },
        { id: 10, name: "Chicken" },
        { id: 11, name: "Cyst" },
        { id: 12, name: "FakeGorilla" },
        { id: 13, name: "BigHead" },
        { id: 14, name: "RedGreen" },
        { id: 15, name: "Phantom" },
        { id: 16, name: "EvilEye" },
        { id: 17, name: "GiantThrower" },
        { id: 18, name: "RedGreenMad" },
        { id: 19, name: "Spider" },
        { id: 20, name: "FlyingSwarm" },
        { id: 21, name: "NextBot" },
        { id: 22, name: "Segway" },
        { id: 23, name: "NextBotStatic" },
        { id: 24, name: "EvilEyePinata" },
        { id: 25, name: "EvilEyePinataLarge" },
        { id: 26, name: "Lanky" },
        { id: 27, name: "Blob" },
        { id: 28, name: "Cutie" },
        { id: 29, name: "SpiderCave" },
        { id: 30, name: "ForestMob" },
        { id: 31, name: "Mimic" },
        { id: 32, name: "GraveyardBoss" },
        { id: 33, name: "Ringmaster" },
        { id: 34, name: "Puppet" },
        { id: 35, name: "PolypMass" },
        { id: 36, name: "RobotDog" },
        { id: 37, name: "Shadow" },
        { id: 38, name: "Heart" },
        { id: 39, name: "Slimey" },
        { id: 40, name: "ShadowBoss" },
        { id: 41, name: "BigShark" },
        { id: 42, name: "EdenZombie" },
        { id: 43, name: "Skinwalker" },
        { id: 44, name: "YinWorm" },
        { id: 45, name: "YangWorm" },
        { id: 46, name: "ArmstrongSpace" },
        { id: 47, name: "Smiley" },
        { id: 48, name: "MurderRabbit" },
        { id: 49, name: "MurderBunny" },
        { id: 50, name: "DeltaUFO" },
        { id: 51, name: "BetaUFO" },
        { id: 52, name: "AlphaUFO" },
        { id: 53, name: "GlitchedGorilla" },
        { id: 54, name: "NervousNellie" },
        { id: 55, name: "TeleBoy" },
    ];

    try {
        const mobIdClass = AssemblyCSharp.class("AnimalCompany.MobID");
        for (const field of mobIdClass.fields ?? []) {
            const name = String(field.name ?? "");
            if (!name || /value__|k__BackingField/i.test(name)) continue;
            let raw: any = null;
            try { raw = field.value; } catch (_) { continue; }
            let numeric = Number(raw?.value ?? raw);
            for (const valueField of ["value__", "m_value", "value"]) {
                if (Number.isFinite(numeric)) break;
                try { numeric = Number(raw.field(valueField).value); } catch (_) {}
            }
            if (!Number.isInteger(numeric) || numeric < 0 || numeric > 255) continue;
            if (!mobIDs.some((entry) => entry.id === numeric)) mobIDs.push({ id: numeric, name });
        }
        mobIDs.sort((left, right) => left.id - right.id);
    } catch (_) {}

    type VehicleIdEntry = { id: number; name: string; prefabNames?: string[]; mobId?: number };
    const vehicleIDs: VehicleIdEntry[] = [
        { id: 0, name: "Moon Buggy", prefabNames: ["Vehicle_Buggy", "Vehicle_Buggy_01", "Buggy", "Buggy_Classic"] },
        { id: 1, name: "Buggy 01", prefabNames: ["Vehicle_Buggy_01", "Buggy_01", "Buggy"] },
        { id: 2, name: "Space Bike B", prefabNames: ["Vehicle_Spacebike_B", "Vehicle_SpaceBike_B", "SpaceBike_1", "Spacebike"] },
        { id: 3, name: "Space Bike", prefabNames: ["Vehicle_Spacebike", "Vehicle_SpaceBike", "Spacebike", "SpaceBike", "Spacebike2"] },
        { id: 4, name: "Space Bike 03", prefabNames: ["Vehicle_Spacebike_03", "Vehicle_SpaceBike_03", "Spacebike3", "SpaceBike_3", "Spacebike2"] },
        { id: 5, name: "Space Ship 1", prefabNames: ["Vehicle_Spaceship_1", "Spaceship", "Spaceship_2"] },
        { id: 6, name: "Space Ship 2", prefabNames: ["Vehicle_Spaceship_2", "Spaceship_2", "Spaceship_03"] },
        { id: 7, name: "Space Ship 3", prefabNames: ["Vehicle_Spaceship_3", "Spaceship_3", "Spaceship_03"] },
        { id: 8, name: "Space Ship 4", prefabNames: ["Vehicle_Spaceship_4", "Spaceship_4", "Spaceship_04"] },
        { id: 9, name: "Space Ship 5", prefabNames: ["Vehicle_Spaceship_5", "Spaceship_5", "Spaceship_05"] },
        { id: 10, name: "Space Ship 6", prefabNames: ["Vehicle_Spaceship_6", "Spaceship_6"] },
        { id: 11, name: "Space Ship 7", prefabNames: ["Vehicle_Spaceship_7", "Spaceship_8", "Spaceship_6"] },
        { id: 12, name: "Alpha UFO", mobId: 52 },
        { id: 13, name: "Beta UFO", mobId: 51 },
        { id: 14, name: "Delta UFO", mobId: 50 },
    ];

    const vfxIDs: Array<{ id: number; name: string }> = [
        { id: 255, name: "None" },
        { id: 0, name: "MuzzleFlash_Shotgun" },
        { id: 1, name: "MuzzleFlash_FlareGun" },
        { id: 2, name: "CrateBreak" },
        { id: 3, name: "MuzzleFlash_SmallGun" },
        { id: 4, name: "MuzzleFlash_GoldRevolver" },
        { id: 5, name: "MuzzleFlash_DragonPistol" },
        { id: 6, name: "MuzzleFlash_ViperShotgun" },
        { id: 32, name: "Explosion_FlareGun" },
        { id: 33, name: "Explosion_Coins" },
        { id: 34, name: "Explosion_Nuts" },
        { id: 35, name: "Explosion_Keys" },
        { id: 36, name: "Explosion_Balloon" },
        { id: 37, name: "Explosion_TeleGrenadeSrc" },
        { id: 38, name: "Player_Touch_Lava" },
        { id: 39, name: "Portal_Teleport" },
        { id: 40, name: "Explosion_Coins_Vertical" },
        { id: 41, name: "Autumn_Leaves_Burst" },
        { id: 42, name: "Explosion_Feathers" },
        { id: 43, name: "Explosion_Popcorn" },
        { id: 44, name: "Electricity_Small" },
        { id: 64, name: "Impact_Flaregun" },
        { id: 65, name: "Impact_Snowball" },
        { id: 66, name: "Impact_GoldRevolver" },
        { id: 67, name: "Impact_MeleeHit" },
        { id: 68, name: "Impact_BigGroundHit" },
        { id: 69, name: "Impact_MeleeHit_CriticalSmall" },
        { id: 70, name: "Impact_MeleeHit_CriticalLarge" },
        { id: 71, name: "Impact_MeleeHit_AoE" },
        { id: 96, name: "Research_ZiplineAttachDetach" },
        { id: 97, name: "Research_Purchase1RP" },
        { id: 98, name: "Research_Purchase5RP" },
        { id: 99, name: "Research_Purchase10RP" },
        { id: 100, name: "Research_PurchaseRPBundle" },
        { id: 110, name: "Rope_ZiplineAttachDetach" },
        { id: 128, name: "MeatExplosion_1" },
        { id: 129, name: "MeatExplosion_2" },
        { id: 130, name: "MeatExplosion_Headshot" },
        { id: 160, name: "ServerRoomSplash_Small" },
        { id: 161, name: "ServerRoomSplash_Big" },
        { id: 162, name: "RAMActivationSparks" },
        { id: 170, name: "GreenBlink" },
        { id: 174, name: "ConfettiBurst" },
        { id: 180, name: "Ethereal_Void" },
        { id: 181, name: "MomBoss_NailBreak" },
        { id: 182, name: "MidAirJump_Fart" },
        { id: 183, name: "FuelExplosion" },
    ];

    function getSelectedMob(): { id: number; name: string } {
        return mobIDs.find((mob) => mob.id === selectedMobId) ?? mobIDs[1];
    }

    function getSelectedVfx(): { id: number; name: string } {
        return vfxIDs.find((vfx) => vfx.id === selectedVfxId) ?? vfxIDs.find((vfx) => vfx.id === 174) ?? vfxIDs[0];
    }

    function getSelectedVehicle(): VehicleIdEntry {
        return vehicleIDs.find((vehicle) => vehicle.id === selectedVehicleId) ?? vehicleIDs[0];
    }

    function getFilteredVehicleIds(): VehicleIdEntry[] {
        const query = vehicleIdSearchQuery.trim().toLowerCase();
        if (query.length <= 0) return vehicleIDs;
        return vehicleIDs.filter((vehicle) => `${vehicle.id} ${vehicle.name}`.toLowerCase().indexOf(query) >= 0);
    }

    function formatVehicleIdLabel(vehicle: VehicleIdEntry): string {
        const label = `${vehicle.id}: ${vehicle.name}`;
        return label.length > 28 ? `${label.slice(0, 25)}...` : label;
    }

    function getFilteredMobIds(): Array<{ id: number; name: string }> {
        const query = mobIdSearchQuery.trim().toLowerCase();
        if (query.length <= 0) return mobIDs;
        return mobIDs.filter((mob) => `${mob.id} ${mob.name}`.toLowerCase().indexOf(query) >= 0);
    }

    function formatMobIdLabel(mob: { id: number; name: string }): string {
        const label = `${mob.id}: ${mob.name}`;
        return label.length > 28 ? `${label.slice(0, 25)}...` : label;
    }

    function appendMobIdSearchText(text: string): void {
        mobIdSearchQuery = `${mobIdSearchQuery}${text}`.slice(0, 24);
        mobIdPage = 0;
        rebuildMenu();
    }

    function deleteMobIdSearchCharacter(): void {
        mobIdSearchQuery = mobIdSearchQuery.slice(0, Math.max(0, mobIdSearchQuery.length - 1));
        mobIdPage = 0;
        rebuildMenu();
    }

    function clearMobIdSearchText(): void {
        mobIdSearchQuery = "";
        mobIdPage = 0;
        rebuildMenu();
    }

    function getFilteredVfxIds(): Array<{ id: number; name: string }> {
        const query = vfxIdSearchQuery.trim().toLowerCase();
        if (query.length <= 0) return vfxIDs;
        return vfxIDs.filter((vfx) => `${vfx.id} ${vfx.name}`.toLowerCase().indexOf(query) >= 0);
    }

    function formatVfxIdLabel(vfx: { id: number; name: string }): string {
        const label = `${vfx.id}: ${vfx.name}`;
        return label.length > 28 ? `${label.slice(0, 25)}...` : label;
    }

    function getSearchListPageCount(total: number): number {
        if (total <= 3) return 1;
        return 1 + Math.ceil((total - 3) / 4);
    }

    function getSearchListPage<T>(values: T[], pageIndex: number): T[] {
        if (pageIndex <= 0) return values.slice(0, 3);
        const start = 3 + ((pageIndex - 1) * 4);
        return values.slice(start, start + 4);
    }

    function getSearchListRows(pageIndex: number): number[] {
        return pageIndex <= 0 ? [0.025, -0.02, -0.065] : [0.07, 0.025, -0.02, -0.065];
    }

    function appendVfxIdSearchText(text: string): void {
        vfxIdSearchQuery = `${vfxIdSearchQuery}${text}`.slice(0, 24);
        vfxIdPage = 0;
        rebuildMenu();
    }

    function deleteVfxIdSearchCharacter(): void {
        vfxIdSearchQuery = vfxIdSearchQuery.slice(0, Math.max(0, vfxIdSearchQuery.length - 1));
        vfxIdPage = 0;
        rebuildMenu();
    }

    function clearVfxIdSearchText(): void {
        vfxIdSearchQuery = "";
        vfxIdPage = 0;
        rebuildMenu();
    }

    function appendVehicleIdSearchText(text: string): void {
        vehicleIdSearchQuery = `${vehicleIdSearchQuery}${text}`.slice(0, 24);
        vehicleIdPage = 0;
        rebuildMenu();
    }

    function deleteVehicleIdSearchCharacter(): void {
        vehicleIdSearchQuery = vehicleIdSearchQuery.slice(0, Math.max(0, vehicleIdSearchQuery.length - 1));
        vehicleIdPage = 0;
        rebuildMenu();
    }

    function clearVehicleIdSearchText(): void {
        vehicleIdSearchQuery = "";
        vehicleIdPage = 0;
        rebuildMenu();
    }

    function getFilteredItemIds(): string[] {
        const query = itemIdSearchQuery.trim().toLowerCase();
        if (query.length <= 0) return itemIDs;
        return itemIDs.filter((id) => id.toLowerCase().indexOf(query) >= 0);
    }

    function formatItemIdLabel(id: string): string {
        const label = id.replace("item_prefab/", "prefab/").replace("item_", "");
        return label.length > 28 ? `${label.slice(0, 25)}...` : label;
    }

    function appendItemIdSearchText(text: string): void {
        itemIdSearchQuery = `${itemIdSearchQuery}${text}`.slice(0, 24);
        itemIdPage = 0;
        rebuildMenu();
    }

    function deleteItemIdSearchCharacter(): void {
        itemIdSearchQuery = itemIdSearchQuery.slice(0, Math.max(0, itemIdSearchQuery.length - 1));
        itemIdPage = 0;
        rebuildMenu();
    }

    function clearItemIdSearchText(): void {
        itemIdSearchQuery = "";
        itemIdPage = 0;
        rebuildMenu();
    }

    function appendAllSearchText(text: string): void {
        allSearchQuery = `${allSearchQuery}${text}`.slice(0, 24);
        allSearchPage = 0;
        rebuildMenu();
    }

    function deleteAllSearchCharacter(): void {
        allSearchQuery = allSearchQuery.slice(0, Math.max(0, allSearchQuery.length - 1));
        allSearchPage = 0;
        rebuildMenu();
    }


    function clearAllSearchText(): void {
        allSearchQuery = "";
        allSearchPage = 0;
        rebuildMenu();
    }

    function appendLavaOreText(text: string): void {
        lavaOreTextValue = `${lavaOreTextValue}${text}`;
        rebuildMenu();
    }

    function deleteLavaOreTextCharacter(): void {
        lavaOreTextValue = lavaOreTextValue.slice(0, Math.max(0, lavaOreTextValue.length - 1));
        rebuildMenu();
    }

    function clearLavaOreText(): void {
        lavaOreTextValue = "";
        rebuildMenu();
    }

    function appendCustomNameTagText(text: string): void {
        customNameTagValue = `${customNameTagValue}${text}`.slice(0, 18);
        rebuildMenu();
    }

    function deleteCustomNameTagCharacter(): void {
        customNameTagValue = customNameTagValue.slice(0, Math.max(0, customNameTagValue.length - 1));
        rebuildMenu();
    }

    function clearCustomNameTagText(): void {
        customNameTagValue = "";
        rebuildMenu();
    }

    function createSearchKeyboard(parent: any, query: string, typeKey: (key: string) => void, clearKey: () => void, backspaceKey: () => void, done: () => void, prompt = "Search"): void {
        const shownQuery = query.length > 0 ? query : "type to search...";
        createMenuLabel(parent, `${prompt}: ${shownQuery}`, [0.094, 0.103, 0], 0.0105, true);

        const keyboardRows: Array<[string, number]> = [
            ["qwertyuiop", 0.063],
            ["asdfghjkl", 0.025],
            ["zxcvbnm", -0.013],
        ];
        for (const [letters, y] of keyboardRows) {
            const spacing = letters.length >= 9 ? 0.026 : 0.032;
            const start = -((letters.length - 1) * spacing) / 2;
            for (let index = 0; index < letters.length; index++) {
                const key = letters.charAt(index);
                const typedKey = textKeyboardUppercase ? key.toUpperCase() : key;
                createMenuButton(parent, typedKey, y, start + (index * spacing), 0.023, () => typeKey(typedKey), 0.0098);
            }
        }

        createMenuButton(parent, "Clear", -0.073, -0.15, 0.042, () => clearKey(), 0.0082);
        createMenuButton(parent, textKeyboardUppercase ? "SHIFT: ON" : "Shift", -0.073, -0.1, 0.042, () => { textKeyboardUppercase = !textKeyboardUppercase; rebuildMenu(); }, 0.0068);
        createMenuButton(parent, "Space", -0.073, -0.05, 0.042, () => typeKey(" "), 0.0082);
        createMenuButton(parent, ".", -0.073, 0, 0.03, () => typeKey("."), 0.0115);
        createMenuButton(parent, "/", -0.073, 0.05, 0.03, () => typeKey("/"), 0.0115);
        createMenuButton(parent, "Del", -0.073, 0.1, 0.04, () => backspaceKey(), 0.0092);
        createMenuButton(parent, "Done", -0.073, 0.15, 0.042, () => done(), 0.0088);
    }

    function matchesSearchQuery(label: string, query: string): boolean {
        const cleanQuery = query.trim().toLowerCase();
        if (cleanQuery.length <= 0) return true;
        return label.toLowerCase().indexOf(cleanQuery) >= 0;
    }

    function getAllSearchEntries(): Array<{ label: string; action: () => void; scale?: number }> {
        return [
            { label: "Enabled Mods", action: () => setPage("enabledMods"), scale: 0.0115 },
            { label: "Player", action: () => setPage("player") },
            { label: "Movement", action: () => setPage("movement") },
            { label: "Unlocks & Shop", action: () => setPage("playerUnlocks"), scale: 0.0115 },
            { label: "Other Players", action: () => setPage("otherPlayers"), scale: 0.0115 },
            { label: "Settings", action: () => setPage("settings") },
            { label: "Menu Layout", action: () => setPage("menuLayout") },
            { label: "Item Mods", action: () => setPage("itemMods") },
            { label: "Mob Mods", action: () => setPage("mobMods") },
            { label: "VFX Mods", action: () => setPage("vfxMods") },
            { label: "World", action: () => setPage("world") },
            { label: "Projectile Hands", action: () => setPage("projectileHands"), scale: 0.0105 },
            { label: "Whitelist", action: () => setPage("whitelist") },
            { label: "Vehicle Spawners", action: () => setPage("vehicleSpawners"), scale: 0.0105 },
            { label: "Lava Ore Text", action: () => setPage("lavaOreText"), scale: 0.0115 },
            { label: "Change Name Tag", action: () => setPage("nameTag"), scale: 0.0108 },
            { label: "Teleport Gun", action: () => { teleportGunEnabled = !teleportGunEnabled; rebuildMenu(); } },
            { label: "Platforms", action: () => { platformsEnabled = !platformsEnabled; if (!platformsEnabled) destroyPlayerPlatforms(); rebuildMenu(); } },
            {
                label: flyEnabled ? "Fly: ON" : "Fly: OFF",
                action: () => {
                    flyEnabled = !flyEnabled;
                    rebuildMenu();
                },
            },
            {
                label: kickRpcProtectionEnabled ? "RPC Protection: ON" : "RPC Protection: OFF",
                action: () => {
                    setKickRpcProtectionEnabled(!kickRpcProtectionEnabled);
                    rebuildMenu();
                },
                scale: 0.0095,
            },
            {
                label: invincibleEnabled ? "Invincible: ON" : "Invincible: OFF",
                action: () => {
                    setInvincibleEnabled(!invincibleEnabled);
                    rebuildMenu();
                },
                scale: 0.0115,
            },
            { label: "Checkpoints", action: () => setPage("checkpoints") },
            { label: "Menu Theme", action: () => setPage("themes") },
            { label: "Interface Style", action: () => setPage("menuStyle") },
            { label: imguiModeEnabled ? "IMGUI Mode: ON" : "IMGUI Mode: OFF", action: () => { imguiModeEnabled = !imguiModeEnabled; pointerTouching = false; rebuildMenu(); }, scale: 0.0105 },
            { label: menuPerformanceMode ? "Safe Performance: ON" : "Safe Performance: OFF", action: () => { menuPerformanceMode = !menuPerformanceMode; rebuildMenu(); }, scale: 0.0098 },
            { label: enabledModsHudEnabled ? "Enabled HUD: ON" : "Enabled HUD: OFF", action: () => { setEnabledModsHudEnabled(!enabledModsHudEnabled); rebuildMenu(); }, scale: 0.0108 },
            { label: "CustomColorHeldItem", action: () => { customColorEnabled = !customColorEnabled; rebuildMenu(); }, scale: 0.011 },
            { label: "CustomHueHeldItem", action: () => { customHueEnabled = !customHueEnabled; rebuildMenu(); }, scale: 0.011 },
            { label: "CustomScaleHeldItem", action: () => { customScaleEnabled = !customScaleEnabled; rebuildMenu(); }, scale: 0.011 },
            { label: "HandDuper", action: () => { handDuperEnabled = !handDuperEnabled; rebuildMenu(); } },
            { label: "SpawnItems", action: () => { spawnItemsEnabled = !spawnItemsEnabled; rebuildMenu(); } },
            { label: "Spawn Item Gun", action: () => { spawnItemGunEnabled = !spawnItemGunEnabled; rebuildMenu(); }, scale: 0.0115 },
            { label: "Rainbow Item Gun", action: () => { spawnRainbowItemsGunEnabled = !spawnRainbowItemsGunEnabled; rebuildMenu(); }, scale: 0.0105 },
            { label: "Random Item Gun", action: () => { spawnRandomItemGunEnabled = !spawnRandomItemGunEnabled; randomItemGunDelay = 0; rebuildMenu(); }, scale: 0.0105 },
            { label: "Colored Random Item Gun", action: () => { spawnColoredRandomItemGunEnabled = !spawnColoredRandomItemGunEnabled; coloredRandomItemGunDelay = 0; rebuildMenu(); }, scale: 0.0096 },
            { label: "Spawn All Squishies", action: () => spawnAllSquishies(), scale: 0.0105 },
            { label: vehicleSpawnGunEnabled ? "Vehicle Spawn Gun: ON" : "Vehicle Spawn Gun: OFF", action: () => { vehicleSpawnGunEnabled = !vehicleSpawnGunEnabled; vehicleSpawnGunDelay = 0; rebuildMenu(); }, scale: 0.0102 },
            { label: mobSpawnGunEnabled ? "Mob Spawn Gun: ON" : "Mob Spawn Gun: OFF", action: () => { mobSpawnGunEnabled = !mobSpawnGunEnabled; mobSpawnGunDelay = 0; rebuildMenu(); }, scale: 0.0105 },
            { label: vfxGunEnabled ? "VFX Gun: ON" : "VFX Gun: OFF", action: () => { vfxGunEnabled = !vfxGunEnabled; vfxGunDelay = 0; rebuildMenu(); }, scale: 0.0115 },
            { label: playerDropItemGunEnabled ? "Player Drop Item Gun: ON" : "Player Drop Item Gun: OFF", action: () => { playerDropItemGunEnabled = !playerDropItemGunEnabled; playerDropItemGunDelay = 0; if (!playerDropItemGunEnabled) queuedPlayerDrops = []; rebuildMenu(); }, scale: 0.0098 },
            { label: deleteItemGunEnabled ? "Delete Item Gun: ON" : "Delete Item Gun: OFF", action: () => { deleteItemGunEnabled = !deleteItemGunEnabled; deleteItemGunDelay = 0; rebuildMenu(); }, scale: 0.0102 },
            { label: "Inf Selling Machine", action: () => { startInfSellingMachineOnce(); rebuildMenu(); } },
            { label: infiniteRevolverAmmoEnabled ? "Revolver Inf Ammo: ON" : "Revolver Inf Ammo: OFF", action: () => { infiniteRevolverAmmoEnabled = !infiniteRevolverAmmoEnabled; rebuildMenu(); }, scale: 0.0105 },
            { label: autoCockEnabled ? "Revolver Auto Cock: ON" : "Revolver Auto Cock: OFF", action: () => { autoCockEnabled = !autoCockEnabled; rebuildMenu(); }, scale: 0.0102 },
            { label: "Fly", action: () => { flyEnabled = !flyEnabled; rebuildMenu(); } },
            { label: "Kidnap Gun", action: () => { kidnapGunEnabled = !kidnapGunEnabled; kidnapTargets = []; rebuildMenu(); }, scale: 0.0115 },
            { label: "Kidnap All", action: () => { kidnapAllEnabled = !kidnapAllEnabled; kidnapTargets = []; rebuildMenu(); }, scale: 0.0115 },
            { label: orbitPlayersEnabled ? "Orbit Players: ON" : "Orbit Players: OFF", action: () => { orbitPlayersEnabled = !orbitPlayersEnabled; orbitPlayersDelay = 0; rebuildMenu(); }, scale: 0.011 },
            { label: "TP All To Me", action: () => teleportAllPlayersToMe(), scale: 0.0125 },
            { label: flingGunEnabled ? "Fling Gun: ON" : "Fling Gun: OFF", action: () => { flingGunEnabled = !flingGunEnabled; flingGunDelay = 0; rebuildMenu(); }, scale: 0.0125 },
            { label: "Fling All", action: () => flingAllPlayers() },
            { label: reviveGunEnabled ? "Revive Gun: ON" : "Revive Gun: OFF", action: () => { reviveGunEnabled = !reviveGunEnabled; reviveGunDelay = 0; rebuildMenu(); }, scale: 0.0125 },
            { label: "Revive All", action: () => reviveAllPlayers(), scale: 0.0135 },
            { label: goopfishBlindGunEnabled ? "Goopfish Gun: ON" : "Goopfish Gun: OFF", action: () => { goopfishBlindGunEnabled = !goopfishBlindGunEnabled; goopfishBlindGunDelay = 0; rebuildMenu(); }, scale: 0.0102 },
            { label: stashDupeEnabled ? "Stash Dupe: ON" : "Stash Dupe: OFF", action: () => { setStashDupeEnabled(!stashDupeEnabled); rebuildMenu(); }, scale: 0.0115 },
            { label: `Stash Eject Amount: ${stashEjectAmount}`, action: () => { cycleStashEjectAmount(); rebuildMenu(); }, scale: 0.0098 },
            { label: "Unlock All Items", action: () => unlockAllGameplayItems(), scale: 0.011 },
            { label: "Unlock All Cosmetics", action: () => unlockAllCosmetics(), scale: 0.0098 },
            { label: shopNoCooldownEnabled ? "Shop No Cooldown: ON" : "Shop No Cooldown: OFF", action: () => { setShopNoCooldownEnabled(!shopNoCooldownEnabled); rebuildMenu(); }, scale: 0.0098 },
            { label: rpgHandsEnabled ? "RPG Hands: ON" : "RPG Hands: OFF", action: () => { rpgHandsEnabled = !rpgHandsEnabled; projectileHandsDelay = 0; rebuildMenu(); }, scale: 0.0115 },
            { label: eggHandsEnabled ? "Egg Hands: ON" : "Egg Hands: OFF", action: () => { eggHandsEnabled = !eggHandsEnabled; projectileHandsDelay = 0; rebuildMenu(); }, scale: 0.0115 },
            { label: spearHandsEnabled ? "Boomspear Hands: ON" : "Boomspear Hands: OFF", action: () => { spearHandsEnabled = !spearHandsEnabled; projectileHandsDelay = 0; rebuildMenu(); }, scale: 0.0105 },
            { label: roboDogHandsEnabled ? "Robo Dog Hands: ON" : "Robo Dog Hands: OFF", action: () => { roboDogHandsEnabled = !roboDogHandsEnabled; projectileHandsDelay = 0; rebuildMenu(); }, scale: 0.0105 },
            { label: waterHandsEnabled ? "Water Hands: ON" : "Water Hands: OFF", action: () => { waterHandsEnabled = !waterHandsEnabled; projectileHandsDelay = 0; rebuildMenu(); }, scale: 0.0115 },
            { label: "Spawn Menu Name", action: () => spawnOreText("Null"), scale: 0.0115 },
        ];
    }

    function getEnabledModEntries(): Array<{ label: string; action: () => void; scale?: number }> {
        const entries: Array<{ label: string; action: () => void; scale?: number }> = [];
        const add = (enabled: boolean, label: string, disable: () => void, scale = 0.0115): void => {
            if (!enabled) return;
            entries.push({
                label: `ON: ${label}`,
                scale,
                action: () => {
                    disable();
                    rebuildMenu();
                },
            });
        };

        add(teleportGunEnabled, "Teleport Gun", () => { teleportGunEnabled = false; destroyTeleportAimMarker(); });
        add(platformsEnabled, "Platforms", () => { platformsEnabled = false; destroyPlayerPlatforms(); });
        add(flyEnabled, "Fly", () => { flyEnabled = false; resetLocalFlyPhysics(); });
        add(noGravityEnabled, "No Gravity", () => { noGravityEnabled = false; setLocalNoGravityEnabled(false); });
        add(imguiModeEnabled, "IMGUI Mode", () => { imguiModeEnabled = false; pointerTouching = false; });
        add(kickRpcProtectionEnabled, "RPC Protection", () => setKickRpcProtectionEnabled(false), 0.0095);
        add(invincibleEnabled, "Invincible", () => setInvincibleEnabled(false));
        add(rightHandMenuEnabled, "Right Hand Menu", () => setRightHandMenuEnabled(false), 0.0102);
        add(developerModeEnabled, "Dev Mode", () => setDeveloperModeEnabled(false));
        add(customColorEnabled, "Custom Item Color", () => { customColorEnabled = false; });
        add(customHueEnabled, "Custom Item Hue", () => { customHueEnabled = false; });
        add(customScaleEnabled, "Custom Item Scale", () => { customScaleEnabled = false; });
        add(handDuperEnabled, "Hand Duper", () => { handDuperEnabled = false; wlRightHandDuperTarget = null; });
        add(spawnItemsEnabled, "Spawn Items", () => { spawnItemsEnabled = false; });
        add(spawnItemGunEnabled, "Spawn Item Gun", () => { spawnItemGunEnabled = false; destroyTeleportAimMarker(); });
        add(spawnRainbowItemsGunEnabled, "Rainbow Item Gun", () => { spawnRainbowItemsGunEnabled = false; destroyTeleportAimMarker(); }, 0.0105);
        add(spawnRandomItemGunEnabled, "Random Item Gun", () => { spawnRandomItemGunEnabled = false; randomItemGunDelay = 0; destroyTeleportAimMarker(); }, 0.0105);
        add(spawnColoredRandomItemGunEnabled, "Colored Random Item Gun", () => { spawnColoredRandomItemGunEnabled = false; coloredRandomItemGunDelay = 0; destroyTeleportAimMarker(); }, 0.0096);
        add(vehicleSpawnGunEnabled, "Vehicle Spawn Gun", () => { vehicleSpawnGunEnabled = false; destroyTeleportAimMarker(); }, 0.0102);
        add(mobSpawnGunEnabled, "Mob Spawn Gun", () => { mobSpawnGunEnabled = false; destroyTeleportAimMarker(); }, 0.0105);
        add(boulderGunEnabled, "Boulder Gun", () => { boulderGunEnabled = false; boulderGunDelay = 0; destroyTeleportAimMarker(); }, 0.0105);
        add(meteorShowerEnabled, "Meteor Shower", () => { meteorShowerEnabled = false; meteorShowerDelay = 0; meteorShowerBurstRemaining = 0; meteorShowerNextMeteorAt = 0; });
        add(fullBrightEnabled, "Full Bright", () => setFullBrightEnabled(false));
        add(vfxGunEnabled, "VFX Gun", () => { vfxGunEnabled = false; destroyTeleportAimMarker(); });
        add(playerDropItemGunEnabled, "Player Drop Item Gun", () => { playerDropItemGunEnabled = false; playerDropItemGunDelay = 0; queuedPlayerDrops = []; destroyTeleportAimMarker(); }, 0.0098);
        add(infiniteRevolverAmmoEnabled, "Revolver Inf Ammo", () => { infiniteRevolverAmmoEnabled = false; }, 0.0105);
        add(autoCockEnabled, "Revolver Auto Cock", () => { autoCockEnabled = false; }, 0.0102);
        add(kidnapGunEnabled, "Kidnap Gun", () => { kidnapGunEnabled = false; kidnapTargets = []; destroyTeleportAimMarker(); });
        add(kidnapAllEnabled, "Kidnap All", () => { kidnapAllEnabled = false; kidnapTargets = []; destroyTeleportAimMarker(); });
        add(kickGunEnabled, "Kick Gun", () => { kickGunEnabled = false; destroyTeleportAimMarker(); });
        add(kickAllEnabled, "Kick All", () => { kickAllEnabled = false; });
        add(killGunEnabled, "Kill Gun", () => { killGunEnabled = false; destroyTeleportAimMarker(); });
        add(killAllEnabled, "Kill All", () => { killAllEnabled = false; });
        add(kickOnTouchEnabled, "Kick On Touch", () => { kickOnTouchEnabled = false; touchModerationTargets.clear(); });
        add(killOnTouchEnabled, "Kill On Touch", () => { killOnTouchEnabled = false; touchModerationTargets.clear(); });
        add(flingOnTouchEnabled, "Fling On Touch", () => { flingOnTouchEnabled = false; touchFlingTargets.clear(); });
        add(orbitPlayersEnabled, "Orbit Players", () => { orbitPlayersEnabled = false; });
        add(flingGunEnabled, "Fling Gun", () => { flingGunEnabled = false; destroyTeleportAimMarker(); });
        add(pushEveryoneGunEnabled, "Push Everyone Gun", () => { pushEveryoneGunEnabled = false; destroyTeleportAimMarker(); }, 0.0098);
        add(reviveGunEnabled, "Revive Gun", () => { reviveGunEnabled = false; destroyTeleportAimMarker(); });
        add(goopfishBlindGunEnabled, "Goopfish Gun", () => { goopfishBlindGunEnabled = false; destroyTeleportAimMarker(); }, 0.0102);
        add(stinkyGunEnabled, "Stinky Gun", () => { stinkyGunEnabled = false; stinkyGunDelay = 0; destroyTeleportAimMarker(); }, 0.0105);
        add(deleteItemGunEnabled, "Delete Item Gun", () => { deleteItemGunEnabled = false; destroyTeleportAimMarker(); }, 0.0102);
        add(stashDupeEnabled, "Stash Dupe", () => setStashDupeEnabled(false));
        add(shopNoCooldownEnabled, "Shop No Cooldown", () => setShopNoCooldownEnabled(false), 0.0098);
        add(whitelistInvincibleEnabled, "WL Invincible", () => { whitelistInvincibleEnabled = false; });
        add(whitelistSpeedBoostEnabled, "WL Speed Boost", () => { whitelistSpeedBoostEnabled = false; });
        add(whitelistRainbowEnabled, "WL Rainbow", () => { whitelistRainbowEnabled = false; });
        add(whitelistOrbitEnabled, "WL Orbit", () => { whitelistOrbitEnabled = false; });
        add(rpgHandsEnabled, "RPG Hands", () => { rpgHandsEnabled = false; });
        add(eggHandsEnabled, "Egg Hands", () => { eggHandsEnabled = false; });
        add(spearHandsEnabled, "Boomspear Hands", () => { spearHandsEnabled = false; }, 0.0105);
        add(roboDogHandsEnabled, "Robo Dog Hands", () => { roboDogHandsEnabled = false; }, 0.0105);
        add(waterHandsEnabled, "Water Hands", () => { waterHandsEnabled = false; });
        add(hudFpsCounterEnabled, "FPS Counter", () => { hudFpsCounterEnabled = false; enabledModsHudRefreshAt = 0; });
        add(hudPositionEnabled, "Position HUD", () => { hudPositionEnabled = false; enabledModsHudRefreshAt = 0; });
        return entries;
    }

    function getMainPageEntries(): Array<{ label: string; action: () => void; scale?: number }> {
        return [
            { label: "Settings", action: () => setPage("settings") },
            { label: "Item Mods", action: () => setPage("itemMods") },
            { label: "Player", action: () => setPage("player") },
            { label: "Mobs", action: () => setPage("mobMods") },
            { label: "World", action: () => setPage("world") },
            { label: "Other Players", action: () => setPage("otherPlayers"), scale: 0.0115 },
            { label: "Enabled Mods", action: () => setPage("enabledMods"), scale: 0.0115 },
            { label: "Projectile Hands", action: () => setPage("projectileHands"), scale: 0.0105 },
            { label: "Vehicle Spawners", action: () => setPage("vehicleSpawners"), scale: 0.0105 },
            { label: "VFX Mods", action: () => setPage("vfxMods") },
            { label: "Whitelist", action: () => setPage("whitelist") },
            { label: "Credits", action: () => setPage("credits") },
            { label: "Lava Ore Text", action: () => setPage("lavaOreText"), scale: 0.0115 },
            { label: "Change Name Tag", action: () => setPage("nameTag"), scale: 0.0108 },
        ];
    }

    function getPlayerPageEntries(): Array<{ label: string; action: () => void; scale?: number }> {
        return [
            { label: "Movement", action: () => setPage("movement") },
            { label: "Unlocks & Shop", action: () => setPage("playerUnlocks"), scale: 0.0115 },
            {
                label: kickRpcProtectionEnabled ? "RPC Protection: ON" : "RPC Protection: OFF",
                action: () => {
                    setKickRpcProtectionEnabled(!kickRpcProtectionEnabled);
                    rebuildMenu();
                },
                scale: 0.0095,
            },
            {
                label: invincibleEnabled ? "Invincible: ON" : "Invincible: OFF",
                action: () => {
                    setInvincibleEnabled(!invincibleEnabled);
                    rebuildMenu();
                },
                scale: 0.0115,
            },
            {
                label: developerModeEnabled ? "Dev Mode: ON" : "Dev Mode: OFF",
                action: () => {
                    setDeveloperModeEnabled(!developerModeEnabled);
                    rebuildMenu();
                },
                scale: 0.0115,
            },
        ];
    }

    function getMovementPageEntries(): Array<{ label: string; action: () => void; scale?: number }> {
        return [
            { label: teleportGunEnabled ? "Teleport Gun: ON" : "Teleport Gun: OFF", action: () => { teleportGunEnabled = !teleportGunEnabled; rebuildMenu(); } },
            { label: platformsEnabled ? "Platforms: ON" : "Platforms: OFF", action: () => { platformsEnabled = !platformsEnabled; if (!platformsEnabled) destroyPlayerPlatforms(); rebuildMenu(); } },
            { label: flyEnabled ? "Fly: ON" : "Fly: OFF", action: () => { flyEnabled = !flyEnabled; rebuildMenu(); } },
            { label: noGravityEnabled ? "No Gravity: ON" : "No Gravity: OFF", action: () => { noGravityEnabled = !noGravityEnabled; setLocalNoGravityEnabled(noGravityEnabled); wasNoGravityEnabled = noGravityEnabled; rebuildMenu(); }, scale: 0.0115 },
            { label: "Checkpoints", action: () => setPage("checkpoints") },
        ];
    }


function changeCustomItemHue(delta: number): void {
    hueVal += delta;
    if (hueVal > 127) hueVal = -127;
    if (hueVal < -127) hueVal = 127;
    customItemHue = hueVal;
    rebuildMenu();
}


    function setCustomItemScaleValue(value: number): void {


        customItemScale = Math.max(-127, Math.min(127, Math.round(value)));
        rebuildMenu();
    }

    function adjustCustomItemScale(delta: number): void {
        setCustomItemScaleValue(customItemScale + delta);
    }


    function spawnCustomItem(): void {
        if (!isObjectAlive(rightHand)) return;

        const now = Date.now();
        if (now <= spawnItemsDelay) return;
        spawnItemsDelay = now + 120;

        try {
            const handTf = getObjectTransform(rightHand);
            if (!isObjectAlive(handTf)) return;

            const pos = handTf.method("get_position").invoke();
            const rot = handTf.method("get_rotation").invoke();
            const spawned = spawnItemAtPos(customItemId, pos, rot);
            if (!isObjectAlive(spawned)) return;

            applyCustomItemVisualSettings(spawned);
            try {
                const netObj = spawned.method("get_networkObject").invoke();
                if (isObjectAlive(netObj)) applyCustomItemVisualSettings(netObj);
            } catch (_) {}

            try {
                const forward = rightHand.method("get_forward").invoke();
                const velocity = Vector3.method("op_Multiply", 2).invoke(forward, 4.0);
                trySetObjectVelocity(spawned, velocity);
            } catch (_) {}
        } catch (e) {
            console.error("spawnCustomItem error:", e);
        }
    }

    function randomGiveawayItemId(): string {
        const validIds = itemIDs.filter((id) => id.indexOf("item_prefab/") !== 0 && id !== "item_prefab/");
        const index = Math.floor(Math.random() * Math.max(1, validIds.length));
        return validIds[index] || selectedItemId;
    }

    function spawnGiveawayItems(): void {
        if (!isObjectAlive(rightHand)) return;

        const now = Date.now();
        if (now <= spawnItemsDelay) return;
        spawnItemsDelay = now + 1000;

        try {
            const handTf = getObjectTransform(rightHand);
            if (!isObjectAlive(handTf)) return;

            const origin = handTf.method("get_position").invoke();
            const rot = handTf.method("get_rotation").invoke();
            const forward = handTf.method("get_forward").invoke();
            const right = handTf.method("get_right").invoke();
            const up = handTf.method("get_up").invoke();
            let queued = 0;

            const giveawayCount = menuPerformanceMode ? 8 : 16;
            const giveawayColumns = menuPerformanceMode ? 4 : 5;
            for (let index = 0; index < giveawayCount; index++) {
                const row = Math.floor(index / giveawayColumns);
                const col = index % giveawayColumns;
                const x = (col - 2) * 0.13;
                const y = (2 - row) * 0.09;
                const burst = 0.28 + Math.random() * 0.18;
                let pos = Vector3.method("op_Addition", 2).invoke(origin, Vector3.method("op_Multiply", 2).invoke(forward, burst));
                pos = Vector3.method("op_Addition", 2).invoke(pos, Vector3.method("op_Multiply", 2).invoke(right, x));
                pos = Vector3.method("op_Addition", 2).invoke(pos, Vector3.method("op_Multiply", 2).invoke(up, y));

                const hue = -127 + Math.floor((index * 251 / 25) + (Math.random() * 10)) % 255;
                const scale = -70 + Math.floor((index * 197 / 24) + (Math.random() * 8)) % 198;
                const velocity = Vector3.method("op_Addition", 2).invoke(
                    Vector3.method("op_Multiply", 2).invoke(forward, 2.0 + Math.random() * 2.8),
                    Vector3.method("op_Multiply", 2).invoke(up, 0.8 + Math.random() * 1.4),
                );
                if (enqueueDeferredItemSpawn({
                    kind: "giveaway",
                    itemId: randomGiveawayItemId(),
                    position: vec3Tuple(pos),
                    rotation: quatTuple(rot),
                    velocity: vec3Tuple(velocity),
                    onSpawn: (spawned: any) => {
                        applyGiveawayItemVisualSettings(spawned, hue, scale);
                        try {
                            const netObj = spawned.method("get_networkObject").invoke();
                            if (isObjectAlive(netObj)) applyGiveawayItemVisualSettings(netObj, hue, scale);
                        } catch (_) {}
                    },
                })) queued++;
            }
            console.log(`[Null] queued ${queued} giveaway item(s)`);
        } catch (e) {
            console.error("spawnGiveawayItems error:", e);
        }
    }

    function getSquishyItemIds(): string[] {
        try {
            return Array.from(new Set(itemIDs.filter((id) => /^item_squishy_/i.test(id)))).sort((left, right) => left.localeCompare(right));
        } catch (_) {
            return [];
        }
    }

    function spawnAllSquishies(): void {
        if (!isObjectAlive(rightHand)) return;
        const now = Date.now();
        if (now <= squishySpawnDelay) return;
        squishySpawnDelay = now + 1000;

        try {
            const handTf = getObjectTransform(rightHand);
            if (!isObjectAlive(handTf)) return;
            const squishyIds = getSquishyItemIds();
            if (squishyIds.length <= 0) {
                console.log("[Null] Spawn All Squishies: no squishy item IDs were found");
                return;
            }

            const origin = handTf.method("get_position").invoke();
            const rotation = handTf.method("get_rotation").invoke();
            const forward = handTf.method("get_forward").invoke();
            const right = handTf.method("get_right").invoke();
            const up = handTf.method("get_up").invoke();
            const columns = menuPerformanceMode ? 4 : 7;
            const rows = Math.ceil(squishyIds.length / columns);
            let queued = 0;

            for (let index = 0; index < squishyIds.length; index++) {
                const row = Math.floor(index / columns);
                const column = index % columns;
                const lateral = (column - ((columns - 1) / 2)) * 0.24;
                const vertical = (((rows - 1) / 2) - row) * 0.19;
                let position = Vector3.method("op_Addition", 2).invoke(origin, Vector3.method("op_Multiply", 2).invoke(forward, 1.25));
                position = Vector3.method("op_Addition", 2).invoke(position, Vector3.method("op_Multiply", 2).invoke(right, lateral));
                position = Vector3.method("op_Addition", 2).invoke(position, Vector3.method("op_Multiply", 2).invoke(up, vertical));
                const velocity = Vector3.method("op_Addition", 2).invoke(
                    Vector3.method("op_Multiply", 2).invoke(forward, 1.4),
                    Vector3.method("op_Multiply", 2).invoke(up, 0.18),
                );
                if (enqueueDeferredItemSpawn({
                    kind: "squishy",
                    itemId: squishyIds[index],
                    position: vec3Tuple(position),
                    rotation: quatTuple(rotation),
                    velocity: vec3Tuple(velocity),
                    onSpawn: null,
                })) queued++;
            }
            console.log(`[Null] queued ${queued}/${squishyIds.length} squishies`);
        } catch (e) {
            console.error("spawnAllSquishies error:", e);
        }
    }

    function spawnBlueprintDrawPiece(): void {
        if (!isObjectAlive(rightHand)) return;

        const now = Date.now();
        if (now <= blueprintDrawDelay) return;
        blueprintDrawDelay = now + (menuPerformanceMode ? 340 : 190);

        try {
            const handTf = getObjectTransform(rightHand);
            if (!isObjectAlive(handTf)) return;

            const pos = handTf.method("get_position").invoke();
            const rot = handTf.method("get_rotation").invoke();
            const spawned = spawnItemAtPos(blueprintDrawItemId, pos, rot);
            if (!isObjectAlive(spawned)) {
                enqueueDeferredItemSpawn({
                    kind: "giveaway",
                    itemId: blueprintDrawItemId,
                    position: vec3Tuple(pos),
                    rotation: quatTuple(rot),
                    velocity: null,
                    onSpawn: (deferred: any) => {
                        if (!isObjectAlive(deferred)) return;
                        makeBlueprintDrawPieceFrozen(deferred, pos, rot);
                        blueprintDrawPieces.push({ object: deferred, position: pos, rotation: rot, itemId: blueprintDrawItemId, settleUntil: Date.now() + 900 });
                    },
                });
                return;
            }

            makeBlueprintDrawPieceFrozen(spawned, pos, rot);

            blueprintDrawPieces.push({
                object: spawned,
                position: pos,
                rotation: rot,
                itemId: blueprintDrawItemId,
                settleUntil: now + 900,
            });
            const pieceLimit = menuPerformanceMode ? 24 : 48;
            if (blueprintDrawPieces.length > pieceLimit) {
                const oldest = blueprintDrawPieces.shift();
                try { if (oldest && isObjectAlive(oldest.object)) destroyObject(oldest.object); } catch (_) {}
            }
        } catch (e) {
            console.error("spawnBlueprintDrawPiece error:", e);
        }
    }

    function clearBlueprintDrawPieces(): void {
        releaseBlueprintHands(false);
        if (pendingBlueprintGoopLoad) {
            try { if (isObjectAlive(pendingBlueprintGoopLoad.root)) destroyObject(pendingBlueprintGoopLoad.root); } catch (_) {}
            pendingBlueprintGoopLoad = null;
        }
        for (const piece of blueprintDrawPieces) {
            try { if (isObjectAlive(piece.object)) destroyObject(piece.object); } catch (_) {}
        }
        blueprintDrawPieces = [];
        blueprintDrawFreezeIndex = 0;
    }

    function refreshBlueprintDrawPiecesFrozen(): void {
        if (blueprintDrawPieces.length <= 0) return;
        const now = Date.now();

        blueprintDrawPieces = blueprintDrawPieces.filter((entry) => isObjectAlive(entry.object));

        if (now <= blueprintDrawFreezeDelay) return;
        blueprintDrawFreezeDelay = now + (menuPerformanceMode ? 320 : 220);

        if (blueprintDrawFreezeIndex >= blueprintDrawPieces.length) blueprintDrawFreezeIndex = 0;
        const piece = blueprintDrawPieces[blueprintDrawFreezeIndex];
        blueprintDrawFreezeIndex++;

        if (!piece || !isObjectAlive(piece.object)) {
            blueprintDrawPieces = blueprintDrawPieces.filter((entry) => isObjectAlive(entry.object));
            if (blueprintDrawFreezeIndex >= blueprintDrawPieces.length) blueprintDrawFreezeIndex = 0;
            return;
        }
        makeBlueprintDrawPieceFrozen(piece.object, piece.position, piece.rotation);
    }

    function setBlueprintFlags(obj: any): void {
        const gbo = getAnyGBO(obj);
        const gbi = (() => {
            try { return obj.method("GetComponent", 1).inflate(GBIClass).invoke(); } catch (_) { return null; }
        })();
        for (const target of [obj, gbo, gbi]) {
            if (!isObjectAlive(target)) continue;
            try { target.method("set_isBlueprint").invoke(true); } catch (_) {}
            try { target.field("isBlueprint").value = true; } catch (_) {}
            try { target.field("_isBlueprint").value = true; } catch (_) {}
            try { target.method("set_scaleModifier").invoke(0); } catch (_) {}
            try { target.method("set_colorHue").invoke(0); } catch (_) {}
            try { target.method("set_colorSaturation").invoke(0); } catch (_) {}
            try { target.field("scaleModifier").value = 0; } catch (_) {}
            try { target.field("colorHue").value = 0; } catch (_) {}
            try { target.field("colorSaturation").value = 0; } catch (_) {}
            try { target.field("_scaleModifier").value = 0; } catch (_) {}
            try { target.field("_colorHue").value = 0; } catch (_) {}
            try { target.field("_colorSaturation").value = 0; } catch (_) {}
        }
    }

    function getBlueprintGameObject(obj: any): any {
        if (!isObjectAlive(obj)) return null;
        try {
            const go = obj.method("get_gameObject").invoke();
            if (isObjectAlive(go)) return go;
        } catch (_) {}
        try {
            const tf = getObjectTransform(obj);
            const go = tf.method("get_gameObject").invoke();
            return isObjectAlive(go) ? go : null;
        } catch (_) {
            return null;
        }
    }

    function getBlueprintGrabbableItem(obj: any): any {
        if (!isObjectAlive(obj)) return null;
        const candidates: any[] = [obj];
        const go = getBlueprintGameObject(obj);
        if (isObjectAlive(go)) candidates.push(go);

        for (const candidate of candidates) {
            if (!isObjectAlive(candidate)) continue;
            try {
                const typeName = String(candidate.class?.type?.name ?? "");
                if (typeName === "AnimalCompany.GrabbableItem" || /(?:^|\.)GrabbableItem$/.test(typeName)) {
                    return candidate;
                }
            } catch (_) {}
            try {
                const direct = candidate.method("GetComponent", 1).inflate(GBIClass).invoke();
                if (isObjectAlive(direct)) return direct;
            } catch (_) {}
            try {
                const nested = candidate.method("GetComponentInChildren", 1).inflate(GBIClass).invoke(true);
                if (isObjectAlive(nested)) return nested;
            } catch (_) {}
            try {
                const components = candidate.method("GetComponentsInChildren", 1).inflate(Component).invoke(true);
                for (let index = 0; index < getManagedSequenceLength(components); index++) {
                    const component = getManagedSequenceItem(components, index);
                    if (!isObjectAlive(component)) continue;
                    try {
                        const typeName = String(component.class?.type?.name ?? "");
                        if (typeName === "AnimalCompany.GrabbableItem" || /(?:^|\.)GrabbableItem$/.test(typeName)) {
                            return component;
                        }
                    } catch (_) {}
                }
            } catch (_) {}
        }
        return null;
    }

    function serializeBlueprintItem(obj: any, isStuckChild = false): any {
        const gbi = getBlueprintGrabbableItem(obj);
        if (!isObjectAlive(gbi)) return null;
        const args = [true, isStuckChild, 0, 0, isStuckChild, NULL, true, true];
        try {
            const result = gbi.method("Serialize").invoke(...args);
            if (isObjectAlive(result)) return result;
        } catch (_) {}
        try {
            const result = gbi.method("Serialize", 8).invoke(...args);
            if (isObjectAlive(result)) return result;
        } catch (_) {}
        try {
            const result = invokeInstance(gbi.class.method("Serialize"), gbi, ...args);
            if (isObjectAlive(result)) return result;
        } catch (_) {}
        try {
            const result = invokeInstance(gbi.class.method("Serialize", 8), gbi, ...args);
            if (isObjectAlive(result)) return result;
        } catch (_) {}
        return null;
    }

    function createBlueprintItemState(apiItem: any): any {
        if (!apiItem || !GrabbableItemStateClass) return null;
        try {
            const allocated = GrabbableItemStateClass.alloc();
            const state = GrabbableItemStateClass.isValueType ? allocated.unbox() : allocated;
            if (!GrabbableItemStateClass.isValueType) {
                state.method(".ctor", 0).invoke();
            }
            state.method("FromAPI", 5).invoke(apiItem, 1, true, false, true);
            try { state.method("PostInitialize", 0).invoke(); } catch (_) {}
            return state;
        } catch (e) {
            console.error("[Null] Goop Invention state creation failed:", e);
        }
        return null;
    }

    function getBlueprintStuckChildCount(apiItem: any): number {
        try {
            const children = apiItem.field("stuckChildren").value;
            const managedLength = getManagedSequenceLength(children);
            if (managedLength > 0) return managedLength;
            return Number(children?.length ?? 0);
        } catch (_) {}
        return 0;
    }

    function buildBlueprintSerializedStuckChildren(
        rootTransform: any,
        pieces: Array<{ object: any; position: any; rotation: any; itemId: string; settleUntil: number }>,
    ): any {
        if (!ApiUserLoadoutStuckChildClass || !isObjectAlive(rootTransform) || pieces.length <= 0) return null;
        try {
            const singleClass = Il2Cpp.corlib.class("System.Single");
            const inverseRootRotation = Quaternion.method("Inverse", 1).invoke(rootTransform.method("get_rotation").invoke());
            const children: any[] = [];
            for (const piece of pieces) {
                if (!isObjectAlive(piece.object)) return null;
                const childApi = serializeBlueprintItem(piece.object, true) ?? serializeBlueprintItem(piece.object, false);
                if (!childApi) return null;

                const boxed = ApiUserLoadoutStuckChildClass.alloc();
                const child = ApiUserLoadoutStuckChildClass.isValueType ? boxed.unbox() : boxed;
                const localPosition = rootTransform.method("InverseTransformPoint", 1).invoke(piece.position);
                const localRotation = Quaternion.method("op_Multiply", 2).invoke(inverseRootRotation, piece.rotation);
                const localPositionArray = Il2Cpp.array(singleClass, vec3Tuple(localPosition));
                const localRotationArray = Il2Cpp.array(singleClass, quatTuple(localRotation));

                child.field("item").value = childApi;
                child.field("subParentID").value = 0;
                child.field("pos").value = localPositionArray;
                child.field("rot").value = localRotationArray;
                child.field("posePos").value = localPositionArray;
                child.field("poseRot").value = localRotationArray;
                child.field("wasDynamicStuck").value = false;
                children.push(child);
            }
            return Il2Cpp.array(ApiUserLoadoutStuckChildClass, children);
        } catch (e) {
            console.error("[Null] Goop Invention fallback child serialization failed:", e);
            return null;
        }
    }

    function mergeBlueprintInventionApi(rootApi: any, carrierApi: any, rootPiece: any): any {
        if (!rootApi || !carrierApi) return null;
        try {
            const stuckChildren = carrierApi.field("stuckChildren").value;
            rootApi.field("stuckChildren").value = stuckChildren;
            rootApi.field("isBlueprint").value = false;
            if (rootPiece) {
                try { rootApi.field("scaleModifier").value = Number(rootPiece.scaleModifier ?? 0); } catch (_) {}
                try { rootApi.field("colorHue").value = Number(rootPiece.colorHue ?? 0) & 0xff; } catch (_) {}
                try { rootApi.field("colorSaturation").value = Number(rootPiece.colorSaturation ?? 0); } catch (_) {}
            }
            return rootApi;
        } catch (e) {
            console.error("[Null] Goop Invention API merge failed:", e);
        }
        return null;
    }

    function deserializeBlueprintInvention(root: any, apiItem: any): boolean {
        if (!isObjectAlive(root) || !apiItem) return false;
        const gbi = getBlueprintGrabbableItem(root);
        if (!isObjectAlive(gbi)) return false;
        const state = createBlueprintItemState(apiItem);
        if (!state) return false;
        try {
            armMobSpawnSupport(8000);
            networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 8000);
            forceBlueprintNetworkAuthority(root);
            forceBlueprintNetworkAuthority(gbi);
            gbi.method("Deserialize", 5).invoke(state, true, false, false, false);
            requestItemAuthorityDeep(gbi);
            return true;
        } catch (e) {
            console.error("[Null] Goop Invention deserialize failed:", e);
        }
        return false;
    }

    function clampBlueprintByte(value: number): number {
        return Math.max(0, Math.min(255, Math.round(Number.isFinite(value) ? value : 0)));
    }

    function clampBlueprintSByte(value: number): number {
        return Math.max(-128, Math.min(127, Math.round(Number.isFinite(value) ? value : 0)));
    }

    function makeBlueprintSaveItem(piece: BlueprintAssemblyPart): any {
        const appearance = {
            scaleModifier: clampBlueprintSByte(piece.scaleModifier),
            colorHue: clampBlueprintByte(piece.colorHue),
            colorSaturation: clampBlueprintSByte(piece.colorSaturation),
        };
        const result: any = {
            itemID: piece.itemId,
            jsonData: "{}",
            stashPos: -1,
            children: [],
            stuckChildren: [],
            grabPos: [0, 0, 0],
            grabRot: [0, 0, 0, 1],
            state: 0,
            ammo: 0,
            isBlueprint: false,
            ...appearance,
            jellyStrength: 0,
        };

        const sourceApi = serializeBlueprintItem(piece.object, true) ?? serializeBlueprintItem(piece.object, false);
        if (sourceApi) {
            try { result.jsonData = String(sourceApi.field("jsonData").value?.content ?? sourceApi.field("jsonData").value ?? "{}"); } catch (_) {}
            try { result.state = Number(sourceApi.field("state").value ?? 0); } catch (_) {}
            try { result.ammo = Number(sourceApi.field("ammo").value ?? 0); } catch (_) {}
            try { result.jellyStrength = clampBlueprintByte(Number(sourceApi.field("jellyStrength").value ?? 0)); } catch (_) {}
        }
        return result;
    }

    function collectBlueprintSavePart(
        piece: { object: any; position: any; rotation: any; itemId: string; settleUntil: number },
        rootTransform: any,
    ): BlueprintAssemblyPart | null {
        if (!isObjectAlive(piece.object) || !isObjectAlive(rootTransform)) return null;
        try {
            const transform = getObjectTransform(piece.object);
            if (!isObjectAlive(transform)) return null;
            transform.method("set_position").invoke(piece.position);
            transform.method("set_rotation").invoke(piece.rotation);
            const inverseRootRotation = Quaternion.method("Inverse", 1).invoke(rootTransform.method("get_rotation").invoke());
            const appearance = getBlueprintAppearance(piece.object);
            return {
                itemId: piece.itemId,
                object: piece.object,
                transform,
                localPosition: vec3Tuple(rootTransform.method("InverseTransformPoint", 1).invoke(piece.position)),
                localRotation: quatTuple(Quaternion.method("op_Multiply", 2).invoke(inverseRootRotation, piece.rotation)),
                localScale: vec3Tuple(transform.method("get_localScale").invoke()),
                ...appearance,
            };
        } catch (_) {
            return null;
        }
    }

    function buildBlueprintGoopSaveApi(rootTransform: any, parts: BlueprintAssemblyPart[]): any {
        if (!isObjectAlive(rootTransform) || parts.length <= 0) return null;
        try {
            const rootItem = {
                itemID: "item_goop",
                jsonData: "{}",
                stashPos: -1,
                children: [],
                stuckChildren: parts.map((part) => ({
                    item: makeBlueprintSaveItem(part),
                    subParentID: 0,
                    pos: part.localPosition,
                    rot: part.localRotation,
                    posePos: part.localPosition,
                    poseRot: part.localRotation,
                    wasDynamicStuck: false,
                })),
                grabPos: [0, 0, 0],
                grabRot: [0, 0, 0, 1],
                state: 0,
                ammo: 0,
                isBlueprint: false,
                scaleModifier: 0,
                colorHue: 0,
                colorSaturation: 0,
                jellyStrength: 0,
            };
            const previewBuilder = AssemblyCSharp.class("AnimalCompany.GoopInventionPreviewBuilder");
            const parsed = previewBuilder.method("ParseLoadoutItemJson", 1).invoke(Il2Cpp.string(JSON.stringify(rootItem)));
            if (!parsed) return null;
            const childCount = getBlueprintStuckChildCount(parsed);
            if (childCount !== parts.length) {
                console.error(`[Null] Goop save parser produced ${childCount}/${parts.length} invention pieces`);
                return null;
            }
            return parsed;
        } catch (e) {
            console.error("[Null] Goop save invention parsing failed:", e);
            return null;
        }
    }

    function sameIl2CppObject(first: any, second: any): boolean {
        if (!isObjectAlive(first) || !isObjectAlive(second)) return false;
        try { return first.handle.equals(second.handle); } catch (_) {}
        try { return String(first.handle) === String(second.handle); } catch (_) { return first === second; }
    }

    function getBlueprintNetworkComponent(obj: any, componentClass: any): any {
        if (!isObjectAlive(obj) || !componentClass) return null;
        const candidates: any[] = [obj];
        try {
            const go = getBlueprintGameObject(obj);
            if (isObjectAlive(go)) candidates.push(go);
        } catch (_) {}
        try {
            const gbo = getAnyGBO(obj);
            if (isObjectAlive(gbo)) candidates.push(gbo);
        } catch (_) {}
        try {
            const item = getBlueprintGrabbableItem(obj);
            if (isObjectAlive(item)) candidates.push(item);
        } catch (_) {}

        for (const candidate of candidates) {
            if (!isObjectAlive(candidate)) continue;
            try {
                const direct = candidate.method("GetComponent", 1).inflate(componentClass).invoke();
                if (isObjectAlive(direct)) return direct;
            } catch (_) {}
            try {
                const nested = candidate.method("GetComponentInChildren", 1).inflate(componentClass).invoke(true);
                if (isObjectAlive(nested)) return nested;
            } catch (_) {}
            try {
                const parent = candidate.method("GetComponentInParent", 0).inflate(componentClass).invoke();
                if (isObjectAlive(parent)) return parent;
            } catch (_) {}
        }
        return null;
    }

    function getBlueprintGlueComponent(obj: any): any {
        return getBlueprintNetworkComponent(obj, GlueClass);
    }

    function getBlueprintStickyObjectComponent(obj: any): any {
        return getBlueprintNetworkComponent(obj, StickyObjectClass);
    }

    function getBlueprintGlueChildCount(root: any): number | null {
        const glue = getBlueprintGlueComponent(root);
        if (!isObjectAlive(glue)) return null;
        let enumerator: any = null;
        try {
            const children = glue.method("get_gluedObjects", 0).invoke();
            if (!children || children.isNull?.()) return 0;
            const directCount = getManagedSequenceLength(children);
            if (directCount > 0) return directCount;
            enumerator = children.method("GetEnumerator", 0).invoke();
            let count = 0;
            while (count < 256 && !!enumerator.method("MoveNext", 0).invoke()) count++;
            return count;
        } catch (_) {
            return null;
        } finally {
            try { if (enumerator) enumerator.method("Dispose", 0).invoke(); } catch (_) {}
        }
    }

    function pushBlueprintNativeChild(result: any[], candidate: any, rootGbo: any): void {
        if (!isObjectAlive(candidate)) return;
        let child = candidate;
        try {
            const gbo = getAnyGBO(candidate);
            if (isObjectAlive(gbo)) child = gbo;
        } catch (_) {}
        if (!isObjectAlive(child) || sameIl2CppObject(child, rootGbo)) return;
        if (!result.some((known) => sameIl2CppObject(known, child))) result.push(child);
    }

    function getBlueprintAnchorBoundChildren(root: any): any[] {
        const result: any[] = [];
        const rootGbo = getAnyGBO(root);
        if (!isObjectAlive(rootGbo) || !StickyAnchorClass) return result;
        try {
            const anchors = Resources.method("FindObjectsOfTypeAll", 0).inflate(StickyAnchorClass).invoke();
            const count = Math.min(512, getManagedSequenceLength(anchors));
            for (let index = 0; index < count; index++) {
                const anchor = getManagedSequenceItem(anchors, index);
                if (!isObjectAlive(anchor)) continue;
                let parent: any = null;
                try { parent = anchor.method("get_parentGrabbable", 0).invoke(); } catch (_) {}
                let belongsToRoot = sameIl2CppObject(parent, rootGbo);
                if (!belongsToRoot && isObjectAlive(parent)) {
                    try { belongsToRoot = sameIl2CppObject(parent.method("get_rootGrabbable", 0).invoke(), rootGbo); } catch (_) {}
                }
                if (!belongsToRoot) {
                    try { belongsToRoot = sameIl2CppObject(anchor.method("GetRootParentGrabbable", 0).invoke(), rootGbo); } catch (_) {}
                }
                if (!belongsToRoot) continue;
                try { pushBlueprintNativeChild(result, anchor.method("get_stuckObject", 0).invoke(), rootGbo); } catch (_) {}
            }
        } catch (_) {}
        return result;
    }

    function getBlueprintRootBoundChildren(root: any): any[] {
        const result: any[] = [];
        const rootGbo = getAnyGBO(root);
        if (!isObjectAlive(rootGbo)) return result;
        try {
            const objects = Resources.method("FindObjectsOfTypeAll", 0).inflate(GBOClass).invoke();
            const count = Math.min(1024, getManagedSequenceLength(objects));
            for (let index = 0; index < count; index++) {
                const child = getManagedSequenceItem(objects, index);
                if (!isObjectAlive(child) || sameIl2CppObject(child, rootGbo)) continue;
                let childRoot: any = null;
                try { childRoot = child.method("get_rootGrabbable", 0).invoke(); } catch (_) {}
                if (sameIl2CppObject(childRoot, rootGbo)) pushBlueprintNativeChild(result, child, rootGbo);
            }
        } catch (_) {}
        return result;
    }

    function getBlueprintNativeGoopChildren(root: any): any[] {
        const result: any[] = [];
        const rootGbo = getAnyGBO(root);
        if (!isObjectAlive(rootGbo)) return result;
        const glue = getBlueprintGlueComponent(root);
        let enumerator: any = null;
        if (isObjectAlive(glue)) {
            try {
                const children = glue.method("get_gluedObjects", 0).invoke();
                const count = getManagedSequenceLength(children);
                for (let index = 0; index < count; index++) {
                    pushBlueprintNativeChild(result, getManagedSequenceItem(children, index), rootGbo);
                }
                if (result.length === 0 && children && !children.isNull?.()) {
                    enumerator = children.method("GetEnumerator", 0).invoke();
                    while (result.length < 256 && !!enumerator.method("MoveNext", 0).invoke()) {
                        pushBlueprintNativeChild(result, enumerator.method("get_Current", 0).invoke(), rootGbo);
                    }
                }
            } catch (_) {} finally {
                try { if (enumerator) enumerator.method("Dispose", 0).invoke(); } catch (_) {}
            }
        }

        for (const child of getBlueprintAnchorBoundChildren(root)) pushBlueprintNativeChild(result, child, rootGbo);
        for (const child of getBlueprintRootBoundChildren(root)) pushBlueprintNativeChild(result, child, rootGbo);
        return result;
    }

    function getBlueprintNativeLoadedChildCount(root: any): number {
        const nativeChildren = getBlueprintNativeGoopChildren(root);
        if (nativeChildren.length > 0) return nativeChildren.length;
        const glueCount = getBlueprintGlueChildCount(root);
        if (glueCount !== null) return glueCount;
        try {
            const gameObject = getBlueprintGameObject(root);
            const objects = gameObject.method("GetComponentsInChildren", 1).inflate(GBOClass).invoke(true);
            return Math.max(0, getManagedSequenceLength(objects) - 1);
        } catch (_) {}
        return -1;
    }

    function hideBlueprintGlueCarrierVisual(obj: any): void {
        if (!isObjectAlive(obj)) return;
        try {
            const root = getBlueprintGameObject(obj);
            const renderers = root.method("GetComponentsInChildren", 1).inflate(Renderer).invoke(true);
            for (let index = 0; index < getManagedSequenceLength(renderers); index++) {
                try { getManagedSequenceItem(renderers, index).method("set_enabled").invoke(false); } catch (_) {}
            }
        } catch (_) {}
    }

    function forceBlueprintNetworkAuthority(obj: any): void {
        if (!isObjectAlive(obj)) return;
        requestItemAuthorityDeep(obj);
        let networkObject: any = null;
        try { networkObject = getSpawnedItemNetworkObject(obj); } catch (_) {}
        if (!isObjectAlive(networkObject)) return;
        try { networkObject.method("RequestStateAuthority", 0).invoke(); } catch (_) {}
        try { networkObject.method("SetHasStateAuthority", 1).invoke(true); } catch (_) {}
        try {
            const runner = networkObject.method("get_Runner", 0).invoke();
            if (isObjectAlive(runner)) runner.method("SetIsSimulated", 2).invoke(networkObject, true);
        } catch (_) {}
    }

    function getBlueprintNetworkSpawnOverload(runner: any): any {
        if (rpgNetworkSpawnOverload) return rpgNetworkSpawnOverload;
        try {
            for (const method of runner.method("Spawn").overloads()) {
                try {
                    if (method.parameterCount !== 6 || method.isGeneric) continue;
                    const parameters = method.parameters;
                    const prefabType = String(parameters[0].type.name);
                    const positionType = String(parameters[1].type.name);
                    const rotationType = String(parameters[2].type.name);
                    const beforeSpawnType = String(parameters[4].type.name);
                    if (prefabType.indexOf("NetworkObject") < 0 ||
                        (positionType.indexOf("Vector3") < 0 && positionType.indexOf("Nullable") < 0) ||
                        (rotationType.indexOf("Quaternion") < 0 && rotationType.indexOf("Nullable") < 0) ||
                        beforeSpawnType.indexOf("BeforeSpawn") < 0) continue;
                    rpgNetworkSpawnOverload = method;
                    return method;
                } catch (_) {}
            }
        } catch (_) {}
        return null;
    }

    function spawnBlueprintStickyAnchor(root: any, piece: any, position: any, rotation: any): boolean {
        if (!StickyAnchorClass) return false;
        const glue = getBlueprintGlueComponent(root);
        const rootGbo = getAnyGBO(root);
        const childGbo = getAnyGBO(piece);
        if (!isObjectAlive(glue) || !isObjectAlive(rootGbo) || !isObjectAlive(childGbo)) return false;

        let stickyPrefab: any = null;
        let childParent: any = null;
        try { stickyPrefab = glue.field("_stickyPointPrefab").value; } catch (_) {}
        try { childParent = glue.field("_childParent").value; } catch (_) {}
        if (!isObjectAlive(childParent)) {
            try { childParent = rootGbo.field("_rootNetParent").value; } catch (_) {}
        }
        if (!isObjectAlive(stickyPrefab) || !isObjectAlive(childParent)) return false;

        const runner = getNetworkRunnerInstance();
        const spawnMethod = isObjectAlive(runner) ? getBlueprintNetworkSpawnOverload(runner) : null;
        if (!spawnMethod) return false;

        let beforeSpawnClass: any = null;
        try { beforeSpawnClass = Il2Cpp.domain.assembly("Fusion.Runtime").image.class("OnBeforeSpawned"); } catch (_) {}
        if (!beforeSpawnClass) {
            try { beforeSpawnClass = images["PhotonFusionNetworking"].class("Fusion.NetworkRunner").tryNested("OnBeforeSpawned"); } catch (_) {}
        }
        if (!beforeSpawnClass) return false;

        try {
            armMobSpawnSupport(5000);
            networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 5000);
            forceBlueprintNetworkAuthority(root);
            forceBlueprintNetworkAuthority(piece);
            const beforeSpawn = Il2Cpp.delegate(beforeSpawnClass, (_runner: any, networkObject: any) => {
                if (!isObjectAlive(networkObject)) return;
                try {
                    let anchor: any = null;
                    try { anchor = networkObject.method("GetComponent", 1).inflate(StickyAnchorClass).invoke(); } catch (_) {}
                    if (!isObjectAlive(anchor)) {
                        try { anchor = networkObject.method("GetComponentInChildren", 1).inflate(StickyAnchorClass).invoke(true); } catch (_) {}
                    }
                    if (!isObjectAlive(anchor)) return;
                    anchor.method("SetupBeforeSpawn", 5).invoke(childGbo, position, rotation, childParent, true);
                    try { anchor.method("CopyBackingFieldsToState", 1).invoke(true); } catch (_) {}
                } catch (e) {
                    console.error("[Null] Blueprint StickyAnchor setup failed:", e);
                }
            });
            blueprintNetworkSpawnDelegates.push(beforeSpawn);
            if (blueprintNetworkSpawnDelegates.length > 96) blueprintNetworkSpawnDelegates.splice(0, blueprintNetworkSpawnDelegates.length - 96);

            const posArg = buildNullableSpawnArg(spawnMethod.parameters[1].type, true, normalizeSpawnValue(spawnMethod.parameters[1].type, position));
            const rotArg = buildNullableSpawnArg(spawnMethod.parameters[2].type, true, normalizeSpawnValue(spawnMethod.parameters[2].type, rotation));
            const authArg = buildNullableSpawnArg(spawnMethod.parameters[3].type, false, NULL);
            const spawned = spawnMethod.bind(runner).invoke(stickyPrefab, posArg, rotArg, authArg, beforeSpawn, 0);
            return isObjectAlive(spawned);
        } catch (_) {
            return false;
        }
    }

    function attachBlueprintPieceToNetworkRoot(root: any, piece: any, position: any, rotation: any): boolean {
        if (!isObjectAlive(root) || !isObjectAlive(piece)) return false;
        const rootGbo = getAnyGBO(root);
        const childGbo = getAnyGBO(piece);
        if (!isObjectAlive(rootGbo) || !isObjectAlive(childGbo)) return false;
        forceBlueprintNetworkAuthority(rootGbo);
        forceBlueprintNetworkAuthority(childGbo);
        armMobSpawnSupport(5000);
        networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 5000);

        if (spawnBlueprintStickyAnchor(root, piece, position, rotation)) return true;

        const glue = getBlueprintGlueComponent(root);
        if (isObjectAlive(glue)) {
            const childItem = getBlueprintGrabbableItem(piece);
            if (isObjectAlive(childItem)) {
                try {
                    const didStick = glue.method("TryToStickChild", 2).invoke(childItem, position);
                    if (didStick === true) return true;
                } catch (_) {}
            }
            if (tryCallObjectMethodNames(glue, ["CreateChildAnchor"], 3, childGbo, position, rotation)) return true;
        }

        const sticky = getBlueprintStickyObjectComponent(piece);
        if (isObjectAlive(sticky)) {
            const parentTransform = getBlueprintRootTransform(root);
            if (isObjectAlive(parentTransform)) {
                if (tryCallObjectMethodNames(sticky, ["Stick"], 5, position, rotation, parentTransform, true, true)) return true;
                if (tryCallObjectMethodNames(sticky, ["Stick"], 4, position, rotation, parentTransform, true)) return true;
            }
        }
        return false;
    }

    function bakeBlueprintNetworkRoot(root: any): void {
        const glue = getBlueprintGlueComponent(root);
        if (!isObjectAlive(glue)) return;
        requestItemAuthorityDeep(glue);
        networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 2500);
        tryCallObjectMethodNames(glue, ["BakeAllChildren", "Bake"], 0);
    }

    function forEachBlueprintGbo(obj: any, action: (gbo: any) => void): void {
        if (!isObjectAlive(obj)) return;
        let count = 0;
        try {
            const go = getBlueprintGameObject(obj);
            const gbos = go.method("GetComponentsInChildren", 1).inflate(GBOClass).invoke(true);
            count = Number(gbos?.length ?? 0);
            for (let index = 0; index < count; index++) {
                const gbo = gbos.get(index);
                if (isObjectAlive(gbo)) action(gbo);
            }
        } catch (_) {}
        if (count > 0) return;
        const gbo = getAnyGBO(obj);
        if (isObjectAlive(gbo)) action(gbo);
    }

    function getBlueprintItemRigidbody(obj: any): any {
        if (!isObjectAlive(obj)) return null;
        const gbo = getAnyGBO(obj);
        if (isObjectAlive(gbo)) {
            try {
                const body = gbo.method("get_itemRigidbody").invoke();
                if (isObjectAlive(body)) return body;
            } catch (_) {}
            try {
                const body = gbo.field("_rigidbody").value;
                if (isObjectAlive(body)) return body;
            } catch (_) {}
        }
        try {
            const go = getBlueprintGameObject(obj);
            let body = go.method("GetComponent", 1).inflate(Rigidbody).invoke();
            if (isObjectAlive(body)) return body;
            body = go.method("GetComponentInChildren", 1).inflate(Rigidbody).invoke(true);
            return isObjectAlive(body) ? body : null;
        } catch (_) {
            return null;
        }
    }

    function getBlueprintDirectRigidbody(obj: any): any {
        if (!isObjectAlive(obj)) return null;
        const candidates: any[] = [obj];
        const directGbo = getAnyGBO(obj);
        if (isObjectAlive(directGbo) && !sameIl2CppObject(directGbo, obj)) candidates.push(directGbo);
        for (const candidate of candidates) {
            try {
                const body = candidate.method("get_itemRigidbody").invoke();
                if (isObjectAlive(body)) return body;
            } catch (_) {}
            try {
                const body = candidate.field("_rigidbody").value;
                if (isObjectAlive(body)) return body;
            } catch (_) {}
        }
        try {
            const go = getBlueprintGameObject(obj);
            if (!isObjectAlive(go)) return null;
            const body = go.method("GetComponent", 1).inflate(Rigidbody).invoke();
            return isObjectAlive(body) ? body : null;
        } catch (_) {
            return null;
        }
    }

    function ensureBlueprintRootRigidbody(rootGbo: any): any {
        if (!isObjectAlive(rootGbo)) return null;
        let body = getBlueprintDirectRigidbody(rootGbo);
        if (!isObjectAlive(body)) {
            try {
                const go = getBlueprintGameObject(rootGbo);
                if (isObjectAlive(go)) body = addObjectComponent(go, Rigidbody);
            } catch (_) {}
        }
        if (!isObjectAlive(body)) return null;
        try { rootGbo.field("_rigidbody").value = body; } catch (_) {}
        try {
            const directGbo = getAnyGBO(rootGbo);
            if (isObjectAlive(directGbo)) directGbo.field("_rigidbody").value = body;
        } catch (_) {}
        return body;
    }

    function setBlueprintGrabDisabled(obj: any, disabled: boolean): void {
        forEachBlueprintGbo(obj, (gbo) => {
            try { gbo.method("set_forceDisableGrab").invoke(disabled); } catch (_) {}
            try { gbo.field("<forceDisableGrab>k__BackingField").value = disabled; } catch (_) {}
            if (disabled) {
                try { gbo.field("_allowGrabAnywhere").value = false; } catch (_) {}
                try { gbo.field("_useGravity").value = false; } catch (_) {}
                try { gbo.field("_defaultIsKinematic").value = true; } catch (_) {}
                try { gbo.method("set_disableAutoDespawnTimer").invoke(true); } catch (_) {}
                try { gbo.field("_disableAutoDespawnTimer").value = true; } catch (_) {}
            }
        });
    }

    function setBlueprintPieceColliders(obj: any, enabled: boolean): void {
        if (!isObjectAlive(obj)) return;
        try {
            const go = getBlueprintGameObject(obj);
            const colliders = go.method("GetComponentsInChildren", 1).inflate(Collider).invoke(true);
            const colliderCount = Number(colliders?.length ?? 0);
            for (let index = 0; index < colliderCount; index++) {
                try { colliders.get(index).method("set_enabled").invoke(enabled); } catch (_) {}
            }
        } catch (_) {}
    }

    function freezeLocalBlueprintRigidbodies(obj: any): void {
        if (!isObjectAlive(obj)) return;
        try {
            const go = getBlueprintGameObject(obj);
            const bodies = go.method("GetComponentsInChildren", 1).inflate(Rigidbody).invoke(true);
            const bodyCount = Number(bodies?.length ?? 0);
            for (let index = 0; index < bodyCount; index++) freezeRigidbody(bodies.get(index));
        } catch (_) {}
    }

    function removeLocalBlueprintRigidbodies(obj: any): void {
        if (!isObjectAlive(obj)) return;
        try {
            const go = getBlueprintGameObject(obj);
            const bodies = go.method("GetComponentsInChildren", 1).inflate(Rigidbody).invoke(true);
            const bodyCount = Number(bodies?.length ?? 0);
            for (let index = 0; index < bodyCount; index++) {
                try {
                    const body = bodies.get(index);
                    freezeRigidbody(body);
                    try { body.method("set_detectCollisions").invoke(false); } catch (_) {}
                    destroyObject(body);
                } catch (_) {}
            }
        } catch (_) {}
    }

    function isTrackedBlueprintGrabbable(grabbable: any): boolean {
        if (!isObjectAlive(grabbable)) return false;
        for (const piece of blueprintDrawPieces) {
            const pieceGbo = getAnyGBO(piece.object);
            if (sameIl2CppObject(grabbable, pieceGbo)) return true;
            try {
                const root = grabbable.method("get_rootGrabbable").invoke();
                if (sameIl2CppObject(root, pieceGbo)) return true;
            } catch (_) {}
            try {
                const root = pieceGbo.method("get_rootGrabbable").invoke();
                if (sameIl2CppObject(root, grabbable)) return true;
            } catch (_) {}
        }
        return false;
    }

    function releaseBlueprintHands(forceAll: boolean): void {
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (!isObjectAlive(player)) return;
            for (let handIndex = 0; handIndex <= 1; handIndex++) {
                try {
                    const interactor = player.method("GetHandInteractor", 1).invoke(handIndex);
                    if (!isObjectAlive(interactor)) continue;
                    const anchor = interactor.method("get_itemAnchor").invoke();
                    const held = isObjectAlive(anchor) ? anchor.method("get_grabbableObject").invoke() : null;
                    if (isObjectAlive(held) && (forceAll || isTrackedBlueprintGrabbable(held))) {
                        try { held.method("ForceReleaseIfHolding").invoke(); } catch (_) {}
                        try { anchor.method("UnattachObject").invoke(); } catch (_) {}
                        try { anchor.method("RefreshCachedGrabbedObject").invoke(); } catch (_) {}
                    }
                    if (forceAll) {
                        try { interactor.method("ReleaseGrabHandle").invoke(); } catch (_) {}
                    }
                } catch (_) {}
            }
        } catch (_) {}
    }

    function makeBlueprintDrawPieceFrozen(obj: any, position: any, rotation: any): void {
        if (!isObjectAlive(obj)) return;
        try {
            const tf = getObjectTransform(obj);
            if (isObjectAlive(tf)) {
                tf.method("set_position").invoke(position);
                tf.method("set_rotation").invoke(rotation);
            }
        } catch (_) {}
        setBlueprintGrabDisabled(obj, true);
        setBlueprintPieceColliders(obj, true);
        freezeLocalBlueprintRigidbodies(obj);
    }

    function mapBlueprintPieceToRoot(obj: any, rootGbo: any): void {
        if (!isObjectAlive(obj) || !isObjectAlive(rootGbo)) return;
        try {
            const go = getBlueprintGameObject(obj);
            const roots = go.method("GetComponentsInChildren", 1).inflate(GBORootClass).invoke(true);
            const count = Number(roots?.length ?? 0);
            for (let index = 0; index < count; index++) {
                const childRoot = roots.get(index);
                try { childRoot.method("Setup", 1).invoke(rootGbo); } catch (_) {
                    try { childRoot.method("Setup").invoke(rootGbo); } catch (_) {}
                }
            }
        } catch (_) {}
    }

    function routeBlueprintPieceGrabsToRoot(obj: any, rootGbo: any): void {
        if (!isObjectAlive(obj) || !isObjectAlive(rootGbo)) return;
        mapBlueprintPieceToRoot(obj, rootGbo);
        forEachBlueprintGbo(obj, (gbo) => {
            try { gbo.method("set_forceDisableGrab").invoke(true); } catch (_) {}
            try { gbo.field("<forceDisableGrab>k__BackingField").value = true; } catch (_) {}
            try { gbo.field("_allowGrabAnywhere").value = false; } catch (_) {}
        });
    }

    function refreshBlueprintRootGrabShape(obj: any): void {
        const rootGbo = getAnyGBO(obj);
        if (!isObjectAlive(rootGbo)) return;
        try {
            const go = getBlueprintGameObject(rootGbo);
            const roots = go.method("GetComponentsInChildren", 1).inflate(GBORootClass).invoke(true);
            const count = Number(roots?.length ?? 0);
            for (let index = 0; index < count; index++) {
                const childRoot = roots.get(index);
                try { childRoot.method("Setup", 1).invoke(rootGbo); } catch (_) {
                    try { childRoot.method("Setup").invoke(rootGbo); } catch (_) {}
                }
            }
        } catch (_) {}
        forEachBlueprintGbo(rootGbo, (gbo) => {
            const isRoot = sameIl2CppObject(gbo, rootGbo);
            try { gbo.method("set_forceDisableGrab").invoke(!isRoot); } catch (_) {}
            try { gbo.field("<forceDisableGrab>k__BackingField").value = !isRoot; } catch (_) {}
            try { gbo.field("_allowGrabAnywhere").value = isRoot; } catch (_) {}
            if (isRoot) {
                for (const methodName of ["set_allowGrabAnywhere", "set_canBeGrabbed", "set_isGrabbable", "set_disableAutoDespawnTimer"]) {
                    try { gbo.method(methodName, 1).invoke(true); } catch (_) {}
                }
                for (const fieldName of ["allowGrabAnywhere", "canBeGrabbed", "isGrabbable", "disableAutoDespawnTimer", "_disableAutoDespawnTimer"]) {
                    try { gbo.field(fieldName).value = true; } catch (_) {}
                }
            }
        });
        for (const methodName of ["SetupColliders", "RefreshColliders", "RebuildColliders"]) {
            try { rootGbo.method(methodName, 0).invoke(); } catch (_) {}
        }
    }

    function applyBlueprintGoopedGrabSettings(root: any, rootGbo: any): void {
        if (!isObjectAlive(rootGbo)) return;
        forEachBlueprintGbo(root, (gbo) => {
            const isRoot = sameIl2CppObject(gbo, rootGbo);
            try { gbo.method("set_forceDisableGrab", 1).invoke(!isRoot); } catch (_) {}
            try { gbo.field("<forceDisableGrab>k__BackingField").value = !isRoot; } catch (_) {}
            try { gbo.field("_allowGrabAnywhere").value = isRoot; } catch (_) {}
            if (!isRoot) {
                try { gbo.method("set_allowGrabAnywhere", 1).invoke(false); } catch (_) {}
                try { gbo.method("set_defaultIsKinematic", 1).invoke(true); } catch (_) {}
                try { gbo.method("set_useGravity", 1).invoke(false); } catch (_) {}
                try { gbo.method("set_disableAutoDespawnTimer", 1).invoke(true); } catch (_) {}
                try { gbo.field("_defaultIsKinematic").value = true; } catch (_) {}
                try { gbo.field("_useGravity").value = false; } catch (_) {}
                try { gbo.field("_disableAutoDespawnTimer").value = true; } catch (_) {}
                return;
            }
            for (const methodName of ["set_allowGrabAnywhere", "set_canBeGrabbed", "set_isGrabbable", "set_disableAutoDespawnTimer"]) {
                try { gbo.method(methodName, 1).invoke(true); } catch (_) {}
            }
            for (const fieldName of ["allowGrabAnywhere", "_allowGrabAnywhere", "canBeGrabbed", "_canBeGrabbed", "isGrabbable", "_isGrabbable", "disableAutoDespawnTimer", "_disableAutoDespawnTimer"]) {
                try { gbo.field(fieldName).value = true; } catch (_) {}
            }
            try { gbo.method("set_isBlueprint", 1).invoke(false); } catch (_) {}
            try { gbo.method("set_defaultIsKinematic", 1).invoke(false); } catch (_) {}
            try { gbo.method("set_useGravity", 1).invoke(true); } catch (_) {}
            try { gbo.field("_isBlueprint").value = false; } catch (_) {}
            try { gbo.field("_defaultIsKinematic").value = false; } catch (_) {}
            try { gbo.field("_useGravity").value = true; } catch (_) {}
        });
        mapBlueprintPieceToRoot(root, rootGbo);
        forEachBlueprintGbo(root, (gbo) => {
            if (sameIl2CppObject(gbo, rootGbo)) return;
            const body = getBlueprintDirectRigidbody(gbo);
            if (!isObjectAlive(body)) return;
            try { body.method("set_isKinematic", 1).invoke(true); } catch (_) {}
            try { body.method("set_detectCollisions", 1).invoke(false); } catch (_) {}
            try { body.method("set_useGravity", 1).invoke(false); } catch (_) {}
            try { body.method("set_velocity", 1).invoke([0, 0, 0]); } catch (_) {}
            try { body.method("set_angularVelocity", 1).invoke([0, 0, 0]); } catch (_) {}
        });
    }

    function lockNativeBlueprintGoopChildren(root: any, rootGbo: any): void {
        if (!isObjectAlive(rootGbo)) return;
        for (const child of getBlueprintNativeGoopChildren(root)) {
            try { mapBlueprintPieceToRoot(child, rootGbo); } catch (_) {}
            try { setBlueprintPieceColliders(child, true); } catch (_) {}
            forEachBlueprintGbo(child, (gbo) => {
                if (sameIl2CppObject(gbo, rootGbo)) return;
                try { gbo.method("UpdateRootParent", 0).invoke(); } catch (_) {}
                try { gbo.method("set_forceDisableGrab", 1).invoke(true); } catch (_) {}
                try { gbo.field("<forceDisableGrab>k__BackingField").value = true; } catch (_) {}
                try { gbo.method("set_allowGrabAnywhere", 1).invoke(false); } catch (_) {}
                try { gbo.field("_allowGrabAnywhere").value = false; } catch (_) {}
                try { gbo.method("set_defaultIsKinematic", 1).invoke(true); } catch (_) {}
                try { gbo.method("set_useGravity", 1).invoke(false); } catch (_) {}
                try { gbo.method("set_disableAutoDespawnTimer", 1).invoke(true); } catch (_) {}
                try { gbo.field("_defaultIsKinematic").value = true; } catch (_) {}
                try { gbo.field("_useGravity").value = false; } catch (_) {}
                try { gbo.field("_disableAutoDespawnTimer").value = true; } catch (_) {}
                const body = getBlueprintDirectRigidbody(gbo);
                if (!isObjectAlive(body)) return;
                try { body.method("set_velocity", 1).invoke([0, 0, 0]); } catch (_) {}
                try { body.method("set_angularVelocity", 1).invoke([0, 0, 0]); } catch (_) {}
                try { body.method("set_detectCollisions", 1).invoke(false); } catch (_) {}
                try { body.method("set_isKinematic", 1).invoke(true); } catch (_) {}
                try { body.method("set_useGravity", 1).invoke(false); } catch (_) {}
            });
        }
    }

    function makeBlueprintRootGrabbable(obj: any): void {
        if (!isObjectAlive(obj)) return;
        const rootGbo = getAnyGBO(obj);
        if (!isObjectAlive(rootGbo)) return;

        setBlueprintPieceColliders(obj, true);
        try { rootGbo.method("set_forceDisableGrab").invoke(false); } catch (_) {}
        try { rootGbo.field("<forceDisableGrab>k__BackingField").value = false; } catch (_) {}
        try { rootGbo.field("_allowGrabAnywhere").value = true; } catch (_) {}
        try { rootGbo.field("_useGravity").value = true; } catch (_) {}
        try { rootGbo.field("_defaultIsKinematic").value = false; } catch (_) {}
        try { rootGbo.method("set_isBlueprint").invoke(false); } catch (_) {}
        try { rootGbo.field("_isBlueprint").value = false; } catch (_) {}
        const rootItem = getBlueprintGrabbableItem(obj);
        if (isObjectAlive(rootItem)) {
            try { rootItem.method("set_isBlueprint", 1).invoke(false); } catch (_) {}
            try { rootItem.field("_isBlueprint").value = false; } catch (_) {}
        }
        applyBlueprintGoopedGrabSettings(obj, rootGbo);
        lockNativeBlueprintGoopChildren(obj, rootGbo);

        try {
            const body = ensureBlueprintRootRigidbody(rootGbo);
            if (isObjectAlive(body)) {
                try { body.method("set_detectCollisions").invoke(true); } catch (_) {}
                try { body.method("set_constraints").invoke(0); } catch (_) {}
                try { body.method("set_isKinematic").invoke(false); } catch (_) {}
                try { body.method("set_useGravity").invoke(true); } catch (_) {}
                try { body.method("set_velocity").invoke([0, 0, 0]); } catch (_) {}
                try { body.method("set_angularVelocity").invoke([0, 0, 0]); } catch (_) {}
                try { body.method("WakeUp").invoke(); } catch (_) {}
            }
        } catch (_) {}
        refreshBlueprintRootGrabShape(obj);
        for (const methodName of [
            "HandleChildStuckObjectsUpdated", "UpdateTotalMass", "UpdateRootParent",
            "UpdateDetectCollisions", "UpdateIsKinematic", "UpdateIsFrozen", "SetupColliders",
        ]) {
            try { rootGbo.method(methodName, 0).invoke(); } catch (_) {}
        }
    }

    function makeBlueprintRootReady(obj: any): void {
        if (!isObjectAlive(obj)) return;
        const rootGbo = getAnyGBO(obj);
        if (!isObjectAlive(rootGbo)) return;
        try { rootGbo.method("set_forceDisableGrab").invoke(false); } catch (_) {}
        try { rootGbo.field("<forceDisableGrab>k__BackingField").value = false; } catch (_) {}
        for (const methodName of ["set_allowGrabAnywhere", "set_canBeGrabbed", "set_isGrabbable", "set_disableAutoDespawnTimer"]) {
            try { rootGbo.method(methodName, 1).invoke(true); } catch (_) {}
        }
        for (const fieldName of ["_allowGrabAnywhere", "allowGrabAnywhere", "_canBeGrabbed", "canBeGrabbed", "_isGrabbable", "isGrabbable", "_disableAutoDespawnTimer", "disableAutoDespawnTimer"]) {
            try { rootGbo.field(fieldName).value = true; } catch (_) {}
        }
        try { rootGbo.method("set_isBlueprint").invoke(false); } catch (_) {}
        try { rootGbo.field("_isBlueprint").value = false; } catch (_) {}
        try { rootGbo.method("set_defaultIsKinematic").invoke(false); } catch (_) {}
        try { rootGbo.field("_defaultIsKinematic").value = false; } catch (_) {}
        try { rootGbo.method("set_useGravity").invoke(true); } catch (_) {}
        try { rootGbo.field("_useGravity").value = true; } catch (_) {}
        applyBlueprintGoopedGrabSettings(obj, rootGbo);
        refreshBlueprintRootGrabShape(obj);
        const body = ensureBlueprintRootRigidbody(rootGbo);
        if (!isObjectAlive(body)) return;
        try { body.method("set_detectCollisions", 1).invoke(true); } catch (_) {}
        try { body.method("set_constraints", 1).invoke(0); } catch (_) {}
        try { body.method("set_isKinematic", 1).invoke(false); } catch (_) {}
        try { body.method("set_useGravity", 1).invoke(true); } catch (_) {}
        try { body.method("WakeUp", 0).invoke(); } catch (_) {}
    }

    function getBlueprintRootTransform(obj: any): any {
        try {
            const gbo = getAnyGBO(obj);
            if (isObjectAlive(gbo)) {
                const tf = getObjectTransform(gbo);
                if (isObjectAlive(tf)) return tf;
                try {
                    const viewRoot = gbo.field("_viewRoot").value;
                    if (isObjectAlive(viewRoot)) return viewRoot;
                } catch (_) {}
            }
        } catch (_) {}
        try { return getObjectTransform(obj); } catch (_) { return null; }
    }

    function makeBlueprintChildPart(obj: any, rootGbo: any): void {
        if (!isObjectAlive(obj)) return;
        setBlueprintPieceColliders(obj, true);
        forEachBlueprintGbo(obj, (gbo) => {
            try { gbo.method("set_isBlueprint", 1).invoke(false); } catch (_) {}
            try { gbo.field("_isBlueprint").value = false; } catch (_) {}
            try { gbo.method("set_disableAutoDespawnTimer", 1).invoke(true); } catch (_) {}
            try { gbo.field("_disableAutoDespawnTimer").value = true; } catch (_) {}
        });
        removeLocalBlueprintRigidbodies(obj);
        routeBlueprintPieceGrabsToRoot(obj, rootGbo);
    }

    function getBlueprintAppearance(obj: any): { scaleModifier: number; colorHue: number; colorSaturation: number } {
        const result = { scaleModifier: 0, colorHue: 0, colorSaturation: 0 };
        const gbo = getAnyGBO(obj);
        if (!isObjectAlive(gbo)) return result;
        try { result.scaleModifier = Number(gbo.method("get_scaleModifier").invoke()); } catch (_) {
            try { result.scaleModifier = Number(gbo.field("_scaleModifier").value); } catch (_) {}
        }
        try { result.colorHue = Number(gbo.method("get_colorHue").invoke()); } catch (_) {
            try { result.colorHue = Number(gbo.field("_colorHue").value); } catch (_) {}
        }
        try { result.colorSaturation = Number(gbo.method("get_colorSaturation").invoke()); } catch (_) {
            try { result.colorSaturation = Number(gbo.field("_colorSaturation").value); } catch (_) {}
        }
        return result;
    }

    function applyBlueprintAppearance(obj: any, appearance: { scaleModifier: number; colorHue: number; colorSaturation: number }): void {
        forEachBlueprintGbo(obj, (gbo) => {
            try { gbo.method("set_scaleModifier").invoke(appearance.scaleModifier); } catch (_) {}
            try { gbo.method("set_colorHue").invoke(appearance.colorHue); } catch (_) {}
            try { gbo.method("set_colorSaturation").invoke(appearance.colorSaturation); } catch (_) {}
            try { gbo.field("_scaleModifier").value = appearance.scaleModifier; } catch (_) {}
            try { gbo.field("_colorHue").value = appearance.colorHue; } catch (_) {}
            try { gbo.field("_colorSaturation").value = appearance.colorSaturation; } catch (_) {}
        });
    }

    function blueprintGrabbableBelongsToAssembly(assembly: BlueprintAssembly, held: any): boolean {
        if (!isObjectAlive(held)) return false;
        const rootGbo = getAnyGBO(assembly.root);
        if (!isObjectAlive(rootGbo)) return false;
        if (sameIl2CppObject(held, rootGbo) || sameIl2CppObject(held, assembly.root)) return true;
        try {
            const heldRoot = held.method("get_rootGrabbable").invoke();
            if (sameIl2CppObject(heldRoot, rootGbo)) return true;
        } catch (_) {}
        for (const part of assembly.parts) {
            const partGbo = getAnyGBO(part.object);
            if (!isObjectAlive(partGbo)) continue;
            if (sameIl2CppObject(held, partGbo)) return true;
            try {
                const partRoot = partGbo.method("get_rootGrabbable").invoke();
                if (sameIl2CppObject(held, partRoot)) return true;
            } catch (_) {}
        }
        return false;
    }

    function blueprintHandStateReady(handIndex: number): boolean {
        try {
            const localPlayer = NetPlayer.method("get_localPlayer").invoke();
            const interactor = localPlayer.method("GetHandInteractor", 1).invoke(handIndex);
            if (!isObjectAlive(interactor)) return false;
            const anchor = interactor.field("_itemAnchor").value;
            return isObjectAlive(anchor);
        } catch (_) {
            return false;
        }
    }

    function getBlueprintHeldHand(assembly: BlueprintAssembly): number {
        try {
            const localPlayer = NetPlayer.method("get_localPlayer").invoke();
            for (let handIndex = 0; handIndex <= 1; handIndex++) {
                if (blueprintGrabbableBelongsToAssembly(assembly, getPlayerHeldGrabbable(localPlayer, handIndex))) return handIndex;
            }
        } catch (_) {}
        return -1;
    }

    function getRemoteBlueprintHolder(assembly: BlueprintAssembly): any {
        for (const player of getAllNetPlayersList(false)) {
            if (!isObjectAlive(player)) continue;
            for (let handIndex = 0; handIndex <= 1; handIndex++) {
                try {
                    const held = getPlayerHeldGrabbable(player, handIndex);
                    if (blueprintGrabbableBelongsToAssembly(assembly, held)) return player;
                } catch (_) {}
            }
        }
        return null;
    }

    function tryAttachBlueprintToHand(assembly: BlueprintAssembly): boolean {
        if (!assembly.restoreToHand || !isObjectAlive(assembly.root) || !isObjectAlive(assembly.rootTransform)) return false;
        const rootGbo = getAnyGBO(assembly.root);
        if (!isObjectAlive(rootGbo)) return false;
        const handIndex = assembly.heldHand === 0 ? 0 : 1;
        try {
            const localPlayer = NetPlayer.method("get_localPlayer").invoke();
            const interactor = localPlayer.method("GetHandInteractor", 1).invoke(handIndex);
            if (!isObjectAlive(interactor)) return false;
            let anchor: any = null;
            try { anchor = interactor.field("_itemAnchor").value; } catch (_) {}
            if (!isObjectAlive(anchor)) try { anchor = interactor.method("get_itemAnchor").invoke(); } catch (_) {}
            if (!isObjectAlive(anchor)) return false;

            const currentlyHeld = getPlayerHeldGrabbable(localPlayer, handIndex);
            if (isObjectAlive(currentlyHeld)) return blueprintGrabbableBelongsToAssembly(assembly, currentlyHeld);

            const handTransform = handIndex === 1 ? rightHand : leftHand;
            if (!isObjectAlive(handTransform)) return false;
            assembly.rootTransform.method("set_position").invoke(handTransform.method("get_position").invoke());
            assembly.rootTransform.method("set_rotation").invoke(handTransform.method("get_rotation").invoke());

            for (const methodName of ["RPC_AttachObject", "AttachObject"]) {
                try {
                    anchor.method(methodName, 1).invoke(rootGbo);
                    try { anchor.method("RefreshCachedGrabbedObject").invoke(); } catch (_) {}
                    return true;
                } catch (_) {}
            }
        } catch (_) {}
        return false;
    }

    function maintainBlueprintHandRestore(assembly: BlueprintAssembly): void {
        if (assembly.restoreInProgress || !assembly.restoreToHand || !isObjectAlive(assembly.root) || Date.now() > assembly.handRestoreUntil) return;
        if (Date.now() < assembly.handRestoreRetryAt) return;
        assembly.handRestoreRetryAt = Date.now() + 900;
        if (getBlueprintHeldHand(assembly) >= 0) {
            assembly.handRestoreUntil = 0;
            return;
        }
        tryAttachBlueprintToHand(assembly);
    }

    function attachPieceToBlueprintRoot(piece: { object: any; position: any; rotation: any; itemId: string; settleUntil: number }, root: any, rootTransform: any, rootGbo: any): BlueprintAssemblyPart | null {
        if (!isObjectAlive(piece.object) || !isObjectAlive(rootTransform) || !isObjectAlive(rootGbo)) return null;
        try {
            const tf = getObjectTransform(piece.object);
            if (!isObjectAlive(tf)) return null;
            tf.method("set_position").invoke(piece.position);
            tf.method("set_rotation").invoke(piece.rotation);
            const attached = attachBlueprintPieceToNetworkRoot(root, piece.object, piece.position, piece.rotation);
            if (!attached) return null;
            const appearance = getBlueprintAppearance(piece.object);
            const inverseRootRotation = Quaternion.method("Inverse", 1).invoke(rootTransform.method("get_rotation").invoke());
            return {
                itemId: piece.itemId,
                object: piece.object,
                transform: tf,
                localPosition: vec3Tuple(rootTransform.method("InverseTransformPoint", 1).invoke(piece.position)),
                localRotation: quatTuple(Quaternion.method("op_Multiply", 2).invoke(inverseRootRotation, piece.rotation)),
                localScale: vec3Tuple(tf.method("get_localScale").invoke()),
                ...appearance,
            };
        } catch (_) {
            return null;
        }
    }

    function getTrackerSessionValueRoomCode(value: any): string {
        const direct = extractTrackerRoomCode(value);
        if (isValidTrackerRoomCode(direct)) return direct;
        for (const methodName of ["get_Name", "get_name", "get_SessionName", "get_sessionName", "get_RoomCode", "get_roomCode", "get_CurrentRoomCode", "get_currentRoomCode", "get_SessionInfo", "get_sessionInfo", "get_CurrentRoom", "get_currentRoom", "get_CurrentSession", "get_currentSession"]) {
            try {
                const code = extractTrackerRoomCode(value.method(methodName, 0).invoke());
                if (isValidTrackerRoomCode(code)) return code;
            } catch (_) {}
        }
        for (const fieldName of ["Name", "name", "SessionName", "sessionName", "RoomCode", "roomCode", "CurrentRoomCode", "currentRoomCode", "SessionInfo", "sessionInfo", "_sessionInfo", "CurrentRoom", "currentRoom", "_currentRoom"]) {
            try {
                const code = extractTrackerRoomCode(value.field(fieldName).value);
                if (isValidTrackerRoomCode(code)) return code;
            } catch (_) {}
        }
        return "";
    }

    function getCurrentLobbyKey(): string {
        const runner = getNetworkRunnerInstance();
        const owners: any[] = [];
        const add = (owner: any): void => {
            if (isObjectAlive(owner) && !owners.some((candidate) => sameIl2CppObject(candidate, owner))) owners.push(owner);
        };
        add(runner);
        for (const owner of getTrackerFastOwners()) add(owner);

        for (const owner of owners) {
            const direct = getTrackerSessionValueRoomCode(owner);
            if (isValidTrackerRoomCode(direct)) return `session:${direct}`;
            for (const child of getTrackerFastChildren(owner)) {
                const childCode = getTrackerSessionValueRoomCode(child);
                if (isValidTrackerRoomCode(childCode)) return `session:${childCode}`;
            }
        }
        if (isObjectAlive(runner)) {
            try { return `runner:${String(runner.handle)}`; } catch (_) { return "runner:active"; }
        }
        return "";
    }

    function scheduleBlueprintAssemblyRestore(assembly: BlueprintAssembly, delayMs = 5000): void {
        if (activeBlueprintRestore === assembly) activeBlueprintRestore = null;
        assembly.root = null;
        assembly.rootTransform = null;
        assembly.parts = [];
        assembly.restoreAfter = Date.now() + delayMs;
        assembly.restoreIndex = 0;
        assembly.restoreAttempts = 0;
        assembly.restoreInProgress = false;
        assembly.nativeRestorePending = false;
        assembly.integrityCheckAt = 0;
        assembly.handRestoreUntil = 0;
        assembly.handRestoreRetryAt = 0;
    }

    function startBlueprintAssemblyRestore(assembly: BlueprintAssembly, lobbyKey: string): void {
        if (activeBlueprintRestore && activeBlueprintRestore !== assembly && activeBlueprintRestore.restoreInProgress) {
            assembly.restoreAfter = Date.now() + 500;
            return;
        }
        if (assembly.restoreToHand) {
            const handTransform = assembly.heldHand === 0 ? leftHand : rightHand;
            if (!isObjectAlive(handTransform)) {
                assembly.restoreAfter = Date.now() + 500;
                return;
            }
            if (isObjectAlive(handTransform)) {
                try { assembly.rootPosition = vec3Tuple(handTransform.method("get_position").invoke()); } catch (_) {}
                try { assembly.rootRotation = quatTuple(handTransform.method("get_rotation").invoke()); } catch (_) {}
            }
        }
        activeBlueprintRestore = assembly;
        const root = spawnItemAtPos(assembly.rootItemId, assembly.rootPosition, assembly.rootRotation);
        if (!isObjectAlive(root)) {
            if (activeBlueprintRestore === assembly) activeBlueprintRestore = null;
            assembly.restoreAfter = Date.now() + 900;
            return;
        }
        const rootGbo = getAnyGBO(root);
        const rootTransform = getBlueprintRootTransform(root);
        if (!isObjectAlive(rootGbo) || !isObjectAlive(rootTransform)) {
            destroyObject(root);
            if (activeBlueprintRestore === assembly) activeBlueprintRestore = null;
            assembly.restoreAfter = Date.now() + 900;
            return;
        }

        assembly.root = root;
        assembly.rootTransform = rootTransform;
        assembly.parts = [];
        assembly.restoreIndex = 0;
        assembly.restoreAttempts = 0;
        assembly.restoreInProgress = true;
        assembly.nativeRestorePending = !!assembly.nativeApiItem;
        assembly.lobbyKey = lobbyKey;
        assembly.integrityCheckAt = 0;
        applyBlueprintAppearance(root, assembly);
        try { rootTransform.method("set_localScale").invoke(assembly.rootLocalScale); } catch (_) {}
        setBlueprintGrabDisabled(root, true);
        makeBlueprintDrawPieceFrozen(root, assembly.rootPosition, assembly.rootRotation);
        if (assembly.nativeRestorePending && !deserializeBlueprintInvention(root, assembly.nativeApiItem)) {
            assembly.nativeRestorePending = false;
            assembly.restoreInProgress = false;
            assembly.restoreAfter = Date.now() + 1200;
            if (activeBlueprintRestore === assembly) activeBlueprintRestore = null;
            destroyObject(root);
            assembly.root = null;
            assembly.rootTransform = null;
            return;
        }
        blueprintRestoreStepAt = Date.now() + 250;
    }

    function continueBlueprintAssemblyRestore(assembly: BlueprintAssembly): void {
        if (!assembly.restoreInProgress || Date.now() < blueprintRestoreStepAt) return;
        if (!isObjectAlive(assembly.root) || !isObjectAlive(assembly.rootTransform)) {
            scheduleBlueprintAssemblyRestore(assembly, 900);
            return;
        }

        if (assembly.nativeRestorePending) {
            assembly.nativeRestorePending = false;
            makeBlueprintRootGrabbable(assembly.root);
            assembly.restoreInProgress = false;
            if (activeBlueprintRestore === assembly) activeBlueprintRestore = null;
            assembly.restoreAfter = 0;
            assembly.integrityCheckAt = Date.now() + (menuPerformanceMode ? 9000 : 5000);
            if (assembly.restoreToHand) {
                assembly.handRestoreUntil = Date.now() + 12000;
                assembly.handRestoreRetryAt = 0;
            }
            blueprintFinalRoot = assembly.root;
            blueprintFinalRefreshAt = Date.now() + 250;
            maintainBlueprintHandRestore(assembly);
            console.log(`[Null] restored Goop Invention with ${getBlueprintStuckChildCount(assembly.nativeApiItem) + 1} pieces`);
            return;
        }

        if (assembly.restoreIndex >= assembly.savedParts.length) {
            makeBlueprintRootGrabbable(assembly.root);
            assembly.restoreInProgress = false;
            if (activeBlueprintRestore === assembly) activeBlueprintRestore = null;
            assembly.restoreAfter = 0;
            assembly.integrityCheckAt = Date.now() + (menuPerformanceMode ? 9000 : 5000);
            if (assembly.restoreToHand) {
                assembly.handRestoreUntil = Date.now() + 12000;
                assembly.handRestoreRetryAt = 0;
            }
            blueprintFinalRoot = assembly.root;
            blueprintFinalRefreshAt = Date.now() + 250;
            maintainBlueprintHandRestore(assembly);
            console.log(`[Null] restored blueprint with ${assembly.savedParts.length + 1} pieces`);
            return;
        }

        const saved = assembly.savedParts[assembly.restoreIndex];
        const spawned = spawnItemAtPos(saved.itemId, assembly.rootPosition, assembly.rootRotation);
        if (!isObjectAlive(spawned)) {
            assembly.restoreAttempts++;
            blueprintRestoreStepAt = Date.now() + Math.min(1200, 250 + (assembly.restoreAttempts * 100));
            return;
        }

        try {
            const rootGbo = getAnyGBO(assembly.root);
            const transform = getObjectTransform(spawned);
            if (!isObjectAlive(rootGbo) || !isObjectAlive(transform)) throw new Error("blueprint restore transform unavailable");
            makeBlueprintDrawPieceFrozen(spawned, assembly.rootPosition, assembly.rootRotation);
            applyBlueprintAppearance(spawned, saved);
            if (!attachBlueprintPieceToNetworkRoot(assembly.root, spawned, assembly.rootPosition, assembly.rootRotation)) throw new Error("blueprint restore anchor unavailable");
            transform.method("SetParent", 2).invoke(assembly.rootTransform, false);
            transform.method("set_localPosition").invoke(saved.localPosition);
            transform.method("set_localRotation").invoke(saved.localRotation);
            transform.method("set_localScale").invoke(saved.localScale);
            makeBlueprintChildPart(spawned, rootGbo);
            assembly.parts.push({ ...saved, object: spawned, transform });
            assembly.restoreIndex++;
            assembly.restoreAttempts = 0;
            blueprintRestoreStepAt = Date.now() + 250;
        } catch (_) {
            destroyObject(spawned);
            assembly.restoreAttempts++;
            blueprintRestoreStepAt = Date.now() + 400;
        }
    }

    function syncBlueprintAssembly(assembly: BlueprintAssembly, lobbyKey: string, lobbyStable = true): boolean {
        const now = Date.now();
        if (!isObjectAlive(assembly.root) || !isObjectAlive(assembly.rootTransform)) {
            if (!assembly.restoreInProgress && Date.now() >= assembly.restoreAfter && lobbyKey.length > 0 && lobbyStable) {
                startBlueprintAssemblyRestore(assembly, lobbyKey);
            }
            continueBlueprintAssemblyRestore(assembly);
            return true;
        }

        try {
            assembly.rootPosition = vec3Tuple(assembly.rootTransform.method("get_position").invoke());
            assembly.rootRotation = quatTuple(assembly.rootTransform.method("get_rotation").invoke());
            assembly.rootLocalScale = vec3Tuple(assembly.rootTransform.method("get_localScale").invoke());
            const appearance = getBlueprintAppearance(assembly.root);
            assembly.scaleModifier = appearance.scaleModifier;
            assembly.colorHue = appearance.colorHue;
            assembly.colorSaturation = appearance.colorSaturation;
        } catch (_) {
            scheduleBlueprintAssemblyRestore(assembly, 900);
            return true;
        }
        if (now >= assembly.integrityCheckAt) {
            const liveParts: BlueprintAssemblyPart[] = [];
            for (const part of assembly.parts) {
                if (!isObjectAlive(part.object) || !isObjectAlive(part.transform)) continue;
                try {
                    let parent: any = null;
                    try { parent = part.transform.method("get_parent").invoke(); } catch (_) {}
                    if (!sameIl2CppObject(parent, assembly.rootTransform)) {
                        part.transform.method("SetParent", 2).invoke(assembly.rootTransform, false);
                        part.transform.method("set_localPosition").invoke(part.localPosition);
                        part.transform.method("set_localRotation").invoke(part.localRotation);
                    }
                    part.transform.method("set_localScale").invoke(part.localScale);
                    liveParts.push(part);
                } catch (_) {}
            }
            assembly.parts = liveParts;
            makeBlueprintRootReady(assembly.root);
            assembly.integrityCheckAt = Date.now() + (menuPerformanceMode ? 12000 : 8000);
        }
        if (assembly.restoreInProgress) continueBlueprintAssemblyRestore(assembly);
        if (!assembly.presenceCheckAt || now >= assembly.presenceCheckAt) {
            assembly.presenceCheckAt = now + 10000;
            const heldHand = getBlueprintHeldHand(assembly);
            if (heldHand >= 0) {
                assembly.heldHand = heldHand;
                assembly.restoreToHand = true;
                assembly.remoteHeld = false;
                assembly.handRestoreUntil = 0;
            } else if (getRemoteBlueprintHolder(assembly)) {
                assembly.remoteHeld = true;
                assembly.restoreToHand = false;
            } else if (!assembly.restoreInProgress && assembly.autoRestore) {
                assembly.remoteHeld = false;
                assembly.restoreToHand = true;
            }
            maintainBlueprintHandRestore(assembly);
        }
        return true;
    }

    function syncBlueprintAssemblies(): void {
        if (blueprintAssemblies.length <= 0) return;
        const now = Date.now();
        if (now < blueprintAssemblySyncAt) return;
        blueprintAssemblySyncAt = now + (menuPerformanceMode ? 10000 : 5000);
        const lobbyKey = getCurrentLobbyKey();
        if (lobbyKey.length > 0 && blueprintLobbyKey.length <= 0) {
            blueprintLobbyKey = lobbyKey;
            blueprintLobbyStableSince = now;
        }
        if (lobbyKey.length > 0 && blueprintLobbyKey.length > 0 && lobbyKey !== blueprintLobbyKey) {
            blueprintLobbyKey = lobbyKey;
            blueprintLobbyStableSince = now;
            activeBlueprintRestore = null;
            blueprintAssemblies = blueprintAssemblies.filter((assembly) => assembly.restoreToHand && !assembly.remoteHeld);
            for (const assembly of blueprintAssemblies) scheduleBlueprintAssemblyRestore(assembly, 900);
        }
        if (activeBlueprintRestore && !activeBlueprintRestore.restoreInProgress) activeBlueprintRestore = null;
        const lobbyStable = lobbyKey.length > 0 && now - blueprintLobbyStableSince >= 1200;
        for (const assembly of blueprintAssemblies) syncBlueprintAssembly(assembly, lobbyKey, lobbyStable);
    }

    function setBlueprintObjectVisualVisible(obj: any, visible: boolean): void {
        if (!isObjectAlive(obj)) return;
        try {
            const gameObject = getBlueprintGameObject(obj);
            const renderers = gameObject.method("GetComponentsInChildren", 1).inflate(Renderer).invoke(true);
            for (let index = 0; index < getManagedSequenceLength(renderers); index++) {
                try { getManagedSequenceItem(renderers, index).method("set_enabled", 1).invoke(visible); } catch (_) {}
            }
        } catch (_) {}
    }

    function restorePendingBlueprintDrawing(pending: PendingBlueprintGoopLoad, reason: string): void {
        try { if (isObjectAlive(pending.root)) destroyObject(pending.root); } catch (_) {}
        for (const piece of pending.originalPieces) {
            try {
                if (!isObjectAlive(piece.object)) continue;
                setBlueprintObjectVisualVisible(piece.object, true);
                makeBlueprintDrawPieceFrozen(piece.object, piece.position, piece.rotation);
            } catch (_) {}
        }
        pendingBlueprintGoopLoad = null;
        blueprintDrawEnabled = true;
        blueprintDrawDelay = Date.now() + 250;
        blueprintDrawFreezeDelay = Date.now() + 250;
        console.error("[Null] Goop save invention " + reason + "; the drawing was restored without releasing its pieces");
    }

    function finishPendingBlueprintGoopLoad(pending: PendingBlueprintGoopLoad): void {
        const now = Date.now();
        const root = pending.root;
        const rootTransform = pending.rootTransform;
        if (!isObjectAlive(root) || !isObjectAlive(rootTransform)) {
            restorePendingBlueprintDrawing(pending, "lost its root");
            return;
        }
        requestItemAuthorityDeep(root);
        makeBlueprintRootGrabbable(root);
        const lobbyKey = getCurrentLobbyKey();
        if (lobbyKey.length > 0) {
            blueprintLobbyKey = lobbyKey;
            if (blueprintLobbyStableSince <= 0) blueprintLobbyStableSince = now;
        }
        const rootAppearance = getBlueprintAppearance(root);
        blueprintAssemblies.push({
            rootItemId: "item_goop",
            root,
            rootTransform,
            nativeApiItem: pending.inventionApi,
            rootPosition: vec3Tuple(rootTransform.method("get_position").invoke()),
            rootRotation: quatTuple(rootTransform.method("get_rotation").invoke()),
            rootLocalScale: vec3Tuple(rootTransform.method("get_localScale").invoke()),
            parts: [],
            savedParts: pending.savedParts,
            restoreAfter: Number.MAX_SAFE_INTEGER,
            restoreIndex: 0,
            restoreAttempts: 0,
            restoreInProgress: false,
            nativeRestorePending: false,
            lobbyKey,
            ...rootAppearance,
            heldHand: -1,
            restoreToHand: false,
            autoRestore: false,
            remoteHeld: false,
            handRestoreUntil: 0,
            handRestoreRetryAt: 0,
            integrityCheckAt: now + 3500,
        });
        const assemblyLimit = menuPerformanceMode ? 3 : 8;
        if (blueprintAssemblies.length > assemblyLimit) blueprintAssemblies.shift();
        blueprintPendingPartSetup = [];
        blueprintPartSetupAt = 0;
        blueprintAssemblySyncAt = now + 5000;
        blueprintFinalRoot = root;
        blueprintFinalRefreshAt = 0;
        pendingBlueprintGoopLoad = null;
        console.log(`[Null] saved Goop invention created with ${pending.savedParts.length} pieces`);
    }

    function runPendingBlueprintGoopLoad(): void {
        const pending = pendingBlueprintGoopLoad;
        if (!pending) return;
        const now = Date.now();
        if (now < pending.nextCheckAt) return;
        pending.nextCheckAt = now + (menuPerformanceMode ? 95 : 55);
        if (!isObjectAlive(pending.root) || !isObjectAlive(pending.rootTransform)) {
            restorePendingBlueprintDrawing(pending, "lost its root");
            return;
        }

        setBlueprintGrabDisabled(pending.root, true);
        setBlueprintPieceColliders(pending.root, false);
        freezeLocalBlueprintRigidbodies(pending.root);
        const nativeChildren = getBlueprintNativeGoopChildren(pending.root);
        for (const child of nativeChildren) {
            try {
                setBlueprintGrabDisabled(child, true);
                setBlueprintPieceColliders(child, false);
                freezeLocalBlueprintRigidbodies(child);
            } catch (_) {}
        }

        if (pending.confirmedAt > 0) {
            if (now - pending.confirmedAt >= (menuPerformanceMode ? 650 : 420)) {
                finishPendingBlueprintGoopLoad(pending);
            }
            return;
        }

        const childCount = nativeChildren.length > 0 ? nativeChildren.length : getBlueprintNativeLoadedChildCount(pending.root);
        if (childCount >= pending.savedParts.length) {
            for (const piece of pending.originalPieces) {
                try { if (isObjectAlive(piece.object)) destroyObject(piece.object); } catch (_) {}
            }
            blueprintDrawPieces = [];
            blueprintDrawFreezeIndex = 0;
            pending.confirmedAt = now;
            return;
        }

        if (now >= pending.deadlineAt) {
            restorePendingBlueprintDrawing(pending, `did not receive its native children (${Math.max(0, childCount)}/${pending.savedParts.length})`);
        }
    }

    function finishBlueprintMerge(state: BlueprintMergeState): void {
        const mergeNow = Date.now();
        const saveRoot = state.root;
        const saveRootTransform = state.rootTransform;
        if (!isObjectAlive(saveRoot) || !isObjectAlive(saveRootTransform) || !isObjectAlive(state.rootGbo)) {
            console.error("[Null] Goop save invention lost its root before it was ready");
            blueprintMergeState = null;
            return;
        }
        if (state.assemblyParts.length !== state.pieces.length) {
            state.finalizeAt = mergeNow + (menuPerformanceMode ? 130 : 80);
            return;
        }

        const inventionApi = buildBlueprintGoopSaveApi(saveRootTransform, state.assemblyParts);
        if (!inventionApi || getBlueprintStuckChildCount(inventionApi) !== state.assemblyParts.length) {
            for (const piece of state.pieces) {
                try {
                    if (!isObjectAlive(piece.object)) continue;
                    setBlueprintObjectVisualVisible(piece.object, true);
                    makeBlueprintDrawPieceFrozen(piece.object, piece.position, piece.rotation);
                } catch (_) {}
            }
            destroyObject(saveRoot);
            blueprintMergeState = null;
            blueprintDrawEnabled = true;
            blueprintDrawDelay = mergeNow + 250;
            blueprintDrawFreezeDelay = mergeNow + 250;
            console.error("[Null] Could not create the Goop save invention; the drawing was left in place");
            return;
        }

        requestItemAuthorityDeep(saveRoot);
        setBlueprintGrabDisabled(saveRoot, true);
        if (!deserializeBlueprintInvention(saveRoot, inventionApi)) {
            for (const piece of state.pieces) {
                try {
                    if (!isObjectAlive(piece.object)) continue;
                    setBlueprintObjectVisualVisible(piece.object, true);
                    makeBlueprintDrawPieceFrozen(piece.object, piece.position, piece.rotation);
                } catch (_) {}
            }
            destroyObject(saveRoot);
            blueprintMergeState = null;
            blueprintDrawEnabled = true;
            blueprintDrawDelay = mergeNow + 250;
            blueprintDrawFreezeDelay = mergeNow + 250;
            console.error("[Null] Could not spawn the native Goop save invention; the drawing was left in place");
            return;
        }

        const savedParts: BlueprintSavedPart[] = state.assemblyParts.map((part) => ({
            itemId: part.itemId,
            localPosition: part.localPosition,
            localRotation: part.localRotation,
            localScale: part.localScale,
            scaleModifier: part.scaleModifier,
            colorHue: part.colorHue,
            colorSaturation: part.colorSaturation,
        }));
        releaseBlueprintHands(false);
        for (const piece of state.pieces) {
            try {
                if (!isObjectAlive(piece.object)) continue;
                makeBlueprintDrawPieceFrozen(piece.object, piece.position, piece.rotation);
                setBlueprintPieceColliders(piece.object, false);
                setBlueprintObjectVisualVisible(piece.object, false);
            } catch (_) {}
        }
        blueprintMergeState = null;
        pendingBlueprintGoopLoad = {
            root: saveRoot,
            rootTransform: saveRootTransform,
            inventionApi,
            originalPieces: state.pieces,
            savedParts,
            startedAt: mergeNow,
            deadlineAt: mergeNow + (menuPerformanceMode ? 6000 : 4000),
            nextCheckAt: mergeNow + 80,
            confirmedAt: 0,
        };
        return;

        {
        const now = Date.now();
        const rootPiece = state.rootPiece;
        const carrier = state.root;
        const rootAppearance = isObjectAlive(rootPiece.object) ? getBlueprintAppearance(rootPiece.object) : { scaleModifier: 0, colorHue: 0, colorSaturation: 0 };
        bakeBlueprintNetworkRoot(carrier);

        const carrierTransform = state.rootTransform;
        if (!isObjectAlive(carrierTransform) || !isObjectAlive(state.rootGbo)) {
            console.error("[Null] Goop Invention lost its native root before it was ready");
            blueprintMergeState = null;
            return;
        }
        if (state.assemblyParts.length < state.pieces.length) {
            state.anchorRetryAt = now + (menuPerformanceMode ? 180 : 130);
            state.finalizeAt = 0;
            return;
        }

        const nativeChildCount = getBlueprintGlueChildCount(carrier) ?? -1;
        if (nativeChildCount >= 0 && nativeChildCount < state.pieces.length) {
            if (state.anchorConfirmAttempts < (menuPerformanceMode ? 36 : 54)) {
                state.anchorConfirmAttempts++;
                state.finalizeAt = now + (menuPerformanceMode ? 190 : 140);
                return;
            }
            console.warn(`[Null] native Glue child confirmation timed out at ${Number(nativeChildCount ?? 0)}/${state.pieces.length}; keeping the requested network anchors`);
        }

        requestItemAuthorityDeep(carrier);
        releaseBlueprintHands(false);
        makeBlueprintRootGrabbable(carrier);
        bakeBlueprintNetworkRoot(carrier);

        const savedCarrierParts: BlueprintSavedPart[] = state.assemblyParts.map((part) => ({
            itemId: part.itemId,
            localPosition: part.localPosition,
            localRotation: part.localRotation,
            localScale: part.localScale,
            scaleModifier: part.scaleModifier,
            colorHue: part.colorHue,
            colorSaturation: part.colorSaturation,
        }));
        blueprintDrawPieces = [];
        blueprintDrawFreezeIndex = 0;
        blueprintMergeState = null;

        const carrierLobbyKey = getCurrentLobbyKey();
        if (carrierLobbyKey.length > 0) {
            blueprintLobbyKey = carrierLobbyKey;
            if (blueprintLobbyStableSince <= 0) blueprintLobbyStableSince = now;
        }
        const carrierAssembly: BlueprintAssembly = {
            rootItemId: "item_goop",
            root: carrier,
            rootTransform: carrierTransform,
            nativeApiItem: null,
            rootPosition: vec3Tuple(carrierTransform.method("get_position").invoke()),
            rootRotation: quatTuple(carrierTransform.method("get_rotation").invoke()),
            rootLocalScale: vec3Tuple(carrierTransform.method("get_localScale").invoke()),
            parts: state.assemblyParts,
            savedParts: savedCarrierParts,
            restoreAfter: Number.MAX_SAFE_INTEGER,
            restoreIndex: 0,
            restoreAttempts: 0,
            restoreInProgress: false,
            nativeRestorePending: false,
            lobbyKey: carrierLobbyKey,
            ...rootAppearance,
            heldHand: -1,
            restoreToHand: false,
            autoRestore: false,
            remoteHeld: false,
            handRestoreUntil: 0,
            handRestoreRetryAt: 0,
            integrityCheckAt: now + 900,
        };
        blueprintAssemblies.push(carrierAssembly);
        const carrierAssemblyLimit = menuPerformanceMode ? 3 : 8;
        if (blueprintAssemblies.length > carrierAssemblyLimit) blueprintAssemblies.shift();
        blueprintPendingPartSetup = state.assemblyParts.map((part) => ({ object: part.object, rootGbo: state.rootGbo }));
        blueprintPartSetupAt = now + (menuPerformanceMode ? 55 : 35);
        blueprintAssemblySyncAt = now + 5000;
        blueprintFinalRoot = carrier;
        blueprintFinalRefreshAt = 0;
        console.log("[Null] native Glue invention created with " + state.assemblyParts.length + " pieces");
        return;

        const carrierApi = serializeBlueprintItem(carrier, false);
        const inventionApi = mergeBlueprintInventionApi(state.nativeRootApiItem, carrierApi, rootAppearance);
        let stuckCount = getBlueprintStuckChildCount(inventionApi);
        if (inventionApi && state.pieces.length > 0 && stuckCount < state.pieces.length) {
            const fallbackChildren = buildBlueprintSerializedStuckChildren(state.rootTransform, state.pieces);
            if (fallbackChildren) {
                try {
                    inventionApi.field("stuckChildren").value = fallbackChildren;
                    stuckCount = getBlueprintStuckChildCount(inventionApi);
                } catch (_) {}
            }
        }
        if (!inventionApi || (state.pieces.length > 0 && stuckCount < state.pieces.length)) {
            if (state.serializeAttempts < 6) {
                state.serializeAttempts++;
                state.finalizeAt = Date.now() + 450;
                bakeBlueprintNetworkRoot(carrier);
                return;
            }
            console.error(`[Null] Goop Invention serialization produced ${stuckCount}/${state.pieces.length} stuck children`);
            blueprintMergeState = null;
            makeBlueprintRootReady(carrier);
            return;
        }

        const finalRoot = spawnItemAtPos(rootPiece.itemId, rootPiece.position, rootPiece.rotation);
        if (!isObjectAlive(finalRoot) || !deserializeBlueprintInvention(finalRoot, inventionApi)) {
            if (isObjectAlive(finalRoot)) destroyObject(finalRoot);
            console.error("[Null] Could not spawn the native Goop Invention root");
            blueprintMergeState = null;
            makeBlueprintRootReady(carrier);
            return;
        }

        const finalTransform = getBlueprintRootTransform(finalRoot);
        if (!isObjectAlive(finalTransform)) {
            destroyObject(finalRoot);
            blueprintMergeState = null;
            makeBlueprintRootReady(carrier);
            return;
        }
        applyBlueprintAppearance(finalRoot, rootAppearance);
        requestItemAuthorityDeep(finalRoot);
        makeBlueprintRootGrabbable(finalRoot);

        releaseBlueprintHands(false);
        for (const piece of blueprintDrawPieces) {
            try { if (isObjectAlive(piece.object)) destroyObject(piece.object); } catch (_) {}
        }
        try { if (isObjectAlive(carrier)) destroyObject(carrier); } catch (_) {}
        blueprintDrawPieces = [];
        blueprintDrawFreezeIndex = 0;
        blueprintMergeState = null;

        const lobbyKey = getCurrentLobbyKey();
        if (lobbyKey.length > 0) {
            blueprintLobbyKey = lobbyKey;
            if (blueprintLobbyStableSince <= 0) blueprintLobbyStableSince = now;
        }
        const assembly: BlueprintAssembly = {
            rootItemId: rootPiece.itemId,
            root: finalRoot,
            rootTransform: finalTransform,
            nativeApiItem: inventionApi,
            rootPosition: vec3Tuple(finalTransform.method("get_position").invoke()),
            rootRotation: quatTuple(finalTransform.method("get_rotation").invoke()),
            rootLocalScale: vec3Tuple(finalTransform.method("get_localScale").invoke()),
            parts: [],
            savedParts: [],
            restoreAfter: 0,
            restoreIndex: 0,
            restoreAttempts: 0,
            restoreInProgress: false,
            nativeRestorePending: false,
            lobbyKey,
            ...rootAppearance,
            heldHand: 1,
            restoreToHand: true,
            autoRestore: true,
            remoteHeld: false,
            handRestoreUntil: 0,
            handRestoreRetryAt: 0,
            integrityCheckAt: now + 3000,
        };
        blueprintAssemblies.push(assembly);
        const assemblyLimit = menuPerformanceMode ? 3 : 8;
        if (blueprintAssemblies.length > assemblyLimit) blueprintAssemblies.shift();
        blueprintPendingPartSetup = [];
        blueprintPartSetupAt = 0;
        blueprintAssemblySyncAt = now + 5000;
        blueprintFinalRoot = finalRoot;
        blueprintFinalRefreshAt = 0;
        console.log(`[Null] native Goop Invention created with ${stuckCount + 1} pieces`);
        }
    }

    function runBlueprintPartSetup(): void {
        if (blueprintPendingPartSetup.length <= 0 || Date.now() < blueprintPartSetupAt) return;
        const entry = blueprintPendingPartSetup.shift();
        if (entry && isObjectAlive(entry.object) && isObjectAlive(entry.rootGbo)) {
            try { makeBlueprintChildPart(entry.object, entry.rootGbo); } catch (_) {}
        }
        if (blueprintPendingPartSetup.length <= 0 && isObjectAlive(blueprintFinalRoot)) {
            makeBlueprintRootReady(blueprintFinalRoot);
            bakeBlueprintNetworkRoot(blueprintFinalRoot);
        }
        blueprintPartSetupAt = Date.now() + (menuPerformanceMode ? 55 : 35);
    }

    function runBlueprintMerge(): void {
        const state = blueprintMergeState;
        if (!state) return;
        const now = Date.now();
        if (!isObjectAlive(state.root) || !isObjectAlive(state.rootTransform)) {
            blueprintMergeState = null;
            blueprintDrawPieces = [];
            return;
        }
        if (!state.prepared) {
            if (now < state.prepareAt) return;
            state.prepared = true;
            releaseBlueprintHands(false);
            setBlueprintGrabDisabled(state.root, true);
            freezeRigidbody(getBlueprintItemRigidbody(state.root));
        }
        if (now < state.anchorRetryAt) return;
        const budget = menuPerformanceMode ? 2 : 4;
        for (let count = 0; count < budget && state.index < state.pieces.length; count++) {
            const piece = state.pieces[state.index];
            const assemblyPart = collectBlueprintSavePart(piece, state.rootTransform);
            if (!assemblyPart) {
                state.anchorRetryCount++;
                if (state.anchorRetryCount > (menuPerformanceMode ? 64 : 96)) {
                    console.error("[Null] Blueprint Item could not save " + piece.itemId + " into the Goop invention");
                    blueprintMergeState = null;
                    makeBlueprintRootReady(state.root);
                    return;
                }
                state.anchorRetryAt = now + (menuPerformanceMode ? 170 : 120);
                return;
            }
            state.assemblyParts.push(assemblyPart);
            state.index++;
            state.anchorRetryCount = 0;
        }
        if (state.index >= state.pieces.length) {
            if (state.finalizeAt <= 0) {
                state.finalizeAt = now + (menuPerformanceMode ? 180 : 100);
                return;
            }
            if (now < state.finalizeAt) return;
            finishBlueprintMerge(state);
        }
    }

    function activateBlueprintItem(): void {
        const alivePieces = blueprintDrawPieces.filter((piece) => isObjectAlive(piece.object));
        blueprintDrawPieces = alivePieces;
        if (blueprintMergeState || pendingBlueprintGoopLoad) {
            console.log("[Null] Blueprint Item is already being assembled");
            return;
        }
        if (alivePieces.length <= 0) {
            console.log("[Null] Blueprint Item needs at least one drawn item");
            return;
        }
        makeBlueprintDrawItem();
        rebuildMenu();
    }

    function makeBlueprintDrawItem(): void {
        if (blueprintMergeState || pendingBlueprintGoopLoad || blueprintDrawPieces.length <= 0) return;

        try {
            blueprintDrawEnabled = false;
            blueprintDrawDelay = Date.now() + 500;
            blueprintDrawFreezeDelay = Date.now() + 500;
            const lastPiece = [...blueprintDrawPieces].reverse().find((piece) => isObjectAlive(piece.object));
            if (!lastPiece) return;
            const rootPiece = lastPiece;
            const nativeRootApiItem = null;
            const glueCarrier = spawnItemAtPos("item_goop", lastPiece.position, lastPiece.rotation);
            if (!isObjectAlive(glueCarrier) || !isObjectAlive(getAnyGBO(glueCarrier))) {
                console.error("[Null] Blueprint Item could not spawn its networked Goop builder");
                return;
            }
            hideBlueprintGlueCarrierVisual(glueCarrier);
            requestItemAuthorityDeep(glueCarrier);
            makeBlueprintDrawPieceFrozen(glueCarrier, lastPiece.position, lastPiece.rotation);
            const root = glueCarrier;
            const rootGbo = getAnyGBO(root);
            if (!isObjectAlive(rootGbo)) return;
            const rootTransform = getBlueprintRootTransform(root);
            if (!isObjectAlive(rootTransform)) return;

            blueprintMergeState = {
                rootPiece,
                root,
                rootGbo,
                rootTransform,
                nativeRootApiItem,
                pieces: blueprintDrawPieces.filter((piece) => isObjectAlive(piece.object)),
                index: 0,
                assemblyParts: [],
                prepareAt: Date.now() + (menuPerformanceMode ? 650 : 450),
                prepared: false,
                finalizeAt: 0,
                serializeAttempts: 0,
                anchorRetryAt: 0,
                anchorRetryCount: 0,
                anchorConfirmAttempts: 0,
            };
        } catch (e) {
            blueprintMergeState = null;
            console.error("makeBlueprintDrawItem error:", e);
        }
    }

    function runBlueprintDraw(): void {
        const now = Date.now();
        if (blueprintLegacyHandCleanupPending) {
            releaseBlueprintHands(false);
            blueprintLegacyHandCleanupPending = false;
        }
        runBlueprintMerge();
        runBlueprintPartSetup();
        runPendingBlueprintGoopLoad();
        if (isObjectAlive(blueprintFinalRoot) && blueprintFinalRefreshAt > 0 && now >= blueprintFinalRefreshAt) {
            makeBlueprintRootGrabbable(blueprintFinalRoot);
            blueprintFinalRefreshAt = 0;
        }
        if (!blueprintMergeState && !pendingBlueprintGoopLoad && blueprintPendingPartSetup.length <= 0 && blueprintFinalRefreshAt <= 0) blueprintFinalRoot = null;
        if (!blueprintMergeState && !pendingBlueprintGoopLoad) refreshBlueprintDrawPiecesFrozen();
        if (!blueprintDrawEnabled) return;
        if (now >= blueprintHandCleanupDelay) {
            releaseBlueprintHands(false);
            blueprintHandCleanupDelay = now + 180;
        }
        if (rightTrigger) spawnBlueprintDrawPiece();
    }

    function getCurrentThemeColor(): [number, number, number, number] {
        if (theme !== "rainbow") return themeColors[theme];
        const phase = (Date.now() % 3600) / 600;
        const channel = (offset: number) => Math.max(0, Math.min(1, 1.5 - Math.abs(((phase + offset) % 6) - 3)));
        return [channel(0), channel(4), channel(2), 1];
    }

    function mixMenuColor(
        left: [number, number, number, number],
        right: [number, number, number, number],
        amount: number,
    ): [number, number, number, number] {
        const t = Math.max(0, Math.min(1, amount));
        return [
            left[0] + ((right[0] - left[0]) * t),
            left[1] + ((right[1] - left[1]) * t),
            left[2] + ((right[2] - left[2]) * t),
            left[3] + ((right[3] - left[3]) * t),
        ];
    }

    function getMenuRootScale(): number {
        const base = MENU_SCALE_VALUES[Math.max(0, Math.min(MENU_SCALE_VALUES.length - 1, menuScaleIndex))];
        return base;
    }

    function getMenuPanelColor(): [number, number, number, number] {
        if (imguiModeEnabled) return [0.008, 0.012, 0.02, 0.94];
        if (menuStyle === "frost") return [0.72, 0.77, 0.82, 1];
        if (menuStyle === "terminal") return [0.008, 0.022, 0.014, 1];
        if (menuStyle === "stealth") return [0.012, 0.013, 0.017, 1];
        return [0.012, 0.017, 0.028, 1];
    }

    function getMenuButtonColor(label = ""): [number, number, number, number] {
        const enabled = /(^ON:|:\s*ON$)/i.test(label);
        let base: [number, number, number, number];
        if (imguiModeEnabled) base = [0.022, 0.03, 0.048, 0.88];
        else if (menuStyle === "frost") base = [0.48, 0.55, 0.62, 1];
        else if (menuStyle === "terminal") base = [0.018, 0.075, 0.045, 1];
        else if (menuStyle === "stealth") base = [0.045, 0.047, 0.055, 1];
        else base = [0.035, 0.05, 0.075, 1];
        if (enabled) return mixMenuColor(base, getCurrentThemeColor(), imguiModeEnabled ? 0.3 : menuStyle === "frost" ? 0.35 : 0.28);
        return base;
    }

    function getMenuButtonAccentColor(label = ""): [number, number, number, number] {
        if (/(^ON:|:\s*ON$)/i.test(label)) return [0.1, 0.95, 0.46, 1];
        return getCurrentThemeColor();
    }

    function createVerticalOffset(y: number): any {
        return Vector3.method("op_Multiply", 2).invoke(Vector3.method("get_up").invoke(), y);
    }

    function createHandForwardOffset(hand: any, distance: number): any {
        try {
            return Vector3.method("op_Multiply", 2).invoke(hand.method("get_forward").invoke(), distance);
        } catch (_) {
            return createVerticalOffset(0);
        }
    }

    function getMenuFollowPosition(hand: any): any {
        const handPosition = hand.method("get_position").invoke();
        return imguiModeEnabled
            ? Vector3.method("op_Addition", 2).invoke(handPosition, createHandForwardOffset(hand, 0.18))
            : handPosition;
    }

    function getMenuHandRotation(handRotation: any, extraRotation: any = null): any {
        let rotation = Quaternion.method("op_Multiply").invoke(handRotation, menuUprightRotation);
        if (rightHandMenuEnabled) rotation = Quaternion.method("op_Multiply").invoke(rotation, rightHandMenuRotation);
        if (extraRotation) rotation = Quaternion.method("op_Multiply").invoke(rotation, extraRotation);
        return rotation;
    }

    function getMenuTextColor(): [number, number, number, number] {
        if (imguiModeEnabled) return [0.88, 0.92, 0.99, 1];
        return menuStyle === "frost" ? [0.018, 0.025, 0.035, 1] : [0.94, 0.965, 1, 1];
    }

    function getReadableThemeTextColor(): [number, number, number, number] {
        const color = getCurrentThemeColor();
        const luminance = (color[0] * 0.2126) + (color[1] * 0.7152) + (color[2] * 0.0722);
        return mixMenuColor(color, [1, 1, 1, 1], luminance < 0.22 ? 0.58 : 0.12);
    }

    function getMenuOutlineColor(): [number, number, number, number] {
        if (imguiModeEnabled) return [0.015, 0.025, 0.045, 0.92];
        return menuStyle === "frost" ? [0.92, 0.96, 1, 1] : [0.015, 0.02, 0.032, 1];
    }

    function smoothVector3(current: [number, number, number], target: [number, number, number], factor: number): [number, number, number] {
    return [
        current[0] + (target[0] - current[0]) * factor,
        current[1] + (target[1] - current[1]) * factor,
        current[2] + (target[2] - current[2]) * factor,
    ];
}


    function getObjectTransform(obj: any): any {
        return obj.method("get_transform").invoke();
    }

    function getObjectComponent(obj: any, klass: any): any {
        return obj.method("GetComponent", 1).inflate(klass).invoke();
    }

    function addObjectComponent(obj: any, klass: any): any {
        return obj.method("AddComponent", 1).inflate(klass).invoke();
    }

    function destroyObject(obj: any, delay = 0): void {
        if (!isObjectAlive(obj)) return;
        if (delay > 0) ObjectClass.method("Destroy", 2).invoke(obj, delay);
        else ObjectClass.method("Destroy", 1).invoke(obj);
    }

    function createEmptyObject(): any {
        const root = GameObject.alloc();
        root.method(".ctor", 1).invoke(Il2Cpp.string(NAME));
        return root;
    }

    function getPlayerHeldGrabbable(player: any, handIndex: number): any {
        try {
            const interactor = player.method("GetHandInteractor", 1).invoke(handIndex);
            if (!interactor || interactor.isNull?.()) return null;
            const itemAnchor = interactor.field("_itemAnchor").value;
            if (!itemAnchor || itemAnchor.isNull?.()) return null;
            const grabbable = itemAnchor.method("get_grabbableObject").invoke();
            if (!grabbable || grabbable.isNull?.()) return null;
            return grabbable;
        } catch(_) {
            return null;
        }
    }

    function getLocalHeldGrabbable(preferRight: boolean = true): any {
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (!player || player.isNull?.()) return null;
            const toolHandIndex = rightHandMenuEnabled ? 0 : 1;
            const menuHandIndex = rightHandMenuEnabled ? 1 : 0;
            const first = preferRight ? toolHandIndex : menuHandIndex;
            const second = preferRight ? menuHandIndex : toolHandIndex;
            return getPlayerHeldGrabbable(player, first) ?? getPlayerHeldGrabbable(player, second);
        } catch(_) {
            return null;
        }
    }

    function getAnyGBO(obj: any) {
        if (!obj || obj.isNull?.()) return null;
        try {
            let gbo = getObjectComponent(obj, GBOClass);
            if (gbo && !gbo.isNull?.()) return gbo;
            try { gbo = obj.method("GetComponentInChildren", 1).inflate(GBOClass).invoke(true); } catch(_) { gbo = null; }
            return gbo;
        } catch(_) {
            return null;
        }
    }

    function copyGBOValues(src: any, dst: any) {
        if (!src || src.isNull?.() || !dst || dst.isNull?.()) return;
        const copy = (source: any, target: any) => {
            if (!source || source.isNull?.() || !target || target.isNull?.()) return;
            try { target.method("set_scaleModifier").invoke(source.method("get_scaleModifier").invoke()); } catch(_) {}
            try { target.method("set_colorHue").invoke(source.method("get_colorHue").invoke()); } catch(_) {}
            try { target.method("set_colorSaturation").invoke(source.method("get_colorSaturation").invoke()); } catch(_) {}
            try { target.field("_scaleModifier").value = source.field("_scaleModifier").value; } catch(_) {}
            try { target.field("_colorHue").value = source.field("_colorHue").value; } catch(_) {}
            try { target.field("_colorSaturation").value = source.field("_colorSaturation").value; } catch(_) {}
        };
        copy(src, dst);
        try {
            const srcChildren = src.method("GetComponentsInChildren", 1).inflate(GBOClass).invoke(true);
            const dstChildren = dst.method("GetComponentsInChildren", 1).inflate(GBOClass).invoke(true);
            if (srcChildren && dstChildren) {
                const len = Math.min(srcChildren.length, dstChildren.length);
                for (let i = 0; i < len; i++) {
                    copy(srcChildren.get(i), dstChildren.get(i));
                }
            }
        } catch(_) {}
    }

        function copyAppearance(srcObj: any, dstObj: any) {
        if (!srcObj || srcObj.isNull?.() || !dstObj || dstObj.isNull?.()) return;
        const srcGo = srcObj;
        const dstGo = dstObj;
        try {
            const srcGbo = getAnyGBO(srcGo);
            const dstGbo = getAnyGBO(dstGo);
            if (srcGbo && dstGbo) copyGBOValues(srcGbo, dstGbo);
            if (!srcGbo || !dstGbo) {
                try { copyGBOValues(srcGo, dstGo); } catch(_) {}
            }
        } catch(_) {}
    }

    function createUiPrimitive(
        parent: any,
        primitiveType: number,
        name: string,
        position: [number, number, number],
        scale: [number, number, number],
        color: [number, number, number, number],
        sharedMaterial: any = null,
        rotation: any = null,
    ): { object: any; material: any } {
        const object = GameObject.method("CreatePrimitive").invoke(primitiveType);
        object.method("set_name").invoke(Il2Cpp.string(name));
        const transform = getObjectTransform(object);
        transform.method("SetParent", 2).invoke(parent, false);
        transform.method("set_localPosition").invoke(position);
        if (rotation) transform.method("set_localRotation").invoke(rotation);
        transform.method("set_localScale").invoke(scale);

        const renderer = getObjectComponent(object, Renderer);
        let material = sharedMaterial;
        if (isObjectAlive(material)) {
            try { renderer.method("set_sharedMaterial").invoke(material); }
            catch (_) { material = null; }
        }
        if (!isObjectAlive(material)) {
            material = renderer.method("get_material").invoke();
            if (isObjectAlive(unlitShader)) material.method("set_shader").invoke(unlitShader);
        }
        if (isObjectAlive(material)) material.method("set_color").invoke(color);
        try {
            const collider = getObjectComponent(object, Collider);
            if (isObjectAlive(collider)) destroyObject(collider);
        } catch (_) {}
        return { object, material };
    }

    function createRoundedPanelLayer(
        parent: any,
        name: string,
        x: number,
        centerY: number,
        width: number,
        height: number,
        radius: number,
        depth: number,
        color: [number, number, number, number],
    ): any {
        let material: any = null;
        const add = (primitive: number, suffix: string, position: [number, number, number], scale: [number, number, number], rotation: any = null): void => {
            const part = createUiPrimitive(parent, primitive, `${name}.${suffix}`, position, scale, color, material, rotation);
            if (!isObjectAlive(material)) material = part.material;
        };
        const seamOverlap = 0.002;
        add(3, "Vertical", [x, centerY, 0], [depth, height, width - (radius * 2) + seamOverlap]);
        add(3, "Horizontal", [x, centerY, 0], [depth, height - (radius * 2) + seamOverlap, width]);
        const y = (height * 0.5) - radius;
        const z = (width * 0.5) - radius;
        const flatDiscScale: [number, number, number] = [radius * 2, depth * 0.5, radius * 2];
        add(2, "TopLeft", [x, centerY + y, -z], flatDiscScale, flatUiDiscRotation);
        add(2, "TopRight", [x, centerY + y, z], flatDiscScale, flatUiDiscRotation);
        add(2, "BottomLeft", [x, centerY - y, -z], flatDiscScale, flatUiDiscRotation);
        add(2, "BottomRight", [x, centerY - y, z], flatDiscScale, flatUiDiscRotation);
        return material;
    }

    function createImGuiGameObject(name: string, components: any[]): any {
        const object = GameObject.alloc();
        const validComponents = components.filter((component) => !!component);
        try {
            const componentArray = Il2Cpp.array(SystemType, validComponents);
            object.method(".ctor", 2).invoke(Il2Cpp.string(name), componentArray);
            return object;
        } catch (_) {
            object.method(".ctor", 1).invoke(Il2Cpp.string(name));
            for (const component of validComponents) {
                try { addObjectComponent(object, component); } catch (_) {}
            }
            return object;
        }
    }

    const IMGUI_CANVAS_PIXELS_PER_UNIT = 1000;
    const IMGUI_LAYOUT_SCALE = 0.86;
    const IMGUI_CANVAS_HORIZONTAL_SIGN = 1;
    const IMGUI_CURSOR_HORIZONTAL_SIGN = IMGUI_CANVAS_HORIZONTAL_SIGN;

    function configureImGuiRect(transform: any, position: [number, number], size: [number, number]): void {
        const pixelPosition: [number, number] = [
            position[0] * IMGUI_CANVAS_HORIZONTAL_SIGN * IMGUI_LAYOUT_SCALE * IMGUI_CANVAS_PIXELS_PER_UNIT,
            position[1] * IMGUI_LAYOUT_SCALE * IMGUI_CANVAS_PIXELS_PER_UNIT,
        ];
        const pixelSize: [number, number] = [
            size[0] * IMGUI_LAYOUT_SCALE * IMGUI_CANVAS_PIXELS_PER_UNIT,
            size[1] * IMGUI_LAYOUT_SCALE * IMGUI_CANVAS_PIXELS_PER_UNIT,
        ];
        try { transform.method("set_anchorMin").invoke([0.5, 0.5]); } catch (_) {}
        try { transform.method("set_anchorMax").invoke([0.5, 0.5]); } catch (_) {}
        try { transform.method("set_pivot").invoke([0.5, 0.5]); } catch (_) {}
        try { transform.method("set_sizeDelta").invoke(pixelSize); } catch (_) {}
        try { transform.method("set_anchoredPosition").invoke(pixelPosition); } catch (_) {
            try { transform.method("set_localPosition").invoke([pixelPosition[0], pixelPosition[1], 0]); } catch (_) {}
        }
    }

    function setImGuiCanvasLocalPosition(transform: any, x: number, y: number): void {
        transform.method("set_localPosition").invoke([
            x * IMGUI_CURSOR_HORIZONTAL_SIGN * IMGUI_LAYOUT_SCALE * IMGUI_CANVAS_PIXELS_PER_UNIT,
            y * IMGUI_LAYOUT_SCALE * IMGUI_CANVAS_PIXELS_PER_UNIT,
            0,
        ]);
    }

    function createImGuiCanvasRect(
        parent: any,
        name: string,
        position: [number, number],
        size: [number, number],
        color: [number, number, number, number],
    ): { object: any; transform: any; graphic: any } | null {
        const graphicClass = RawImage ?? Image;
        if (!graphicClass) return null;
        try {
            const object = createImGuiGameObject(name, [RectTransform, graphicClass]);
            const transform = getObjectTransform(object);
            transform.method("SetParent", 2).invoke(parent, false);
            configureImGuiRect(transform, position, size);
            const graphic = getObjectComponent(object, graphicClass);
            if (RawImage && graphicClass === RawImage) {
                try { graphic.method("set_texture").invoke(Texture2D.field("whiteTexture").value); } catch (_) {}
            }
            try { graphic.method("set_color").invoke(color); }
            catch (_) {
                try { graphic.field("m_Color").value = color; } catch (_) {}
                try {
                    const material = graphic.method("get_material").invoke();
                    if (isObjectAlive(material)) material.method("set_color").invoke(color);
                } catch (_) {}
            }
            try { graphic.method("set_raycastTarget").invoke(false); } catch (_) {}
            return { object, transform, graphic };
        } catch (_) {
            return null;
        }
    }

    function createImGuiCanvasText(
        parent: any,
        name: string,
        value: string,
        position: [number, number],
        size: [number, number],
        scale: number,
        color: [number, number, number, number],
        bold = false,
    ): { object: any; transform: any; text: any } | null {
        if (!TextMeshProUGUI) return null;
        try {
            const object = createImGuiGameObject(name, [RectTransform, TextMeshProUGUI]);
            const transform = getObjectTransform(object);
            transform.method("SetParent", 2).invoke(parent, false);
            configureImGuiRect(transform, position, size);
            const text = getObjectComponent(object, TextMeshProUGUI);
            try { text.method("SetText", 1).invoke(Il2Cpp.string(value)); }
            catch (_) { try { text.method("set_text").invoke(Il2Cpp.string(value)); } catch (_) {} }
            try { text.method("set_fontSize").invoke(Math.max(8, Math.min(28, scale * 1300))); } catch (_) {}
            try { text.method("set_fontStyle").invoke(bold ? 1 : 0); } catch (_) {}
            try { text.method("set_fontWeight").invoke(bold ? 600 : 400); } catch (_) {}
            try { text.method("set_alignment").invoke(513); } catch (_) {}
            try { text.method("set_enableWordWrapping").invoke(false); } catch (_) {}
            try { text.method("set_extraPadding").invoke(false); } catch (_) {}
            try { text.method("set_color").invoke(color); } catch (_) {}
            try { text.method("set_raycastTarget").invoke(false); } catch (_) {}
            return { object, transform, text };
        } catch (_) {
            return null;
        }
    }

    function createImGuiCanvasWindow(parent: any): boolean {
        if (!Canvas || !RectTransform || !SystemType || (!RawImage && !Image) || !TextMeshProUGUI) return false;
        try {
            const canvasObject = createImGuiGameObject("Null.ImGuiCanvas", [RectTransform, Canvas]);
            const canvasTransform = getObjectTransform(canvasObject);
            canvasTransform.method("SetParent", 2).invoke(parent, false);
            configureImGuiRect(canvasTransform, [0, 0], [0.62, 0.42]);
            canvasTransform.method("set_localPosition").invoke([MENU_BUTTON_X + 0.015, 0, 0]);
            canvasTransform.method("set_localRotation").invoke(Quaternion.method("Euler").invoke(0, -90, 0));
            canvasTransform.method("set_localScale").invoke([0.001, 0.001, 0.001]);

            const canvas = getObjectComponent(canvasObject, Canvas);
            canvas.method("set_renderMode").invoke(2);
            try { canvas.method("set_overrideSorting").invoke(true); } catch (_) {}
            try { canvas.method("set_sortingOrder").invoke(200); } catch (_) {}

            imguiCanvasObject = canvasObject;
            imguiCanvasTransform = canvasTransform;

            createImGuiCanvasRect(imguiCanvasTransform, "Null.ImGuiCanvas.Trim", [0, 0], [0.62, 0.42], getMenuOutlineColor());
            createImGuiCanvasRect(imguiCanvasTransform, "Null.ImGuiCanvas.Surface", [0, 0], [0.604, 0.404], getMenuPanelColor());
            createImGuiCanvasRect(imguiCanvasTransform, "Null.ImGuiCanvas.Sidebar", [-0.235, 0.005], [0.12, 0.37], [0.016, 0.024, 0.04, 1]);
            createImGuiCanvasRect(imguiCanvasTransform, "Null.ImGuiCanvas.Divider", [-0.16, 0.005], [0.0015, 0.37], getMenuOutlineColor());
            const accent = createImGuiCanvasRect(imguiCanvasTransform, "Null.ImGuiCanvas.Accent", [-0.205, 0.005], [0.003, 0.37], getCurrentThemeColor());
            imguiAccentMaterial = accent?.graphic ?? null;
            createImGuiCanvasRect(imguiCanvasTransform, "Null.ImGuiCanvas.HeaderRule", [0, 0.13], [0.56, 0.0025], getMenuOutlineColor());
            createImGuiCanvasRect(imguiCanvasTransform, "Null.ImGuiCanvas.ContentRule", [0.055, 0.157], [0.46, 0.0015], mixMenuColor(getCurrentThemeColor(), [1, 1, 1, 1], 0.18));
            const patternColor: [number, number, number, number] = [0.02, 0.42, 0.68, 0.13];
            const addPatternLine = (name: string, position: [number, number], size: [number, number], angle: number): void => {
                const line = createImGuiCanvasRect(imguiCanvasTransform, name, position, size, patternColor);
                if (line) {
                    try { line.transform.method("set_localRotation").invoke(Quaternion.method("Euler").invoke(0, 0, angle)); } catch (_) {}
                }
            };
            addPatternLine("Null.ImGuiCanvas.Web.Horizontal", [0.16, -0.045], [0.18, 0.0012], 0);
            addPatternLine("Null.ImGuiCanvas.Web.DiagonalA", [0.16, -0.045], [0.19, 0.0012], 28);
            addPatternLine("Null.ImGuiCanvas.Web.DiagonalB", [0.16, -0.045], [0.19, 0.0012], -28);
            addPatternLine("Null.ImGuiCanvas.Web.Vertical", [0.16, -0.045], [0.0012, 0.15], 0);
            addPatternLine("Null.ImGuiCanvas.Web.InnerA", [0.16, -0.045], [0.13, 0.0009], 45);
            addPatternLine("Null.ImGuiCanvas.Web.InnerB", [0.16, -0.045], [0.13, 0.0009], -45);
            addPatternLine("Null.ImGuiCanvas.Web.RingTop", [0.16, -0.019], [0.11, 0.0009], 0);
            addPatternLine("Null.ImGuiCanvas.Web.RingBottom", [0.16, -0.071], [0.11, 0.0009], 0);
            addPatternLine("Null.ImGuiCanvas.Web.RingTopWide", [0.16, -0.006], [0.16, 0.00065], 0);
            addPatternLine("Null.ImGuiCanvas.Web.RingMiddle", [0.16, -0.032], [0.15, 0.00065], 0);
            addPatternLine("Null.ImGuiCanvas.Web.RingLower", [0.16, -0.058], [0.15, 0.00065], 0);
            addPatternLine("Null.ImGuiCanvas.Web.SpokeA", [0.16, -0.045], [0.15, 0.0007], 14);
            addPatternLine("Null.ImGuiCanvas.Web.SpokeB", [0.16, -0.045], [0.15, 0.0007], -14);
            createImGuiCanvasRect(imguiCanvasTransform, "Null.ImGuiCanvas.Web.Core", [0.16, -0.045], [0.006, 0.006], [0.02, 0.72, 0.92, 0.32]);

            const sidebarItems: Array<{ label: string; page: MenuPage; active: boolean }> = [
                { label: "HOME", page: "main", active: page === "main" },
                { label: "SETTINGS", page: "settings", active: page === "settings" },
                { label: "ITEM MODS", page: "itemMods", active: page === "itemMods" },
                { label: "PLAYER", page: "player", active: page === "player" },
                { label: "MOBS", page: "mobMods", active: page === "mobMods" },
                { label: "WORLD", page: "world", active: page === "world" },
                { label: "OTHER PLAYERS", page: "otherPlayers", active: page === "otherPlayers" },
                { label: "ENABLED MODS", page: "enabledMods", active: page === "enabledMods" },
                { label: "PROJECTILE HANDS", page: "projectileHands", active: page === "projectileHands" },
                { label: "VEHICLE SPAWNERS", page: "vehicleSpawners", active: page === "vehicleSpawners" },
                { label: "VFX MODS", page: "vfxMods", active: page === "vfxMods" },
                { label: "WHITELIST", page: "whitelist", active: page === "whitelist" },
                { label: "CREDITS", page: "credits", active: page === "credits" },
                { label: "LAVA ORE TEXT", page: "lavaOreText", active: page === "lavaOreText" },
                { label: "CHANGE NAME TAG", page: "nameTag", active: page === "nameTag" },
            ];
            for (let index = 0; index < sidebarItems.length; index++) {
                const item = sidebarItems[index];
                createImGuiSidebarButton(parent, item.label, 0.145 - (index * 0.0235), -0.235, item.active, () => setPage(item.page));
            }
            return true;
        } catch (_) {
            imguiCanvasObject = null;
            imguiCanvasTransform = null;
            return false;
        }
    }

    function createMenuDisc(parent: any): any {
        const panelColor = getMenuPanelColor();
        const trimColor = menuAccentTrimEnabled
            ? getCurrentThemeColor()
            : mixMenuColor(panelColor, [0.2, 0.23, 0.28, 1], 0.22);
        imguiAccentMaterial = null;
        if (imguiModeEnabled && createImGuiCanvasWindow(parent)) return parent;
        if (imguiModeEnabled) {
            const frame = createUiPrimitive(parent, 3, "Null.ImGuiWindow.Frame", [MENU_PANEL_X - 0.004, 0.015, 0], [0.017, 0.42, 0.62], trimColor);
            discMaterial = frame.material;
            createUiPrimitive(parent, 3, "Null.ImGuiWindow.Surface", [MENU_PANEL_X + 0.004, 0.015, 0], [0.013, 0.404, 0.604], panelColor);
        } else {
            discMaterial = createRoundedPanelLayer(parent, "Null.Panel.Trim", MENU_PANEL_X - 0.004, 0.015, 0.37, 0.49, 0.032, 0.017, trimColor);
            createRoundedPanelLayer(parent, "Null.Panel.Surface", MENU_PANEL_X + 0.003, 0.015, 0.354, 0.474, 0.026, 0.013, panelColor);
        }
        createUiPrimitive(
            parent,
            3,
            "Null.Panel.HeaderRule",
            [MENU_PANEL_X + 0.011, imguiModeEnabled ? 0.13 : 0.148, 0],
            [0.004, 0.0025, imguiModeEnabled ? 0.56 : 0.318],
            trimColor,
            menuAccentTrimEnabled ? discMaterial : null,
        );
        if (imguiModeEnabled) {
            createUiPrimitive(
                parent,
                3,
                "Null.Panel.ImGuiDivider",
                [MENU_PANEL_X + 0.011, 0.005, -0.16],
                [0.004, 0.37, 0.0015],
                trimColor,
            );
            const accent = createUiPrimitive(
                parent,
                3,
                "Null.Panel.ImGuiContentAccent",
                [MENU_PANEL_X + 0.014, 0.157, -0.018],
                [0.006, 0.0015, 0.22],
                getCurrentThemeColor(),
            );
            imguiAccentMaterial = accent.material;
            createUiPrimitive(
                parent,
                3,
                "Null.Panel.ImGuiTopRule",
                [MENU_PANEL_X + 0.012, 0.157, 0.055],
                [0.004, 0.0015, 0.46],
                mixMenuColor(getCurrentThemeColor(), [1, 1, 1, 1], 0.18),
            );
            createUiPrimitive(parent, 3, "Null.Panel.ImGuiWindowClose", [MENU_PANEL_X + 0.014, 0.18, 0.269], [0.006, 0.004, 0.004], [0.86, 0.28, 0.32, 1]);
            createUiPrimitive(parent, 3, "Null.Panel.ImGuiWindowMin", [MENU_PANEL_X + 0.014, 0.18, 0.254], [0.006, 0.004, 0.004], [0.92, 0.68, 0.22, 1]);
            createUiPrimitive(parent, 3, "Null.Panel.ImGuiWindowMax", [MENU_PANEL_X + 0.014, 0.18, 0.239], [0.006, 0.004, 0.004], [0.24, 0.78, 0.52, 1]);
            createMenuLabel(parent, "IMGUI", [0.094, 0.183, 0.239], 0.0072, true);
            createMenuLabel(parent, "POINT + TRIGGER", [0.094, 0.142, 0.239], 0.0048, false);
            const sidebarItems: Array<{ label: string; page: MenuPage; active: boolean }> = [
                { label: "HOME", page: "main", active: page === "main" },
                { label: "SETTINGS", page: "settings", active: page === "settings" },
                { label: "ITEM MODS", page: "itemMods", active: page === "itemMods" },
                { label: "PLAYER", page: "player", active: page === "player" },
                { label: "MOBS", page: "mobMods", active: page === "mobMods" },
                { label: "WORLD", page: "world", active: page === "world" },
                { label: "OTHER PLAYERS", page: "otherPlayers", active: page === "otherPlayers" },
                { label: "ENABLED MODS", page: "enabledMods", active: page === "enabledMods" },
                { label: "PROJECTILE HANDS", page: "projectileHands", active: page === "projectileHands" },
                { label: "VEHICLE SPAWNERS", page: "vehicleSpawners", active: page === "vehicleSpawners" },
                { label: "VFX MODS", page: "vfxMods", active: page === "vfxMods" },
                { label: "WHITELIST", page: "whitelist", active: page === "whitelist" },
                { label: "CREDITS", page: "credits", active: page === "credits" },
                { label: "LAVA ORE TEXT", page: "lavaOreText", active: page === "lavaOreText" },
                { label: "CHANGE NAME TAG", page: "nameTag", active: page === "nameTag" },
            ];
            for (let index = 0; index < sidebarItems.length; index++) {
                const item = sidebarItems[index];
                createImGuiSidebarButton(parent, item.label, 0.145 - (index * 0.0235), -0.235, item.active, () => setPage(item.page));
            }
        }
        return parent;
    }

    function createMenuLabel(
        parent: any,
        value: string,
        position: [number, number, number],
        scale: number,
        bold = false,
    ): any {
        if (imguiModeEnabled) {
            if (!isObjectAlive(imguiCanvasTransform)) return null;
            const textWidth = Math.max(0.06, Math.min(0.285, 0.0074 * value.length));
            const uiText = createImGuiCanvasText(
                imguiCanvasTransform,
                `Null.ImGuiText.${value}`,
                value,
                [position[2], position[1]],
                [textWidth, bold ? 0.031 : 0.026],
                scale,
                getMenuTextColor(),
                bold,
            );
            return uiText?.object ?? null;
        }
        if (!TextMeshPro3D && !TextMesh) return;

        const textObject = createEmptyObject();
        textObject.method("set_name").invoke(Il2Cpp.string(`Null.Text.${value}`));
        const text = addObjectComponent(textObject, TextMeshPro3D ?? TextMesh);
        try {
            if (TextMeshPro3D) text.method("SetText", 1).invoke(Il2Cpp.string(value));
            else text.method("set_text", 1).invoke(Il2Cpp.string(value));
        } catch (error) {
            console.error(`[Null] title text unavailable: ${String(error)}`);
            destroyObject(textObject);
            return null;
        }
        if (TextMeshPro3D) {


            try { text.method("set_fontStyle").invoke(bold ? 1 : 0); } catch (_) {}
            try { text.method("set_fontWeight").invoke(bold ? 600 : 400); } catch (_) {}
            try { text.method("set_extraPadding").invoke(false); } catch (_) {}
        } else if (bold) {
            try { text.method("set_fontStyle").invoke(1); } catch (_) {}
        }
        if (!TextMeshPro3D) {
            try { text.method("set_anchor").invoke(4); } catch (_) {}
        }
        try { text.method("set_alignment").invoke(TextMeshPro3D ? 514 : 1); } catch (_) {}
        try { text.method("set_fontSize").invoke(TextMeshPro3D ? 4.8 : 74); } catch (_) {}
        if (!TextMeshPro3D) {
            try { text.method("set_characterSize").invoke(0.012); } catch (_) {}
        }
        try { text.method("set_color").invoke(getMenuTextColor()); } catch (_) {}
        try { text.method("set_enableWordWrapping").invoke(false); } catch (_) {}

        const transform = getObjectTransform(textObject);
        transform.method("SetParent", 2).invoke(parent, false);
        transform.method("set_localPosition").invoke(position);
        transform.method("set_localRotation").invoke(textRotation);


        const polishedScale = scale * 1.055;
        transform.method("set_localScale").invoke([-(polishedScale * 0.68), polishedScale, polishedScale]);
        return textObject;
    }

    function destroyEnabledModsHud(): void {
        if (isObjectAlive(enabledModsHudRoot)) destroyObject(enabledModsHudRoot);
        enabledModsHudRoot = null;
        enabledModsHudText = null;
        enabledModsHudSignature = "";
    }

    function setEnabledModsHudEnabled(enabled: boolean): void {
        enabledModsHudEnabled = enabled;
        enabledModsHudRefreshAt = 0;
        if (!enabled) destroyEnabledModsHud();
    }

    function ensureEnabledModsHud(): boolean {
        if (isObjectAlive(enabledModsHudRoot) && isObjectAlive(enabledModsHudText)) return true;
        destroyEnabledModsHud();
        try {
            const camera = Camera.method("get_main").invoke();
            if (!isObjectAlive(camera)) return false;
            const cameraTransform = getObjectTransform(camera);
            if (!isObjectAlive(cameraTransform)) return false;

            enabledModsHudRoot = createEmptyObject();
            enabledModsHudRoot.method("set_name").invoke(Il2Cpp.string("Null.EnabledModsHud"));
            try { enabledModsHudRoot.method("set_active").invoke(true); } catch (_) {}
            const rootTransform = getObjectTransform(enabledModsHudRoot);
            rootTransform.method("SetParent", 2).invoke(cameraTransform, false);
            rootTransform.method("set_localPosition").invoke([-0.04, 0.32, 0.75]);
            rootTransform.method("set_localRotation").invoke(identityQuaternion);
            rootTransform.method("set_localScale").invoke([1, 1, 1]);

            const textObject = createEmptyObject();
            textObject.method("set_name").invoke(Il2Cpp.string("Null.EnabledModsHud.Text"));
            try { textObject.method("set_active").invoke(true); } catch (_) {}
            enabledModsHudText = addObjectComponent(textObject, TextMeshPro3D ?? TextMesh);
            if (!isObjectAlive(enabledModsHudText)) {
                destroyEnabledModsHud();
                return false;
            }
            try { enabledModsHudText.method("set_enabled").invoke(true); } catch (_) {}
            try { enabledModsHudText.method("set_fontStyle").invoke(1); } catch (_) {}
            try { enabledModsHudText.method("set_fontWeight").invoke(600); } catch (_) {}
            try { enabledModsHudText.method("set_alignment").invoke(TextMeshPro3D ? 257 : 0); } catch (_) {}
            try { enabledModsHudText.method("set_fontSize").invoke(TextMeshPro3D ? 9.2 : 136); } catch (_) {}
            if (TextMeshPro3D) {
                try { enabledModsHudText.method("set_outlineWidth").invoke(0.22); } catch (_) {}
                try { enabledModsHudText.method("set_outlineColor").invoke([0, 0, 0, 1]); } catch (_) {}
            }
            try { enabledModsHudText.method("set_color").invoke(getReadableThemeTextColor()); } catch (_) {}
            try { enabledModsHudText.method("set_enableWordWrapping").invoke(false); } catch (_) {}
            const textTransform = getObjectTransform(textObject);
            textTransform.method("SetParent", 2).invoke(rootTransform, false);
            textTransform.method("set_localPosition").invoke([0, 0, 0]);
            textTransform.method("set_localRotation").invoke(identityQuaternion);
            textTransform.method("set_localScale").invoke([0.0195, 0.0195, 0.0195]);
            return true;
        } catch (e) {
            console.error("[Null] enabled HUD unavailable:", e);
            destroyEnabledModsHud();
            return false;
        }
    }

    function updateEnabledModsHud(): void {
        if (!enabledModsHudEnabled && !hudFpsCounterEnabled && !hudPositionEnabled) {
            if (isObjectAlive(enabledModsHudRoot)) destroyEnabledModsHud();
            return;
        }
        const now = Date.now();
        if (now < enabledModsHudRefreshAt) return;
        enabledModsHudRefreshAt = now + 300;
        const names = enabledModsHudEnabled
            ? getEnabledModEntries().map((entry) => entry.label.replace(/^ON:\s*/i, ""))
            : [];
        const diagnostics: string[] = [];
        if (hudFpsCounterEnabled) {
            let instantFps = 0;
            try {
                const delta = Number(Time.method("get_unscaledDeltaTime").invoke());
                if (Number.isFinite(delta) && delta > 0.00001) instantFps = 1 / delta;
            } catch (_) {
                try {
                    const delta = Number(Time.method("get_deltaTime").invoke());
                    if (Number.isFinite(delta) && delta > 0.00001) instantFps = 1 / delta;
                } catch (_) {}
            }
            if (instantFps > 0) {
                hudSmoothedFps = hudSmoothedFps > 0
                    ? (hudSmoothedFps * 0.72) + (instantFps * 0.28)
                    : instantFps;
            }
            diagnostics.push(`FPS ${Math.max(0, Math.round(hudSmoothedFps))}`);
        }
        if (hudPositionEnabled) {
            try {
                const position = getLocalPlayerWorldPosition();
                if (position) {
                    const [x, y, z] = vec3Tuple(position);
                    diagnostics.push(`XYZ ${x.toFixed(1)}  ${y.toFixed(1)}  ${z.toFixed(1)}`);
                } else {
                    diagnostics.push("XYZ unavailable");
                }
            } catch (_) {
                diagnostics.push("XYZ unavailable");
            }
        }
        const colorFrame = theme === "rainbow" ? Math.floor(now / 300) : 0;
        const signature = `${theme}|${menuStyle}|${colorFrame}|${names.join("|")}|${diagnostics.join("|")}`;
        if (signature === enabledModsHudSignature && isObjectAlive(enabledModsHudRoot) && isObjectAlive(enabledModsHudText)) return;
        if (!ensureEnabledModsHud()) return;
        const hudLines = ["NULL ACTIVE", ...names, ...diagnostics];
        const value = hudLines.join("\n");
        try {
            if (TextMeshPro3D) enabledModsHudText.method("SetText", 1).invoke(Il2Cpp.string(value));
            else enabledModsHudText.method("set_text", 1).invoke(Il2Cpp.string(value));
            enabledModsHudText.method("set_color").invoke(getReadableThemeTextColor());
            const scale = hudLines.length > 15 ? 0.0148 : hudLines.length > 10 ? 0.0172 : 0.0195;
            getObjectTransform(enabledModsHudText.method("get_gameObject").invoke()).method("set_localScale").invoke([scale, scale, scale]);
            enabledModsHudSignature = signature;
        } catch (_) {
            destroyEnabledModsHud();
        }
    }

    function destroyModDescriptionHud(): void {
        for (const toast of modDescriptionToasts) {
            destroyModDescriptionToastVisual(toast);
        }
        modDescriptionToasts = [];
        if (isObjectAlive(modDescriptionHudRoot)) destroyObject(modDescriptionHudRoot);
        modDescriptionHudRoot = null;
        modDescriptionHudText = null;
        modDescriptionHudSignature = "";
    }

    function destroyModDescriptionToastVisual(toast: ModDescriptionToast): void {
        if (isObjectAlive(toast.text)) destroyObject(toast.text);
        if (isObjectAlive(toast.bar)) destroyObject(toast.bar);
        if (isObjectAlive(toast.panel)) destroyObject(toast.panel);
        toast.panel = null;
        toast.text = null;
        toast.bar = null;
    }

    function getModDescription(label: string): string {
        const clean = label.replace(/\s*:\s*(ON|OFF)$/i, "").trim();
        if (!clean || /^(HOME|BACK|SEARCH|DISCONNECT|<|>)$/i.test(clean)) return "";
        if (/imgui mode/i.test(clean)) return "Switches to Null's flat, windowed interface with a hand-following cursor.";
        if (/^no gravity$/i.test(clean)) return "Removes gravity from your local player until the option is turned off.";
        if (/custom.?color.?held.?item/i.test(clean)) return "Changes the color of the item you are holding.";
        if (/custom.?hue.?held.?item|hue [+-]?\d/i.test(clean)) return "Adjusts the hue of the item you are holding.";
        if (/custom.?scale.?held.?item|scale [+-]?\d|small max|big max/i.test(clean)) return "Changes the size modifier of the item you are holding.";
        if (/hand.?duper/i.test(clean)) return "Copies the item held in your hand through the game item system.";
        if (/spawn item gun/i.test(clean)) return "Fires the selected item from the gun when you pull the trigger.";
        if (/rainbow item gun/i.test(clean)) return "Fires selected items with a shifting rainbow appearance.";
        if (/delete item gun/i.test(clean)) return "Deletes the item hit by the gun from the loaded world.";
        if (/player drop item gun/i.test(clean)) return "Force-drops every held item from the player hit by the gun.";
        if (/delete all lobby items/i.test(clean)) return "Removes loaded lobby items from the world.";
        if (/water hands/i.test(clean)) return "Fires the real Water Gun bullet directly from your hand.";
        if (/rpg hands/i.test(clean)) return "Fires an RPG projectile directly from your hand.";
        if (/egg hands/i.test(clean)) return "Fires egg projectiles directly from your hand.";
        if (/boomspear hands/i.test(clean)) return "Fires boomspear projectiles directly from your hand.";
        if (/robo dog hands/i.test(clean)) return "Fires Robo Dog projectiles directly from your hand.";
        if (/projectile fire speed/i.test(clean)) return "Changes how many projectiles fire from your hand each second, up to 25.";
        if (/inf nuts|inf selling machine/i.test(clean)) return "Spawns one real max-value stick and repeatedly submits it to the selling machine.";
        if (/max value item/i.test(clean)) return "Sets the held item's selling value to the maximum accepted value.";
        if (/no gravity held item/i.test(clean)) return "Turns off gravity for the item currently in your hand.";
        if (/no gravity all items/i.test(clean)) return "Queues every loaded item to have gravity disabled without a frame spike.";
        if (/spawn.?items/i.test(clean)) return "Creates the selected item as a real networked game object.";
        if (/stash dupe/i.test(clean)) return "Copies the held item into the selected stash or ejects copies without a stash slot.";
        if (/eject amount/i.test(clean)) return "Sets how many copies the stash eject action creates.";
        if (/giveaway/i.test(clean)) return "Spawns copies of the held item in front of you.";
        if (/null puller|tp all items/i.test(clean)) return "Moves every loaded item toward your hand.";
        if (/kill all mobs/i.test(clean)) return "Finds every loaded mob and applies the kill action immediately.";
        if (/spawn selected/i.test(clean)) return "Spawns the selected current-build mob directly in front of your hand.";
        if (/mob spawn gun/i.test(clean)) return "Fires the selected mob prefab from the gun.";
        if (/vehicle spawn gun/i.test(clean)) return "Fires the selected vehicle prefab from the gun.";
        if (/vehicle/i.test(clean)) return "Opens the vehicle list and spawns the selected vehicle prefab.";
        if (/vfx gun/i.test(clean)) return "Fires the selected visual effect from the current build.";
        if (/vfx/i.test(clean)) return "Opens the current-build visual effect list.";
        if (/player tracker|saved ids|save id gun/i.test(clean)) return "Shows the player's authoritative network ID and verified room code.";
        if (/teleport gun/i.test(clean)) return "Teleports you to the point hit by the gun.";
        if (/tp all to me/i.test(clean)) return "Teleports all loaded players to your position.";
        if (/tp to player|tptoplayer/i.test(clean)) return "Opens the player list for teleporting to a selected player.";
        if (/orbit players/i.test(clean)) return "Moves selected players in an orbit around your position.";
        if (/fling gun/i.test(clean)) return "Launches the player hit by the gun away from you.";
        if (/fling all/i.test(clean)) return "Launches every loaded player away from you.";
        if (/kidnap gun/i.test(clean)) return "Pulls the player hit by the gun toward your position.";
        if (/kidnap all/i.test(clean)) return "Pulls every loaded player toward your position.";
        if (/kick gun/i.test(clean)) return "Kicks the player hit by the gun.";
        if (/kick all/i.test(clean)) return "Kicks every loaded player.";
        if (/kill gun/i.test(clean)) return "Applies the kill action to the player hit by the gun.";
        if (/kill all/i.test(clean)) return "Applies the kill action to every loaded player.";
        if (/revive gun/i.test(clean)) return "Revives the player hit by the gun.";
        if (/revive all/i.test(clean)) return "Revives every loaded player.";
        if (/goopfish gun/i.test(clean)) return "Fires a Goopfish item toward the gun pointer.";
        if (/push everyone gun/i.test(clean)) return "Sends one controlled force burst to every loaded player when you pull the trigger.";
        if (/stinky all/i.test(clean)) return "Applies the game's stinky effect to every loaded player once.";
        if (/bounce all/i.test(clean)) return "Launches every loaded player upward once.";
        if (/give 9999 nuts all/i.test(clean)) return "Grants 9999 nuts to every loaded player once.";
        if (/colored random item gun/i.test(clean)) return "Fires a random item with a random color toward the gun pointer.";
        if (/random item gun/i.test(clean)) return "Fires a random networked item toward the gun pointer.";
        if (/platforms/i.test(clean)) return "Creates hand-following platforms beneath your movement.";
        if (/^fly$/i.test(clean)) return "Lets you move freely using your controller direction.";
        if (/fps counter/i.test(clean)) return "Shows a smoothed local frame-rate counter in the HUD.";
        if (/position hud/i.test(clean)) return "Shows your local world coordinates in the HUD.";
        if (/enabled hud/i.test(clean)) return "Shows active modules in a compact heads-up display.";
        if (/safe performance/i.test(clean)) return "Reduces repeated effects and lowers menu update work.";
        if (/rpc protection/i.test(clean)) return "Filters protected network calls while enabled.";
        if (/invincible/i.test(clean)) return "Keeps your player in the invincible state while enabled.";
        if (/dev mode/i.test(clean)) return "Enables the developer-only player controls in the current build.";
        if (/unlock all items/i.test(clean)) return "Unlocks every gameplay item in the current item list.";
        if (/unlock all cosmetics/i.test(clean)) return "Unlocks every cosmetic entry in the current cosmetics list.";
        if (/shop no cooldown/i.test(clean)) return "Removes the wait between shop purchase actions.";
        if (/revolver inf ammo/i.test(clean)) return "Keeps the held revolver supplied with ammunition.";
        if (/revolver auto cock/i.test(clean)) return "Automatically cocks the held revolver after firing.";
        if (/change name tag|set custom name/i.test(clean)) return "Changes the name shown above your player.";
        if (/reset original/i.test(clean)) return "Restores your original player name.";
        if (/whitelist/i.test(clean)) return "Opens controls for the selected whitelisted player.";
        if (/blueprint item/i.test(clean)) return "Builds the selected item into the current blueprint drawing.";
        if (/clear drawing/i.test(clean)) return "Removes every piece from the current blueprint drawing.";
        if (/water hands/i.test(clean)) return "Fires the real Water Gun bullet directly from your hand.";
        if (/player drop item gun/i.test(clean)) return "Force-drops every held item from the targeted player.";
        if (/rpg hands|egg hands|boomspear hands|robo dog hands/i.test(clean)) return "Launches the selected projectile from your hand.";
        if (/projectile fire speed/i.test(clean)) return "Changes how many hand projectiles can fire each second.";
        if (/inf nuts|inf selling machine/i.test(clean)) return "Spawns one real max-value stick and submits it to the selling machine.";
        if (/max value item/i.test(clean)) return "Sets the held item to the highest accepted selling value.";
        if (/spawn ?items/i.test(clean)) return "Spawns the selected item through the game’s network item path.";
        if (/null puller|tp all items/i.test(clean)) return "Moves loaded lobby items toward your hand.";
        if (/kill all mobs|mob spawner/i.test(clean)) return "Applies the mob action across every loaded mob.";
        if (/vehicle/i.test(clean)) return "Opens or uses the current vehicle spawn controls.";
        if (/vfx/i.test(clean)) return "Spawns the selected visual effect from the current build.";
        if (/player tracker|saved ids|players/i.test(clean)) return "Shows tracked player identity and verified room details without reflective rescans.";
        if (/^invisible$/i.test(clean)) return "Hides your avatar until the toggle is turned off.";
        if (/grab rig/i.test(clean)) return "Grip to hide your avatar and move your body from that hand.";
        if (/orbit clones/i.test(clean)) return "Keeps ten visual rig copies orbiting around you.";
        if (/rig gun/i.test(clean)) return "Fires a visual rig copy from the active hand.";
        if (/rig mods/i.test(clean)) return "Player rig utilities: grab, orbit, and rig gun.";
        if (/teleport/i.test(clean)) return "Teleports you or the selected target using the active control.";
        if (/platform|fly|gravity/i.test(clean)) return "Changes movement physics while enabled.";
        if (/enabled hud/i.test(clean)) return "Shows currently active modules in a compact heads-up display.";
        if (/safe performance/i.test(clean)) return "Reduces repeated effects and keeps the menu responsive.";
        return `Runs ${clean}.`;
    }

    function ensureModDescriptionHud(): boolean {
        if (isObjectAlive(modDescriptionHudRoot)) return true;
        try {
            const camera = Camera.method("get_main").invoke();
            if (!isObjectAlive(camera)) return false;
            const cameraTransform = getObjectTransform(camera);
            if (!isObjectAlive(cameraTransform)) return false;

            modDescriptionHudRoot = createEmptyObject();
            modDescriptionHudRoot.method("set_name").invoke(Il2Cpp.string("Null.ModInfoToast"));
            try { modDescriptionHudRoot.method("set_active").invoke(true); } catch (_) {}
            const rootTransform = getObjectTransform(modDescriptionHudRoot);
            rootTransform.method("SetParent", 2).invoke(cameraTransform, false);
            rootTransform.method("set_localPosition").invoke([0.31, 0.27, 0.76]);
            rootTransform.method("set_localRotation").invoke(Quaternion.method("Euler").invoke(0, 90, 0));
            rootTransform.method("set_localScale").invoke([1, 1, 1]);
            return true;
        } catch (_) {
            if (isObjectAlive(modDescriptionHudRoot)) destroyObject(modDescriptionHudRoot);
            modDescriptionHudRoot = null;
            return false;
        }
    }

    function createModDescriptionToastVisual(toast: ModDescriptionToast, index: number): boolean {
        if (!isObjectAlive(modDescriptionHudRoot)) return false;
        try {
            const rootTransform = getObjectTransform(modDescriptionHudRoot);
            const panel = createEmptyObject();
            panel.method("set_name").invoke(Il2Cpp.string(`Null.ModInfoToast.Panel.${index}`));
            const panelTransform = getObjectTransform(panel);
            panelTransform.method("SetParent", 2).invoke(rootTransform, false);
            panelTransform.method("set_localPosition").invoke([0, -index * 0.185, 0]);
            panelTransform.method("set_localRotation").invoke(identityQuaternion);
            panelTransform.method("set_localScale").invoke([1, 1, 1]);
            createRoundedPanelLayer(
                panelTransform,
                `Null.ModInfoToast.Surface.${index}`,
                0,
                0,
                0.44,
                0.15,
                0.022,
                0.009,
                mixMenuColor(getMenuPanelColor(), getCurrentThemeColor(), 0.25),
            );

            const textObject = createEmptyObject();
            textObject.method("set_name").invoke(Il2Cpp.string(`Null.ModInfoToast.Text.${index}`));
            const text = addObjectComponent(textObject, TextMeshPro3D ?? TextMesh);
            if (!isObjectAlive(text)) {
                destroyObject(panel);
                return false;
            }
            try { text.method("set_fontStyle").invoke(1); } catch (_) {}
            try { text.method("set_fontWeight").invoke(600); } catch (_) {}
            try { text.method("set_alignment").invoke(TextMeshPro3D ? 514 : 1); } catch (_) {}
            try { text.method("set_fontSize").invoke(TextMeshPro3D ? 6.4 : 96); } catch (_) {}
            try { text.method("set_color").invoke(getReadableThemeTextColor()); } catch (_) {}
            try { text.method("set_enableWordWrapping").invoke(true); } catch (_) {}
            if (TextMeshPro3D) {
                try { text.method("set_outlineWidth").invoke(0.2); } catch (_) {}
                try { text.method("set_outlineColor").invoke([0, 0, 0, 1]); } catch (_) {}
            }
            const textTransform = getObjectTransform(textObject);
            textTransform.method("SetParent", 2).invoke(panelTransform, false);
            textTransform.method("set_localPosition").invoke([0.010, 0, 0]);
            textTransform.method("set_localRotation").invoke(Quaternion.method("Euler").invoke(0, -90, 0));
            textTransform.method("set_localScale").invoke([0.022, 0.022, 0.022]);

            const bar = createUiPrimitive(
                panelTransform,
                3,
                `Null.ModInfoToast.Timer.${index}`,
                [0.006, -0.064, 0.19],
                [0.004, 0.004, 0.006],
                getCurrentThemeColor(),
            ).object;
            toast.panel = panel;
            toast.text = text;
            toast.bar = bar;
            return true;
        } catch (_) {
            return false;
        }
    }

    function showModDescription(label: string): void {
        if (!modDescriptionNotificationsEnabled) return;
        const description = getModDescription(label);
        if (!description) return;
        const now = Date.now();
        modDescriptionToasts.push({ label, description, createdAt: now, expiresAt: now + 2000, panel: null, text: null, bar: null });
        while (modDescriptionToasts.length > 4) {
            const removed = modDescriptionToasts.shift();
            if (removed) destroyModDescriptionToastVisual(removed);
        }
        modDescriptionHudExpiresAt = now + 2000;
        modDescriptionHudRefreshAt = 0;
        modDescriptionHudSignature = "";
        updateModDescriptionHud();
    }

    function updateModDescriptionHud(): void {
        const now = Date.now();
        if (!modDescriptionNotificationsEnabled) {
            if (isObjectAlive(modDescriptionHudRoot) || modDescriptionToasts.length > 0) destroyModDescriptionHud();
            return;
        }
        const active = modDescriptionToasts.filter((toast) => toast.expiresAt > now);
        if (active.length !== modDescriptionToasts.length) {
            for (const toast of modDescriptionToasts) {
                if (toast.expiresAt <= now) destroyModDescriptionToastVisual(toast);
            }
            modDescriptionToasts = active;
            modDescriptionHudSignature = "";
        }
        if (modDescriptionToasts.length <= 0) {
            if (isObjectAlive(modDescriptionHudRoot)) destroyModDescriptionHud();
            return;
        }
        const signature = modDescriptionToasts.map((toast) => `${toast.label}|${toast.createdAt}`).join(";");
        if (now < modDescriptionHudRefreshAt && signature === modDescriptionHudSignature && isObjectAlive(modDescriptionHudRoot)) {
        }
        modDescriptionHudRefreshAt = now + 120;
        if (!ensureModDescriptionHud()) return;
        if (signature !== modDescriptionHudSignature) {
            for (const toast of modDescriptionToasts) {
                destroyModDescriptionToastVisual(toast);
            }
            modDescriptionHudText = null;
            for (let index = 0; index < modDescriptionToasts.length; index++) {
                if (!createModDescriptionToastVisual(modDescriptionToasts[index], index)) continue;
                if (!isObjectAlive(modDescriptionHudText)) modDescriptionHudText = modDescriptionToasts[index].text;
            }
            modDescriptionHudSignature = signature;
        }
        for (const toast of modDescriptionToasts) {
            if (!isObjectAlive(toast.text)) continue;
            const label = toast.label.replace(/\s*:\s*(ON|OFF)$/i, "");
            const value = `MOD INFO\n${label}\n${toast.description}`;
            try {
                if (TextMeshPro3D) toast.text.method("SetText", 1).invoke(Il2Cpp.string(value));
                else toast.text.method("set_text", 1).invoke(Il2Cpp.string(value));
                toast.text.method("set_color").invoke(getReadableThemeTextColor());
            } catch (_) {}
            try {
                const progress = Math.max(0, Math.min(1, (toast.expiresAt - now) / Math.max(1, toast.expiresAt - toast.createdAt)));
                const barTransform = getObjectTransform(toast.bar);
                barTransform.method("set_localPosition").invoke([0.006, -0.064, -0.19 + (0.38 * progress)]);
                const renderer = getObjectComponent(toast.bar, Renderer);
                const material = renderer.method("get_material").invoke();
                material.method("set_color").invoke(mixMenuColor(getCurrentThemeColor(), [1, 1, 1, 1], 0.18));
            } catch (_) {}
        }
    }

    function getMenuPageTitle(): string {
        const titles: Record<string, string> = {
            main: "COMMAND CENTER",
            allSearch: "GLOBAL SEARCH",
            enabledMods: "ACTIVE MODULES",
            player: "LOCAL PLAYER",
            movement: "MOVEMENT",
            playerUnlocks: "UNLOCKS + SHOP",
            otherPlayers: "NETWORK PLAYERS",
            checkpoints: "CHECKPOINTS",
            settings: "SYSTEM SETTINGS",
            menuLayout: "MENU LAYOUT",
            menuStyle: "INTERFACE STYLE",
            themes: "ACCENT COLOR",
            itemIds: "ITEM DATABASE",
            itemIdSearch: "ITEM SEARCH",
            itemMods: "ITEM MODULES",
            customItem: "CUSTOM ITEM",
            getCustomItemPreviewColor: "ITEM COLOR",
            customItemScale: "ITEM SCALE",
            tpPlayers: "PLAYER TELEPORT",
            whitelist: "WHITELIST CONTROL",
            whitelistPlayers: "WHITELIST PLAYERS",
            vehicleSpawners: "VEHICLE SPAWNER",
            vehicleIds: "VEHICLE DATABASE",
            vehicleIdSearch: "VEHICLE SEARCH",
            credits: "CREDITS",
            blueprintDraw: "BLUEPRINT LAB",
            blueprintDrawItems: "BLUEPRINT ITEMS",
            mobMods: "MOB SPAWNER",
            mobIds: "MOB DATABASE",
            mobIdSearch: "MOB SEARCH",
            vfxMods: "VFX CONSOLE",
            vfxIds: "VFX DATABASE",
            vfxIdSearch: "VFX SEARCH",
            projectileHands: "PROJECTILE HANDS",
            lavaOreText: "LAVA ORE TEXT",
            lavaOreTextInput: "TYPE LAVA TEXT",
            playerTracker: "PLAYER TRACKER",
            playerTrackerPlayers: "LOBBY PLAYERS",
            playerTrackerSaved: "SAVED IDS",
            playerTrackerDetails: "PLAYER IDENTITY",
            nameTag: "NAME TAG",
            nameTagInput: "TYPE NAME TAG",
        };
        return titles[page] ?? "CONTROL PANEL";
    }

    function createMenuTitle(parent: any): void {
        if (imguiModeEnabled) {
            createMenuLabel(parent, "NULL", [0.094, 0.183, -0.235], 0.0088, true);
            const pageTitle = shortenMenuValue(getMenuPageTitle(), 22);
            createMenuLabel(parent, `NULL  ::  ${pageTitle}`, [0.094, 0.183, -0.055], 0.0088, true);
            createMenuLabel(parent, "CONTROL LIBRARY  /  POINT + TRIGGER", [0.094, 0.142, -0.055], 0.0048, false);
            return;
        }
        createMenuLabel(parent, "Null", [0.094, 0.211, -0.126], 0.026, true);
        if (page !== "main") createMenuLabel(parent, `> ${getMenuPageTitle()}`, [0.094, 0.126, 0], 0.01, true);
    }

    function createHeaderControls(parent: any): void {
        if (imguiModeEnabled) {
            createMenuButton(parent, "SEARCH", 0.183, 0.12, 0.075, () => setPage("allSearch"), 0.0065);
            createMenuButton(parent, "DISCONNECT", 0.183, 0.205, 0.09, () => disconnectFromLobby(), 0.0062);
            return;
        }
        createMenuButton(parent, "DISCONNECT", 0.211, 0.014, 0.105, () => disconnectFromLobby(), 0.0084);
        createMenuButton(parent, "SEARCH", 0.211, 0.121, 0.076, () => setPage("allSearch"), 0.009);
    }

    function createMenuButton(
        parent: any,
        label: string,
        y: number,
        z: number,
        width: number,
        action: () => void,
        labelScale = 0.015,
    ): void {
        if (deferMenuBuildWork(() => createMenuButtonNow(parent, label, y, z, width, action, labelScale))) return;
        createMenuButtonNow(parent, label, y, z, width, action, labelScale);
    }

    function createMenuButtonNow(
        parent: any,
        label: string,
        y: number,
        z: number,
        width: number,
        action: () => void,
        labelScale = 0.015,
    ): void {
        if (imguiModeEnabled && isObjectAlive(imguiCanvasTransform)) {
            const buttonZ = z + 0.03;
            const buttonWidth = Math.min(width, 0.30);
            createImGuiCanvasButton(parent, label, y, buttonZ, buttonWidth, action, labelScale, getMenuButtonColor(label), getMenuButtonAccentColor(label));
            return;
        }
        const button = createEmptyObject();
        button.method("set_name").invoke(Il2Cpp.string(`Null.Button.${label}`));
        const transform = getObjectTransform(button);
        transform.method("SetParent", 2).invoke(parent, false);
        const buttonZ = imguiModeEnabled ? z + 0.03 : z;
        const buttonWidth = imguiModeEnabled ? Math.min(width, 0.30) : width;
        transform.method("set_localPosition").invoke([MENU_BUTTON_X, y, buttonZ]);
        transform.method("set_localScale").invoke([1, 1, 1]);

        const keyRadius = Math.min(0.0145, Math.max(0.005, buttonWidth * 0.5));
        const cornerRadius = Math.min(0.0085, Math.max(0.005, buttonWidth * 0.16));
        const buttonColor = getMenuButtonColor(label);
        const accentColor = getMenuButtonAccentColor(label);
        let accentMaterial: any = null;
        if (imguiModeEnabled) {
            const flatSurface = createUiPrimitive(
                transform,
                3,
                `Null.ImGuiButton.${label}`,
                [0.003, 0, 0],
                [0.006, 0.031, buttonWidth],
                buttonColor,
            );
            const accent = createUiPrimitive(
                transform,
                3,
                `Null.ImGuiButtonAccent.${label}`,
                [0.007, 0, -(buttonWidth * 0.5) + 0.004],
                [0.008, 0.012, 0.0025],
                accentColor,
            );
            accentMaterial = accent.material ?? flatSurface.material;
        } else if (width <= 0.035) {
            const key = createUiPrimitive(
                transform,
                0,
                `Null.ButtonKey.${label}`,
                [0, 0, 0],
                [0.008, keyRadius * 2, width],
                mixMenuColor(buttonColor, accentColor, 0.12),
            );
            accentMaterial = key.material;
        } else {
            const outlineColor = menuAccentTrimEnabled
                ? accentColor
                : mixMenuColor(buttonColor, getMenuOutlineColor(), 0.42);
            accentMaterial = createRoundedPanelLayer(
                transform,
                `Null.ButtonOutline.${label}`,
                -0.001,
                0,
                width + 0.007,
                0.036,
                cornerRadius + 0.003,
                0.01,
                outlineColor,
            );
            createRoundedPanelLayer(
                transform,
                `Null.ButtonSurface.${label}`,
                0.003,
                0,
                width,
                0.029,
                cornerRadius,
                0.007,
                buttonColor,
            );
        }

        const scaleBoost = label.length <= 4 ? 1.18 : label.length <= 10 ? 1.14 : label.length <= 18 ? 1.09 : 1.03;
        const readableLabelScale = labelScale * scaleBoost;
        const labelObject = createMenuLabel(parent, label, [MENU_BUTTON_X + 0.007, y, buttonZ], readableLabelScale, true);
        const labelTransform = isObjectAlive(labelObject) ? getObjectTransform(labelObject) : null;
        const describedAction = (): void => {
            showModDescription(label);
            runMenuButtonAction(action);
        };
        buttons.push({ object: button, transform, labelTransform, labelScale: readableLabelScale, material: accentMaterial, x: MENU_BUTTON_X, y, z: buttonZ, width: buttonWidth, action: describedAction });
    }

    function createImGuiCanvasButton(
        parent: any,
        label: string,
        y: number,
        z: number,
        width: number,
        action: () => void,
        labelScale: number,
        buttonColor: [number, number, number, number],
        accentColor: [number, number, number, number],
        height = 0.036,
    ): void {
        if (deferMenuBuildWork(() => createImGuiCanvasButtonNow(parent, label, y, z, width, action, labelScale, buttonColor, accentColor, height))) return;
        createImGuiCanvasButtonNow(parent, label, y, z, width, action, labelScale, buttonColor, accentColor, height);
    }

    function createImGuiCanvasButtonNow(
        parent: any,
        label: string,
        y: number,
        z: number,
        width: number,
        action: () => void,
        labelScale: number,
        buttonColor: [number, number, number, number],
        accentColor: [number, number, number, number],
        height = 0.036,
    ): void {
        if (!isObjectAlive(imguiCanvasTransform)) return;
        const button = createImGuiGameObject(`Null.ImGuiButton.${label}`, [RectTransform]);
        const transform = getObjectTransform(button);
        transform.method("SetParent", 2).invoke(imguiCanvasTransform, false);
        configureImGuiRect(transform, [z, y], [width, height]);
        createImGuiCanvasRect(transform, `Null.ImGuiButton.Surface.${label}`, [0, 0], [width, Math.max(0.016, height - 0.007)], buttonColor);
        const stripe = createImGuiCanvasRect(
            transform,
            `Null.ImGuiButton.Stripe.${label}`,
            [-(width * 0.5) + 0.003, 0],
            [0.0025, Math.max(0.014, height * 0.68)],
            accentColor,
        );
        const scaleBoost = label.length <= 4 ? 1.18 : label.length <= 10 ? 1.14 : label.length <= 18 ? 1.09 : 1.03;
        const readableLabelScale = labelScale * scaleBoost;
        createImGuiCanvasText(
            transform,
            `Null.ImGuiButton.Text.${label}`,
            label,
            [0, 0],
            [Math.max(0.02, width - 0.012), Math.max(0.018, height * 0.80)],
            readableLabelScale,
            getMenuTextColor(),
            true,
        );
        const describedAction = (): void => {
            showModDescription(label);
            runMenuButtonAction(action);
        };
        buttons.push({
            object: button,
            transform,
            labelTransform: null,
            labelScale: readableLabelScale,
            material: stripe?.graphic ?? null,
            x: MENU_BUTTON_X + 0.015,
            y: y * IMGUI_LAYOUT_SCALE,
            z: z * IMGUI_LAYOUT_SCALE,
            width: width * IMGUI_LAYOUT_SCALE,
            action: describedAction,
        });
    }

    function createImGuiSidebarButton(
        parent: any,
        label: string,
        y: number,
        z: number,
        active: boolean,
        action: () => void,
    ): void {
        if (!imguiModeEnabled) return;

        if (isObjectAlive(imguiCanvasTransform)) {
            const width = 0.094;
            const base = active
                ? mixMenuColor(getMenuButtonColor(label), getCurrentThemeColor(), 0.2)
                : [0.016, 0.024, 0.04, 1] as [number, number, number, number];
            const stripe = active
                ? getCurrentThemeColor()
                : mixMenuColor(getMenuButtonColor(label), getCurrentThemeColor(), 0.18);
            createImGuiCanvasButton(parent, label, y, z, width, action, 0.0049, base, stripe, 0.021);
            return;
        }

        const button = createEmptyObject();
        button.method("set_name").invoke(Il2Cpp.string(`Null.ImGuiSidebar.${label}`));
        const transform = getObjectTransform(button);
        transform.method("SetParent", 2).invoke(parent, false);
        transform.method("set_localPosition").invoke([MENU_BUTTON_X, y, z]);
        transform.method("set_localScale").invoke([1, 1, 1]);

        const width = 0.052;
        const base = active
            ? mixMenuColor(getMenuButtonColor(label), getCurrentThemeColor(), 0.2)
            : [0.016, 0.024, 0.04, 1] as [number, number, number, number];
        const stripeColor = active
            ? getCurrentThemeColor()
            : mixMenuColor(getMenuButtonColor(label), getCurrentThemeColor(), 0.18);
        createUiPrimitive(
            transform,
            3,
            `Null.ImGuiSidebar.Surface.${label}`,
            [0.003, 0, 0],
            [0.006, 0.011, width],
            base,
        );
        const stripe = createUiPrimitive(
            transform,
            3,
            `Null.ImGuiSidebar.Stripe.${label}`,
            [0.007, 0, -(width * 0.5) + 0.003],
            [0.008, 0.007, 0.0015],
            stripeColor,
        );
        const labelScale = 0.0046;
        const labelObject = createMenuLabel(parent, label, [MENU_BUTTON_X + 0.007, y, z], labelScale, active);
        const labelTransform = isObjectAlive(labelObject) ? getObjectTransform(labelObject) : null;
        const describedAction = (): void => {
            showModDescription(label);
            runMenuButtonAction(action);
        };
        buttons.push({ object: button, transform, labelTransform, labelScale, material: stripe.material, x: MENU_BUTTON_X, y, z, width, action: describedAction });
    }

    function wrapGameHueValue(gameHue: number): number {
        let value = Math.round(gameHue);
        while (value > 127) value -= 254;
        while (value < -127) value += 254;
        return value;
    }

    function clampCustomItemHue(gameHue = customItemHue): number {


        return wrapGameHueValue(gameHue);
    }

    function convertGameHueToDegrees(gameHue: number): number {
        const clamped = Math.max(-127, Math.min(127, Math.round(gameHue)));
        return ((clamped + 127) / 254) * 360;
    }

    function convertDegreesToGameHue(hueDegrees: number): number {
        const normalized = (((hueDegrees % 360) + 360) % 360) / 360;
        return wrapGameHueValue((normalized * 254) - 127);
    }

    function convertRgbToHueDegrees(r: number, g: number, b: number): number {
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const delta = max - min;
        if (delta <= 0.0001) return 0;

        let hue = 0;
        if (max === r) hue = 60 * (((g - b) / delta) % 6);
        else if (max === g) hue = 60 * (((b - r) / delta) + 2);
        else hue = 60 * (((r - g) / delta) + 4);

        return (hue + 360) % 360;
    }

    function readColorComponent(color: any, name: string, index: number): number {
        try {
            const value = Number(color[index]);
            if (isFinite(value)) return value;
        } catch (_) {}
        try {
            const value = Number(color.field(name).value);
            if (isFinite(value)) return value;
        } catch (_) {}
        try {
            const value = Number(color[name]);
            if (isFinite(value)) return value;
        } catch (_) {}
        return 0;
    }

    function hsvToRgb(hueDegrees: number, saturation: number, value: number): [number, number, number, number] {
        const hue = (((hueDegrees % 360) + 360) % 360) / 60;
        const chroma = value * saturation;
        const x = chroma * (1 - Math.abs((hue % 2) - 1));
        const m = value - chroma;
        let r = 0;
        let g = 0;
        let b = 0;

        if (hue < 1) { r = chroma; g = x; b = 0; }
        else if (hue < 2) { r = x; g = chroma; b = 0; }
        else if (hue < 3) { r = 0; g = chroma; b = x; }
        else if (hue < 4) { r = 0; g = x; b = chroma; }
        else if (hue < 5) { r = x; g = 0; b = chroma; }
        else { r = chroma; g = 0; b = x; }

        return [r + m, g + m, b + m, 1];
    }

    function getCustomItemPreviewColor(gameHue = customItemDisplayHue, saturation = 1.0, value = 1.0): [number, number, number, number] {
        const previewHueDegrees = convertGameHueToDegrees(clampCustomItemHue(gameHue));
        return hsvToRgb(previewHueDegrees, saturation, value);
    }

    function getCustomItemBaseHueOffset(): number {


        const id = customItemId.toLowerCase();

        const profiles: Array<{ keys: string[]; offset: number }> = [
            { keys: ["_red", "ruby", "blood", "heart"], offset: -127 },
            { keys: ["orange", "pumpkin", "copper"], offset: -106 },
            { keys: ["yellow", "gold", "banana", "cheese", "corn"], offset: -85 },
            { keys: ["green", "clover", "uranium", "radioactive", "broccoli", "zombie"], offset: -42 },
            { keys: ["cyan", "teal"], offset: 0 },
            { keys: ["blue", "nebula", "ice"], offset: 42 },
            { keys: ["purple", "violet", "hell"], offset: 74 },
            { keys: ["pink", "love"], offset: 99 },
            { keys: ["black", "white", "silver", "steel", "metal", "realistic"], offset: 0 },
        ];

        for (const profile of profiles) {
            for (const key of profile.keys) {
                if (id.indexOf(key) >= 0) return profile.offset;
            }
        }

        if (id.indexOf("fish_") >= 0) return 18;
        if (id.indexOf("backpack") >= 0) return 0;
        if (id.indexOf("shield") >= 0) return 0;
        if (id.indexOf("gun") >= 0 || id.indexOf("pistol") >= 0 || id.indexOf("shotgun") >= 0 || id.indexOf("rpg") >= 0) return 0;

        return 0;
    }

    function getAppliedCustomItemHue(gameHue = customItemHue): number {


        return wrapGameHueValue(clampCustomItemHue(gameHue) - getCustomItemBaseHueOffset());
    }

    function estimateObjectPartBaseHue(target: any): number {
        if (!target || target.isNull?.()) return getCustomItemBaseHueOffset();

        try {
            let gameObject: any = null;
            try { gameObject = target.method("get_gameObject").invoke(); } catch (_) {}
            if (!isObjectAlive(gameObject)) {
                try {
                    const transform = target.method("get_transform").invoke();
                    if (isObjectAlive(transform)) gameObject = transform.method("get_gameObject").invoke();
                } catch (_) {}
            }

            if (isObjectAlive(gameObject)) {
                let renderer: any = null;
                try { renderer = getObjectComponent(gameObject, Renderer); } catch (_) {}
                if (!isObjectAlive(renderer)) {
                    try { renderer = gameObject.method("GetComponentInChildren", 1).inflate(Renderer).invoke(true); } catch (_) {}
                }
                if (isObjectAlive(renderer)) {
                    const material = renderer.method("get_material").invoke();
                    if (isObjectAlive(material)) {
                        const color = material.method("get_color").invoke();
                        const r = readColorComponent(color, "r", 0);
                        const g = readColorComponent(color, "g", 1);
                        const b = readColorComponent(color, "b", 2);
                        if (Math.max(r, g, b) - Math.min(r, g, b) > 0.04) {
                            return convertDegreesToGameHue(convertRgbToHueDegrees(r, g, b));
                        }
                    }
                }
            }
        } catch (_) {}

        try {
            const currentHue = Number(target.method("get_colorHue").invoke());
            if (isFinite(currentHue) && Math.abs(currentHue) > 1) return clampCustomItemHue(currentHue);
        } catch (_) {}
        try {
            const currentHue = Number(target.field("_colorHue").value);
            if (isFinite(currentHue) && Math.abs(currentHue) > 1) return clampCustomItemHue(currentHue);
        } catch (_) {}

        return getCustomItemBaseHueOffset();
    }

    function getCustomItemPartPreviewColor(gameHue: number, partOffset: number, saturation = 1.0, value = 1.0): [number, number, number, number] {


        return getCustomItemPreviewColor(gameHue, saturation, value);
    }

    function getCustomItemColorSlots(): Array<{ offset: number; saturation: number; value: number; width: number }> {
        const id = customItemId.toLowerCase();

        const isComplex =
            id.indexOf("backpack") >= 0 ||
            id.indexOf("shield") >= 0 ||
            id.indexOf("snowboard") >= 0 ||
            id.indexOf("boombox") >= 0 ||
            id.indexOf("crossbow") >= 0 ||
            id.indexOf("shotgun") >= 0 ||
            id.indexOf("pistol") >= 0 ||
            id.indexOf("revolver") >= 0 ||
            id.indexOf("rpg") >= 0 ||
            id.indexOf("launcher") >= 0 ||
            id.indexOf("gun") >= 0 ||
            id.indexOf("fish") >= 0 ||
            id.indexOf("dragon") >= 0 ||
            id.indexOf("viking") >= 0 ||
            id.indexOf("steampunk") >= 0 ||
            id.indexOf("module") >= 0;

        const isSimple =
            id.indexOf("cola") >= 0 ||
            id.indexOf("banana") >= 0 ||
            id.indexOf("tomato") >= 0 ||
            id.indexOf("burrito") >= 0 ||
            id.indexOf("beans") >= 0 ||
            id.indexOf("snowball") >= 0 ||
            id.indexOf("goldcoin") >= 0 ||
            id.indexOf("goldbar") >= 0 ||
            id.indexOf("ruby") >= 0 ||
            id.indexOf("ore_") >= 0 ||
            id.indexOf("wood_") >= 0 ||
            id.indexOf("metal_") >= 0 ||
            id.indexOf("steel_") >= 0;

        if (isComplex) {
            return [
                { offset: 0, saturation: 1.0, value: 1.0, width: 0.026 },
                { offset: 0, saturation: 0.86, value: 0.82, width: 0.026 },
                { offset: 0, saturation: 0.72, value: 0.64, width: 0.026 },
                { offset: 0, saturation: 0.52, value: 0.48, width: 0.026 },
            ];
        }

        if (isSimple) {
            return [
                { offset: 0, saturation: 1.0, value: 1.0, width: 0.048 },
                { offset: 0, saturation: 0.7, value: 0.62, width: 0.048 },
            ];
        }

        return [
            { offset: 0, saturation: 1.0, value: 1.0, width: 0.036 },
            { offset: 0, saturation: 0.82, value: 0.76, width: 0.036 },
            { offset: 0, saturation: 0.62, value: 0.56, width: 0.036 },
        ];
    }


    function createCustomItemColorPreview(parent: any): void {
        customItemPreviewMaterials = [];
        customItemPreviewMaterial = null;

        const slots = getCustomItemColorSlots();
        const spacing = slots.length >= 4 ? 0.052 : slots.length === 2 ? 0.088 : 0.064;
        for (let index = 0; index < slots.length; index++) {
            const slot = slots[index];
            const preview = GameObject.method("CreatePrimitive").invoke(3);
            preview.method("set_name").invoke(Il2Cpp.string(`Null.CustomItem.ColorPreview.${index}`));
            const transform = getObjectTransform(preview);
            transform.method("SetParent", 2).invoke(parent, false);
            transform.method("set_localPosition").invoke([0.089, 0.032, (index - ((slots.length - 1) / 2)) * spacing]);
            transform.method("set_localScale").invoke([0.0095, 0.036, slot.width]);

            try {
                const renderer = getObjectComponent(preview, Renderer);
                const material = renderer.method("get_material").invoke();
                customItemPreviewMaterials.push(material);
                if (index === 0) customItemPreviewMaterial = material;
                if (isObjectAlive(unlitShader)) material.method("set_shader").invoke(unlitShader);
                material.method("set_color").invoke(getCustomItemPartPreviewColor(customItemDisplayHue, slot.offset, slot.saturation, slot.value));
            } catch (_) {}

            try {
                const collider = getObjectComponent(preview, Collider);
                if (isObjectAlive(collider)) destroyObject(collider);
            } catch (_) {}
        }
    }

    function beginMenuBuild(): void {
        menuBuildGeneration++;
        menuBuildQueue = [];
        menuBuildDeferring = true;
    }

    function finishMenuBuild(): void {
        menuBuildDeferring = false;
    }

    function cancelPendingMenuBuild(): void {
        menuBuildGeneration++;
        menuBuildDeferring = false;
        menuBuildQueue = [];
    }

    function deferMenuBuildWork(work: () => void): boolean {
        if (!menuBuildDeferring) return false;

        const generation = menuBuildGeneration;
        const root = menu;
        menuBuildQueue.push(() => {
            if (generation !== menuBuildGeneration || root !== menu || !isObjectAlive(root)) return;
            work();
        });
        return true;
    }

    function runPendingMenuBuild(): void {
        if (menuBuildQueue.length <= 0 || !isObjectAlive(menu)) return;

        const startedAt = Date.now();
        for (let count = 0; count < MENU_BUILD_BATCH_SIZE && menuBuildQueue.length > 0; count++) {
            const work = menuBuildQueue.shift();
            if (!work) continue;
            try {
                work();
            } catch (error) {
                console.error(`[Null] menu control build failed: ${String(error)}`);
            }
            if (Date.now() - startedAt >= MENU_BUILD_TIME_BUDGET_MS) break;
        }
    }

    function clearMenuButtons(): void {
        for (const button of buttons) {
            if (isObjectAlive(button.object)) destroyObject(button.object);
        }
        buttons = [];

    }

    function runMenuButtonAction(action: () => void): void {
        menuActionDepth++;
        try {
            action();
        } finally {
            menuActionDepth = Math.max(0, menuActionDepth - 1);
        }
    }

    function rebuildMenu(): void {
        if (!isObjectAlive(menu)) return;
        if (menuActionDepth > 0) {
            pendingMenuRebuildAt = Date.now() + 30;
            return;
        }
        const now = Date.now();
        if (now - lastMenuRebuildAt < 75) {
            pendingMenuRebuildAt = lastMenuRebuildAt + 75;
            return;
        }
        lastMenuRebuildAt = now;
        pendingMenuRebuildAt = 0;
        cancelPendingMenuBuild();
        const old = menu;
        const root = getObjectTransform(old);
        const position = root.method("get_position").invoke();
        const rotation = root.method("get_rotation").invoke();
        destroyImGuiCursor();
        destroyImGuiPointerRay();
        resetImGuiCanvasReferences();
        destroyObject(old);
        menu = createEmptyObject();
        const nextRoot = getObjectTransform(menu);
        nextRoot.method("set_position").invoke(position);
        nextRoot.method("set_rotation").invoke(rotation);
        const rootScale = getMenuRootScale();
        nextRoot.method("set_localScale").invoke([rootScale, rootScale, rootScale]);
        buttons = [];
        pageAnimationStartedAt = menuAnimationsEnabled ? Date.now() : 0;
        beginMenuBuild();
        try {
            createMenuDisc(nextRoot);
            createMenuTitle(nextRoot);
            buildPage(nextRoot);
        } finally {
            finishMenuBuild();
        }
        if (imguiModeEnabled) {
            ensureImGuiCursor();
        }
    }

    function runPendingMenuRebuild(): void {
        if (pendingMenuRebuildAt <= 0 || Date.now() < pendingMenuRebuildAt) return;
        pendingMenuRebuildAt = 0;
        rebuildMenu();
    }

    function rebuildMenuAtPose(position: any, rotation: any): void {
        lastMenuRebuildAt = Date.now();
        pendingMenuRebuildAt = 0;
        cancelPendingMenuBuild();
        destroyImGuiCursor();
        destroyImGuiPointerRay();
        resetImGuiCanvasReferences();
        if (isObjectAlive(menu)) destroyObject(menu);
        menu = createEmptyObject();
        const nextRoot = getObjectTransform(menu);
        nextRoot.method("set_position").invoke(position);
        nextRoot.method("set_rotation").invoke(rotation);
        const rootScale = getMenuRootScale();
        nextRoot.method("set_localScale").invoke([rootScale, rootScale, rootScale]);
        buttons = [];
        pageAnimationStartedAt = 0;
        beginMenuBuild();
        try {
            createMenuDisc(nextRoot);
            createMenuTitle(nextRoot);
            buildPage(nextRoot);
        } finally {
            finishMenuBuild();
        }
        if (imguiModeEnabled) {
            ensureImGuiCursor();
        }
    }

    function startPageTransition(action: () => void): void {
        if (!isObjectAlive(menu)) {
            action();
            return;
        }
        if (!menuAnimationsEnabled) {
            action();
            rebuildMenu();
            return;
        }
        if (pageTransition) return;
        buttonPressAnimation = null;
        pointerTouching = true;
        pageAnimationStartedAt = Date.now();
        pageTransition = { startedAt: Date.now(), action, swapped: false };
    }

    function selectTheme(next: ThemeName): void {
        theme = next;
        page = "themes";
        rebuildMenu();
        console.log(`[Null] theme changed to ${next}`);
    }

    function selectMenuStyle(next: MenuStyleName): void {
        menuStyle = next;
        page = "menuStyle";
        rebuildMenu();
        console.log(`[Null] interface style changed to ${next}`);
    }

    function cycleMenuScale(): void {
        adjustMenuScale(1);
    }

    function adjustMenuScale(direction: number): void {
        menuScaleIndex = Math.max(0, Math.min(MENU_SCALE_VALUES.length - 1, menuScaleIndex + direction));
        rebuildMenu();
    }

    function resetMenuScale(): void {
        menuScaleIndex = 5;
        rebuildMenu();
    }

    function resetMenuInterface(): void {
        theme = "midnight";
        menuStyle = "neon";
        imguiModeEnabled = false;
        menuScaleIndex = 5;
        menuAnimationsEnabled = true;
        menuAccentTrimEnabled = true;
        menuPerformanceMode = true;
        rebuildMenu();
    }

    function widthAtHeight(y: number): number {
        return 0.276;
    }

    function setPage(next: MenuPage): void {
        if (next === "playerTracker" || next === "playerTrackerPlayers" || next === "playerTrackerSaved" || next === "playerTrackerDetails" || next === "blueprintDraw" || next === "blueprintDrawItems") {
            next = "main";
        }
        if (page === next) return;
        startPageTransition(() => {
            if (next === "itemIdSearch") {
                itemIdSearchQuery = "";
                itemIdPage = 0;
            }
            if (next === "mobIdSearch") {
                mobIdSearchQuery = "";
                mobIdPage = 0;
            }
            if (next === "vfxIdSearch") {
                vfxIdSearchQuery = "";
                vfxIdPage = 0;
            }
            if (next === "vehicleIdSearch") {
                vehicleIdSearchQuery = "";
                vehicleIdPage = 0;
            }
            if (next === "allSearch") {
                allSearchQuery = "";
                allSearchPage = 0;
            }
            if (next === "vehicleSpawners") vehicleSpawnerPage = 0;
            if (next === "projectileHands") projectileHandsPage = 0;
            if (next === "movement") movementPage = 0;
            if (next === "tpPlayers") tpPlayersPage = 0;
            if (next === "customItemScale") customItemScalePage = 0;
            if (next === "whitelist") whitelistPage = 0;
            if (next === "whitelistPlayers") whitelistPlayersPage = 0;
            if (next === "enabledMods") enabledModsPage = 0;
            page = next;
        });
    }

    type MenuEntry = { label: string; action: () => void; scale?: number };

    function getPagedMenuRows(): number[] {
        return [0.07, 0.025, -0.02, -0.065];
    }

    function getOtherPlayersEntries(): MenuEntry[] {
        return [
            { label: playerDropItemGunEnabled ? "Player Drop Item Gun: ON" : "Player Drop Item Gun: OFF", action: () => { playerDropItemGunEnabled = !playerDropItemGunEnabled; playerDropItemGunDelay = 0; if (!playerDropItemGunEnabled) queuedPlayerDrops = []; rebuildMenu(); }, scale: 0.0098 },
            { label: kidnapGunEnabled ? "Kidnap Gun: ON" : "Kidnap Gun: OFF", action: () => { kidnapGunEnabled = !kidnapGunEnabled; kidnapTargets = []; rebuildMenu(); }, scale: 0.0115 },
            { label: kidnapAllEnabled ? "Kidnap All: ON" : "Kidnap All: OFF", action: () => { kidnapAllEnabled = !kidnapAllEnabled; kidnapTargets = []; rebuildMenu(); }, scale: 0.0115 },
            { label: kickGunEnabled ? "Kick Gun: ON" : "Kick Gun: OFF", action: () => { kickGunEnabled = !kickGunEnabled; rebuildMenu(); }, scale: 0.0115 },
            { label: kickAllEnabled ? "Kick All: ON" : "Kick All: OFF", action: () => { kickAllEnabled = !kickAllEnabled; kickAllDelay = 0; if (kickAllEnabled) runKickAll(); rebuildMenu(); }, scale: 0.0115 },
            { label: killGunEnabled ? "Kill Gun: ON" : "Kill Gun: OFF", action: () => { killGunEnabled = !killGunEnabled; killGunDelay = 0; rebuildMenu(); }, scale: 0.0115 },
            { label: killAllEnabled ? "Kill All: ON" : "Kill All: OFF", action: () => { killAllEnabled = !killAllEnabled; killAllDelay = 0; if (killAllEnabled) runKillAll(); rebuildMenu(); }, scale: 0.0115 },
            { label: "TPToPlayer", action: () => setPage("tpPlayers"), scale: 0.013 },
            { label: orbitPlayersEnabled ? "Orbit Players: ON" : "Orbit Players: OFF", action: () => { orbitPlayersEnabled = !orbitPlayersEnabled; orbitPlayersDelay = 0; rebuildMenu(); }, scale: 0.011 },
            { label: "TP All To Me", action: () => teleportAllPlayersToMe(), scale: 0.0125 },
            { label: flingGunEnabled ? "Fling Gun: ON" : "Fling Gun: OFF", action: () => { flingGunEnabled = !flingGunEnabled; flingGunDelay = 0; rebuildMenu(); }, scale: 0.0125 },
            { label: "Fling All", action: () => flingAllPlayers(), scale: 0.0135 },
            { label: reviveGunEnabled ? "Revive Gun: ON" : "Revive Gun: OFF", action: () => { reviveGunEnabled = !reviveGunEnabled; reviveGunDelay = 0; rebuildMenu(); }, scale: 0.0125 },
            { label: "Revive All", action: () => reviveAllPlayers(), scale: 0.0135 },
            { label: goopfishBlindGunEnabled ? "Goopfish Gun: ON" : "Goopfish Gun: OFF", action: () => { goopfishBlindGunEnabled = !goopfishBlindGunEnabled; goopfishBlindGunDelay = 0; rebuildMenu(); }, scale: 0.0102 },
            { label: stinkyGunEnabled ? "Stinky Gun: ON" : "Stinky Gun: OFF", action: () => { stinkyGunEnabled = !stinkyGunEnabled; stinkyGunDelay = 0; rebuildMenu(); }, scale: 0.0105 },
            { label: pushEveryoneGunEnabled ? "Push Everyone Gun: ON" : "Push Everyone Gun: OFF", action: () => { pushEveryoneGunEnabled = !pushEveryoneGunEnabled; pushEveryoneGunDelay = 0; rebuildMenu(); }, scale: 0.0098 },
            { label: "Stinky All", action: () => applyAllPlayerStinky(), scale: 0.0125 },
            { label: "Bounce All", action: () => bounceAllPlayers(), scale: 0.0125 },
            { label: "Give 9999 Nuts All", action: () => giveAllPlayersNuts(), scale: 0.0098 },
            { label: kickOnTouchEnabled ? "Kick On Touch: ON" : "Kick On Touch: OFF", action: () => { kickOnTouchEnabled = !kickOnTouchEnabled; touchModerationTargets.clear(); rebuildMenu(); }, scale: 0.0105 },
            { label: killOnTouchEnabled ? "Kill On Touch: ON" : "Kill On Touch: OFF", action: () => { killOnTouchEnabled = !killOnTouchEnabled; touchModerationTargets.clear(); rebuildMenu(); }, scale: 0.0105 },
            { label: "Touch Moderation Reset", action: () => { touchModerationTargets.clear(); touchFlingTargets.clear(); touchModerationDelay = 0; }, scale: 0.0102 },
            { label: flingOnTouchEnabled ? "Fling On Touch: ON" : "Fling On Touch: OFF", action: () => { flingOnTouchEnabled = !flingOnTouchEnabled; touchFlingTargets.clear(); rebuildMenu(); }, scale: 0.0105 },
        ];
    }

    function setItemInfiniteSellValue(item: any): boolean {
        if (!isObjectAlive(item)) return false;
        const roots: any[] = [];
        const addRoot = (value: any): void => {
            if (!isObjectAlive(value)) return;
            if (!roots.some((candidate) => sameIl2CppObject(candidate, value))) roots.push(value);
        };
        addRoot(item);
        try { addRoot(getRootGameObject(item)); } catch (_) {}
        try { addRoot(getBlueprintGameObject(item)); } catch (_) {}

        let gbi: any = null;
        for (const root of roots) {
            try { gbi = root.method("GetComponent", 1).inflate(GBIClass).invoke(); } catch (_) {}
            if (isObjectAlive(gbi)) break;
            try { gbi = root.method("GetComponentInChildren", 1).inflate(GBIClass).invoke(true); } catch (_) {}
            if (isObjectAlive(gbi)) break;
        }
        if (!isObjectAlive(gbi)) return false;

        let changed = false;
        for (const methodName of ["set_sellValue", "SetAdditionalSellValue", "set_additionalSellValue", "SetSellValue"]) {
            try { gbi.method(methodName).invoke(INFINITE_SELL_VALUE); changed = true; } catch (_) {
                try { gbi.method(methodName, 1).invoke(INFINITE_SELL_VALUE); changed = true; } catch (_) {}
            }
        }
        for (const fieldName of ["_sellValue", "sellValue", "SellValue", "_additionalSellValue", "additionalSellValue"]) {
            try { gbi.field(fieldName).value = INFINITE_SELL_VALUE; changed = true; } catch (_) {}
        }
        try {
            const sellValue = Number(gbi.method("get_sellValue").invoke());
            if (sellValue < INFINITE_SELL_VALUE) {
                try { gbi.field("_sellValue").value = INFINITE_SELL_VALUE; changed = true; } catch (_) {}
                try { gbi.field("sellValue").value = INFINITE_SELL_VALUE; changed = true; } catch (_) {}
            }
        } catch (_) {}
        return changed;
    }

    function setHeldItemMaxValue(): void {
        const held = getLocalHeldGrabbable(true);
        if (!isObjectAlive(held)) {
            console.log("[Null] Max Value Item: no held item");
            return;
        }
        const changed = setItemInfiniteSellValue(held);
        console.log(`[Null] Max Value Item: ${changed ? "set to " + INFINITE_SELL_VALUE : "held item has no GrabbableItem"}`);
    }

    function getItemModsEntries(): MenuEntry[] {
        return [
            { label: customColorEnabled ? "CustomColorHeldItem: ON" : "CustomColorHeldItem: OFF", action: () => { customColorEnabled = !customColorEnabled; rebuildMenu(); }, scale: 0.013 },
            { label: customHueEnabled ? "CustomHueHeldItem: ON" : "CustomHueHeldItem: OFF", action: () => { customHueEnabled = !customHueEnabled; rebuildMenu(); }, scale: 0.013 },
            { label: customScaleEnabled ? "CustomScaleHeldItem: ON" : "CustomScaleHeldItem: OFF", action: () => { customScaleEnabled = !customScaleEnabled; rebuildMenu(); }, scale: 0.013 },
            { label: handDuperEnabled ? "HandDuper: ON" : "HandDuper: OFF", action: () => { handDuperEnabled = !handDuperEnabled; rebuildMenu(); }, scale: 0.013 },
            { label: spawnItemsEnabled ? "SpawnItems: ON" : "SpawnItems: OFF", action: () => { spawnItemsEnabled = !spawnItemsEnabled; rebuildMenu(); }, scale: 0.013 },
            { label: spawnItemGunEnabled ? "Spawn Item Gun: ON" : "Spawn Item Gun: OFF", action: () => { spawnItemGunEnabled = !spawnItemGunEnabled; rebuildMenu(); }, scale: 0.0115 },
            { label: spawnRainbowItemsGunEnabled ? "Rainbow Item Gun: ON" : "Rainbow Item Gun: OFF", action: () => { spawnRainbowItemsGunEnabled = !spawnRainbowItemsGunEnabled; rebuildMenu(); }, scale: 0.0105 },
            { label: spawnRandomItemGunEnabled ? "Random Item Gun: ON" : "Random Item Gun: OFF", action: () => { spawnRandomItemGunEnabled = !spawnRandomItemGunEnabled; randomItemGunDelay = 0; rebuildMenu(); }, scale: 0.0105 },
            { label: spawnColoredRandomItemGunEnabled ? "Colored Random Item Gun: ON" : "Colored Random Item Gun: OFF", action: () => { spawnColoredRandomItemGunEnabled = !spawnColoredRandomItemGunEnabled; coloredRandomItemGunDelay = 0; rebuildMenu(); }, scale: 0.0096 },
            { label: "Max Value Item", action: () => setHeldItemMaxValue(), scale: 0.0125 },
            { label: "No Gravity Held Item", action: () => setHeldItemNoGravity(), scale: 0.0105 },
            { label: "No Gravity All Items", action: () => queueAllItemsNoGravity(), scale: 0.0105 },
            { label: "Inf Selling Machine", action: () => { startInfSellingMachineOnce(); rebuildMenu(); }, scale: 0.0105 },
            { label: stashDupeEnabled ? "Stash Dupe: ON" : "Stash Dupe: OFF", action: () => { setStashDupeEnabled(!stashDupeEnabled); rebuildMenu(); }, scale: 0.0115 },
            { label: `Eject Amount: ${stashEjectAmount}`, action: () => { cycleStashEjectAmount(); rebuildMenu(); }, scale: 0.0115 },
            { label: "Giveaway", action: () => spawnGiveawayItems(), scale: 0.014 },
            { label: "Spawn All Squishies", action: () => spawnAllSquishies(), scale: 0.0105 },
            { label: deleteItemGunEnabled ? "Delete Item Gun: ON" : "Delete Item Gun: OFF", action: () => { deleteItemGunEnabled = !deleteItemGunEnabled; deleteItemGunDelay = 0; rebuildMenu(); }, scale: 0.0102 },
            { label: infiniteRevolverAmmoEnabled ? "Revolver Inf Ammo: ON" : "Revolver Inf Ammo: OFF", action: () => { infiniteRevolverAmmoEnabled = !infiniteRevolverAmmoEnabled; rebuildMenu(); }, scale: 0.0105 },
            { label: autoCockEnabled ? "Revolver Auto Cock: ON" : "Revolver Auto Cock: OFF", action: () => { autoCockEnabled = !autoCockEnabled; rebuildMenu(); }, scale: 0.0102 },
            { label: "Delete All Lobby Items", action: () => deleteAllItemsInLobby(), scale: 0.0095 },
            { label: "TP All Items To Hand", action: () => queueAllItemsToHand(), scale: 0.0095 },
        ];
    }

    function getProjectileHandsEntries(): MenuEntry[] {
        return [
            { label: rpgHandsEnabled ? "RPG Hands: ON" : "RPG Hands: OFF", action: () => { rpgHandsEnabled = !rpgHandsEnabled; projectileHandsDelay = 0; rebuildMenu(); }, scale: 0.0115 },
            { label: eggHandsEnabled ? "Egg Hands: ON" : "Egg Hands: OFF", action: () => { eggHandsEnabled = !eggHandsEnabled; projectileHandsDelay = 0; rebuildMenu(); }, scale: 0.0115 },
            { label: spearHandsEnabled ? "Boomspear Hands: ON" : "Boomspear Hands: OFF", action: () => { spearHandsEnabled = !spearHandsEnabled; projectileHandsDelay = 0; rebuildMenu(); }, scale: 0.0105 },
            { label: roboDogHandsEnabled ? "Robo Dog Hands: ON" : "Robo Dog Hands: OFF", action: () => { roboDogHandsEnabled = !roboDogHandsEnabled; projectileHandsDelay = 0; rebuildMenu(); }, scale: 0.0105 },
            { label: waterHandsEnabled ? "Water Hands: ON" : "Water Hands: OFF", action: () => { waterHandsEnabled = !waterHandsEnabled; projectileHandsDelay = 0; rebuildMenu(); }, scale: 0.0115 },
        ];
    }

    function getWorldEntries(): MenuEntry[] {
        return [
            { label: meteorShowerEnabled ? "Meteor Shower: ON" : "Meteor Shower: OFF", action: () => { meteorShowerEnabled = !meteorShowerEnabled; meteorShowerDelay = 0; meteorShowerBurstRemaining = 0; meteorShowerNextMeteorAt = 0; rebuildMenu(); }, scale: 0.0105 },
            { label: fullBrightEnabled ? "Full Bright: ON" : "Full Bright: OFF", action: () => { setFullBrightEnabled(!fullBrightEnabled); rebuildMenu(); }, scale: 0.0115 },
        ];
    }

    function getSettingsEntries(): MenuEntry[] {
        return [
            { label: "Menu Theme", action: () => setPage("themes") },
            { label: imguiModeEnabled ? "IMGUI Mode: ON" : "IMGUI Mode: OFF", action: () => { imguiModeEnabled = !imguiModeEnabled; pointerTouching = false; rebuildMenu(); }, scale: 0.0105 },
            { label: `Interface: ${menuStyle.toUpperCase()}`, action: () => setPage("menuStyle"), scale: 0.0105 },
            { label: `Menu Layout: ${Math.round(getMenuRootScale() * 100)}%`, action: () => setPage("menuLayout"), scale: 0.0102 },
            { label: rightHandMenuEnabled ? "Right Hand Menu: ON" : "Right Hand Menu: OFF", action: () => { setRightHandMenuEnabled(!rightHandMenuEnabled); rebuildMenu(); }, scale: 0.0102 },
            { label: "Item IDs", action: () => setPage("itemIds"), scale: 0.013 },
            { label: "Mob IDs", action: () => setPage("mobIds"), scale: 0.012 },
            { label: "VFX IDs", action: () => setPage("vfxIds"), scale: 0.012 },
            { label: "Vehicle IDs", action: () => setPage("vehicleIds"), scale: 0.012 },
            { label: menuAnimationsEnabled ? "Animations: ON" : "Animations: OFF", action: () => { menuAnimationsEnabled = !menuAnimationsEnabled; rebuildMenu(); }, scale: 0.0115 },
            { label: menuAccentTrimEnabled ? "Accent Trim: ON" : "Accent Trim: OFF", action: () => { menuAccentTrimEnabled = !menuAccentTrimEnabled; rebuildMenu(); }, scale: 0.0115 },
            { label: menuPerformanceMode ? "Safe Performance: ON" : "Safe Performance: OFF", action: () => { menuPerformanceMode = !menuPerformanceMode; rebuildMenu(); }, scale: 0.0098 },
            { label: `Projectile Fire Speed: ${projectileFireSpeed}/s`, action: () => { cycleProjectileFireSpeed(); rebuildMenu(); }, scale: 0.0098 },
            { label: modDescriptionNotificationsEnabled ? "Mod Info Popups: ON" : "Mod Info Popups: OFF", action: () => { modDescriptionNotificationsEnabled = !modDescriptionNotificationsEnabled; if (!modDescriptionNotificationsEnabled) destroyModDescriptionHud(); rebuildMenu(); }, scale: 0.0098 },
            { label: "Reset Interface", action: () => resetMenuInterface(), scale: 0.0115 },
            { label: enabledModsHudEnabled ? "Enabled HUD: ON" : "Enabled HUD: OFF", action: () => { setEnabledModsHudEnabled(!enabledModsHudEnabled); rebuildMenu(); }, scale: 0.0108 },
            { label: hudFpsCounterEnabled ? "FPS Counter: ON" : "FPS Counter: OFF", action: () => { hudFpsCounterEnabled = !hudFpsCounterEnabled; enabledModsHudRefreshAt = 0; rebuildMenu(); }, scale: 0.0108 },
            { label: hudPositionEnabled ? "Position HUD: ON" : "Position HUD: OFF", action: () => { hudPositionEnabled = !hudPositionEnabled; enabledModsHudRefreshAt = 0; rebuildMenu(); }, scale: 0.0108 },
        ];
    }

    function getCategoryEntries(category: MenuPage): MenuEntry[] | null {
        if (category === "otherPlayers") return getOtherPlayersEntries();
        if (category === "itemMods") return getItemModsEntries();
        if (category === "world") return getWorldEntries();
        if (category === "projectileHands") return getProjectileHandsEntries();
        if (category === "settings") return getSettingsEntries();
        return null;
    }

    function getCategoryPageCount(category: MenuPage): number {
        const entries = getCategoryEntries(category);
        return entries ? Math.max(1, Math.ceil(entries.length / 4)) : 1;
    }

    function renderPagedEntries(parent: any, entries: MenuEntry[], pageIndex: number): void {
        const rows = getPagedMenuRows();
        const visible = entries.slice(pageIndex * 4, (pageIndex * 4) + 4);
        for (let index = 0; index < visible.length; index++) {
            const entry = visible[index];
            const y = rows[index];
            createMenuButton(parent, entry.label, y, 0, widthAtHeight(y), entry.action, entry.scale ?? 0.0115);
        }
    }

    function changeSectionPage(direction: number): void {
        startPageTransition(() => {
            if (page === "themes") {
                const count = Math.ceil(themeOptions.length / 4);
                themePage = (themePage + direction + count) % count;
            } else if (page === "settings") {
                const count = getCategoryPageCount("settings");
                settingsPage = (settingsPage + direction + count) % count;
            } else if (page === "itemIds") {
                const count = Math.max(1, Math.ceil(getFilteredItemIds().length / 3));
                itemIdPage = (itemIdPage + direction + count) % count;
            } else if (page === "mobIds") {
                const count = getSearchListPageCount(getFilteredMobIds().length);
                mobIdPage = (mobIdPage + direction + count) % count;
            } else if (page === "vfxIds") {
                const count = getSearchListPageCount(getFilteredVfxIds().length);
                vfxIdPage = (vfxIdPage + direction + count) % count;
            } else if (page === "vehicleIds") {
                const count = getSearchListPageCount(getFilteredVehicleIds().length);
                vehicleIdPage = (vehicleIdPage + direction + count) % count;
            } else if (page === "player") {
                const count = Math.max(1, Math.ceil(getPlayerPageEntries().length / 4));
                playerPage = (playerPage + direction + count) % count;
            } else if (page === "movement") {
                const count = Math.max(1, Math.ceil(getMovementPageEntries().length / 4));
                movementPage = (movementPage + direction + count) % count;
            } else if (page === "enabledMods") {
                const count = Math.max(1, Math.ceil(getEnabledModEntries().length / 4));
                enabledModsPage = (enabledModsPage + direction + count) % count;
            } else if (page === "otherPlayers") {
                const count = getCategoryPageCount("otherPlayers");
                otherPlayersPage = (otherPlayersPage + direction + count) % count;
            } else if (page === "tpPlayers") {
                const count = Math.max(1, Math.ceil(getAllNetPlayersList(false).length / 4));
                tpPlayersPage = (tpPlayersPage + direction + count) % count;
            } else if (page === "playerTrackerPlayers") {
                const count = Math.max(1, Math.ceil(getAllNetPlayersList(true).length / 4));
                playerTrackerPlayersPage = (playerTrackerPlayersPage + direction + count) % count;
            } else if (page === "playerTrackerSaved") {
                const count = Math.max(1, Math.ceil(savedPlayerIds.size / 4));
                playerTrackerSavedPage = (playerTrackerSavedPage + direction + count) % count;
            } else if (page === "itemMods") {
                const count = getCategoryPageCount("itemMods");
                itemModsPage = (itemModsPage + direction + count) % count;
            } else if (page === "world") {
                const count = getCategoryPageCount("world");
                worldPage = (worldPage + direction + count) % count;
            } else if (page === "vehicleSpawners") {
                const count = Math.max(1, Math.ceil(getVehicleSpawnerEntries().length / 4));
                vehicleSpawnerPage = (vehicleSpawnerPage + direction + count) % count;
            } else if (page === "projectileHands") {
                const count = getCategoryPageCount("projectileHands");
                projectileHandsPage = (projectileHandsPage + direction + count) % count;
            } else if (page === "whitelist") {
                const count = Math.max(1, Math.ceil(getWhitelistEntries().length / 4));
                whitelistPage = (whitelistPage + direction + count) % count;
            } else if (page === "whitelistPlayers") {
                const count = Math.max(1, Math.ceil(getAllNetPlayersList(false).length / 4));
                whitelistPlayersPage = (whitelistPlayersPage + direction + count) % count;
            } else if (page === "customItem") {
                const count = Math.max(1, Math.ceil(itemIDs.length / 4));
                customItemPage = (customItemPage + direction + count) % count;
            } else if (page === "customItemScale") {
                customItemScalePage = (customItemScalePage + direction + 2) % 2;
            } else if (page === "blueprintDrawItems") {
                const count = Math.max(1, Math.ceil(itemIDs.length / 4));
                blueprintDrawItemPage = (blueprintDrawItemPage + direction + count) % count;
            } else if (page === "checkpoints") {
                const count = Math.max(1, Math.ceil(checkpoints.length / 3));
                checkpointPage = (checkpointPage + direction + count) % count;
            } else if (page === "main") {
                if (allSearchQuery.trim().length > 0) {
                    const count = Math.max(1, Math.ceil(getAllSearchEntries().filter((entry) => matchesSearchQuery(entry.label, allSearchQuery)).length / 4));
                    allSearchPage = (allSearchPage + direction + count) % count;
                } else {
                    const count = Math.max(1, Math.ceil(getMainPageEntries().length / 4));
                    mainPage = (mainPage + direction + count) % count;
                }
            }
        });
    }

    function navigateHome(): void {
        const resetHome = (): void => {
            allSearchQuery = "";
            allSearchPage = 0;
            mainPage = 0;
            page = "main";
        };
        if (page === "main") {
            resetHome();
            rebuildMenu();
            return;
        }
        startPageTransition(resetHome);
    }

    function createNavigation(parent: any): void {
        const pageCount = page === "themes"
            ? Math.ceil(themeOptions.length / 4)
            : page === "settings"
            ? getCategoryPageCount("settings")
            : page === "itemIds"
            ? Math.max(1, Math.ceil(getFilteredItemIds().length / 3))
            : page === "mobIds"
            ? getSearchListPageCount(getFilteredMobIds().length)
            : page === "vfxIds"
            ? getSearchListPageCount(getFilteredVfxIds().length)
            : page === "vehicleIds"
            ? getSearchListPageCount(getFilteredVehicleIds().length)
            : page === "player"
            ? Math.max(1, Math.ceil(getPlayerPageEntries().length / 4))
            : page === "movement"
            ? Math.max(1, Math.ceil(getMovementPageEntries().length / 4))
            : page === "enabledMods"
            ? Math.max(1, Math.ceil(getEnabledModEntries().length / 4))
            : page === "otherPlayers"
            ? getCategoryPageCount("otherPlayers")
            : page === "tpPlayers"
            ? Math.max(1, Math.ceil(getAllNetPlayersList(false).length / 4))
            : page === "playerTrackerPlayers"
            ? Math.max(1, Math.ceil(getTrackerUiPlayers().length / 4))
            : page === "playerTrackerSaved"
            ? Math.max(1, Math.ceil(savedPlayerIds.size / 4))
            : page === "itemMods"
            ? getCategoryPageCount("itemMods")
            : page === "world"
            ? getCategoryPageCount("world")
            : page === "vehicleSpawners"
            ? Math.max(1, Math.ceil(getVehicleSpawnerEntries().length / 4))
            : page === "projectileHands"
            ? getCategoryPageCount("projectileHands")
            : page === "whitelist"
            ? Math.max(1, Math.ceil(getWhitelistEntries().length / 4))
            : page === "whitelistPlayers"
            ? Math.max(1, Math.ceil(getAllNetPlayersList(false).length / 4))
            : page === "customItem"
            ? Math.max(1, Math.ceil(itemIDs.length / 4))
            : page === "customItemScale"
            ? 2
            : page === "blueprintDrawItems"
            ? Math.max(1, Math.ceil(itemIDs.length / 4))
            : page === "checkpoints"
            ? Math.max(1, Math.ceil(checkpoints.length / 3))
            : page === "main"
            ? allSearchQuery.trim().length > 0
                ? Math.max(1, Math.ceil(getAllSearchEntries().filter((entry) => matchesSearchQuery(entry.label, allSearchQuery)).length / 4))
                : Math.max(1, Math.ceil(getMainPageEntries().length / 4))
            : 1;

        const currentPage = page === "themes" ? themePage
            : page === "settings" ? settingsPage
            : page === "itemIds" ? itemIdPage
            : page === "mobIds" ? mobIdPage
            : page === "vfxIds" ? vfxIdPage
            : page === "vehicleIds" ? vehicleIdPage
            : page === "player" ? playerPage
            : page === "movement" ? movementPage
            : page === "enabledMods" ? enabledModsPage
            : page === "otherPlayers" ? otherPlayersPage
            : page === "tpPlayers" ? tpPlayersPage
            : page === "playerTrackerPlayers" ? playerTrackerPlayersPage
            : page === "playerTrackerSaved" ? playerTrackerSavedPage
            : page === "itemMods" ? itemModsPage
            : page === "world" ? worldPage
            : page === "vehicleSpawners" ? vehicleSpawnerPage
            : page === "projectileHands" ? projectileHandsPage
            : page === "whitelist" ? whitelistPage
            : page === "whitelistPlayers" ? whitelistPlayersPage
            : page === "customItem" ? customItemPage
            : page === "customItemScale" ? customItemScalePage
            : page === "blueprintDrawItems" ? blueprintDrawItemPage
            : page === "checkpoints" ? checkpointPage
            : page === "main" ? (allSearchQuery.trim().length > 0 ? allSearchPage : mainPage)
            : 0;

        createMenuButton(parent, "HOME", -0.174, -0.118, 0.072, navigateHome, 0.0102);
        createMenuButton(parent, "<", -0.174, 0.044, 0.045, () => changeSectionPage(-1), 0.014);
        createMenuButton(parent, ">", -0.174, 0.099, 0.045, () => changeSectionPage(1), 0.014);
        createMenuLabel(parent, `${Math.min(currentPage + 1, pageCount)}/${pageCount}`, [0.094, -0.207, 0.072], 0.009, true);

        const previous: MenuPage = page === "main" && allSearchQuery.trim().length > 0
            ? "allSearch"
            : page === "themes"
            ? "settings"
            : page === "menuStyle"
            ? "settings"
            : page === "menuLayout"
            ? "settings"
            : page === "itemIds"
            ? "settings"
            : page === "itemIdSearch"
            ? "itemIds"
            : page === "mobIds"
            ? "settings"
            : page === "mobIdSearch"
            ? "mobIds"
            : page === "vfxIds"
            ? "settings"
            : page === "vfxIdSearch"
            ? "vfxIds"
            : page === "vehicleIds"
            ? "settings"
            : page === "vehicleIdSearch"
            ? "vehicleIds"
            : page === "checkpoints"
            ? "movement"
            : page === "movement"
            ? "player"
            : page === "playerUnlocks"
            ? "player"
            : page === "lavaOreTextInput"
            ? "lavaOreText"
            : page === "lavaOreText"
            ? "main"
            : page === "nameTagInput"
            ? "nameTag"
            : page === "nameTag"
            ? "main"
            : page === "playerTrackerDetails"
            ? (trackerDetailsFromSaved ? "playerTrackerSaved" : "playerTrackerPlayers")
            : page === "playerTrackerPlayers" || page === "playerTrackerSaved"
            ? "playerTracker"
            : page === "playerTracker"
            ? "main"
            : page === "tpPlayers"
            ? "otherPlayers"
            : page === "whitelistPlayers"
            ? "whitelist"
            : page === "whitelist"
            ? "main"
            : page === "vehicleSpawners"
            ? "main"
            : page === "getCustomItemPreviewColor"
            ? "customItem"
            : page === "customItemScale"
            ? "getCustomItemPreviewColor"
            : page === "customItem"
            ? "main"
            : page === "blueprintDrawItems"
            ? "blueprintDraw"
            : page === "blueprintDraw"
            ? "main"
            : page === "mobMods"
            ? "main"
            : page === "vfxMods"
            ? "main"
            : page === "world"
            ? "main"
            : page === "projectileHands"
            ? "main"
            : page === "enabledMods"
            ? "main"
            : page === "otherPlayers"
            ? "main"
            : page === "player"
            ? "main"
            : "main";
        createMenuButton(parent, "BACK", -0.174, -0.035, 0.068, () => setPage(previous), 0.0102);
    }

    function buildPage(parent: any): void {
        createHeaderControls(parent);
        if (page === "main") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            if (allSearchQuery.trim().length > 0) {
                const matches = getAllSearchEntries().filter((entry) => matchesSearchQuery(entry.label, allSearchQuery));
                const visibleMatches = matches.slice(allSearchPage * 4, (allSearchPage * 4) + 4);
                for (let index = 0; index < visibleMatches.length; index++) {
                    const entry = visibleMatches[index];
                    const y = rows[index];
                    createMenuButton(parent, entry.label, y, 0, widthAtHeight(y), entry.action, entry.scale ?? 0.0125);
                }
                if (visibleMatches.length <= 0) {
                    createMenuButton(parent, "No mod matches", 0.04, 0, widthAtHeight(0.04), () => setPage("allSearch"), 0.012);
                }
            } else {
                const entries = getMainPageEntries();
                const pageCount = Math.max(1, Math.ceil(entries.length / 4));
                if (mainPage >= pageCount) mainPage = 0;
                const visibleEntries = entries.slice(mainPage * 4, (mainPage * 4) + 4);
                for (let index = 0; index < visibleEntries.length; index++) {
                    const entry = visibleEntries[index];
                    const y = rows[index];
                    createMenuButton(parent, entry.label, y, 0, widthAtHeight(y), entry.action, entry.scale ?? 0.014);
                }
            }
            createNavigation(parent);
            return;
        }

        if (page === "allSearch") {
            createSearchKeyboard(parent, allSearchQuery, appendAllSearchText, clearAllSearchText, deleteAllSearchCharacter, () => setPage("main"));
            createNavigation(parent);
            return;
        }

        if (page === "enabledMods") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            const entries = getEnabledModEntries();
            const pageCount = Math.max(1, Math.ceil(entries.length / 4));
            if (enabledModsPage >= pageCount) enabledModsPage = 0;
            const visibleEntries = entries.slice(enabledModsPage * 4, (enabledModsPage * 4) + 4);
            for (let index = 0; index < visibleEntries.length; index++) {
                const entry = visibleEntries[index];
                const y = rows[index];
                createMenuButton(parent, entry.label, y, 0, widthAtHeight(y), entry.action, entry.scale ?? 0.0115);
            }
            if (visibleEntries.length <= 0) {
                createMenuButton(parent, "No enabled mods", 0.025, 0, widthAtHeight(0.025), () => {}, 0.012);
            }
            createNavigation(parent);
            return;
        }

        if (page === "credits") {
            createMenuButton(parent, "Caly", 0.025, 0, widthAtHeight(0.025), () => {}, 0.014);
            createMenuButton(parent, "Codex", -0.02, 0, widthAtHeight(-0.02), () => {}, 0.014);

            createNavigation(parent);
            return;
        }

        if (page === "lavaOreText") {
            const preview = lavaOreTextValue.trim() || "type text";
            createMenuButton(parent, `Edit: ${shortenMenuValue(preview, 20)}`, 0.07, 0, widthAtHeight(0.07), () => setPage("lavaOreTextInput"), 0.0108);
            createMenuButton(parent, "Spawn Lava Text", 0.025, 0, widthAtHeight(0.025), () => {
                const value = lavaOreTextValue.trim();
                if (value) spawnOreText(value);
            }, 0.0115);
            createMenuButton(parent, "Quick: Null", -0.02, 0, widthAtHeight(-0.02), () => spawnOreText("Null"), 0.012);
            createMenuButton(parent, "Quick: Discord Invite", -0.065, 0, widthAtHeight(-0.065), () => spawnOreText("discord.gg/zZK7RdMVx"), 0.0092);
            createNavigation(parent);
            return;
        }

        if (page === "lavaOreTextInput") {
            createSearchKeyboard(parent, lavaOreTextValue, appendLavaOreText, clearLavaOreText, deleteLavaOreTextCharacter, () => {
                const value = lavaOreTextValue.trim();
                if (value) spawnOreText(value);
                setPage("lavaOreText");
            }, "Lava Text");
            createNavigation(parent);
            return;
        }

        if (page === "playerTracker") {
            ensureTrackerSavedIdsLoaded();
            createMenuButton(parent, "Players", 0.07, 0, widthAtHeight(0.07), () => setPage("playerTrackerPlayers"), 0.0135);
            createMenuButton(parent, `Saved IDs: ${savedPlayerIds.size}`, 0.025, 0, widthAtHeight(0.025), () => setPage("playerTrackerSaved"), 0.0115);
            createNavigation(parent);
            return;
        }

        if (page === "playerTrackerPlayers") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            const players = getTrackerUiPlayers();
            const visible = players.slice(playerTrackerPlayersPage * 4, (playerTrackerPlayersPage * 4) + 4);
            for (let index = 0; index < visible.length; index++) {
                const player = visible[index];
                const name = getTrackerUiName(player, index);
                const id = getTrackerLivePhotonUserId(player) || getTrackerUiId(player) || "unavailable";
                const prefix = playerIsLocal(player) ? "YOU | " : "";
                const roomCode = getCurrentLobbyCode();
                const codeLabel = roomCode ? roomCode.trim().toUpperCase() : "LOCAL CODE UNAVAILABLE";
                createMenuButton(parent, shortenMenuValue(`${prefix}${name} | ${id} | ${codeLabel}`, 34), rows[index], 0, widthAtHeight(rows[index]), () => selectTrackedPlayer(player, false), 0.0092);
            }
            if (visible.length <= 0) createMenuButton(parent, "No players", 0.025, 0, widthAtHeight(0.025), () => {}, 0.0125);
            createNavigation(parent);
            return;
        }

        if (page === "playerTrackerSaved") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            const saved = Array.from(savedPlayerIds.values());
            const visible = saved.slice(playerTrackerSavedPage * 4, (playerTrackerSavedPage * 4) + 4);
            for (let index = 0; index < visible.length; index++) {
                const entry = visible[index];
                const room = trackerSavedListRoomLabel(entry);
                createMenuButton(parent, shortenMenuValue(`${entry.name} | ${room}`, 30), rows[index], 0, widthAtHeight(rows[index]), () => selectSavedTrackedPlayer(entry), 0.0098);
            }
            if (visible.length <= 0) createMenuButton(parent, "No saved IDs", 0.025, 0, widthAtHeight(0.025), () => {}, 0.012);
            createNavigation(parent);
            return;
        }

        if (page === "playerTrackerDetails") {
            const onlinePlayer = findTrackedPlayerById(selectedTrackerPlayerId);
            if (isObjectAlive(onlinePlayer)) {
                selectedTrackerPlayerName = getTrackerUiName(onlinePlayer);
                const liveId = getTrackerUiId(onlinePlayer);
                if (liveId && liveId !== selectedTrackerPlayerId) selectedTrackerPlayerId = liveId;
                const livePhotonId = getTrackerLivePhotonUserId(onlinePlayer);
                const savedEntry = savedPlayerIds.get(selectedTrackerPlayerId);
                if (savedEntry && livePhotonId && savedEntry.photonId !== livePhotonId) {
                    savedEntry.photonId = livePhotonId;
                    scheduleTrackerSavedIdsSave();
                }
            }
            const savedEntry = savedPlayerIds.get(selectedTrackerPlayerId);
            const photonId = isObjectAlive(onlinePlayer)
                ? getTrackerLivePhotonUserId(onlinePlayer)
                : (savedEntry?.photonId || "");
            const friendUserId = selectedTrackerPlayerId || photonId;
            createMenuLabel(parent, shortenMenuValue(selectedTrackerPlayerName, 28), [0.094, 0.072, 0], 0.012, true);
            createMenuLabel(parent, shortenMenuValue(`FRIEND USER ID: ${friendUserId || "UNAVAILABLE"}`, 34), [0.094, 0.036, 0], 0.0082, true);
            createMenuLabel(parent, shortenMenuValue(trackerCodeLabel(selectedTrackerPlayerId), 34), [0.094, -0.002, 0], 0.0082, true);
            const saved = savedPlayerIds.has(selectedTrackerPlayerId);
            const canSave = selectedTrackerPlayerId.length > 0;
            const joinCode = getTrackerJoinRoomCode(selectedTrackerPlayerId);
            const joinLabel = !canSave ? "ID Unavailable" : joinCode ? "Join Shared Room" : "Room Not Shared";
            createMenuButton(parent, joinLabel, -0.04, 0, widthAtHeight(-0.04), joinCode ? () => joinTrackedPlayerRoom(selectedTrackerPlayerId) : () => {}, 0.0108);
            createMenuButton(parent, saved ? "Remove Saved ID" : canSave ? "Save ID" : "ID Unavailable", -0.082, 0, widthAtHeight(-0.082), saved ? removeSelectedTrackerId : canSave ? saveSelectedTrackerId : () => {}, 0.0108);
            createNavigation(parent);
            return;
        }

        if (page === "nameTag") {
            let currentName = customNameTagValue || "Current player";
            try { currentName = getPlayerName(NetPlayer.method("get_localPlayer").invoke()); } catch (_) {}
            if (customNameTagEnabled && customNameTagValue) currentName = customNameTagValue;
            createMenuButton(parent, shortenMenuValue(`Current: ${currentName}`, 28), 0.07, 0, widthAtHeight(0.07), () => {}, 0.0102);
            createMenuButton(parent, customNameTagEnabled ? "Custom Name: ON" : "Custom Name: OFF", 0.025, 0, widthAtHeight(0.025), () => {
                if (!customNameTagValue) {
                    openNameTagEditor();
                    return;
                }
                customNameTagEnabled = !customNameTagEnabled;
                if (customNameTagEnabled) {
                    applyOwnNameTag(customNameTagValue);
                } else if (originalNameTagValue) {
                    const savedCustomName = customNameTagValue;
                    applyOwnNameTag(originalNameTagValue);
                    customNameTagValue = savedCustomName;
                }
                rebuildMenu();
            }, 0.0115);
            createMenuButton(parent, "Set Custom Name", -0.02, 0, widthAtHeight(-0.02), openNameTagEditor, 0.0115);
            createMenuButton(parent, "Reset Original", -0.065, 0, widthAtHeight(-0.065), resetOwnNameTag, 0.0115);
            createNavigation(parent);
            return;
        }

        if (page === "nameTagInput") {
            createSearchKeyboard(parent, customNameTagValue, appendCustomNameTagText, clearCustomNameTagText, deleteCustomNameTagCharacter, () => {
                if (applyOwnNameTag(customNameTagValue)) {
                    customNameTagEnabled = true;
                    console.log(`[Null] name tag set to ${customNameTagValue}`);
                }
                setPage("nameTag");
            }, "Name Tag");
            createNavigation(parent);
            return;
        }

        if (page === "mobMods") {
            const selectedMob = getSelectedMob();
            createMenuButton(parent, boulderGunEnabled ? "Boulder Gun: ON" : "Boulder Gun: OFF", 0.07, 0, widthAtHeight(0.07), () => {
                boulderGunEnabled = !boulderGunEnabled;
                boulderGunDelay = 0;
                rebuildMenu();
            }, 0.0115);
            createMenuButton(parent, mobSpawnGunEnabled ? "Mob Spawn Gun: ON" : "Mob Spawn Gun: OFF", 0.025, 0, widthAtHeight(0.025), () => {
                mobSpawnGunEnabled = !mobSpawnGunEnabled;
                mobSpawnGunDelay = 0;
                rebuildMenu();
            }, 0.011);
            createMenuButton(parent, `Spawn Selected: ${formatMobIdLabel(selectedMob)}`, -0.02, 0, widthAtHeight(-0.02), () => spawnSelectedMobAtHand(), 0.0095);
            createMenuButton(parent, "Kill All Mobs", -0.065, 0, widthAtHeight(-0.065), () => killAllMobs(), 0.0115);
            createNavigation(parent);
            return;
        }

        if (page === "vfxMods") {
            const selectedVfx = getSelectedVfx();
            createMenuButton(parent, vfxGunEnabled ? "VFX Gun: ON" : "VFX Gun: OFF", 0.07, 0, widthAtHeight(0.07), () => {
                vfxGunEnabled = !vfxGunEnabled;
                vfxGunDelay = 0;
                rebuildMenu();
            }, 0.0125);
            createMenuButton(parent, `Selected: ${formatVfxIdLabel(selectedVfx)}`, 0.025, 0, widthAtHeight(0.025), () => {}, 0.0102);
            createNavigation(parent);
            return;
        }

        if (page === "projectileHands") {
            const entryCount = getCategoryPageCount("projectileHands");
            if (projectileHandsPage >= entryCount) projectileHandsPage = 0;
            renderPagedEntries(parent, getProjectileHandsEntries(), projectileHandsPage);
            createNavigation(parent);
            return;
        }

        if (page === "world") {
            const entryCount = getCategoryPageCount("world");
            if (worldPage >= entryCount) worldPage = 0;
            renderPagedEntries(parent, getWorldEntries(), worldPage);
            createNavigation(parent);
            return;
        }

        if (page === "vehicleSpawners") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            const entries = getVehicleSpawnerEntries();
            const pageCount = Math.max(1, Math.ceil(entries.length / 4));
            if (vehicleSpawnerPage >= pageCount) vehicleSpawnerPage = 0;
            const visibleEntries = entries.slice(vehicleSpawnerPage * 4, (vehicleSpawnerPage * 4) + 4);
            for (let index = 0; index < visibleEntries.length; index++) {
                const entry = visibleEntries[index];
                const y = rows[index];
                createMenuButton(parent, entry.label, y, 0, widthAtHeight(y), entry.action, entry.scale ?? 0.0108);
            }
            createNavigation(parent);
            return;
        }

        if (page === "whitelist") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            const entries = getWhitelistEntries();
            const pageCount = Math.max(1, Math.ceil(entries.length / 4));
            if (whitelistPage >= pageCount) whitelistPage = 0;
            const visibleEntries = entries.slice(whitelistPage * 4, (whitelistPage * 4) + 4);
            for (let index = 0; index < visibleEntries.length; index++) {
                const entry = visibleEntries[index];
                const y = rows[index];
                createMenuButton(parent, entry.label, y, 0, widthAtHeight(y), entry.action, entry.scale ?? 0.0115);
            }
            createNavigation(parent);
            return;
        }

        if (page === "whitelistPlayers") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            const players = getAllNetPlayersList(false);
            const visiblePlayers = players.slice(whitelistPlayersPage * 4, (whitelistPlayersPage * 4) + 4);
            for (let index = 0; index < visiblePlayers.length; index++) {
                const player = visiblePlayers[index];
                const key = getPlayerStableKey(player);
                const name = getPlayerName(player);
                const selected = key === selectedWhitelistPlayerKey;
                const whitelisted = whitelistedPlayerKeys.has(key);
                const prefix = selected ? "> " : whitelisted ? "+ " : "";
                const y = rows[index];
                createMenuButton(parent, `${prefix}${name}`, y, 0, widthAtHeight(y), () => toggleWhitelistedPlayer(player), 0.0108);
            }
            if (visiblePlayers.length <= 0) createMenuButton(parent, "No players", 0.025, 0, widthAtHeight(0.025), () => {}, 0.0125);
            createNavigation(parent);
            return;
        }

        if (page === "mobIds") {
            const results = getFilteredMobIds();
            if (mobIdPage === 0) {
                const searchText = mobIdSearchQuery.length > 0 ? mobIdSearchQuery : "tap to search";
                createMenuButton(parent, `Search: ${searchText}`, 0.075, 0, widthAtHeight(0.075), () => setPage("mobIdSearch"), 0.0115);
            }

            const rowHeights = getSearchListRows(mobIdPage);
            const visibleMobs = getSearchListPage(results, mobIdPage);
            for (let index = 0; index < visibleMobs.length; index++) {
                const mob = visibleMobs[index];
                const y = rowHeights[index];
                const selected = mob.id === selectedMobId ? "> " : "";
                createMenuButton(parent, `${selected}${formatMobIdLabel(mob)}`, y, 0, widthAtHeight(y), () => {
                    selectedMobId = mob.id;
                    console.log(`[Null] selected mob id: ${mob.id} (${mob.name})`);
                    rebuildMenu();
                }, 0.0108);
            }
            if (visibleMobs.length <= 0) {
                createMenuButton(parent, "No matches", 0.025, 0, widthAtHeight(0.025), () => setPage("mobIdSearch"), 0.012);
            }
            createNavigation(parent);
            return;
        }

        if (page === "mobIdSearch") {
            createSearchKeyboard(parent, mobIdSearchQuery, appendMobIdSearchText, clearMobIdSearchText, deleteMobIdSearchCharacter, () => setPage("mobIds"));
            createNavigation(parent);
            return;
        }

        if (page === "vfxIds") {
            const results = getFilteredVfxIds();
            if (vfxIdPage === 0) {
                const searchText = vfxIdSearchQuery.length > 0 ? vfxIdSearchQuery : "tap to search";
                createMenuButton(parent, `Search: ${searchText}`, 0.075, 0, widthAtHeight(0.075), () => setPage("vfxIdSearch"), 0.0115);
            }
            const rowHeights = getSearchListRows(vfxIdPage);
            const visibleVfx = getSearchListPage(results, vfxIdPage);
            for (let index = 0; index < visibleVfx.length; index++) {
                const vfx = visibleVfx[index];
                const y = rowHeights[index];
                const selected = vfx.id === selectedVfxId ? "> " : "";
                createMenuButton(parent, `${selected}${formatVfxIdLabel(vfx)}`, y, 0, widthAtHeight(y), () => {
                    selectedVfxId = vfx.id;
                    console.log(`[Null] selected VFX id: ${vfx.id} (${vfx.name})`);
                    rebuildMenu();
                }, 0.0105);
            }
            if (visibleVfx.length <= 0) {
                createMenuButton(parent, "No matches", 0.025, 0, widthAtHeight(0.025), () => setPage("vfxIdSearch"), 0.012);
            }
            createNavigation(parent);
            return;
        }

        if (page === "vfxIdSearch") {
            createSearchKeyboard(parent, vfxIdSearchQuery, appendVfxIdSearchText, clearVfxIdSearchText, deleteVfxIdSearchCharacter, () => setPage("vfxIds"));
            createNavigation(parent);
            return;
        }

        if (page === "movement") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            const entries = getMovementPageEntries();
            const pageCount = Math.max(1, Math.ceil(entries.length / 4));
            if (movementPage >= pageCount) movementPage = 0;
            const visibleEntries = entries.slice(movementPage * 4, (movementPage * 4) + 4);
            for (let index = 0; index < visibleEntries.length; index++) {
                const entry = visibleEntries[index];
                const y = rows[index];
                createMenuButton(parent, entry.label, y, 0, widthAtHeight(y), entry.action, entry.scale ?? 0.013);
            }
            createNavigation(parent);
            return;
        }

        if (page === "playerUnlocks") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            createMenuButton(parent, "Unlock All Items", rows[0], 0, widthAtHeight(rows[0]), () => unlockAllGameplayItems(), 0.011);
            createMenuButton(parent, "Unlock All Cosmetics", rows[1], 0, widthAtHeight(rows[1]), () => unlockAllCosmetics(), 0.0098);
            createMenuButton(parent, shopNoCooldownEnabled ? "Shop No Cooldown: ON" : "Shop No Cooldown: OFF", rows[2], 0, widthAtHeight(rows[2]), () => {
                setShopNoCooldownEnabled(!shopNoCooldownEnabled);
                rebuildMenu();
            }, 0.0098);
            createMenuButton(parent, "Reapply Unlocks", rows[3], 0, widthAtHeight(rows[3]), () => {
                unlockAllGameplayItems();
                unlockAllCosmetics();
                if (shopNoCooldownEnabled) runShopNoCooldown();
            }, 0.0108);
            createNavigation(parent);
            return;
        }

        if (page === "player") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            const entries = getPlayerPageEntries();
            const pageCount = Math.max(1, Math.ceil(entries.length / 4));
            if (playerPage >= pageCount) playerPage = 0;
            const visibleEntries = entries.slice(playerPage * 4, (playerPage * 4) + 4);
            for (let index = 0; index < visibleEntries.length; index++) {
                const entry = visibleEntries[index];
                const y = rows[index];
                createMenuButton(parent, entry.label, y, 0, widthAtHeight(y), entry.action, entry.scale ?? 0.013);
            }
            createNavigation(parent);
            return;
        }


        if (page === "otherPlayers") {
            const entryCount = getCategoryPageCount("otherPlayers");
            if (otherPlayersPage >= entryCount) otherPlayersPage = 0;
            renderPagedEntries(parent, getOtherPlayersEntries(), otherPlayersPage);
            createNavigation(parent);
            return;
            const rows = [0.07, 0.025, -0.02, -0.065];
            if (otherPlayersPage === 0) {
                createMenuButton(parent, kidnapGunEnabled ? "Kidnap Gun: ON" : "Kidnap Gun: OFF", rows[0], 0, widthAtHeight(rows[0]), () => {
                    kidnapGunEnabled = !kidnapGunEnabled;
                    kidnapTargets = [];
                    rebuildMenu();
                }, 0.0115);
                createMenuButton(parent, kidnapAllEnabled ? "Kidnap All: ON" : "Kidnap All: OFF", rows[1], 0, widthAtHeight(rows[1]), () => {
                    kidnapAllEnabled = !kidnapAllEnabled;
                    kidnapTargets = [];
                    rebuildMenu();
                }, 0.0115);
                createMenuButton(parent, kickGunEnabled ? "Kick Gun: ON" : "Kick Gun: OFF", rows[2], 0, widthAtHeight(rows[2]), () => {
                    kickGunEnabled = !kickGunEnabled;
                    rebuildMenu();
                }, 0.0115);
                createMenuButton(parent, kickAllEnabled ? "Kick All: ON" : "Kick All: OFF", rows[3], 0, widthAtHeight(rows[3]), () => {
                    kickAllEnabled = !kickAllEnabled;
                    kickAllDelay = 0;
                    if (kickAllEnabled) runKickAll();
                    rebuildMenu();
                }, 0.0115);
            } else if (otherPlayersPage === 1) {
                createMenuButton(parent, killGunEnabled ? "Kill Gun: ON" : "Kill Gun: OFF", rows[0], 0, widthAtHeight(rows[0]), () => {
                    killGunEnabled = !killGunEnabled;
                    killGunDelay = 0;
                    rebuildMenu();
                }, 0.0115);
                createMenuButton(parent, killAllEnabled ? "Kill All: ON" : "Kill All: OFF", rows[1], 0, widthAtHeight(rows[1]), () => {
                    killAllEnabled = !killAllEnabled;
                    killAllDelay = 0;
                    if (killAllEnabled) runKillAll();
                    rebuildMenu();
                }, 0.0115);
                createMenuButton(parent, "TPToPlayer", rows[3], 0, widthAtHeight(rows[3]), () => setPage("tpPlayers"), 0.013);
            } else if (otherPlayersPage === 2) {
                createMenuButton(parent, orbitPlayersEnabled ? "Orbit Players: ON" : "Orbit Players: OFF", rows[1], 0, widthAtHeight(rows[1]), () => {
                    orbitPlayersEnabled = !orbitPlayersEnabled;
                    orbitPlayersDelay = 0;
                    rebuildMenu();
                }, 0.011);
                createMenuButton(parent, "TP All To Me", rows[2], 0, widthAtHeight(rows[2]), () => teleportAllPlayersToMe(), 0.0125);
                createMenuButton(parent, flingGunEnabled ? "Fling Gun: ON" : "Fling Gun: OFF", rows[3], 0, widthAtHeight(rows[3]), () => {
                    flingGunEnabled = !flingGunEnabled;
                    flingGunDelay = 0;
                    rebuildMenu();
                }, 0.0125);
            } else if (otherPlayersPage === 3) {
                createMenuButton(parent, "Fling All", rows[1], 0, widthAtHeight(rows[1]), () => flingAllPlayers(), 0.0135);
                createMenuButton(parent, reviveGunEnabled ? "Revive Gun: ON" : "Revive Gun: OFF", rows[2], 0, widthAtHeight(rows[2]), () => {
                    reviveGunEnabled = !reviveGunEnabled;
                    reviveGunDelay = 0;
                    rebuildMenu();
                }, 0.0125);
                createMenuButton(parent, "Revive All", rows[3], 0, widthAtHeight(rows[3]), () => reviveAllPlayers(), 0.0135);
            } else if (otherPlayersPage === 4) {
                createMenuButton(parent, goopfishBlindGunEnabled ? "Goopfish Gun: ON" : "Goopfish Gun: OFF", rows[0], 0, widthAtHeight(rows[0]), () => {
                    goopfishBlindGunEnabled = !goopfishBlindGunEnabled;
                    goopfishBlindGunDelay = 0;
                    rebuildMenu();
                }, 0.0092);
                createMenuButton(parent, kickOnTouchEnabled ? "Kick On Touch: ON" : "Kick On Touch: OFF", rows[1], 0, widthAtHeight(rows[1]), () => {
                    kickOnTouchEnabled = !kickOnTouchEnabled;
                    touchModerationTargets.clear();
                    rebuildMenu();
                }, 0.0105);
                createMenuButton(parent, killOnTouchEnabled ? "Kill On Touch: ON" : "Kill On Touch: OFF", rows[2], 0, widthAtHeight(rows[2]), () => {
                    killOnTouchEnabled = !killOnTouchEnabled;
                    touchModerationTargets.clear();
                    rebuildMenu();
                }, 0.0105);
                createMenuButton(parent, "Touch Moderation Reset", rows[3], 0, widthAtHeight(rows[3]), () => {
                    touchModerationTargets.clear();
                    touchFlingTargets.clear();
                    touchModerationDelay = 0;
                }, 0.0102);
            } else if (otherPlayersPage === 5) {
                createMenuButton(parent, flingOnTouchEnabled ? "Fling On Touch: ON" : "Fling On Touch: OFF", rows[0], 0, widthAtHeight(rows[0]), () => {
                    flingOnTouchEnabled = !flingOnTouchEnabled;
                    touchFlingTargets.clear();
                    rebuildMenu();
                }, 0.0105);
            } 
            createNavigation(parent);
            return;
        }
     if (page === "tpPlayers") {
    const players = getAllNetPlayersList(false);
    const rows = [0.07, 0.025, -0.02, -0.065];
    let index = 0;

    for (const player of players.slice(tpPlayersPage * 4, (tpPlayersPage * 4) + 4)) {

        const y = rows[index];
        const name = getPlayerName(player);

        createMenuButton(parent, name, y, 0, widthAtHeight(y), () => {
            try {
                teleportNearPlayer(player);
            } catch (e) {
                console.error("TPToPlayer error:", e);
            }
        }, 0.0115);

        index++;
    }

    createNavigation(parent);
    return;
}


        if (page === "checkpoints") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            createMenuButton(parent, `Place Checkpoint ${checkpoints.length + 1}`, rows[0], 0, widthAtHeight(rows[0]), () => {
                placeCheckpoint();
                rebuildMenu();
            }, 0.0115);

            const visibleCheckpoints = checkpoints.slice(checkpointPage * 3, (checkpointPage * 3) + 3);
            for (let index = 0; index < visibleCheckpoints.length; index++) {
                const checkpoint = visibleCheckpoints[index];
                const y = rows[index + 1];
                createMenuButton(parent, `Teleport ${checkpoint.name}`, y, 0, widthAtHeight(y), () => {
                    teleportTo(checkpoint.position);
                }, 0.0105);
            }
            createNavigation(parent);
            return;
        }

        if (page === "itemMods") {
            const entryCount = getCategoryPageCount("itemMods");
            if (itemModsPage >= entryCount) itemModsPage = 0;
            renderPagedEntries(parent, getItemModsEntries(), itemModsPage);
            createNavigation(parent);
            return;
            if (itemModsPage === 0) {
                createMenuButton(parent, customColorEnabled ? "CustomColorHeldItem: ON" : "CustomColorHeldItem: OFF", 0.07, 0, widthAtHeight(0.07), () => {
                    customColorEnabled = !customColorEnabled;
                    rebuildMenu();
                }, 0.013);
                createMenuButton(parent, customHueEnabled ? "CustomHueHeldItem: ON" : "CustomHueHeldItem: OFF", 0.025, 0, widthAtHeight(0.025), () => {
                    customHueEnabled = !customHueEnabled;
                    rebuildMenu();
                }, 0.013);
                createMenuButton(parent, customScaleEnabled ? "CustomScaleHeldItem: ON" : "CustomScaleHeldItem: OFF", -0.02, 0, widthAtHeight(-0.02), () => {
                    customScaleEnabled = !customScaleEnabled;
                    rebuildMenu();
                }, 0.013);
                createMenuButton(parent, handDuperEnabled ? "HandDuper: ON" : "HandDuper: OFF", -0.065, 0, widthAtHeight(-0.065), () => {
                    handDuperEnabled = !handDuperEnabled;
                    rebuildMenu();
                }, 0.013);
            } else if (itemModsPage === 1) {
                createMenuButton(parent, spawnItemsEnabled ? "SpawnItems: ON" : "SpawnItems: OFF", 0.07, 0, widthAtHeight(0.07), () => {
                    spawnItemsEnabled = !spawnItemsEnabled;
                    rebuildMenu();
                }, 0.013);
                createMenuButton(parent, spawnItemGunEnabled ? "Spawn Item Gun: ON" : "Spawn Item Gun: OFF", 0.025, 0, widthAtHeight(0.025), () => {
                    spawnItemGunEnabled = !spawnItemGunEnabled;
                    rebuildMenu();
                }, 0.0115);
                createMenuButton(parent, spawnRainbowItemsGunEnabled ? "Rainbow Item Gun: ON" : "Rainbow Item Gun: OFF", -0.02, 0, widthAtHeight(-0.02), () => {
                    spawnRainbowItemsGunEnabled = !spawnRainbowItemsGunEnabled;
                    rebuildMenu();
                }, 0.0105);
                createMenuButton(parent, "Inf Selling Machine", -0.065, 0, widthAtHeight(-0.065), () => {
                    startInfSellingMachineOnce();
                    rebuildMenu();
                }, 0.0125);
            } else if (itemModsPage === 2) {
                createMenuButton(parent, stashDupeEnabled ? "Stash Dupe: ON" : "Stash Dupe: OFF", 0.07, 0, widthAtHeight(0.07), () => {
                    setStashDupeEnabled(!stashDupeEnabled);
                    rebuildMenu();
                }, 0.0115);
                createMenuButton(parent, `Eject Amount: ${stashEjectAmount}`, 0.025, 0, widthAtHeight(0.025), () => {
                    cycleStashEjectAmount();
                    rebuildMenu();
                }, 0.0115);
                createMenuButton(parent, "Giveaway", -0.065, 0, widthAtHeight(-0.065), () => {
                    spawnGiveawayItems();
                }, 0.014);
            } else if (itemModsPage === 3) {
                createMenuButton(parent, infiniteRevolverAmmoEnabled ? "Revolver Inf Ammo: ON" : "Revolver Inf Ammo: OFF", 0.07, 0, widthAtHeight(0.07), () => {
                    infiniteRevolverAmmoEnabled = !infiniteRevolverAmmoEnabled;
                    rebuildMenu();
                }, 0.0105);
                createMenuButton(parent, autoCockEnabled ? "Revolver Auto Cock: ON" : "Revolver Auto Cock: OFF", 0.025, 0, widthAtHeight(0.025), () => {
                    autoCockEnabled = !autoCockEnabled;
                    rebuildMenu();
                }, 0.0102);
            } else {
                createMenuButton(parent, "Delete All Lobby Items", 0.07, 0, widthAtHeight(0.07), () => deleteAllItemsInLobby(), 0.0095);
                createMenuButton(parent, "TP All Items To Hand", 0.025, 0, widthAtHeight(0.025), () => queueAllItemsToHand(), 0.0095);
            }

            createNavigation(parent);
            return;
        }

        if (page === "customItem") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            const visibleItems = itemIDs.slice(customItemPage * 4, (customItemPage * 4) + 4);
            for (let index = 0; index < visibleItems.length; index++) {
                const id = visibleItems[index];
                const y = rows[index];
                const selected = id === customItemId ? "> " : "";
                createMenuButton(parent, `${selected}${formatItemIdLabel(id)}`, y, 0, widthAtHeight(y), () => {
                    customItemId = id;
                    setPage("getCustomItemPreviewColor");
                }, 0.0108);
            }
            createNavigation(parent);
            return;
        }

        if (page === "getCustomItemPreviewColor") {
            createMenuLabel(parent, formatItemIdLabel(customItemId), [0.094, 0.088, 0], 0.0105, true);
            createCustomItemColorPreview(parent);
            createMenuButton(parent, "Hue -30", -0.022, -0.074, 0.07, () => changeCustomItemHue(-30), 0.0105);
            createMenuButton(parent, `Hue ${customItemHue} +1`, -0.022, 0, 0.09, () => changeCustomItemHue(1), 0.0105);
            createMenuButton(parent, "Hue +30", -0.022, 0.074, 0.07, () => changeCustomItemHue(30), 0.0105);
            createMenuButton(parent, "Next", -0.075, 0, widthAtHeight(-0.075), () => setPage("customItemScale"), 0.014);
            createNavigation(parent);
            return;
        }

        if (page === "customItemScale") {
            createMenuLabel(parent, `${formatItemIdLabel(customItemId)} | Color ${customItemHue}`, [0.094, 0.09, 0], 0.0098, true);
            const rows = [0.07, 0.025, -0.02, -0.065];
            const entries = customItemScalePage === 0
                ? [
                    { label: "Small Max", action: () => setCustomItemScaleValue(-127), scale: 0.0105 },
                    { label: "Scale -10", action: () => adjustCustomItemScale(-10), scale: 0.0115 },
                    { label: `Scale ${customItemScale} (-1)`, action: () => adjustCustomItemScale(-1), scale: 0.0108 },
                    { label: "Scale +1", action: () => adjustCustomItemScale(1), scale: 0.0115 },
                ]
                : [
                    { label: "Scale +10", action: () => adjustCustomItemScale(10), scale: 0.0115 },
                    { label: "Big Max", action: () => setCustomItemScaleValue(127), scale: 0.0105 },
                    { label: `Current Scale: ${customItemScale}`, action: () => adjustCustomItemScale(1), scale: 0.0108 },
                    { label: "Done", action: () => { spawnCustomItem(); setPage("main"); }, scale: 0.014 },
                ];
            for (let index = 0; index < entries.length; index++) {
                const entry = entries[index];
                createMenuButton(parent, entry.label, rows[index], 0, widthAtHeight(rows[index]), entry.action, entry.scale);
            }
            createNavigation(parent);
            return;
        }

        if (page === "settings") {
            const entryCount = getCategoryPageCount("settings");
            if (settingsPage >= entryCount) settingsPage = 0;
            renderPagedEntries(parent, getSettingsEntries(), settingsPage);
            createNavigation(parent);
            return;
            if (settingsPage === 0) {
                createMenuButton(parent, "Menu Theme", 0.07, 0, widthAtHeight(0.07), () => setPage("themes"));
                createMenuButton(parent, `Interface: ${menuStyle.toUpperCase()}`, 0.025, 0, widthAtHeight(0.025), () => setPage("menuStyle"), 0.0105);
                createMenuButton(parent, `Menu Layout: ${Math.round(getMenuRootScale() * 100)}%`, -0.02, 0, widthAtHeight(-0.02), () => setPage("menuLayout"), 0.0102);
                createMenuButton(parent, rightHandMenuEnabled ? "Right Hand Menu: ON" : "Right Hand Menu: OFF", -0.065, 0, widthAtHeight(-0.065), () => {
                    setRightHandMenuEnabled(!rightHandMenuEnabled);
                    rebuildMenu();
                }, 0.0102);
            } else if (settingsPage === 1) {
                createMenuButton(parent, "Item IDs", 0.07, 0, widthAtHeight(0.07), () => setPage("itemIds"), 0.013);
                createMenuButton(parent, "Mob IDs", 0.025, 0, widthAtHeight(0.025), () => setPage("mobIds"), 0.012);
                createMenuButton(parent, "VFX IDs", -0.02, 0, widthAtHeight(-0.02), () => setPage("vfxIds"), 0.012);
                createMenuButton(parent, "Vehicle IDs", -0.065, 0, widthAtHeight(-0.065), () => setPage("vehicleIds"), 0.012);
            } else if (settingsPage === 2) {
                createMenuButton(parent, menuAnimationsEnabled ? "Animations: ON" : "Animations: OFF", 0.07, 0, widthAtHeight(0.07), () => {
                    menuAnimationsEnabled = !menuAnimationsEnabled;
                    rebuildMenu();
                }, 0.0115);
                createMenuButton(parent, menuAccentTrimEnabled ? "Accent Trim: ON" : "Accent Trim: OFF", 0.025, 0, widthAtHeight(0.025), () => {
                    menuAccentTrimEnabled = !menuAccentTrimEnabled;
                    rebuildMenu();
                }, 0.0115);
                createMenuButton(parent, menuPerformanceMode ? "Safe Performance: ON" : "Safe Performance: OFF", -0.02, 0, widthAtHeight(-0.02), () => {
                    menuPerformanceMode = !menuPerformanceMode;
                    rebuildMenu();
                }, 0.0098);
                createMenuButton(parent, "Reset Interface", -0.065, 0, widthAtHeight(-0.065), resetMenuInterface, 0.0115);
            } else {
                createMenuButton(parent, enabledModsHudEnabled ? "Enabled HUD: ON" : "Enabled HUD: OFF", 0.07, 0, widthAtHeight(0.07), () => {
                    setEnabledModsHudEnabled(!enabledModsHudEnabled);
                    rebuildMenu();
                }, 0.0108);
            }
            createNavigation(parent);
            return;
        }

        if (page === "menuLayout") {
            createMenuButton(parent, "Size -10%", 0.07, 0, widthAtHeight(0.07), () => adjustMenuScale(-1), 0.012);
            createMenuButton(parent, `Current Size: ${Math.round(getMenuRootScale() * 100)}%`, 0.025, 0, widthAtHeight(0.025), resetMenuScale, 0.0105);
            createMenuButton(parent, "Size +10%", -0.02, 0, widthAtHeight(-0.02), () => adjustMenuScale(1), 0.012);
            createMenuButton(parent, "Reset Size", -0.065, 0, widthAtHeight(-0.065), resetMenuScale, 0.0125);
            createNavigation(parent);
            return;
        }

        if (page === "menuStyle") {
            const rows = [0.07, 0.025, -0.02, -0.065];
            for (let index = 0; index < menuStyleOptions.length; index++) {
                const [value, label] = menuStyleOptions[index];
                const selected = value === menuStyle ? "ON: " : "";
                createMenuButton(parent, `${selected}${label}`, rows[index], 0, widthAtHeight(rows[index]), () => selectMenuStyle(value), 0.0115);
            }
            createNavigation(parent);
            return;
        }

        if (page === "vehicleIds") {
            const results = getFilteredVehicleIds();
            if (vehicleIdPage === 0) {
                const searchText = vehicleIdSearchQuery.length > 0 ? vehicleIdSearchQuery : "tap to search";
                createMenuButton(parent, `Search: ${searchText}`, 0.075, 0, widthAtHeight(0.075), () => setPage("vehicleIdSearch"), 0.0115);
            }
            const rowHeights = getSearchListRows(vehicleIdPage);
            const visibleVehicles = getSearchListPage(results, vehicleIdPage);
            for (let index = 0; index < visibleVehicles.length; index++) {
                const vehicle = visibleVehicles[index];
                const y = rowHeights[index];
                const selected = vehicle.id === selectedVehicleId ? "> " : "";
                createMenuButton(parent, `${selected}${formatVehicleIdLabel(vehicle)}`, y, 0, widthAtHeight(y), () => {
                    selectedVehicleId = vehicle.id;
                    rebuildMenu();
                }, 0.0105);
            }
            if (visibleVehicles.length <= 0) {
                createMenuButton(parent, "No matches", 0.025, 0, widthAtHeight(0.025), () => setPage("vehicleIdSearch"), 0.012);
            }
            createNavigation(parent);
            return;
        }

        if (page === "vehicleIdSearch") {
            createSearchKeyboard(parent, vehicleIdSearchQuery, appendVehicleIdSearchText, clearVehicleIdSearchText, deleteVehicleIdSearchCharacter, () => setPage("vehicleIds"));
            createNavigation(parent);
            return;
        }

        if (page === "itemIds") {
            const results = getFilteredItemIds();
            const searchText = itemIdSearchQuery.length > 0 ? itemIdSearchQuery : "tap to search";
            createMenuButton(parent, `Search: ${searchText}`, 0.075, 0, widthAtHeight(0.075), () => setPage("itemIdSearch"), 0.0115);

            const rowHeights = [0.025, -0.02, -0.065];
            const visibleItems = results.slice(itemIdPage * 3, (itemIdPage * 3) + 3);
            for (let index = 0; index < visibleItems.length; index++) {
                const id = visibleItems[index];
                const y = rowHeights[index];
                const selected = id === selectedItemId ? "> " : "";
                const label = `${selected}${formatItemIdLabel(id)}`;
                createMenuButton(parent, label, y, 0, widthAtHeight(y), () => {
                    selectedItemId = id;
                    console.log(`[Null] selected item id: ${selectedItemId}`);
                    rebuildMenu();
                }, 0.0108);
            }
            if (visibleItems.length <= 0) {
                createMenuButton(parent, "No matches", 0.025, 0, widthAtHeight(0.025), () => setPage("itemIdSearch"), 0.012);
            }
            createNavigation(parent);
            return;
        }

        if (page === "itemIdSearch") {
            createSearchKeyboard(parent, itemIdSearchQuery, appendItemIdSearchText, clearItemIdSearchText, deleteItemIdSearchCharacter, () => setPage("itemIds"));
            createNavigation(parent);
            return;
        }


        const rowHeights = [0.07, 0.025, -0.02, -0.065];
        const visibleThemes = themeOptions.slice(themePage * 4, (themePage * 4) + 4);
        for (let index = 0; index < visibleThemes.length; index++) {
            const [value, label] = visibleThemes[index];
            const y = rowHeights[index];
            const selected = value === theme ? "ON: " : "";
            createMenuButton(parent, `${selected}${label}`, y, 0, widthAtHeight(y), () => selectTheme(value));
        }
        createNavigation(parent);
    }

    function destroyImGuiCursor(): void {
        if (isObjectAlive(imguiCursorRoot)) destroyObject(imguiCursorRoot);
        imguiCursorRoot = null;
        imguiCursorTransform = null;
        imguiCursorMaterial = null;
    }

    function resetImGuiCanvasReferences(): void {
        imguiCanvasObject = null;
        imguiCanvasTransform = null;
    }

    function setImGuiCursorVisible(visible: boolean): void {
        if (!isObjectAlive(imguiCursorTransform)) return;
        const scale = visible ? 1 : 0;
        imguiCursorTransform.method("set_localScale").invoke([scale, scale, scale]);
    }

    function destroyImGuiPointerRay(): void {
        if (isObjectAlive(imguiRayObject)) destroyObject(imguiRayObject);
        imguiRayObject = null;
        imguiRayRenderer = null;
        imguiRayMaterial = null;
    }

    function hideImGuiPointerRay(): void {
        if (!isObjectAlive(imguiRayRenderer)) return;
        try { imguiRayRenderer.method("set_enabled").invoke(false); } catch (_) {}
    }

    function ensureImGuiPointerRay(): any {
        if (!LineRenderer || !isObjectAlive(menu)) return null;
        if (!isObjectAlive(imguiRayObject)) {
            try {
                imguiRayObject = createEmptyObject();
                imguiRayObject.method("set_name").invoke(Il2Cpp.string("Null.ImGuiPointerRay"));
                imguiRayRenderer = addObjectComponent(imguiRayObject, LineRenderer);
                imguiRayRenderer.method("set_positionCount").invoke(2);
                imguiRayRenderer.method("set_useWorldSpace").invoke(true);
                imguiRayRenderer.method("set_startWidth").invoke(0.0024);
                imguiRayRenderer.method("set_endWidth").invoke(0.0017);
                try { imguiRayRenderer.method("set_numCapVertices").invoke(6); } catch (_) {}
                imguiRayMaterial = imguiRayRenderer.method("get_material").invoke();
                if (isObjectAlive(unlitShader)) imguiRayMaterial.method("set_shader").invoke(unlitShader);
                hideImGuiPointerRay();
            } catch (_) {
                if (isObjectAlive(imguiRayObject)) destroyObject(imguiRayObject);
                imguiRayObject = null;
                imguiRayRenderer = null;
                imguiRayMaterial = null;
            }
        }
        return imguiRayRenderer;
    }

    function updateImGuiPointerRay(start: any, end: any): void {
        const renderer = ensureImGuiPointerRay();
        if (!isObjectAlive(renderer)) return;
        const color: [number, number, number, number] = [0.02, 0.72, 1, 1];
        try {
            renderer.method("SetPosition", 2).invoke(0, start);
            renderer.method("SetPosition", 2).invoke(1, end);
            renderer.method("set_startColor").invoke(color);
            renderer.method("set_endColor").invoke(color);
            if (isObjectAlive(imguiRayMaterial)) imguiRayMaterial.method("set_color").invoke(color);
            renderer.method("set_enabled").invoke(true);
        } catch (_) {}
    }

    function ensureImGuiCursor(): void {
        if (!isObjectAlive(menu)) return;
        if (isObjectAlive(imguiCanvasTransform)) {
            if (!isObjectAlive(imguiCursorRoot)) {
                imguiCursorRoot = createImGuiGameObject("Null.ImGuiCursor", [RectTransform]);
                imguiCursorTransform = getObjectTransform(imguiCursorRoot);
                imguiCursorTransform.method("SetParent", 2).invoke(imguiCanvasTransform, false);
                configureImGuiRect(imguiCursorTransform, [0, 0], [0, 0]);
                imguiCursorTransform.method("set_localScale").invoke([0, 0, 0]);
                const vertical = createImGuiCanvasRect(imguiCursorTransform, "Null.ImGuiCursor.Vertical", [0, 0], [0.0024, 0.008], [1, 1, 1, 1]);
                imguiCursorMaterial = vertical?.graphic ?? null;
                createImGuiCanvasRect(imguiCursorTransform, "Null.ImGuiCursor.Horizontal", [0, 0], [0.008, 0.0024], [1, 1, 1, 1]);
                createImGuiCanvasRect(imguiCursorTransform, "Null.ImGuiCursor.Dot", [0, 0], [0.0028, 0.0028], [1, 1, 1, 1]);
            }
            return;
        }
        if (!isObjectAlive(imguiCursorRoot)) {
            imguiCursorRoot = createEmptyObject();
            imguiCursorRoot.method("set_name").invoke(Il2Cpp.string("Null.ImGuiCursor"));
            imguiCursorTransform = getObjectTransform(imguiCursorRoot);
            imguiCursorTransform.method("SetParent", 2).invoke(getObjectTransform(menu), false);
            imguiCursorTransform.method("set_localPosition").invoke([MENU_BUTTON_X + 0.015, 0, 0]);
            imguiCursorTransform.method("set_localScale").invoke([0, 0, 0]);
            const vertical = createUiPrimitive(
                imguiCursorTransform,
                3,
                "Null.ImGuiCursor.Vertical",
                [0, 0, 0],
                [0.0015, 0.008, 0.0012],
                [1, 1, 1, 1],
            );
            imguiCursorMaterial = vertical.material;
            createUiPrimitive(
                imguiCursorTransform,
                3,
                "Null.ImGuiCursor.Horizontal",
                [0, 0, 0],
                [0.0015, 0.0012, 0.010],
                [1, 1, 1, 1],
                imguiCursorMaterial,
            );
            createUiPrimitive(
                imguiCursorTransform,
                0,
                "Null.ImGuiCursor.Dot",
                [0, 0, 0],
                [0.003, 0.003, 0.003],
                [1, 1, 1, 1],
                imguiCursorMaterial,
            );
        }
    }

    function destroyHandPointer(): void {
        if (isObjectAlive(pointerObject)) destroyObject(pointerObject);
        pointerObject = null;
        pointerTransform = null;
        pointerMaterial = null;
        destroyImGuiCursor();
        destroyImGuiPointerRay();
        pointerTouching = false;
        pointerTriggerConsumed = false;
    }

    function ensureHandPointer(): void {
        if (!isObjectAlive(menu) || !isObjectAlive(rightHand)) {
            destroyHandPointer();
            return;
        }

        if (imguiModeEnabled) {
            if (isObjectAlive(pointerObject)) destroyObject(pointerObject);
            pointerObject = null;
            pointerTransform = null;
            pointerMaterial = null;
            ensureImGuiCursor();
            if (isObjectAlive(imguiRayObject)) destroyImGuiPointerRay();
            return;
        }

        if (isObjectAlive(imguiCursorRoot)) destroyImGuiCursor();
        if (isObjectAlive(imguiRayObject)) destroyImGuiPointerRay();
        if (!isObjectAlive(pointerObject)) {
            pointerObject = GameObject.method("CreatePrimitive").invoke(0);
            pointerObject.method("set_name").invoke(Il2Cpp.string(rightHandMenuEnabled ? "Null.LeftFingerPointer" : "Null.RightFingerPointer"));
            pointerTransform = getObjectTransform(pointerObject);
            pointerTransform.method("SetParent", 2).invoke(rightHand, false);

            pointerTransform.method("set_localPosition").invoke([rightHandMenuEnabled ? -0.01 : 0.01, -0.117, 0.05]);
            const renderer = getObjectComponent(pointerObject, Renderer);
            pointerMaterial = renderer.method("get_material").invoke();
            if (isObjectAlive(unlitShader)) pointerMaterial.method("set_shader").invoke(unlitShader);
            try {
                const collider = getObjectComponent(pointerObject, Collider);
                if (isObjectAlive(collider)) destroyObject(collider);
            } catch (_) {}
        }

        const pointerScale = 0.006;
        pointerTransform.method("set_localScale").invoke([pointerScale, pointerScale, pointerScale]);
        if (isObjectAlive(pointerMaterial)) pointerMaterial.method("set_color").invoke(getCurrentThemeColor());
    }

    function spawnMenu(): void {
        if (!isObjectAlive(leftHand) || isObjectAlive(menu)) return;
        cancelPendingMenuBuild();
        menu = createEmptyObject();
        const root = getObjectTransform(menu);
        const handPosition = getMenuFollowPosition(leftHand);
        const handRotation = leftHand.method("get_rotation").invoke();
        const spawnSpin = Quaternion.method("Euler").invoke(0, 0, -18);
        root.method("set_position").invoke(menuAnimationsEnabled
            ? Vector3.method("op_Addition", 2).invoke(handPosition, createVerticalOffset(-0.08))
            : handPosition);
        root.method("set_rotation").invoke(getMenuHandRotation(handRotation, menuAnimationsEnabled ? spawnSpin : null));
        const rootScale = getMenuRootScale();
        root.method("set_localScale").invoke([rootScale, rootScale, rootScale]);
        menuSpawnAnimationStartedAt = menuAnimationsEnabled ? Date.now() : 0;
        pageAnimationStartedAt = menuAnimationsEnabled ? Date.now() : 0;
        buttons = [];
        beginMenuBuild();
        try {
            createMenuDisc(root);
            createMenuTitle(root);
            buildPage(root);
        } finally {
            finishMenuBuild();
        }
        console.log("[Null] control panel spawned");
    }

    function followHand(): void {
        if (!isObjectAlive(menu) || !isObjectAlive(leftHand)) return;
        const root = getObjectTransform(menu);
        const targetPosition = getMenuFollowPosition(leftHand);
        const handRotation = leftHand.method("get_rotation").invoke();
        const targetRotation = getMenuHandRotation(handRotation);

        if (menuSpawnAnimationStartedAt > 0) {
            const elapsed = Date.now() - menuSpawnAnimationStartedAt;
            const t = Math.max(0, Math.min(1, elapsed / 220));
            const eased = 1 - Math.pow(1 - t, 3);
            const bounce = Math.sin(Math.PI * Math.min(1, t)) * 0.008;
            const below = Vector3.method("op_Addition", 2).invoke(targetPosition, createVerticalOffset(-0.08 * (1 - eased) + bounce));
            const spin = Quaternion.method("Euler").invoke(0, 0, (1 - eased) * -18);
            root.method("set_position").invoke(below);
            root.method("set_rotation").invoke(getMenuHandRotation(handRotation, spin));
            const rootScale = getMenuRootScale();
            root.method("set_localScale").invoke([rootScale, rootScale, rootScale]);
            if (t < 1) return;
            menuSpawnAnimationStartedAt = 0;
            pageAnimationStartedAt = 0;
        }

        root.method("set_position").invoke(targetPosition);
        root.method("set_rotation").invoke(targetRotation);
    }

    function releaseMenuWithGravity(): void {
        buttonPressAnimation = null;
        pageTransition = null;
        menuSpawnAnimationStartedAt = 0;
        cancelPendingMenuBuild();
        destroyHandPointer();
        if (!isObjectAlive(menu)) return;
        const closing = menu;
        menu = null;
        destroyObject(closing);
        resetImGuiCanvasReferences();
        discMaterial = null;
        buttons = [];
        console.log("[Null] control panel closed");
    }

    const Time = core.class("UnityEngine.Time");
const GrabbableObject = game.class("AnimalCompany.GrabbableObject");
const GrabbableItem = game.class("AnimalCompany.GrabbableItem");
const PrefabGen = game.class("AnimalCompany.PrefabGenerator");

function invokeInstance(method: any, instance: any, ...args: any[]) {
    let lastError: any = null;
    try {
        if (method?.isStatic === true || method?.isStaticMethod === true) return method.invoke(...args);
    } catch (error) {
        lastError = error;
    }
    if (!isObjectAlive(instance)) {
        try { return method.invoke(...args); } catch (error) { lastError = error; }
    }
    try {
        return method.bind(instance).invoke(...args);
    } catch (error) {
        lastError = error;
    }
    try {
        return method.invoke(...args);
    } catch (error) {
        lastError = error;
    }
    if (lastError) throw lastError;
    return null;
}

function installStashDupeHook(): boolean {
    if (stashDupeHookInstalled && stashEjectHook) return true;
    try {
        const trashChute = AssemblyCSharp.class("AnimalCompany.StashMachine.StashMachineTrashChuteView");
        stashEjectHook = trashChute.method("EjectItem", 1);
        stashEjectHook.implementation = function(item: any): any {
            if (!stashDupeEnabled) return invokeInstance(stashEjectHook, this, item);
            let result: any = null;
            const total = Math.max(1, Math.min(100, stashEjectAmount));
            for (let index = 0; index < total; index++) {
                result = invokeInstance(stashEjectHook, this, item);
            }
            return result;
        };
        stashDupeHookInstalled = true;
        console.log("[Null] stash eject dupe hook installed");
        return true;
    } catch (e) {
        stashEjectHook = null;
        stashDupeHookInstalled = false;
        console.error("[Null] stash eject hook unavailable:", e);
        return false;
    }
}

function uninstallStashDupeHook(): void {
    if (stashEjectHook) {
        try { Interceptor.revert(stashEjectHook.virtualAddress); } catch (_) {}
    }
    try { Interceptor.flush(); } catch (_) {}
    stashEjectHook = null;
    stashDupeHookInstalled = false;
    stashEjectQueue = [];
}

function setStashDupeEnabled(enabled: boolean): void {
    if (enabled && !installStashDupeHook()) {
        stashDupeEnabled = false;
        return;
    }
    stashDupeEnabled = enabled;
    if (!enabled) uninstallStashDupeHook();
}

function cycleStashEjectAmount(): void {
    stashEjectAmountIndex = (stashEjectAmountIndex + 1) % STASH_EJECT_AMOUNTS.length;
    stashEjectAmount = STASH_EJECT_AMOUNTS[stashEjectAmountIndex];
    console.log(`[Null] stash eject amount: ${stashEjectAmount}`);
}

function cycleProjectileFireSpeed(): void {
    projectileFireSpeedIndex = (projectileFireSpeedIndex + 1) % PROJECTILE_FIRE_SPEEDS.length;
    projectileFireSpeed = PROJECTILE_FIRE_SPEEDS[projectileFireSpeedIndex];
    console.log(`[Null] projectile fire speed: ${projectileFireSpeed}/s`);
}

function ejectHeldOrSelectedItemWithoutStash(): void {
    try {
        const held = getLocalHeldGrabbable(true);
        const itemId = getGrabbableItemId(held) || selectedItemId;
        const hand = isObjectAlive(rightHand) ? rightHand : leftHand;
        if (!isObjectAlive(hand)) return;
        const handTransform = getObjectTransform(hand);
        const position = handTransform.method("get_position").invoke();
        const rotation = handTransform.method("get_rotation").invoke();
        const forward = handTransform.method("get_forward").invoke();
        const right = handTransform.method("get_right").invoke();
        let queued = 0;
        for (let index = 0; index < stashEjectAmount; index++) {
            const offset = (index - ((stashEjectAmount - 1) * 0.5)) * 0.14;
            const spawnPosition = addVec3(addVec3(position, scaleVec3(forward, 0.32)), scaleVec3(right, offset));
            if (enqueueDeferredItemSpawn({
                kind: "giveaway",
                itemId,
                position: vec3Tuple(spawnPosition),
                rotation: quatTuple(rotation),
                velocity: null,
                onSpawn: null,
            })) queued++;
        }
        deferredItemSpawnAt = 0;
        console.log(`[Null] queued ${queued} ${itemId} item(s) without a stash slot`);
    } catch (e) {
        console.error("[Null] stash-free eject error:", e);
    }
}

function isLoadedSceneGameObject(gameObject: any): boolean {
    if (!isObjectAlive(gameObject)) return false;
    try {
        const scene = gameObject.method("get_scene").invoke();
        if (!scene.method("IsValid").invoke()) return false;
        try { if (!scene.method("get_isLoaded").invoke()) return false; } catch (_) {}
    } catch (_) {
        return false;
    }
    return true;
}

function getRootGameObject(obj: any): any {
    if (!isObjectAlive(obj)) return null;
    try {
        const rootComponent = obj.method("GetComponentInParent", 1).inflate(GBORootClass).invoke(true);
        const rootObject = rootComponent.method("get_gameObject").invoke();
        if (isObjectAlive(rootObject)) return rootObject;
    } catch (_) {}
    try {
        const gameObject = obj.method("get_gameObject").invoke();
        if (isObjectAlive(gameObject)) return gameObject;
    } catch (_) {}
    try {
        const className = String(obj.class?.name ?? "").toLowerCase();
        if (className.indexOf("gameobject") >= 0) return obj;
    } catch (_) {}
    return obj;
}

function getLoadedLobbyGrabbableRoots(): any[] {
    const roots: any[] = [];
    const seen = new Set<string>();
    const add = (component: any): void => {
        try {
            if (!isObjectAlive(component)) return;
            const gameObject = getRootGameObject(component);
            if (!isLoadedSceneGameObject(gameObject)) return;
            const name = String(gameObject.method("get_name").invoke()?.content ?? "");
            if (name.startsWith("Null.")) return;
            const key = String(gameObject.handle);
            if (seen.has(key)) return;
            seen.add(key);
            roots.push(gameObject);
        } catch (_) {}
    };

    for (const componentClass of [GrabbableObject, GrabbableItem, GBORootClass, GBIClass, GBOClass]) {
        try {
            const components = Resources.method("FindObjectsOfTypeAll", 0).inflate(componentClass).invoke();
            for (let index = 0; index < getManagedSequenceLength(components); index++) {
                add(getManagedSequenceItem(components, index));
            }
        } catch (_) {}
    }

    for (const player of getAllNetPlayersList(true)) {
        for (const handIndex of [0, 1]) add(getPlayerHeldGrabbable(player, handIndex));
    }
    return roots;
}

function setItemNoGravity(item: any): boolean {
    if (!isObjectAlive(item)) return false;
    let changed = false;
    const roots: any[] = [item];
    try { roots.push(getRootGameObject(item)); } catch (_) {}
    try { roots.push(getBlueprintGameObject(item)); } catch (_) {}
    for (const root of roots) {
        if (!isObjectAlive(root)) continue;
        try { requestItemAuthorityDeep(root); } catch (_) {}
        try {
            const body = getBlueprintItemRigidbody(root);
            if (isObjectAlive(body)) {
                try { body.method("set_useGravity", 1).invoke(false); changed = true; } catch (_) {}
                try { body.method("set_UseGravity", 1).invoke(false); changed = true; } catch (_) {}
            }
        } catch (_) {}
        try {
            const bodies = root.method("GetComponentsInChildren", 1).inflate(Rigidbody).invoke(true);
            for (let index = 0; index < getManagedSequenceLength(bodies); index++) {
                const body = getManagedSequenceItem(bodies, index);
                if (!isObjectAlive(body)) continue;
                try { body.method("set_useGravity", 1).invoke(false); changed = true; } catch (_) {}
                try { body.method("set_UseGravity", 1).invoke(false); changed = true; } catch (_) {}
            }
        } catch (_) {}
        try {
            const gbo = getAnyGBO(root);
            if (isObjectAlive(gbo)) {
                try { gbo.method("set_useGravity", 1).invoke(false); changed = true; } catch (_) {}
                try { gbo.field("_useGravity").value = false; changed = true; } catch (_) {}
            }
        } catch (_) {}
    }
    return changed;
}

function setHeldItemNoGravity(): void {
    const held = getLocalHeldGrabbable(true);
    const changed = setItemNoGravity(held);
    console.log(`[Null] No Gravity Held Item: ${changed ? "applied" : "no held item"}`);
}

function queueAllItemsNoGravity(): void {
    noGravityItemQueue = getLoadedLobbyGrabbableRoots();
    console.log(`[Null] queued no-gravity for ${noGravityItemQueue.length} item(s)`);
}

function runNoGravityItemQueue(): void {
    if (noGravityItemQueue.length <= 0) return;
    let budget = menuPerformanceMode ? 6 : 12;
    while (budget-- > 0 && noGravityItemQueue.length > 0) {
        const item = noGravityItemQueue.shift();
        try { setItemNoGravity(item); } catch (_) {}
    }
}

function deleteAllItemsInLobby(): void {
    pendingItemsToHandQueue = [];
    if (pendingLobbyItemDeleteQueue.length > 0) pendingLobbyItemDeleteQueue = [];
    const roots = getLoadedLobbyGrabbableRoots();
    const limit = 4096;
    pendingLobbyItemDeleteQueue = roots.slice(0, limit);
    lobbyItemActionLogAt = Date.now();
    console.log(`[Null] queued ${pendingLobbyItemDeleteQueue.length} lobby item deletion(s)`);
}

function runLobbyItemDeleteQueue(): void {
    if (pendingLobbyItemDeleteQueue.length <= 0) return;
    const budget = menuPerformanceMode ? 6 : 12;
    for (let index = 0; index < budget && pendingLobbyItemDeleteQueue.length > 0; index++) {
        const root = pendingLobbyItemDeleteQueue.shift();
        if (!isObjectAlive(root)) continue;
        try {
            const gbo = getAnyGBO(root);
            requestItemAuthorityDeep(root);
            if (isObjectAlive(gbo)) requestItemAuthorityDeep(gbo);
            const removed = tryCallObjectMethodNames(gbo, [
                "RPC_Despawn", "RequestAuthoritativeDespawn", "NetworkDespawn", "Despawn", "DestroyNetworkObject",
            ], 0) || tryCallObjectMethodNames(root, [
                "RPC_Despawn", "RequestAuthoritativeDespawn", "NetworkDespawn", "Despawn", "DestroyNetworkObject",
            ], 0);
            if (!removed) destroyObject(root);
        } catch (_) {
            try { destroyObject(root); } catch (_) {}
        }
    }
    if (pendingLobbyItemDeleteQueue.length <= 0 && Date.now() - lobbyItemActionLogAt > 0) {
        console.log("[Null] finished queued lobby item deletion");
        lobbyItemActionLogAt = 0;
    }
}

function resolveGunTargetItem(gunData: any): any {
    try {
        const ray = gunData?.ray;
        if (!isObjectAlive(ray)) return null;
        const collider = ray.method("get_collider").invoke();
        if (!isObjectAlive(collider)) return null;
        const candidates: any[] = [collider];
        try { candidates.push(collider.method("get_gameObject").invoke()); } catch (_) {}
        for (const componentClass of [GrabbableItem, GrabbableObject, GBORootClass, GBIClass, GBOClass]) {
            try { candidates.push(collider.method("GetComponentInParent", 0).inflate(componentClass).invoke()); } catch (_) {}
        }
        for (const candidate of candidates) {
            if (!isObjectAlive(candidate)) continue;
            const gbo = getAnyGBO(candidate);
            if (!isObjectAlive(gbo)) continue;
            const root = getRootGameObject(candidate) ?? getRootGameObject(gbo) ?? candidate;
            if (isObjectAlive(root)) return root;
        }
    } catch (_) {}
    return null;
}

function runDeleteItemGun(): void {
    if (!deleteItemGunEnabled || !rightGrip || !isObjectAlive(rightHand)) return;
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || previousRightTrigger || time <= deleteItemGunDelay) return;
        deleteItemGunDelay = time + 0.22;
        const root = resolveGunTargetItem(gunData);
        if (!isObjectAlive(root)) return;
        if (!pendingLobbyItemDeleteQueue.some((candidate) => sameIl2CppObject(candidate, root))) {
            pendingLobbyItemDeleteQueue.unshift(root);
        }
        console.log(`[Null] queued item deletion: ${getUnityObjectName(root) || "item"}`);
    } catch (e) {
        console.error("[Null] Delete Item Gun error:", e);
    }
}

function runSaveIdGun(): void {
    if (!saveIdGunEnabled || !rightGrip || !isObjectAlive(rightHand)) return;
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || previousRightTrigger || time <= saveIdGunDelay) return;
        saveIdGunDelay = time + 0.35;
        const target = resolveGunTargetPlayer(gunData, 12.0);
        if (!isObjectAlive(target) || playerIsLocal(target)) return;

        ensureTrackerSavedIdsLoaded();
        const id = getTrackerUiId(target);
        if (!id) {
            console.log("[Null] Save ID Gun: target has no network ID");
            return;
        }
        const name = getTrackerUiName(target);
        const currentCode = getCurrentLobbyCode();
        const saved = savedPlayerIds.get(id) ?? {
            id,
            name: name || "Player",
            presenceIds: [],
            lastRoom: "",
            lastRoomCode: "",
            lastRoomKey: "",
            lastKnownRoomCode: "",
            lastKnownRoomKey: "",
            lastSeenAt: 0,
            lastCheckedAt: 0,
            roomStatus: "UNKNOWN",
        };
        saved.name = name || saved.name || "Player";
        saved.presenceIds = Array.from(new Set([
            ...(saved.presenceIds ?? []),
            ...getTrackerPlayerIdentityCandidates(target).filter((alias) => alias !== id),
        ]));
        saved.lastSeenAt = Date.now();
        if (currentCode) setSavedTrackerRoom(saved, currentCode, "VISIBLE");
        else saved.lastCheckedAt = Date.now();
        savedPlayerIds.set(id, saved);
        selectedTrackerPlayerId = id;
        selectedTrackerPlayerName = saved.name;
        trackerDetailsFromSaved = true;
        scheduleTrackerSavedIdsSave();
        trackerRemoteUiDirty = true;
        scheduleTrackerRemoteLookup(id, 180, true);
        console.log(`[Null] saved player ${saved.name} (${id})${currentCode ? ` in ${currentCode}` : ""}`);
        rebuildMenu();
    } catch (error) {
        console.error("[Null] Save ID Gun error:", error);
    }
}

function queueAllItemsToHand(): void {
    if (!isObjectAlive(rightHand) && !isObjectAlive(leftHand)) return;
    pendingLobbyItemDeleteQueue = [];
    pendingItemsToHandQueue = [];
    itemsToHandQueueIndex = 0;
    itemsToHandQueueAttempts.clear();

    let released = 0;
    for (const player of getAllNetPlayersList(true)) {
        try { released += dropAllPlayerItems(player); } catch (_) {}
        for (const handIndex of [0, 1]) {
            try {
                const held = getPlayerHeldGrabbable(player, handIndex);
                if (!isObjectAlive(held)) continue;
                tryCallObjectMethodNames(held, ["ForceDrop", "Drop", "Release", "ForceReleaseIfHolding", "Detach", "Unequip"], 0);
                requestItemAuthorityDeep(held);
            } catch (_) {}
        }
    }

    const roots = getLoadedLobbyGrabbableRoots();
    pendingItemsToHandQueue = roots;
    console.log(`[Null] queued ${pendingItemsToHandQueue.length} item(s) to hand; released ${released} held item(s)`);
}

function runItemsToHandQueue(): void {
    if (pendingItemsToHandQueue.length <= 0) return;
    const hand = isObjectAlive(rightHand) ? rightHand : leftHand;
    if (!isObjectAlive(hand)) {
        pendingItemsToHandQueue = [];
        return;
    }
    const budget = menuPerformanceMode ? 2 : 5;
    try {
        const handTransform = getObjectTransform(hand);
        const handPosition = handTransform.method("get_position").invoke();
        const right = handTransform.method("get_right").invoke();
        const up = handTransform.method("get_up").invoke();
        const forward = handTransform.method("get_forward").invoke();
        for (let index = 0; index < budget && pendingItemsToHandQueue.length > 0; index++) {
            const item = pendingItemsToHandQueue.shift();
            if (!isObjectAlive(item)) continue;
            const slot = itemsToHandQueueIndex++ % 49;
            const column = (slot % 7) - 3;
            const row = Math.floor(slot / 7) - 3;
            const target = addVec3(
                handPosition,
                addVec3(
                    scaleVec3(forward, 0.3),
                    addVec3(scaleVec3(right, column * 0.11), scaleVec3(up, row * 0.11)),
                ),
            );
            requestItemAuthorityDeep(item);
            const moved = forceMovePlayerItemLikeSteal(item, target, false);
            if (moved) {
                itemsToHandQueueAttempts.delete(String(item.handle));
                stabilizeHandPlacedItem(item, target);
            } else {
                const key = String(item.handle);
                const attempts = (itemsToHandQueueAttempts.get(key) ?? 0) + 1;
                if (attempts < 8) {
                    itemsToHandQueueAttempts.set(key, attempts);
                    pendingItemsToHandQueue.push(item);
                } else {
                    itemsToHandQueueAttempts.delete(key);
                }
            }
        }
    } catch (_) {}
    if (pendingItemsToHandQueue.length <= 0) {
        console.log("[Null] finished queued item-to-hand transfer");
        itemsToHandQueueIndex = 0;
    }
}

function runStashEjectQueue(): void {
    if (!stashDupeEnabled || !stashEjectHook) {
        stashEjectQueue = [];
        return;
    }
    let budget = menuPerformanceMode ? 4 : 10;
    while (budget-- > 0 && stashEjectQueue.length > 0) {
        const task = stashEjectQueue[0];
        try {
            if (task.clone && task.itemId && task.position) {
                const spawned = spawnItemAtPos(task.itemId, task.position, task.rotation ?? [0, 0, 0, 1]);
                if (isObjectAlive(spawned)) task.remaining--;
                else task.remaining = 0;
            } else {
                invokeInstance(stashEjectHook, task.instance, task.item);
                task.remaining--;
            }
        } catch (e) {
            console.error("[Null] queued stash eject stopped:", e);
            task.remaining = 0;
        }
        if (task.remaining <= 0) stashEjectQueue.shift();
    }
}

function discoverSpawnItemMethods(): any[] {
    const candidates: Array<{ method: any; score: number }> = [];
    try {
        for (const method of PrefabGen.methods) {
            try {
                if (method.isGeneric || method.parameterCount < 3 || method.parameterCount > 7) continue;
                const name = String(method.name).toLowerCase();
                let score = -1;
                if (name === "spawnitem") score = 100;
                else if (name.indexOf("spawnitem") >= 0) score = 85;
                else if (name.indexOf("spawn") >= 0 && name.indexOf("item") >= 0) score = 70;
                else if (name === "spawn" || name === "spawnobject" || name === "instantiateitem") score = 45;
                if (score < 0) continue;
                if (method.parameterCount === 5) score += 12;
                try {
                    if (String(method.parameters[1].type.name).indexOf("Vector3") >= 0) score += 8;
                    if (String(method.parameters[2].type.name).indexOf("Quaternion") >= 0) score += 8;
                } catch (_) {}
                candidates.push({ method, score });
            } catch (_) {}
        }
    } catch (e) {
        console.error("[Null] item spawn method discovery failed:", e);
    }
    candidates.sort((a, b) => b.score - a.score);
    return candidates.map((entry) => entry.method);
}

let cachedSpawnItemMethods: any[] = discoverSpawnItemMethods();
let cachedSpawnItemMethod: any = cachedSpawnItemMethods.length > 0 ? cachedSpawnItemMethods[0] : null;
if (cachedSpawnItemMethod) {
    console.log(`[Null] Using ${cachedSpawnItemMethod.name} (${cachedSpawnItemMethod.parameterCount} params) as primary item spawn method`);
} else {
    console.log("[Null] WARNING: no item spawn method found on PrefabGenerator");
}
    function applyLogicalHandRoles(): void {
        leftHand = rightHandMenuEnabled ? physicalRightHand : physicalLeftHand;
        rightHand = rightHandMenuEnabled ? physicalLeftHand : physicalRightHand;
    }

    function setRightHandMenuEnabled(enabled: boolean): void {
        if (rightHandMenuEnabled === enabled) return;
        rightHandMenuEnabled = enabled;
        previousRightTrigger = false;
        destroyHandPointer();
        applyLogicalHandRoles();
    }

    function refreshHandReferences(): void {
        try {


            if (!isObjectAlive(gtPlayer)) {
                const player = GorillaLocomotion.field("<Instance>k__BackingField").value;
                if (isObjectAlive(player)) gtPlayer = player;
            }
            if (!isObjectAlive(gtPlayer)) return;

            const candidate = gtPlayer.field("leftHandTransform").value;
            if (isObjectAlive(candidate)) physicalLeftHand = candidate;
            const rightCandidate = gtPlayer.field("rightHandTransform").value;
            if (isObjectAlive(rightCandidate)) physicalRightHand = rightCandidate;
            applyLogicalHandRoles();
        } catch (error) {
            console.error(`[Null] left-hand tracking failed: ${String(error)}`);
        }
    }

    function readControllerInput(): void {
        try {
        inputBool.writeU8(0);
        const device = InputDevices.method("GetDeviceAtXRNode", 1).invoke(4);
        device.method("TryGetFeatureValue", 2).invoke(
            CommonUsages.field("secondaryButton").value,
            inputBool
        );
        const physicalLeftSecondary = inputBool.readU8() !== 0;
        inputBool.writeU8(0);
        device.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("gripButton").value, inputBool);
        const physicalLeftGrip = inputBool.readU8() !== 0;
        inputBool.writeU8(0);
        device.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("triggerButton").value, inputBool);
        const physicalLeftTrigger = inputBool.readU8() !== 0;

        const rightDevice = InputDevices.method("GetDeviceAtXRNode", 1).invoke(5);
        inputBool.writeU8(0);
        rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("gripButton").value, inputBool);
        const physicalRightGrip = inputBool.readU8() !== 0;
        inputBool.writeU8(0);
        rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("triggerButton").value, inputBool);
        const physicalRightTrigger = inputBool.readU8() !== 0;
        inputBool.writeU8(0);
        rightDevice.method("TryGetFeatureValue", 2).invoke(
        CommonUsages.field("secondaryButton").value,
        inputBool
);
        const physicalRightSecondary = inputBool.readU8() !== 0;

        leftSecondary = rightHandMenuEnabled ? physicalRightSecondary : physicalLeftSecondary;
        leftGrip = rightHandMenuEnabled ? physicalRightGrip : physicalLeftGrip;
        leftTrigger = rightHandMenuEnabled ? physicalRightTrigger : physicalLeftTrigger;
        rightSecondary = rightHandMenuEnabled ? physicalLeftSecondary : physicalRightSecondary;
        rightGrip = rightHandMenuEnabled ? physicalLeftGrip : physicalRightGrip;
        rightTrigger = rightHandMenuEnabled ? physicalLeftTrigger : physicalRightTrigger;
        leftGrab = leftGrip;
        rightGrab = rightGrip;
        } catch (error) {
            const now = Date.now();
            if (now - lastControllerInputErrorAt >= 5000) {
                lastControllerInputErrorAt = now;
                console.warn(`[Null] controller input temporarily unavailable: ${String(error)}`);
            }
        }
    }

    function destroyTeleportAimMarker(): void {
        if (isObjectAlive(aimMarker)) destroyObject(aimMarker);
        if (isObjectAlive(aimLineObject)) destroyObject(aimLineObject);
        aimMarker = null;
        aimMarkerTransform = null;
        aimMarkerMaterial = null;
        aimLineObject = null;
        aimLineRenderer = null;
        aimLineMaterial = null;
        gunRenderFrame = -1;
        gunRenderData = null;
    }

    function ensureAimMarker(): any {
        if (!isObjectAlive(aimMarker)) {
            aimMarker = GameObject.method("CreatePrimitive").invoke(0);
            aimMarker.method("set_name").invoke(Il2Cpp.string("Null.GunTarget"));
            aimMarkerTransform = getObjectTransform(aimMarker);
            aimMarkerTransform.method("set_localScale").invoke([0.115, 0.115, 0.115]);
            const renderer = getObjectComponent(aimMarker, Renderer);
            aimMarkerMaterial = renderer.method("get_material").invoke();
            if (isObjectAlive(unlitShader)) aimMarkerMaterial.method("set_shader").invoke(unlitShader);
            aimMarkerMaterial.method("set_color").invoke(getCurrentThemeColor());
            try {
                const collider = getObjectComponent(aimMarker, Collider);
                if (isObjectAlive(collider)) destroyObject(collider);
            } catch (_) {}
        }
        if (LineRenderer && !isObjectAlive(aimLineObject)) {
            try {
                aimLineObject = createEmptyObject();
                aimLineObject.method("set_name").invoke(Il2Cpp.string("Null.GunBeam"));
                aimLineRenderer = addObjectComponent(aimLineObject, LineRenderer);
                aimLineRenderer.method("set_positionCount").invoke(2);
                aimLineRenderer.method("set_useWorldSpace").invoke(true);
                aimLineRenderer.method("set_startWidth").invoke(0.003);
                aimLineRenderer.method("set_endWidth").invoke(0.002);
                try { aimLineRenderer.method("set_numCapVertices").invoke(4); } catch (_) {}
                aimLineMaterial = aimLineRenderer.method("get_material").invoke();
                if (isObjectAlive(unlitShader)) aimLineMaterial.method("set_shader").invoke(unlitShader);
            } catch (_) {
                if (isObjectAlive(aimLineObject)) destroyObject(aimLineObject);
                aimLineObject = null;
                aimLineRenderer = null;
                aimLineMaterial = null;
            }
        }
        return aimMarkerTransform;
    }

    function getGunPointerColor(): [number, number, number, number] {
        const base = getCurrentThemeColor();
        if (!rightTrigger) return [base[0], base[1], base[2], 1];
        const lift = 0.48;
        return [
            base[0] + ((1 - base[0]) * lift),
            base[1] + ((1 - base[1]) * lift),
            base[2] + ((1 - base[2]) * lift),
            1,
        ];
    }

    function updateGunPointerVisual(start: any, end: any): void {
        const color = getGunPointerColor();
        const marker = ensureAimMarker();
        if (isObjectAlive(marker)) marker.method("set_position").invoke(end);
        if (isObjectAlive(aimMarkerMaterial)) aimMarkerMaterial.method("set_color").invoke(color);
        if (!isObjectAlive(aimLineRenderer)) return;
        try {
            aimLineRenderer.method("SetPosition", 2).invoke(0, start);
            aimLineRenderer.method("SetPosition", 2).invoke(1, end);
            aimLineRenderer.method("set_startColor").invoke(color);
            aimLineRenderer.method("set_endColor").invoke(color);
            if (isObjectAlive(aimLineMaterial)) aimLineMaterial.method("set_color").invoke(color);
        } catch (_) {}
    }

    function aimPosition(): any {
        const origin = rightHand.method("get_position").invoke();
        const forward = rightHand.method("get_forward").invoke();
        const rayStart = Vector3.method("op_Addition", 2).invoke(
            origin,
            Vector3.method("op_Multiply", 2).invoke(forward, 0.08),
        );


        try {
            if (!raycastAllMethod) {
                raycastAllMethod = Physics.method("RaycastAll").overload(
                    "UnityEngine.Vector3",
                    "UnityEngine.Vector3",
                    "System.Single",
                    "System.Int32",
                );
            }
            const hits = raycastAllMethod.invoke(rayStart, forward, 50.0, -1);
            if (hits && !hits.isNull?.() && hits.length > 0) {
                let nearestPoint: any = null;
                let nearestDistance = Number.POSITIVE_INFINITY;
                for (let index = 0; index < hits.length; index++) {
                    try {
                        const hit = hits.get(index);
                        const collider = hit.method("get_collider").invoke();
                        if (!isObjectAlive(collider)) continue;
                        const point = hit.method("get_point").invoke();
                        const distance = Number(Vector3.method("Distance", 2).invoke(origin, point));
                        if (distance >= 0.1 && distance < nearestDistance) {
                            nearestDistance = distance;
                            nearestPoint = point;
                        }
                    } catch (_) {}
                }
                if (nearestPoint) return nearestPoint;
            }
        } catch (error) {
            console.log(`[Null] teleport raycast fallback: ${String(error)}`);
        }

        return Vector3.method("op_Addition", 2).invoke(
            rayStart,
            Vector3.method("op_Multiply", 2).invoke(forward, 25.0),
        );
    }

    function playerTransform(): any {
        if (isObjectAlive(gtPlayer)) {
            try { return gtPlayer.method("get_transform").invoke(); } catch (_) {}
        }
        try {
            const localPlayer = NetPlayer.method("get_localPlayer").invoke();
            if (isObjectAlive(localPlayer)) return getObjectTransform(localPlayer);
        } catch (_) {}
        return null;
    }

    function teleportTo(target: any, verticalOffset = 0.05): void {
        const transform = playerTransform();
        if (!isObjectAlive(transform)) return;
        const position = Array.isArray(target) ? target as [number, number, number] : vectorToTuple(target);
        rpcProtectionTeleportBypassUntil = Math.max(rpcProtectionTeleportBypassUntil, Date.now() + 1200);
        snapTeleportTarget = [position[0], position[1] + verticalOffset, position[2]];
        snapTeleportUntil = Date.now() + 220;
        snapTeleportApplyAt = 0;
        disablePlayerCollisionForSnap();
        applySnapTeleport();
        console.log("[Null] teleported player");
    }

    function vectorToTuple(vector: any): [number, number, number] {
        return [
            Number(vector.field("x").value),
            Number(vector.field("y").value),
            Number(vector.field("z").value),
        ];
    }

    function zeroPlayerVelocity(): void {
        try {
            if (!isObjectAlive(gtPlayer)) return;
            const body = gtPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
            if (!isObjectAlive(body)) return;
            try { body.method("set_isKinematic").invoke(false); } catch (_) {}
            try { body.method("set_useGravity").invoke(false); } catch (_) {}
            body.method("set_velocity").invoke([0, 0, 0]);
            try { body.method("set_linearVelocity").invoke([0, 0, 0]); } catch (_) {}
            body.method("set_angularVelocity").invoke([0, 0, 0]);
        } catch (_) {}
    }

    function setColliderEnabled(collider: any, enabled: boolean): void {
        if (!isObjectAlive(collider)) return;
        try { collider.method("set_enabled").invoke(enabled); } catch (_) {}
    }

    function colliderEnabled(collider: any): boolean {
        try { return !!collider.method("get_enabled").invoke(); } catch (_) { return true; }
    }

    function rememberAndDisableCollider(collider: any, seen: Set<string>): void {
        if (!isObjectAlive(collider)) return;
        let key = "";
        try { key = String(collider.handle); } catch (_) {}
        if (key && seen.has(key)) return;
        if (key) seen.add(key);
        snapDisabledColliders.push({ collider, wasEnabled: colliderEnabled(collider) });
        setColliderEnabled(collider, false);
    }

    function readVec3Components(vec: any): [number, number, number] {
    return [
        vec.field("x").value,
        vec.field("y").value,
        vec.field("z").value
    ];
}


    function collectCollidersFrom(target: any, seen: Set<string>): void {
        if (!isObjectAlive(target)) return;

        try {
            const collider = target.method("GetComponent", 1).inflate(Collider).invoke();
            rememberAndDisableCollider(collider, seen);
        } catch (_) {}

        try {
            const colliders = target.method("GetComponentsInChildren", 1).inflate(Collider).invoke(true);
            const count = Number(colliders?.length ?? 0);
            for (let index = 0; index < count; index++) {
                try {
                    rememberAndDisableCollider(colliders.get(index), seen);
                } catch (_) {}
            }
        } catch (_) {}

        try {
            const gameObject = target.method("get_gameObject").invoke();
            if (isObjectAlive(gameObject)) {
                try {
                    const collider = gameObject.method("GetComponent", 1).inflate(Collider).invoke();
                    rememberAndDisableCollider(collider, seen);
                } catch (_) {}
                try {
                    const colliders = gameObject.method("GetComponentsInChildren", 1).inflate(Collider).invoke(true);
                    const count = Number(colliders?.length ?? 0);
                    for (let index = 0; index < count; index++) {
                        try {
                            rememberAndDisableCollider(colliders.get(index), seen);
                        } catch (_) {}
                    }
                } catch (_) {}
            }
        } catch (_) {}
    }

    function collectLocalBodyPartsForCollisionDisable(): any[] {
        const parts: any[] = [];
        const add = (value: any): void => {
            if (isObjectAlive(value)) parts.push(value);
        };

        add(gtPlayer);
        try { add(gtPlayer.method("get_transform").invoke()); } catch (_) {}
        add(leftHand);
        add(rightHand);

        const fieldNames = [
            "bodyCollider",
            "bodyColliders",
            "bodyTransform",
            "headCollider",
            "headTransform",
            "head",
            "cameraTransform",
            "vrCameraTransform",
            "leftHandTransform",
            "rightHandTransform",
            "leftHandCollider",
            "rightHandCollider",
        ];

        for (const fieldName of fieldNames) {
            try { add(gtPlayer.field(fieldName).value); } catch (_) {}
        }

        return parts;
    }

    function disablePlayerCollisionForSnap(): void {
        restorePlayerCollisionAfterSnap();
        if (!isObjectAlive(gtPlayer)) return;

        const seen = new Set<string>();
        for (const part of collectLocalBodyPartsForCollisionDisable()) {
            collectCollidersFrom(part, seen);
        }
    }

    function restorePlayerCollisionAfterSnap(): void {
        for (const entry of snapDisabledColliders) {
            if (entry.wasEnabled) setColliderEnabled(entry.collider, true);
        }
        snapDisabledColliders = [];
    }

    function applySnapTeleport(): void {
        if (!snapTeleportTarget) return;
        const transform = playerTransform();
        if (!isObjectAlive(transform)) return;
        zeroPlayerVelocity();
        try {
            const localPlayer = NetPlayer.method("get_localPlayer").invoke();
            if (isObjectAlive(localPlayer)) invokeRemoteTeleport(localPlayer, snapTeleportTarget);
        } catch (_) {}
        transform.method("set_position").invoke(snapTeleportTarget);
        zeroPlayerVelocity();
    }

    function updateSnapTeleport(): void {
        if (!snapTeleportTarget) return;
        const now = Date.now();
        if (now <= snapTeleportUntil) {
            if (now >= snapTeleportApplyAt) {
                snapTeleportApplyAt = now + 35;
                applySnapTeleport();
            }
            return;
        }
        snapTeleportTarget = null;
        snapTeleportApplyAt = 0;
        restorePlayerCollisionAfterSnap();
        zeroPlayerVelocity();
    }

    function removeObjectCollider(obj: any): void {
        try {
            const collider = getObjectComponent(obj, Collider);
            if (isObjectAlive(collider)) destroyObject(collider);
        } catch (_) {}
    }

    function applyThemeTintToObject(obj: any, materials: any[]): void {
        try {
            const renderer = getObjectComponent(obj, Renderer);
            const material = renderer.method("get_material").invoke();
            if (isObjectAlive(unlitShader)) material.method("set_shader").invoke(unlitShader);
            material.method("set_color").invoke(getCurrentThemeColor());
            materials.push(material);
        } catch (_) {}
    }

    function createCheckpointMarker(name: string, position: [number, number, number]): { marker: any; materials: any[] } {
        const marker = createEmptyObject();
        marker.method("set_name").invoke(Il2Cpp.string(`Null.${name}`));
        const markerTransform = getObjectTransform(marker);
        markerTransform.method("set_position").invoke(position);

        const materials: any[] = [];

        const core = GameObject.method("CreatePrimitive").invoke(0);
        core.method("set_name").invoke(Il2Cpp.string(`${name}.Core`));
        const coreTransform = getObjectTransform(core);
        coreTransform.method("SetParent", 2).invoke(markerTransform, false);
        coreTransform.method("set_localPosition").invoke([0, 0.12, 0]);
        coreTransform.method("set_localScale").invoke([0.085, 0.085, 0.085]);
        applyThemeTintToObject(core, materials);
        removeObjectCollider(core);

        const ring = GameObject.method("CreatePrimitive").invoke(2);
        ring.method("set_name").invoke(Il2Cpp.string(`${name}.Ring`));
        const ringTransform = getObjectTransform(ring);
        ringTransform.method("SetParent", 2).invoke(markerTransform, false);
        ringTransform.method("set_localPosition").invoke([0, 0.025, 0]);
        ringTransform.method("set_localRotation").invoke(identity);
        ringTransform.method("set_localScale").invoke([0.36, 0.008, 0.36]);
        applyThemeTintToObject(ring, materials);
        removeObjectCollider(ring);

        const beam = GameObject.method("CreatePrimitive").invoke(2);
        beam.method("set_name").invoke(Il2Cpp.string(`${name}.Beam`));
        const beamTransform = getObjectTransform(beam);
        beamTransform.method("SetParent", 2).invoke(markerTransform, false);
        beamTransform.method("set_localPosition").invoke([0, 0.28, 0]);
        beamTransform.method("set_localScale").invoke([0.035, 0.32, 0.035]);
        applyThemeTintToObject(beam, materials);
        removeObjectCollider(beam);

        return { marker, materials };
    }

    function placeCheckpoint(): void {
        const transform = playerTransform();
        if (!isObjectAlive(transform)) return;
        const position = vectorToTuple(transform.method("get_position").invoke());
        const name = `Checkpoint ${checkpoints.length + 1}`;
        const visual = createCheckpointMarker(name, position);
        checkpoints.push({
            name,
            position,
            marker: visual.marker,
            materials: visual.materials,
            createdAt: Date.now(),
        });
        checkpointPage = Math.max(0, Math.floor((checkpoints.length - 1) / 3));
        console.log(`[Null] placed ${name}`);
    }

    function updateCheckpointMarkers(): void {
        const color = getCurrentThemeColor();
        for (const checkpoint of checkpoints) {
            if (!isObjectAlive(checkpoint.marker)) {
                const visual = createCheckpointMarker(checkpoint.name, checkpoint.position);
                checkpoint.marker = visual.marker;
                checkpoint.materials = visual.materials;
            }

            const age = (Date.now() - checkpoint.createdAt) / 1000;
            const pulse = 1 + (Math.sin(age * 3.5) * 0.08);
            try {
                const transform = getObjectTransform(checkpoint.marker);
                transform.method("set_position").invoke(checkpoint.position);
                transform.method("set_localScale").invoke([pulse, pulse, pulse]);
            } catch (_) {}

            for (const material of checkpoint.materials) {
                if (isObjectAlive(material)) {
                    material.method("set_color").invoke([
                        Math.min(1, color[0] + 0.12),
                        Math.min(1, color[1] + 0.12),
                        Math.min(1, color[2] + 0.12),
                        1,
                    ]);
                }
            }
        }
    }

    function anyGunModeEnabled(): boolean {
        return teleportGunEnabled || spawnItemGunEnabled || spawnRainbowItemsGunEnabled || spawnRandomItemGunEnabled || spawnColoredRandomItemGunEnabled || vehicleSpawnGunEnabled || mobSpawnGunEnabled || boulderGunEnabled || vfxGunEnabled || playerDropItemGunEnabled || deleteItemGunEnabled || voidGunEnabled || flingGunEnabled || pushEveryoneGunEnabled || reviveGunEnabled || goopfishBlindGunEnabled || stinkyGunEnabled || kidnapGunEnabled || kidnapAllEnabled || kickGunEnabled || killGunEnabled;
    }

    function runGunVisuals(): void {
        if (!anyGunModeEnabled() || !rightGrip || !isObjectAlive(rightHand)) {
            destroyTeleportAimMarker();
            return;
        }
        try {
            renderGun();
        } catch (_) {
            destroyTeleportAimMarker();
        }
    }

    function cleanupGunMarkerWhenNoGrip(): void {
        if (!anyGunModeEnabled() || !rightGrip || !isObjectAlive(rightHand)) destroyTeleportAimMarker();
    }

    function maintainGunPointer(): void {
        if (!anyGunModeEnabled() || !rightGrip || !isObjectAlive(rightHand)) {
            destroyTeleportAimMarker();
            return;
        }
        try {
            renderGun();
            return;
        } catch (_) {}
        try {
            const start = rightHand.method("get_position").invoke();
            const direction = rightHand.method("get_forward").invoke();
            const end = Vector3.method("op_Addition", 2).invoke(start, Vector3.method("op_Multiply", 2).invoke(direction, 25.0));
            updateGunPointerVisual(start, end);
            gunRenderData = { ray: NULL, gunPointer: aimMarker, startPosition: start, endPosition: end, direction };
            gunRenderFrame = lastMenuUpdateFrame;
        } catch (_) {}
    }

    function updateTeleportGun(): void {
        const gunUsingAimMarker = anyGunModeEnabled() && !teleportGunEnabled;
        if (!teleportGunEnabled || !rightGrip || !isObjectAlive(rightHand)) {
            if (!gunUsingAimMarker) destroyTeleportAimMarker();
            return;
        }

        const gunData = renderGun();
        if (!gunData) return;
        const target = gunData.endPosition;

        if (rightTrigger && !previousRightTrigger) teleportTo(target);
    }

    function createPlatform(name: string): any {
        const platform = GameObject.method("CreatePrimitive").invoke(3);
        platform.method("set_name").invoke(Il2Cpp.string(name));
        const transform = getObjectTransform(platform);
        transform.method("set_localScale").invoke([0.42, 0.03, 0.3]);
        const renderer = getObjectComponent(platform, Renderer);
        const material = renderer.method("get_material").invoke();
        if (isObjectAlive(unlitShader)) material.method("set_shader").invoke(unlitShader);
        material.method("set_color").invoke(getCurrentThemeColor());
        return platform;
    }

    function updateHandPlatform(hand: any, platform: any, name: string): any {
        if (!isObjectAlive(hand)) return platform;
        if (!isObjectAlive(platform)) {
            platform = createPlatform(name);
            const transform = getObjectTransform(platform);
            const handPos = hand.method("get_position").invoke();
            const platformPos = Vector3.method("op_Addition", 2).invoke(handPos, createVerticalOffset(-0.18));
            transform.method("set_position").invoke(platformPos);
            transform.method("set_rotation").invoke(identity);
            try {
                const renderer = getObjectComponent(platform, Renderer);
                const material = renderer.method("get_material").invoke();
                material.method("set_color").invoke(getCurrentThemeColor());
            } catch (_) {}
        }
        return platform;
    }

    function destroyPlayerPlatforms(): void {
        if (isObjectAlive(leftPlatform)) destroyObject(leftPlatform);
        if (isObjectAlive(rightPlatform)) destroyObject(rightPlatform);
        leftPlatform = null;
        rightPlatform = null;
    }

    function updatePlayerPlatforms(): void {
        if (!platformsEnabled || (!rightGrip && !leftGrip)) {
            destroyPlayerPlatforms();
            return;
        }
        if (leftGrip) leftPlatform = updateHandPlatform(leftHand, leftPlatform, "Null.LeftPlatform");
        else if (isObjectAlive(leftPlatform)) {
            destroyObject(leftPlatform);
            leftPlatform = null;
        }
        if (rightGrip) rightPlatform = updateHandPlatform(rightHand, rightPlatform, "Null.RightPlatform");
        else if (isObjectAlive(rightPlatform)) {
            destroyObject(rightPlatform);
            rightPlatform = null;
        }
    }

    function updateCustomColorHeldItem(): void {
        if (!customColorEnabled) return;
        try {
            const player = NetPlayer.method("get_localPlayer").invoke();
            if (!player) return;
            const grabbable = getLocalHeldGrabbable(true);
            if (!grabbable || grabbable.isNull?.()) return;
            if (rightGrip) {
                hueVal++;
                satVal++;
                if (hueVal > 127) hueVal = -127;
                if (satVal > 127) satVal = -127;
            }
            if (leftGrip) {
                hueVal--;
                satVal--;
                if (hueVal < -127) hueVal = 127;
                if (satVal > 127) satVal = -127;
            }
            grabbable.method("set_colorHue").invoke(hueVal);
            grabbable.method("set_colorSaturation").invoke(satVal);
        } catch (e) {
            console.error(e);
        }
    }

    function updateCustomHueHeldItem(): void {
        if (!customHueEnabled) return;
        try {
            const grabbable = getLocalHeldGrabbable(true);
            if (!grabbable || grabbable.isNull?.()) return;
            if (rightGrab) {
              hueVal++;
              if (hueVal > 127) hueVal = -127;
            }
            if (leftGrab) {
              hueVal--;
              if (hueVal < -127) hueVal = 127;
            }
            grabbable.method("set_colorHue").invoke(hueVal);
          } catch (e) {
            console.error(e);
          }
    }

    function updateCustomScaleHeldItem(): void {
        if (!customScaleEnabled) return;
        try {
            const grabbable = getLocalHeldGrabbable(true);
            if (!grabbable || grabbable.isNull?.()) return;
            if (rightGrab) {
              scaleVal++;
              if (scaleVal > 127) scaleVal = -127;
            }
            if (leftGrab) {
              scaleVal--;
              if (scaleVal < -127) scaleVal = 127;
            }
            grabbable.method("set_scaleModifier").invoke(scaleVal);
          } catch (e) {
            console.error(e);
          }
    }

    let handDuperGunPointer: any = null;
let handDuperRaycastOut: any = null;

function playerIsLocal(player: any): boolean {
    try { return !!player.method("get_IsMine").invoke(); } catch (_) { return false; }
}

function teleportDirectToPlayer(targetPos: any): void {
    try {
        teleportTo(targetPos, 0);
    } catch (e) {
        console.error("teleportDirectToPlayer error:", e);
    }
}

function teleportNearPlayer(player: any): void {
    try {
        const tf = getObjectTransform(player);
        if (!isObjectAlive(tf)) return;
        teleportDirectToPlayer(tf.method("get_position").invoke());
    } catch (e) {
        console.error("teleportNearPlayer error:", e);
    }
}


function getPlayerName(player: any): string {
    const cleanName = (value: any): string => {
        try {
            const text = String(value?.content ?? value ?? "").trim();
            if (!text || text === "null" || text === "undefined") return "";
            if (text.includes("AnimalCompany.NetPlayer")) return "";
            return text;
        } catch (_) {
            return "";
        }
    };

    const fields = [
        "_playerName",
        "playerName",
        "PlayerName",
        "nickname",
        "NickName",
        "displayName",
        "DisplayName",
        "username",
        "Username",
        "_username",
        "userId",
        "_userId",
    ];
    for (const fieldName of fields) {
        try {
            const text = cleanName(player.field(fieldName)?.value);
            if (text) return text;
        } catch (_) {}
    }

    const methods = [
        "get_playerName",
        "get_PlayerName",
        "get_nickname",
        "get_NickName",
        "get_displayName",
        "get_DisplayName",
        "get_username",
        "get_Username",
        "get_userId",
        "get_UserId",
    ];
    for (const methodName of methods) {
        try {
            const text = cleanName(player.method(methodName).invoke());
            if (text) return text;
        } catch (_) {}
    }

    try {
        const allPlayers = getAllNetPlayersList(true);
        const index = allPlayers.findIndex((candidate) => {
            try { return candidate.handle.equals(player.handle); } catch (_) { return candidate === player; }
        });
        if (index >= 0) return `Player ${index + 1}`;
    } catch (_) {}

    return "Player";
}


function getAllNetPlayersList(includeLocal = true): any[] {
    const players: any[] = [];
    try {
        const dict = NetPlayer.field("playerIDToNetPlayer").value;
        const values = dict.method("get_Values").invoke();
        const enumerator = values.method("GetEnumerator").invoke();
        while (enumerator.method("MoveNext").invoke()) {
            const player = enumerator.method("get_Current").invoke();
            if (!isObjectAlive(player)) continue;
            if (!includeLocal && playerIsLocal(player)) continue;
            players.push(player);
        }
    } catch (_) {}
    return players;
}

function trackerPlainString(value: any): string {
    try { return String(value?.content ?? value ?? "").trim(); } catch (_) { return ""; }
}

function ensureTrackerSavedIdsLoaded(): void {
    if (trackerSavedIdsLoaded) return;
    trackerSavedIdsLoaded = true;
    if (!trackerPlayerPrefsClass) return;
    try {
        let raw: any = null;
        try { raw = trackerPlayerPrefsClass.method("GetString", 2).invoke(Il2Cpp.string(TRACKER_SAVED_IDS_PREF_KEY), Il2Cpp.string("")); } catch (_) {}
        if (raw === null || raw === undefined) {
            try { raw = trackerPlayerPrefsClass.method("GetString").invoke(Il2Cpp.string(TRACKER_SAVED_IDS_PREF_KEY), Il2Cpp.string("")); } catch (_) {}
        }
        const text = trackerPlainString(raw);
        if (!text) return;
        const parsed = JSON.parse(text);
        if (!Array.isArray(parsed)) return;
        for (const value of parsed) {
            const id = cleanTrackerIdValue(value?.id);
            if (!id) continue;
            const name = trackerPlainString(value?.name) || "Player";
            const aliases = Array.isArray(value?.presenceIds)
                ? value.presenceIds.map((entry: any) => cleanTrackerIdValue(entry)).filter((entry: string) => !!entry)
                : [];
            savedPlayerIds.set(id, {
                id,
                name,
                photonId: cleanTrackerPhotonUserId(value?.photonId),
                presenceIds: Array.from(new Set(aliases.filter((entry: string) => entry !== id))),
                lastRoom: trackerPlainString(value?.lastRoom),
                lastRoomCode: cleanTrackerIdValue(value?.lastRoomCode),
                lastRoomKey: trackerPlainString(value?.lastRoomKey),
                lastKnownRoomCode: cleanTrackerIdValue(value?.lastKnownRoomCode),
                lastKnownRoomKey: trackerPlainString(value?.lastKnownRoomKey),
                lastSeenAt: Number(value?.lastSeenAt) || 0,
                lastCheckedAt: Number(value?.lastCheckedAt) || 0,
                roomStatus: trackerPlainString(value?.roomStatus) || "UNKNOWN",
            });
        }
    } catch (error) {
        console.error("[Null] saved tracker IDs could not be loaded:", error);
    }
}

function scheduleTrackerSavedIdsSave(): void {
    trackerSavedIdsDirty = true;
    trackerSavedIdsSaveAt = Date.now() + 350;
}

function flushTrackerSavedIdsSave(): void {
    if (!trackerSavedIdsDirty || Date.now() < trackerSavedIdsSaveAt || !trackerPlayerPrefsClass) return;
    trackerSavedIdsDirty = false;
    try {
        const values = Array.from(savedPlayerIds.values()).map((saved) => ({
            id: saved.id,
            name: saved.name,
            photonId: saved.photonId ?? "",
            presenceIds: saved.presenceIds ?? [],
            lastRoom: saved.lastRoom ?? "",
            lastRoomCode: saved.lastRoomCode ?? "",
            lastRoomKey: saved.lastRoomKey ?? "",
            lastKnownRoomCode: saved.lastKnownRoomCode ?? "",
            lastKnownRoomKey: saved.lastKnownRoomKey ?? "",
            lastSeenAt: saved.lastSeenAt ?? 0,
            lastCheckedAt: saved.lastCheckedAt ?? 0,
            roomStatus: saved.roomStatus ?? "UNKNOWN",
        }));
        const serialized = Il2Cpp.string(JSON.stringify(values));
        try { trackerPlayerPrefsClass.method("SetString", 2).invoke(Il2Cpp.string(TRACKER_SAVED_IDS_PREF_KEY), serialized); }
        catch (_) { trackerPlayerPrefsClass.method("SetString").invoke(Il2Cpp.string(TRACKER_SAVED_IDS_PREF_KEY), serialized); }
    } catch (error) {
        trackerSavedIdsDirty = true;
        trackerSavedIdsSaveAt = Date.now() + 1500;
        console.error("[Null] saved tracker IDs could not be written:", error);
    }
}

function cleanTrackerIdValue(value: any): string {
    try {
        const text = String(value?.content ?? value ?? "").trim();
        if (!text || text === "null" || text === "undefined") return "";
        if (/AnimalCompany\.|Il2Cpp\./i.test(text)) return "";
        return text.slice(0, 40);
    } catch (_) {
        return "";
    }
}

function cleanTrackerPhotonUserId(value: any): string {
    try {
        const unwrapped = unwrapTrackerValue(value);
        const text = String(unwrapped?.content ?? unwrapped ?? "").trim();
        const lower = text.toLowerCase();
        if (!text || text.length > 128 || /[\r\n\t]/.test(text)) return "";
        if (/^(null|undefined|none|<null-il2cpp>|null-il2cpp)$/i.test(lower)) return "";
        if (/AnimalCompany\.|Il2Cpp\.|Fusion\.|System\./i.test(text)) return "";
        return text;
    } catch (_) {
        return "";
    }
}

function getTrackerEncodedId(value: any): string {
    if (value === null || value === undefined) return "";
    const looksLikeTypeName = (text: string): boolean =>
        !text || /PlayerRef|Fusion\.|System\.|Il2Cpp\.|object object|NetPlayer/i.test(text);
    const direct = cleanTrackerIdValue(value);
    if (direct && !looksLikeTypeName(direct)) return direct;

    for (const fieldName of ["RawEncoded", "_rawEncoded", "rawEncoded", "_index", "index", "Index", "PlayerId", "playerId", "_playerId"]) {
        try {
            const id = cleanTrackerIdValue(value.field(fieldName).value);
            if (id && !looksLikeTypeName(id)) return id;
        } catch (_) {}
    }
    for (const methodName of ["get_RawEncoded", "get_rawEncoded", "get_Index", "get_index", "get_PlayerId", "get_playerId", "get_Id", "get_id"]) {
        try {
            const id = cleanTrackerIdValue(value.method(methodName, 0).invoke());
            if (id && !looksLikeTypeName(id)) return id;
        } catch (_) {}
    }
    return "";
}

function getTrackerAuthoritativePlayerId(player: any): string {
    if (!isObjectAlive(player)) return "";
    for (const methodName of ["get_PlayerRef", "get_playerRef", "get_PlayerID", "get_playerID", "get_PlayerId", "get_playerId"]) {
        try {
            const id = getTrackerEncodedId(player.method(methodName, 0).invoke());
            if (id) return id;
        } catch (_) {}
    }
    for (const fieldName of ["_playerRef", "<PlayerRef>k__BackingField", "playerRef", "_playerID", "playerID", "PlayerID", "_playerId", "playerId"]) {
        try {
            const id = getTrackerEncodedId(player.field(fieldName).value);
            if (id) return id;
        } catch (_) {}
    }
    try {
        let networkObject: any = null;
        try { networkObject = player.method("get_networkObject", 0).invoke(); } catch (_) {}
        if (!isObjectAlive(networkObject)) {
            try { networkObject = player.method("get_Object", 0).invoke(); } catch (_) {}
        }
        if (isObjectAlive(networkObject)) {
            let authority: any = null;
            try { authority = networkObject.method("get_InputAuthority", 0).invoke(); } catch (_) {}
            const id = getTrackerEncodedId(authority);
            if (id) return id;
        }
    } catch (_) {}
    return "";
}

function getPlayerShortNetworkId(player: any): string {
    if (!isObjectAlive(player)) return "";
    try {
        const dict = NetPlayer.field("playerIDToNetPlayer").value;
        const enumerator = dict.method("GetEnumerator").invoke();
        while (enumerator.method("MoveNext").invoke()) {
            const pair = enumerator.method("get_Current").invoke();
            let candidate: any = null;
            let key: any = null;
            try { candidate = pair.method("get_Value").invoke(); } catch (_) {}
            try { key = pair.method("get_Key").invoke(); } catch (_) {}
            if (!isObjectAlive(candidate) || !sameIl2CppObject(candidate, player)) continue;
            const id = getTrackerEncodedId(key);
            if (id) return id;
        }
    } catch (_) {}
    return getTrackerAuthoritativePlayerId(player);
}

function isTrackerBackendUserId(value: any): boolean {
    const id = cleanTrackerIdValue(value);
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)
        || /^[0-9a-f]{32}$/i.test(id);
}

function getTrackerNetSessionPlayerUserId(player: any): string {
    if (!isObjectAlive(player)) return "";
    let playerId: any = null;
    for (const methodName of ["get_playerID", "get_PlayerID", "get_playerId", "get_PlayerId"]) {
        try {
            playerId = player.method(methodName, 0).invoke();
            if (playerId != null) break;
        } catch (_) {}
    }
    if (playerId == null) {
        for (const fieldName of ["_playerID", "playerID", "PlayerID", "_playerId", "playerId"]) {
            try {
                playerId = player.field(fieldName).value;
                if (playerId != null) break;
            } catch (_) {}
        }
    }
    if (playerId == null) return "";

    try {
        const appState = getAppState();
        const netSession = getTrackerChild(appState,
            ["get_netSession", "get_NetSession"],
            ["netSession", "_netSession", "<netSession>k__BackingField", "<NetSession>k__BackingField"]);
        const playersState = getTrackerChild(netSession,
            ["get_players", "get_Players"],
            ["players", "_players", "<players>k__BackingField", "<Players>k__BackingField"]);
        if (!isObjectAlive(playersState)) return "";
        const readUserId = (entry: any): string => {
            if (!isObjectAlive(entry)) return "";
            const userState = getTrackerChild(entry,
                ["get_userID", "get_UserID", "get_userId", "get_UserId"],
                ["userID", "_userID", "userId", "_userId", "<userID>k__BackingField", "<userId>k__BackingField"]);
            const userId = cleanTrackerIdValue(unwrapTrackerValue(userState));
            return isTrackerBackendUserId(userId) ? userId : "";
        };
        let entry: any = null;
        try { entry = playersState.method("get_Item", 1).invoke(playerId); } catch (_) {}
        if (!isObjectAlive(entry)) {
            try { entry = playersState.method("get_Item").invoke(playerId); } catch (_) {}
        }
        const directUserId = readUserId(entry);
        if (directUserId) return directUserId;

        const wantedPlayerId = getTrackerEncodedId(playerId);
        if (!wantedPlayerId) return "";
        try {
            const values = playersState.method("get_Values", 0).invoke();
            const enumerator = values.method("GetEnumerator", 0).invoke();
            while (enumerator.method("MoveNext", 0).invoke() === true) {
                const candidate = enumerator.method("get_Current", 0).invoke();
                if (!isObjectAlive(candidate)) continue;
                let candidatePlayerId: any = null;
                try { candidatePlayerId = candidate.method("get_playerID", 0).invoke(); } catch (_) {}
                if (candidatePlayerId == null) {
                    try { candidatePlayerId = candidate.method("get_PlayerID", 0).invoke(); } catch (_) {}
                }
                if (getTrackerEncodedId(candidatePlayerId) !== wantedPlayerId) continue;
                const fallbackUserId = readUserId(candidate);
                if (fallbackUserId) return fallbackUserId;
            }
        } catch (_) {}
        return "";
    } catch (_) {
        return "";
    }
}

function getTrackerNetworkRunner(): any {
    try {
        if (NetworkManager) {
            let manager: any = null;
            try { manager = NetworkManager.method("get_instance", 0).invoke(); } catch (_) {}
            try { if (!isObjectAlive(manager)) manager = NetworkManager.field("<instance>k__BackingField").value; } catch (_) {}
            if (isObjectAlive(manager)) {
                for (const methodName of ["get_currentRunner", "get_CurrentRunner", "get_runner", "get_Runner"]) {
                    try {
                        const runner = manager.method(methodName, 0).invoke();
                        if (isObjectAlive(runner)) return runner;
                    } catch (_) {}
                }
                for (const fieldName of ["_runner", "runner", "<runner>k__BackingField", "<currentRunner>k__BackingField"]) {
                    try {
                        const runner = manager.field(fieldName).value;
                        if (isObjectAlive(runner)) return runner;
                    } catch (_) {}
                }
            }
        }
    } catch (_) {}
    try {
        const runner = getNetworkRunnerInstance();
        if (isObjectAlive(runner)) return runner;
    } catch (_) {}
    return null;
}

function getTrackerLivePhotonUserId(player: any): string {
    if (!isObjectAlive(player)) return "";
    let handle = "";
    try {
        handle = String(player.handle ?? "");
        const cached = handle ? trackerPhotonIdsByHandle.get(handle) : "";
        if (cached) return cached;
    } catch (_) {}
    const remember = (value: any): string => {
        const id = cleanTrackerPhotonUserId(value);
        if (!id) return "";
        if (handle) trackerPhotonIdsByHandle.set(handle, id);
        return id;
    };
    try {
        const runner = getTrackerNetworkRunner();
        if (!isObjectAlive(runner)) return "";
        const playerRefs: any[] = [];
        const addPlayerRef = (value: any): void => {
            if (value != null) playerRefs.push(value);
        };
        for (const methodName of ["get_playerRef", "get_PlayerRef", "get_playerID", "get_PlayerID"]) {
            try { addPlayerRef(player.method(methodName, 0).invoke()); } catch (_) {}
        }
        for (const fieldName of ["_playerRef", "playerRef", "<PlayerRef>k__BackingField", "_playerID", "playerID", "PlayerID"]) {
            try { addPlayerRef(player.field(fieldName).value); } catch (_) {}
        }
        for (const playerRef of playerRefs) {
            try {
                const id = remember(runner.method("GetPlayerUserId", 1).invoke(playerRef));
                if (id) return id;
            } catch (_) {}
        }

        let cloudServices: any = null;
        for (const fieldName of ["_cloudServices", "cloudServices", "<cloudServices>k__BackingField"]) {
            try {
                cloudServices = runner.field(fieldName).value;
                if (isObjectAlive(cloudServices)) break;
            } catch (_) {}
        }
        for (const methodName of ["get_CloudServices", "get_cloudServices"]) {
            try {
                if (!isObjectAlive(cloudServices)) cloudServices = runner.method(methodName, 0).invoke();
                if (isObjectAlive(cloudServices)) break;
            } catch (_) {}
        }
        if (isObjectAlive(cloudServices)) {
            for (const actorId of playerRefs) {
                try {
                    const id = remember(cloudServices.method("GetActorUserID", 1).invoke(actorId));
                    if (id) return id;
                } catch (_) {}
            }
        }
    } catch (_) {}
    return "";
}

function getPlayerPhotonId(player: any): string {
    if (!isObjectAlive(player)) return "";
    let handle = "";
    try {
        handle = String(player.handle ?? "");
        const cached = handle ? trackerBackendIdsByHandle.get(handle) : "";
        if (cached) return cached;
    } catch (_) {}
    const remember = (value: any): string => {
        const id = cleanTrackerIdValue(value);
        if (!isTrackerBackendUserId(id)) return "";
        if (handle) trackerBackendIdsByHandle.set(handle, id);
        return id;
    };
    const stateUserId = getTrackerNetSessionPlayerUserId(player);
    if (stateUserId) return remember(stateUserId);
    const livePhotonId = getTrackerLivePhotonUserId(player);
    if (isTrackerBackendUserId(livePhotonId)) return remember(livePhotonId);
    const owners: any[] = [player];
    const addOwner = (value: any): void => {
        if (isObjectAlive(value) && !owners.some((owner) => sameIl2CppObject(owner, value))) owners.push(value);
    };
    for (const getter of ["get_playerView", "get_PlayerView", "get_playerIdentity", "get_PlayerIdentity", "get_networkPlayer", "get_NetworkPlayer"]) {
        try { addOwner(player.method(getter, 0).invoke()); } catch (_) {}
    }
    for (const fieldName of ["_playerView", "playerView", "_playerIdentity", "playerIdentity", "_networkPlayer", "networkPlayer"]) {
        try { addOwner(player.field(fieldName).value); } catch (_) {}
    }

    const userFields = [
        "_userID", "userID", "UserID", "_userId", "userId", "UserId",
        "_photonUserId", "photonUserId", "PhotonUserId", "_accountID", "accountID", "AccountID",
    ];
    const userMethods = [
        "get_userID", "get_UserID", "get_userId", "get_UserId",
        "get_photonUserId", "get_PhotonUserId", "get_accountID", "get_AccountID",
    ];
    for (const owner of owners) {
        for (const fieldName of userFields) {
            try {
                const id = cleanTrackerIdValue(owner.field(fieldName).value);
                if (isTrackerBackendUserId(id)) return remember(id);
            } catch (_) {}
        }
        for (const methodName of userMethods) {
            try {
                const id = cleanTrackerIdValue(owner.method(methodName, 0).invoke());
                if (isTrackerBackendUserId(id)) return remember(id);
            } catch (_) {}
        }
    }
    return "";
}

function getTrackerPlayerIdentityCandidates(player: any): string[] {
    return getTrackerCachedIdentityCandidates(player);
}

function findTrackedPlayerById(id: string): any {
    if (!id) return null;
    refreshTrackerUiCache(false);
    for (const player of trackerUiPlayersCache) {
        if (getTrackerCachedIdentityCandidates(player).includes(id)) return player;
    }
    return null;
}

function getTrackerUiBaseKey(player: any): string {
    if (!isObjectAlive(player)) return "";
    try {
        const handle = String(player.handle ?? "");
        if (handle) return `handle:${handle}`;
    } catch (_) {}
    const id = getPlayerPhotonId(player);
    return id ? `id:${id}` : "";
}

function getTrackerUiPlayerKey(player: any): string {
    if (!isObjectAlive(player)) return "";
    for (const entry of trackerUiPlayerKeyCache) {
        if (sameIl2CppObject(entry.player, player)) return entry.key;
    }
    const baseKey = getTrackerUiBaseKey(player);
    if (baseKey) return baseKey;
    return "";
}

function getTrackerUiRawName(player: any): string {
    if (!isObjectAlive(player)) return "";
    const fields = ["_playerName", "playerName", "PlayerName", "nickname", "NickName", "displayName", "DisplayName", "username", "Username", "_username", "userId", "_userId"];
    const methods = ["get_playerName", "get_PlayerName", "get_nickname", "get_NickName", "get_displayName", "get_DisplayName", "get_username", "get_Username", "get_userId", "get_UserId"];
    const clean = (value: any): string => {
        try {
            const text = String(value?.content ?? value ?? "").trim();
            return text && !/^(null|undefined)$/i.test(text) && !text.includes("AnimalCompany.NetPlayer") ? text : "";
        } catch (_) { return ""; }
    };
    for (const fieldName of fields) {
        try { const value = clean(player.field(fieldName).value); if (value) return value; } catch (_) {}
    }
    for (const methodName of methods) {
        try { const value = clean(player.method(methodName, 0).invoke()); if (value) return value; } catch (_) {}
    }
    return "";
}

function refreshTrackerUiCache(force = false): void {
    const now = Date.now();
    if (!force && now < trackerUiRefreshAt) return;
    trackerUiRefreshAt = now + 6000;
    const players = getAllNetPlayersList(true).filter((player) => isObjectAlive(player));
    trackerUiPlayersCache = players;
    trackerBackendIdsByHandle = new Map<string, string>();
    trackerUiNames = new Map<string, string>();
    trackerUiIds = new Map<string, string>();
    trackerUiNetworkIds = new Map<string, string>();
    trackerUiIdentityIds = new Map<string, string[]>();
    trackerPhotonIdsByHandle = new Map<string, string>();

    const nextKeyCache: Array<{ player: any; key: string }> = [];
    for (let index = 0; index < players.length; index++) {
        const player = players[index];
        getTrackerLivePhotonUserId(player);
        const baseKey = getTrackerUiBaseKey(player);
        const photonId = getPlayerPhotonId(player);
        const networkId = getTrackerAuthoritativePlayerId(player);
        const key = baseKey || (photonId ? `photon:${photonId}` : networkId ? `short:${networkId}` : "");
        if (!key) continue;
        const id = photonId;
        const identityIds = photonId ? [photonId] : [];
        nextKeyCache.push({ player, key });
        if (networkId) trackerUiNetworkIds.set(key, networkId);
        if (id) trackerUiIds.set(key, id);
        trackerUiIdentityIds.set(key, identityIds);
        const name = getTrackerUiRawName(player);
        trackerUiNames.set(key, name && !/^Player \d+$/.test(name) ? name : `Player ${index + 1}`);
    }
    trackerUiPlayerKeyCache = nextKeyCache;
}

function getTrackerUiPlayers(): any[] {
    ensureTrackerSavedIdsLoaded();
    refreshTrackerUiCache(false);
    return trackerUiPlayersCache.filter((player) => isObjectAlive(player));
}

function getTrackerUiName(player: any, fallbackIndex = 0): string {
    const key = getTrackerUiPlayerKey(player);
    return (key && trackerUiNames.get(key)) || `Player ${fallbackIndex + 1}`;
}

function getTrackerUiId(player: any): string {
    const key = getTrackerUiPlayerKey(player);
    const cached = key ? trackerUiIds.get(key) : "";
    if (cached) return cached;
    const direct = getPlayerPhotonId(player);
    if (direct && key) {
        trackerUiIds.set(key, direct);
        trackerUiIdentityIds.set(key, [direct]);
    }
    return direct;
}

function getTrackerCachedIdentityCandidates(player: any): string[] {
    if (!isObjectAlive(player)) return [];
    const key = getTrackerUiPlayerKey(player);
    const cached = key ? trackerUiIdentityIds.get(key) : undefined;
    if (cached && cached.length > 0) return cached;
    const id = getTrackerUiId(player);
    return id ? [id] : [];
}

function getTrackerCurrentLobbyCodeDirect(): string {
    try {
        const appState = getAppState();
        const netSession = getTrackerChild(appState,
            ["get_netSession", "get_NetSession"],
            ["netSession", "_netSession", "<netSession>k__BackingField", "<NetSession>k__BackingField"]);
        const roomState = getTrackerChild(netSession,
            ["get_roomCode", "get_RoomCode"],
            ["roomCode", "_roomCode", "<roomCode>k__BackingField", "<RoomCode>k__BackingField"]);
        const room = extractTrackerRoomCode(unwrapTrackerValue(roomState));
        if (isValidTrackerRoomCode(room)) return room;
    } catch (_) {}
    try {
        const appState = getAppState();
        const privateRoom = getTrackerChild(appState,
            ["get_privateRoom", "get_PrivateRoom"],
            ["privateRoom", "_privateRoom", "<privateRoom>k__BackingField", "<PrivateRoom>k__BackingField"]);
        const roomState = getTrackerChild(privateRoom,
            ["get_code", "get_Code"],
            ["code", "_code", "<code>k__BackingField", "<Code>k__BackingField"]);
        const room = extractTrackerRoomCode(unwrapTrackerValue(roomState));
        if (isValidTrackerRoomCode(room)) return room;
    } catch (_) {}
    return "";
}

function getCurrentLobbyCode(): string {
    const now = Date.now();
    if (now < trackerCurrentCodeCacheAt) return trackerCurrentCodeCache;
    const code = getTrackerCurrentLobbyCodeDirect();
    if (isValidTrackerRoomCode(code)) {
        trackerCurrentCodeCache = code;
        trackerCurrentCodeCacheAt = now + 2000;
        return code;
    }
    trackerCurrentCodeCache = "";
    trackerCurrentCodeCacheAt = now + 2000;
    return "";
}

function formatTrackerRoomCode(code: string): string {
    return code ? `In code: '${code.trim().toUpperCase()}'` : "ROOM CODE NOT PUBLISHED";
}

function isValidTrackerRoomCode(code: string): boolean {
    const cleanCode = code.trim();
    return /^[a-z0-9_-]{2,24}$/i.test(cleanCode) && !/^(active|player|unknown|current|lobby|room|session|info|sessioninfo|roominfo|lobbyinfo|private|public|code|manager|networkmanager|roommanager|sessionmanager|network|server|client|state|value|default|none)$/i.test(cleanCode);
}

function setSavedTrackerRoom(saved: SavedPlayerIdentity, code: string, status = "FOUND"): boolean {
    const cleanCode = code.trim();
    if (!isValidTrackerRoomCode(cleanCode)) return false;
    const key = `session:${cleanCode}`;
    const label = formatTrackerRoomCode(cleanCode);
    const changed = saved.lastRoomCode !== cleanCode || saved.lastRoom !== label || saved.roomStatus !== status;
    saved.lastRoomCode = cleanCode;
    saved.lastRoomKey = key;
    saved.lastKnownRoomCode = cleanCode;
    saved.lastKnownRoomKey = key;
    saved.lastRoom = label;
    saved.roomStatus = status;
    saved.lastCheckedAt = Date.now();
    if (changed) scheduleTrackerSavedIdsSave();
    return changed;
}

function clearSavedTrackerLiveRoom(saved: SavedPlayerIdentity, status = "NO_PRESENCE"): boolean {
    let changed = saved.lastRoomCode !== "" || saved.lastRoom !== "" || saved.lastRoomKey !== "" || saved.roomStatus !== status;
    if (saved.lastRoomCode && isValidTrackerRoomCode(saved.lastRoomCode)) {
        saved.lastKnownRoomCode = saved.lastRoomCode;
        saved.lastKnownRoomKey = `session:${saved.lastRoomCode}`;
    }
    saved.lastRoomCode = "";
    saved.lastRoomKey = "";
    saved.lastRoom = "";
    saved.roomStatus = status;
    saved.lastCheckedAt = Date.now();
    if (changed) scheduleTrackerSavedIdsSave();
    return changed;
}

function scrubSavedTrackerRoom(saved: SavedPlayerIdentity): boolean {
    let changed = false;
    if (saved.lastRoomCode && !isValidTrackerRoomCode(saved.lastRoomCode)) {
        saved.lastRoomCode = "";
        saved.lastRoomKey = "";
        changed = true;
    }
    if (saved.lastKnownRoomCode && !isValidTrackerRoomCode(saved.lastKnownRoomCode)) {
        saved.lastKnownRoomCode = "";
        saved.lastKnownRoomKey = "";
        changed = true;
    }
    if (saved.lastRoom) {
        const savedLabelCode = saved.lastRoom.match(/(?:in|last\s+seen\s+in)\s+code\s*:\s*['"]?([a-z0-9_-]{2,24})/i)?.[1] ?? "";
        if ((savedLabelCode && !isValidTrackerRoomCode(savedLabelCode)) || /(?:^|code\s*[:']?\s*)info$/i.test(saved.lastRoom.trim())) {
            saved.lastRoom = "";
            changed = true;
        }
    }
    return changed;
}

function extractTrackerRoomCode(value: any, ignoredText = "", depth = 0): string {
    const ignored = ignoredText.trim().toLowerCase();
    const cleanCode = (raw: any): string => {
        let scalar: any = "";
        if (typeof raw === "string" || typeof raw === "number") scalar = raw;
        else {
            try { if (typeof raw?.content === "string") scalar = raw.content; } catch (_) {}
        }
        const text = String(scalar ?? "").trim();
        if (!text || text === "null" || text === "undefined") return "";
        if (ignored && text.toLowerCase() === ignored) return "";
        const inCode = text.match(/in\s+code\s+['"]?([a-z0-9_-]{2,24})['"]?/i);
        if (inCode && isValidTrackerRoomCode(inCode[1])) return inCode[1];
        const labeled = text.match(/(?:room|lobby|session|code)\s*[:=#-]?\s*['"]?([a-z0-9_-]{2,24})['"]?/i);
        if (labeled && isValidTrackerRoomCode(labeled[1])) return labeled[1];
        if (isValidTrackerRoomCode(text)) return text;
        return "";
    };

    const direct = cleanCode(value);
    if (direct) return direct;
    if (!isObjectAlive(value)) return "";

    for (const name of ["get_roomCode", "get_privateRoomCode", "get_currentRoomCode", "get_lastKnownRoomCode", "get_currentSessionCode", "get_RoomCode", "get_PrivateRoomCode", "get_CurrentRoomCode", "get_LastKnownRoomCode", "get_LobbyCode", "get_SessionCode", "get_joinCode", "get_JoinCode", "get_roomName", "get_RoomName", "get_sessionId", "get_SessionId", "get_sessionID", "get_SessionID", "get_gameSessionId", "get_GameSessionId", "get_netSessionId", "get_NetSessionId", "get_gameCode", "get_GameCode", "get_enteredCode", "get_EnteredCode", "get_location", "get_Location", "get_privateRoom", "get_PrivateRoom", "get_room", "get_Room", "get_session", "get_Session", "get_presence", "get_Presence", "get_status", "get_Status", "get_vrPresence", "get_VrPresence", "get_VRPresence", "get_richPresence", "get_RichPresence", "get_metaPresence", "get_MetaPresence", "get_steamPresence", "get_SteamPresence", "get_privateRoomSettings", "get_PrivateRoomSettings", "get_joinData", "get_JoinData", "get_roomSettings", "get_RoomSettings", "get_meta", "get_Meta", "get_info", "get_Info", "get_roomInfo", "get_RoomInfo", "get_lobbyInfo", "get_LobbyInfo", "get_currentLobby", "get_CurrentLobby", "get_currentSession", "get_CurrentSession", "get_code", "get_Code"]) {
        try {
            const result = value.method(name, 0).invoke();
            const unwrapped = unwrapTrackerValue(result);
            const code = cleanCode(unwrapped ?? result);
            if (code) return code;
            if (depth < 3 && isObjectAlive(unwrapped)) {
                const nestedCode = extractTrackerRoomCode(unwrapped, ignoredText, depth + 1);
                if (nestedCode) return nestedCode;
            }
        } catch (_) {}
    }
    for (const field of ["RoomCode", "roomCode", "room_code", "privateRoomCode", "currentRoomCode", "lastKnownRoomCode", "currentSessionCode", "LobbyCode", "lobbyCode", "lobby_code", "SessionCode", "sessionCode", "sessionId", "SessionId", "sessionID", "SessionID", "gameSessionId", "GameSessionId", "netSessionId", "NetSessionId", "gameCode", "GameCode", "enteredCode", "EnteredCode", "roomName", "RoomName", "room_name", "session_id", "privateRoom", "PrivateRoom", "room", "Room", "session", "Session", "presence", "Presence", "status", "Status", "vrPresence", "VrPresence", "VRPresence", "richPresence", "RichPresence", "metaPresence", "MetaPresence", "steamPresence", "SteamPresence", "privateRoomSettings", "PrivateRoomSettings", "joinData", "JoinData", "roomSettings", "RoomSettings", "meta", "Meta", "info", "Info", "roomInfo", "RoomInfo", "lobbyInfo", "LobbyInfo", "currentLobby", "CurrentLobby", "currentSession", "CurrentSession", "joinCode", "_joinCode", "join_code", "room_id", "lobby_id", "Code", "code", "<roomCode>k__BackingField", "<sessionCode>k__BackingField", "<sessionId>k__BackingField", "<gameSessionId>k__BackingField", "<joinCode>k__BackingField", "<code>k__BackingField"]) {
        try {
            const result = value.field(field).value;
            const unwrapped = unwrapTrackerValue(result);
            const code = cleanCode(unwrapped ?? result);
            if (code) return code;
            if (depth < 3 && isObjectAlive(unwrapped)) {
                const nestedCode = extractTrackerRoomCode(unwrapped, ignoredText, depth + 1);
                if (nestedCode) return nestedCode;
            }
        } catch (_) {}
    }
    try {
        for (const field of value.class?.fields ?? []) {
            const fieldName = String(field.name ?? "");
            if (!/(?:^|[<_])(room|privateRoom|currentRoom|lobby|session|join)?code(?:>|$|_)/i.test(fieldName)) continue;
            try {
                const result = field.bind(value).value;
                const unwrapped = unwrapTrackerValue(result);
                const code = cleanCode(unwrapped ?? result);
                if (code) return code;
                if (depth < 3 && isObjectAlive(unwrapped)) {
                    const nestedCode = extractTrackerRoomCode(unwrapped, ignoredText, depth + 1);
                    if (nestedCode) return nestedCode;
                }
            } catch (_) {}
        }
    } catch (_) {}
    return "";
}

function unwrapTrackerValue(value: any): any {
    if (value == null || !isObjectAlive(value)) return value;
    for (const getter of ["get_Value", "get_value", "GetValue"]) {
        try { return value.method(getter, 0).invoke(); } catch (_) {}
    }
    for (const field of ["_value", "value", "<Value>k__BackingField", "<value>k__BackingField"]) {
        try { return value.field(field).value; } catch (_) {}
    }
    return value;
}

function getTrackerFriendPresenceDictionary(): any {
    try {
        const appState = getAppState();
        const user = getTrackerChild(appState,
            ["get_user", "get_User"],
            ["user", "_user", "<user>k__BackingField", "<User>k__BackingField"]);
        const friends = getTrackerChild(user,
            ["get_friends", "get_Friends"],
            ["friends", "_friends", "<friends>k__BackingField", "<Friends>k__BackingField"]);
        return getTrackerChild(friends,
            ["get_presences", "get_Presences"],
            ["presences", "_presences", "<presences>k__BackingField", "<Presences>k__BackingField"]);
    } catch (_) {
        return null;
    }
}

function getTrackerPresenceDictionaryValue(presences: any, id: string): any {
    if (!isObjectAlive(presences) || !id) return null;
    const key = Il2Cpp.string(id);
    let value: any = null;
    for (const methodName of ["get_Item", "SpatialSys.ObservableState.IStateDictionary<TKey>.get_Item"]) {
        try {
            value = presences.method(methodName, 1).invoke(key);
            if (isObjectAlive(value)) return value;
        } catch (_) {}
    }
    try {
        if (presences.method("ContainsKey", 1).invoke(key) === true) {
            value = presences.method("GetOrAddValue", 1).invoke(key);
            if (isObjectAlive(value)) return value;
        }
    } catch (_) {}
    return null;
}

function getTrackerFriendPresenceEntry(id: string): any {
    if (!isTrackerBackendUserId(id)) return null;
    const presences = getTrackerFriendPresenceDictionary();
    if (!isObjectAlive(presences)) return null;
    for (const candidateId of Array.from(new Set([id, id.toLowerCase(), id.toUpperCase()]))) {
        const value = getTrackerPresenceDictionaryValue(presences, candidateId);
        if (isObjectAlive(value)) return value;
    }
    const wanted = id.toLowerCase();
    try {
        const keys = presences.method("get_Keys", 0).invoke();
        const enumerator = keys.method("GetEnumerator", 0).invoke();
        while (enumerator.method("MoveNext", 0).invoke() === true) {
            const rawKey = cleanTrackerIdValue(enumerator.method("get_Current", 0).invoke());
            if (!rawKey || rawKey.toLowerCase() !== wanted) continue;
            const value = getTrackerPresenceDictionaryValue(presences, rawKey);
            if (isObjectAlive(value)) return value;
        }
    } catch (_) {}
    return null;
}

function readTrackerFriendPresenceRoomCode(presence: any): string {
    if (!isObjectAlive(presence)) return "";
    const isExplicitlyFalse = (methodName: string): boolean => {
        try {
            const value = unwrapTrackerValue(presence.method(methodName, 0).invoke());
            return value === false || String(value).trim().toLowerCase() === "false";
        } catch (_) {
            return false;
        }
    };
    if (isExplicitlyFalse("get_isValid") || isExplicitlyFalse("get_isInRoom")) return "";
    const roomState = getTrackerChild(presence,
        ["get_roomCode", "get_RoomCode", "get_privateRoomCode", "get_PrivateRoomCode"],
        ["roomCode", "_roomCode", "RoomCode", "privateRoomCode", "_privateRoomCode", "<roomCode>k__BackingField", "<RoomCode>k__BackingField"]);
    const room = extractTrackerRoomCode(unwrapTrackerValue(roomState));
    if (isValidTrackerRoomCode(room)) return room;
    for (const methodName of ["get_Status", "get_status", "get_PresenceStatus", "get_presenceStatus"]) {
        try {
            const statusRoom = extractTrackerPresenceStatusRoom(presence.method(methodName, 0).invoke());
            if (isValidTrackerRoomCode(statusRoom)) return statusRoom;
        } catch (_) {}
    }
    for (const fieldName of ["Status", "status", "_status", "presenceStatus", "_presenceStatus", "<status>k__BackingField"]) {
        try {
            const statusRoom = extractTrackerPresenceStatusRoom(presence.field(fieldName).value);
            if (isValidTrackerRoomCode(statusRoom)) return statusRoom;
        } catch (_) {}
    }
    const fallback = extractTrackerRoomCode(presence);
    return isValidTrackerRoomCode(fallback) ? fallback : "";
}

function getTrackerDirectPresenceRoomCode(id: string): string {
    const entry = getTrackerFriendPresenceEntry(id);
    return readTrackerFriendPresenceRoomCode(entry);
}

function getTrackerFriendsSocket(force = false): any {
    const now = Date.now();
    if (!force && now < trackerFriendsSocketCacheAt) return isObjectAlive(trackerFriendsSocketCache) ? trackerFriendsSocketCache : null;
    trackerFriendsSocketCacheAt = now + 60000;
    trackerFriendsSocketCache = null;

    try {
        const appState = getAppState();
        const user = getTrackerChild(appState,
            ["get_user", "get_User"],
            ["user", "_user", "<user>k__BackingField", "<User>k__BackingField"]);
        const friends = getTrackerChild(user,
            ["get_friends", "get_Friends"],
            ["friends", "_friends", "<friends>k__BackingField", "<Friends>k__BackingField"]);
        const socket = getTrackerChild(friends,
            ["get_socket", "get_Socket"],
            ["socket", "_socket", "<socket>k__BackingField", "<Socket>k__BackingField"]);
        if (isObjectAlive(socket)) {
            trackerFriendsSocketCache = socket;
            return socket;
        }
    } catch (_) {}

    try {
        if (!trackerFriendsManagerClass) trackerFriendsManagerClass = AssemblyCSharp.class("AnimalCompany.FriendsManager");
        let manager: any = null;
        for (const methodName of ["get_instance", "get_Instance"]) {
            try {
                manager = trackerFriendsManagerClass.method(methodName, 0).invoke();
                if (isObjectAlive(manager)) break;
            } catch (_) {}
        }
        if (!isObjectAlive(manager)) {
            try { manager = ObjectClass.method("FindObjectOfType", 0).inflate(trackerFriendsManagerClass).invoke(); } catch (_) {}
        }
        const socket = getTrackerChild(manager,
            ["get_socket", "get_Socket"],
            ["socket", "_socket", "<socket>k__BackingField", "<Socket>k__BackingField"]);
        if (isObjectAlive(socket)) {
            trackerFriendsSocketCache = socket;
            return socket;
        }
    } catch (_) {}
    return null;
}

function trackerPhotonSideObjectKey(value: any): string {
    try { return String(value?.handle ?? value ?? ""); } catch (_) { return ""; }
}

function invokeTrackerPhotonSideMethod(target: any, methodName: string, parameterCount = 0, args: any[] = []): any {
    if (!isObjectAlive(target)) throw new Error(`${methodName} target unavailable`);
    try { return target.method(methodName, parameterCount).invoke(...args); } catch (_) {}
    let klass: any = null;
    try { klass = target.class; } catch (_) {}
    for (let depth = 0; klass && depth < 10; depth++) {
        try { return klass.method(methodName, parameterCount).invoke(target, ...args); } catch (_) {}
        try { klass = klass.parent; } catch (_) { klass = null; }
    }
    throw new Error(`${methodName}/${parameterCount} unavailable`);
}

function trackerPhotonSideNumber(value: any): number {
    try {
        const direct = Number(value);
        if (Number.isFinite(direct)) return direct;
    } catch (_) {}
    try {
        const stored = Number(value?.value);
        if (Number.isFinite(stored)) return stored;
    } catch (_) {}
    try {
        const primitive = Number(unwrapTrackerValue(value));
        if (Number.isFinite(primitive)) return primitive;
    } catch (_) {}
    return -1;
}

function normalizeTrackerPhotonSideRoom(value: any): string {
    const raw = trackerPlainString(unwrapTrackerValue(value));
    if (!raw) return "";
    const room = extractTrackerRoomCode(raw);
    return isValidTrackerRoomCode(room) ? room : "";
}

function getTrackerPhotonSideRuntime(): any {
    try {
        const runner = getTrackerNetworkRunner();
        if (!isObjectAlive(runner)) return null;
        let cloudServices: any = null;
        for (const fieldName of ["_cloudServices", "cloudServices", "<cloudServices>k__BackingField"]) {
            try {
                cloudServices = runner.field(fieldName).value;
                if (isObjectAlive(cloudServices)) break;
            } catch (_) {}
        }
        if (!isObjectAlive(cloudServices)) return null;
        let communicator: any = null;
        try { communicator = cloudServices.field("_communicator").value; } catch (_) {}
        try { if (!isObjectAlive(communicator)) communicator = invokeTrackerPhotonSideMethod(cloudServices, "get_Communicator"); } catch (_) {}
        if (!isObjectAlive(communicator)) return null;
        const activeClient = invokeTrackerPhotonSideMethod(communicator, "get_Client");
        if (!isObjectAlive(activeClient)) return null;

        let config: any = null;
        try { config = activeClient.field("Config").value; } catch (_) {}
        if (!isObjectAlive(config)) {
            try {
                const settingsClass = images["PhotonFusionNetworkingRealtime"].class("Fusion.Photon.Realtime.PhotonAppSettings");
                const globalSettings = settingsClass.method("get_Global", 0).invoke();
                config = globalSettings.field("AppSettings").value;
            } catch (_) {}
        }
        if (!isObjectAlive(config)) return null;

        let auth: any = null;
        try { auth = invokeTrackerPhotonSideMethod(runner, "get_AuthenticationValues"); } catch (_) {}
        try { if (!isObjectAlive(auth)) auth = invokeTrackerPhotonSideMethod(activeClient, "get_AuthValues"); } catch (_) {}
        if (!isObjectAlive(auth)) return null;

        let region = "";
        let cluster = "";
        let version = "";
        let appId = "";
        try {
            const session = invokeTrackerPhotonSideMethod(runner, "get_SessionInfo");
            region = cleanTrackerPhotonUserId(invokeTrackerPhotonSideMethod(session, "get_Region"));
        } catch (_) {}
        try { if (!region) region = cleanTrackerPhotonUserId(invokeTrackerPhotonSideMethod(activeClient, "get_CloudRegion")); } catch (_) {}
        try { cluster = cleanTrackerPhotonUserId(invokeTrackerPhotonSideMethod(activeClient, "get_CurrentCluster")); } catch (_) {}
        try { version = cleanTrackerPhotonUserId(invokeTrackerPhotonSideMethod(activeClient, "get_AppVersion")); } catch (_) {}
        try { appId = cleanTrackerPhotonUserId(invokeTrackerPhotonSideMethod(activeClient, "get_AppId")); } catch (_) {}
        const fixedRegion = region && cluster && region.toLowerCase().indexOf(`/${cluster.toLowerCase()}`) < 0
            ? `${region}/${cluster}`
            : region;
        return { config, auth, region: fixedRegion, version, appId, signature: `${appId}|${version}|${fixedRegion}` };
    } catch (_) {
        return null;
    }
}

function shutdownTrackerPhotonSideClient(): void {
    const communicator = trackerPhotonSideCommunicator;
    const client = trackerPhotonSideClient;
    trackerPhotonSideCommunicator = null;
    trackerPhotonSideClient = null;
    trackerPhotonSideFindOptions = null;
    trackerPhotonSideSignature = "";
    trackerPhotonSideConnectStartedAt = 0;
    trackerPhotonSideLastState = -1;
    try { if (isObjectAlive(client)) invokeTrackerPhotonSideMethod(client, "Disconnect"); } catch (_) {}
    try { if (isObjectAlive(communicator)) invokeTrackerPhotonSideMethod(communicator, "Dispose"); } catch (_) {}
}

function applyTrackerPhotonSideFriendList(friendList: any): void {
    if (!isObjectAlive(friendList) || !trackerPhotonSideRequestSavedId) return;
    const requested = new Set(trackerPhotonSideRequestedIds.map((id) => id.toLowerCase()));
    if (requested.size <= 0) return;
    let room = "";
    try {
        const count = Math.max(0, trackerPhotonSideNumber(invokeTrackerPhotonSideMethod(friendList, "get_Count")));
        for (let index = 0; index < count; index++) {
            const friend = invokeTrackerPhotonSideMethod(friendList, "get_Item", 1, [index]);
            if (!isObjectAlive(friend)) continue;
            const userId = cleanTrackerPhotonUserId(invokeTrackerPhotonSideMethod(friend, "get_UserId"));
            if (!userId || !requested.has(userId.toLowerCase())) continue;
            let online = false;
            let inRoom = false;
            try { online = invokeTrackerPhotonSideMethod(friend, "get_IsOnline") === true; } catch (_) {}
            try { inRoom = invokeTrackerPhotonSideMethod(friend, "get_IsInRoom") === true; } catch (_) {}
            if (!online || !inRoom) continue;
            try { room = normalizeTrackerPhotonSideRoom(invokeTrackerPhotonSideMethod(friend, "get_Room")); } catch (_) {}
            if (room) break;
        }
    } catch (_) {}
    if (!room) return;
    const saved = savedPlayerIds.get(trackerPhotonSideRequestSavedId);
    if (!saved) return;
    const now = Date.now();
    for (const lookupId of [saved.id, ...(saved.presenceIds ?? [])]) {
        const stableId = cleanTrackerIdValue(lookupId);
        if (stableId) trackerRemoteRoomCache.set(stableId, { code: room, checkedAt: now });
    }
    if (setSavedTrackerRoom(saved, room, "REMOTE")) {
        trackerRemoteUiDirty = true;
        scheduleTrackerSavedIdsSave();
    }
    clearTrackerPhotonSideLookup(saved.id, false);
}

function installTrackerPhotonSideFriendHook(): boolean {
    if (trackerPhotonSideCallbackListener) return true;
    try {
        const callbacks = images["PhotonFusionNetworkingRealtime"].class("Fusion.Photon.Realtime.MatchMakingCallbacksContainer");
        const callback = callbacks.method("OnFriendListUpdate", 1);
        trackerPhotonSideCallbackListener = Interceptor.attach(callback.virtualAddress, {
            onEnter(args: any[]) {
                try {
                    if (!isObjectAlive(trackerPhotonSideClient) || args[0].isNull() || args[1].isNull()) return;
                    const ManagedObject: any = (Il2Cpp as any).Object;
                    const container = new ManagedObject(args[0]);
                    const client = container.field("client").value;
                    if (trackerPhotonSideObjectKey(client) !== trackerPhotonSideObjectKey(trackerPhotonSideClient)) return;
                    applyTrackerPhotonSideFriendList(new ManagedObject(args[1]));
                } catch (_) {}
            },
        });
        return true;
    } catch (_) {
        trackerPhotonSideCallbackListener = null;
        return false;
    }
}

function startTrackerPhotonSideClient(runtime: any): boolean {
    const now = Date.now();
    if (!runtime || now - trackerPhotonSideLastConnectAt < 4000) return false;
    trackerPhotonSideLastConnectAt = now;
    try {
        if (!installTrackerPhotonSideFriendHook()) return false;
        const configCopy = invokeTrackerPhotonSideMethod(runtime.config, "GetCopy");
        if (!isObjectAlive(configCopy)) throw new Error("could not clone Fusion settings");
        try { if (runtime.region) configCopy.field("FixedRegion").value = Il2Cpp.string(runtime.region); } catch (_) {}
        try { if (runtime.version) configCopy.field("AppVersion").value = Il2Cpp.string(runtime.version); } catch (_) {}
        try { if (runtime.appId) configCopy.field("AppIdFusion").value = Il2Cpp.string(runtime.appId); } catch (_) {}

        const authClass = images["PhotonFusionNetworkingRealtime"].class("Fusion.Photon.Realtime.AuthenticationValues");
        let authCopy = authClass.alloc();
        authCopy.method(".ctor", 0).invoke();
        const copiedAuth = invokeTrackerPhotonSideMethod(runtime.auth, "CopyTo", 1, [authCopy]);
        if (isObjectAlive(copiedAuth)) authCopy = copiedAuth;

        const communicatorClass = images["PhotonFusionNetworking"].class("Fusion.CloudCommunicator");
        const communicator = communicatorClass.alloc();
        communicator.method(".ctor", 1).invoke(configCopy);
        const client = invokeTrackerPhotonSideMethod(communicator, "get_Client");
        if (!isObjectAlive(client)) throw new Error("side Fusion client unavailable");
        trackerPhotonSideCommunicator = communicator;
        trackerPhotonSideClient = client;
        trackerPhotonSideSignature = runtime.signature;
        trackerPhotonSideConnectStartedAt = now;
        trackerPhotonSideLastState = -1;
        invokeTrackerPhotonSideMethod(client, "set_AuthValues", 1, [authCopy]);
        if (invokeTrackerPhotonSideMethod(client, "ConnectUsingSettings", 1, [configCopy]) !== true) {
            throw new Error("ConnectUsingSettings returned false");
        }
        return true;
    } catch (_) {
        shutdownTrackerPhotonSideClient();
        return false;
    }
}

function requestTrackerPhotonSideLookup(saved: SavedPlayerIdentity, force = false): void {
    if (!saved?.id) return;
    const ids: string[] = [];
    const seen = new Set<string>();
    const add = (value: any): void => {
        const id = cleanTrackerPhotonUserId(value);
        if (!id || seen.has(id.toLowerCase())) return;
        seen.add(id.toLowerCase());
        ids.push(id);
    };
    add(saved.photonId);
    const onlinePlayer = findTrackedPlayerById(saved.id);
    if (isObjectAlive(onlinePlayer)) {
        const livePhotonId = getTrackerLivePhotonUserId(onlinePlayer);
        if (livePhotonId && saved.photonId !== livePhotonId) {
            saved.photonId = livePhotonId;
            scheduleTrackerSavedIdsSave();
        }
        add(livePhotonId);
    }
    add(saved.id);
    for (const alias of saved.presenceIds ?? []) add(alias);
    if (ids.length <= 0) return;
    trackerPhotonSideRequestSavedId = saved.id;
    trackerPhotonSideRequestedIds = ids.slice(0, 4);
    trackerPhotonSideForceLookup = trackerPhotonSideForceLookup || force;
}

function clearTrackerPhotonSideLookup(savedId = "", stopClient = true): void {
    if (savedId && trackerPhotonSideRequestSavedId && trackerPhotonSideRequestSavedId !== savedId) return;
    trackerPhotonSideRequestSavedId = "";
    trackerPhotonSideRequestedIds = [];
    trackerPhotonSideForceLookup = false;
    if (stopClient) shutdownTrackerPhotonSideClient();
}

function updateTrackerPhotonSideLookup(): void {
    const now = Date.now();
    const shouldTrack = !!pendingTrackerJoinTargetId || page === "playerTrackerDetails";
    if (!shouldTrack || !trackerPhotonSideRequestSavedId) {
        if (isObjectAlive(trackerPhotonSideClient) && now - trackerPhotonSideLastServiceAt > 1200) shutdownTrackerPhotonSideClient();
        return;
    }
    const saved = savedPlayerIds.get(trackerPhotonSideRequestSavedId);
    if (!saved) {
        trackerPhotonSideRequestSavedId = "";
        trackerPhotonSideRequestedIds = [];
        shutdownTrackerPhotonSideClient();
        return;
    }
    if (/^(VISIBLE|REMOTE)$/i.test(saved.roomStatus ?? "") && isValidTrackerRoomCode(saved.lastRoomCode ?? "")) {
        clearTrackerPhotonSideLookup(saved.id);
        return;
    }
    const runtime = getTrackerPhotonSideRuntime();
    if (!runtime) return;
    if (isObjectAlive(trackerPhotonSideClient) && trackerPhotonSideSignature !== runtime.signature) shutdownTrackerPhotonSideClient();
    if (!isObjectAlive(trackerPhotonSideClient)) {
        startTrackerPhotonSideClient(runtime);
        return;
    }
    if (now - trackerPhotonSideLastServiceAt >= 100) {
        trackerPhotonSideLastServiceAt = now;
        try {
            if (isObjectAlive(trackerPhotonSideCommunicator)) invokeTrackerPhotonSideMethod(trackerPhotonSideCommunicator, "Service");
            else invokeTrackerPhotonSideMethod(trackerPhotonSideClient, "Service");
        } catch (_) {}
    }

    let state = -1;
    let server = -1;
    let ready = false;
    try { state = trackerPhotonSideNumber(invokeTrackerPhotonSideMethod(trackerPhotonSideClient, "get_State")); } catch (_) {}
    try { server = trackerPhotonSideNumber(invokeTrackerPhotonSideMethod(trackerPhotonSideClient, "get_Server")); } catch (_) {}
    try { ready = invokeTrackerPhotonSideMethod(trackerPhotonSideClient, "get_IsConnectedAndReady") === true; } catch (_) {}
    trackerPhotonSideLastState = state;
    if (!ready || server !== 0 || (state !== 15 && state !== 4 && state !== 2)) {
        if (trackerPhotonSideConnectStartedAt > 0 && now - trackerPhotonSideConnectStartedAt > 15000) shutdownTrackerPhotonSideClient();
        return;
    }
    const interval = trackerPhotonSideForceLookup ? 1200 : 4500;
    if (trackerPhotonSideLastLookupAt > 0 && now - trackerPhotonSideLastLookupAt < interval) return;
    try {
        if (invokeTrackerPhotonSideMethod(trackerPhotonSideClient, "get_IsFetchingFriendList") === true) return;
    } catch (_) {}
    try {
        const strings = Il2Cpp.corlib.class("System.String");
        const ids = Il2Cpp.array(strings, trackerPhotonSideRequestedIds.map((id) => Il2Cpp.string(id)));
        if (!isObjectAlive(trackerPhotonSideFindOptions)) {
            const optionsClass = images["PhotonFusionNetworkingRealtime"].class("Fusion.Photon.Realtime.FindFriendsOptions");
            trackerPhotonSideFindOptions = optionsClass.alloc();
            trackerPhotonSideFindOptions.method(".ctor", 0).invoke();
            try { trackerPhotonSideFindOptions.field("CreatedOnGs").value = false; } catch (_) {}
            try { trackerPhotonSideFindOptions.field("Visible").value = false; } catch (_) {}
            try { trackerPhotonSideFindOptions.field("Open").value = false; } catch (_) {}
        }
        if (invokeTrackerPhotonSideMethod(trackerPhotonSideClient, "OpFindFriends", 2, [ids, trackerPhotonSideFindOptions]) === true) {
            trackerPhotonSideLastLookupAt = now;
            trackerPhotonSideForceLookup = false;
        }
    } catch (_) {}
}

function extractTrackerPresenceStatusRoom(value: any): string {
    const raw = trackerPlainString(unwrapTrackerValue(value));
    if (!raw) return "";
    try {
        let parsed: any = JSON.parse(raw);
        if (typeof parsed === "string") parsed = JSON.parse(parsed);
        const room = cleanTrackerIdValue(parsed?.roomCode ?? parsed?.RoomCode ?? parsed?.room_code ?? "");
        if (isValidTrackerRoomCode(room)) return room;
    } catch (_) {}
    try {
        const match = raw.match(/["']?(?:roomCode|RoomCode|room_code)["']?\s*[:=]\s*["']?([A-Za-z0-9_-]{2,24})/);
        if (match && isValidTrackerRoomCode(match[1])) return match[1];
    } catch (_) {}
    const direct = extractTrackerRoomCode(raw);
    return isValidTrackerRoomCode(direct) ? direct : "";
}

function readTrackerPresenceTaskRoom(presences: any, wantedId: string): string {
    if (!isObjectAlive(presences) || !wantedId) return "";
    const wanted = wantedId.toLowerCase();
    const readPresence = (source: any): string => {
        let presence = source;
        let pairKey = "";
        try { pairKey = cleanTrackerIdValue(source.method("get_Key", 0).invoke()); } catch (_) {}
        try {
            const value = source.method("get_Value", 0).invoke();
            if (isObjectAlive(value)) presence = value;
        } catch (_) {}
        if (!isObjectAlive(presence)) return "";
        let userId = "";
        for (const methodName of ["get_UserId", "get_UserID", "get_userId", "get_userID"]) {
            try {
                userId = cleanTrackerIdValue(unwrapTrackerValue(presence.method(methodName, 0).invoke()));
                if (userId) break;
            } catch (_) {}
        }
        if ((!userId && pairKey.toLowerCase() !== wanted) || (userId && userId.toLowerCase() !== wanted)) return "";
        for (const methodName of ["get_Status", "get_status", "get_RoomCode", "get_roomCode", "get_PresenceStatus", "get_presenceStatus"]) {
            try {
                const room = extractTrackerPresenceStatusRoom(presence.method(methodName, 0).invoke());
                if (room) return room;
            } catch (_) {}
        }
        return readTrackerFriendPresenceRoomCode(presence);
    };
    try {
        const count = Math.min(32, Math.max(0, Number(presences.method("get_Count", 0).invoke())));
        for (let index = 0; index < count; index++) {
            const room = readPresence(presences.method("get_Item", 1).invoke(index));
            if (room) return room;
        }
        return "";
    } catch (_) {}
    try {
        const enumerator = presences.method("GetEnumerator", 0).invoke();
        for (let index = 0; index < 32 && enumerator.method("MoveNext", 0).invoke() === true; index++) {
            const room = readPresence(enumerator.method("get_Current", 0).invoke());
            if (room) return room;
        }
    } catch (_) {}
    return "";
}

function executeTrackerPresenceCommand(command: any): any {
    if (!isObjectAlive(command)) return null;
    try {
        return AssemblyCSharp.class("AnimalCompany.App")
            .method("ExecuteCommand", 2)
            .invoke(command, true);
    } catch (_) {
        return null;
    }
}

function setTrackerNativeWatchTarget(targetId: string): void {
    if (!isTrackerBackendUserId(targetId)) return;
    try {
        const actionClass = AssemblyCSharp.class("AnimalCompany.SetPlayerWatchSelectedTargetUserIDAction");
        const action = actionClass.alloc();
        action.method(".ctor", 1).invoke(Il2Cpp.string(targetId));
        executeBaseAction(action);
    } catch (_) {}
}

function clearTrackerPresenceCommand(): void {
    trackerPresenceCommand = null;
    trackerPresenceCommandTargetId = "";
    trackerPresenceCommandSavedId = "";
    trackerPresenceCommandStartedAt = 0;
    trackerPresenceCommandPollAt = 0;
}

function startTrackerRawPresenceTask(saved: SavedPlayerIdentity, targetId: string, now = Date.now()): boolean {
    try {
        const socket = getTrackerFriendsSocket(false);
        if (!isObjectAlive(socket)) return false;
        try {
            if (unwrapTrackerValue(socket.method("get_IsConnected", 0).invoke()) !== true) return false;
        } catch (_) {}
        const strings = Il2Cpp.corlib.class("System.String");
        const users = Il2Cpp.array(strings, [Il2Cpp.string(targetId)]);
        const noUsernames = Il2Cpp.array(strings, []);
        const task = socket.method("FollowUsersAsync", 2).invoke(users, noUsernames);
        if (!isObjectAlive(task)) return false;
        trackerPresenceTask = task;
        trackerPresenceTaskTargetId = targetId;
        trackerPresenceTaskSavedId = saved.id;
        trackerPresenceTaskStartedAt = now;
        trackerPresenceTaskPollAt = now;
        trackerPresenceRequestAt.set(targetId, now);
        if (clearSavedTrackerLiveRoom(saved, "CHECKING")) trackerRemoteUiDirty = true;
        return true;
    } catch (_) {
        return false;
    }
}

function startTrackerNativePresenceCommand(saved: SavedPlayerIdentity, targetId: string, now = Date.now()): boolean {
    try {
        const socket = getTrackerFriendsSocket(false);
        if (!isObjectAlive(socket)) return false;
        try {
            if (unwrapTrackerValue(socket.method("get_IsConnected", 0).invoke()) !== true) return false;
        } catch (_) {}
        const friendCommands = AssemblyCSharp.class("AnimalCompany.FriendCommands");
        const strings = Il2Cpp.corlib.class("System.String");
        const users = Il2Cpp.array(strings, [Il2Cpp.string(targetId)]);
        const command = friendCommands.method("FollowFriends", 2).invoke(socket, users);
        const handle = executeTrackerPresenceCommand(command);
        if (!isObjectAlive(handle)) return false;
        trackerPresenceCommand = handle;
        trackerPresenceCommandTargetId = targetId;
        trackerPresenceCommandSavedId = saved.id;
        trackerPresenceCommandStartedAt = now;
        trackerPresenceCommandPollAt = now;
        trackerPresenceRequestAt.set(targetId, now);
        if (clearSavedTrackerLiveRoom(saved, "CHECKING")) trackerRemoteUiDirty = true;
        return true;
    } catch (_) {
        return false;
    }
}

function applyTrackerPresenceSnapshot(presences: any): void {
    if (!isObjectAlive(presences)) return;
    try {
        const actionClass = AssemblyCSharp.class("AnimalCompany.UpdateFriendPresencesAction");
        const action = actionClass.alloc();
        action.method(".ctor", 1).invoke(presences);
        executeBaseAction(action);
    } catch (_) {}
}

function clearTrackerPresenceTask(): void {
    trackerPresenceTask = null;
    trackerPresenceTaskTargetId = "";
    trackerPresenceTaskSavedId = "";
    trackerPresenceTaskStartedAt = 0;
}

function requestTrackerPresenceForSaved(saved: SavedPlayerIdentity, force = false): boolean {
    if (!saved?.id) return false;
    const now = Date.now();
    const publishedRoom = getTrackerRemoteRoomCodeForSaved(saved, false);
    saved.lastCheckedAt = now;
    if (publishedRoom) {
        trackerRemoteRoomCache.set(saved.id, { code: publishedRoom, checkedAt: now });
        if (setSavedTrackerRoom(saved, publishedRoom, "REMOTE")) trackerRemoteUiDirty = true;
        return true;
    }
    if (clearSavedTrackerLiveRoom(saved, "FRIEND_PRESENCE_UNAVAILABLE")) trackerRemoteUiDirty = true;
    return false;
}

function updateTrackerPresenceTask(): void {
    if (!trackerPresenceTask) return;
    const now = Date.now();
    if (now < trackerPresenceTaskPollAt) return;
    trackerPresenceTaskPollAt = now + 250;
    const task = trackerPresenceTask;
    const targetId = trackerPresenceTaskTargetId;
    const savedId = trackerPresenceTaskSavedId;
    if (trackerPresenceTaskStartedAt > 0 && now - trackerPresenceTaskStartedAt > 8000) {
        clearTrackerPresenceTask();
        return;
    }
    let completed = false;
    try { completed = task.method("get_IsCompleted", 0).invoke() === true; } catch (_) {}
    if (!completed) return;
    clearTrackerPresenceTask();

    const saved = savedPlayerIds.get(savedId);
    if (!saved) return;
    let room = "";
    try {
        if (task.method("get_IsCanceled", 0).invoke() === true) return;
    } catch (_) {}
    try {
        if (task.method("get_IsFaulted", 0).invoke() === true) return;
    } catch (_) {}
    try {
        const result = task.method("get_Result", 0).invoke();
        let presences: any = null;
        for (const methodName of ["get_Presences", "get_PresencesField", "get_Joins"]) {
            try {
                presences = result.method(methodName, 0).invoke();
                if (isObjectAlive(presences)) break;
            } catch (_) {}
        }
        room = readTrackerPresenceTaskRoom(presences, targetId);
        applyTrackerPresenceSnapshot(presences);
    } catch (_) {}
    if (!room) room = getTrackerRemoteRoomCodeForSaved(saved, true);
    saved.lastCheckedAt = now;
    let changed = false;
    if (room) {
        trackerRemoteRoomCache.set(targetId, { code: room, checkedAt: now });
        changed = setSavedTrackerRoom(saved, room, "REMOTE");
        clearTrackerPhotonSideLookup(saved.id);
    } else {
        changed = clearSavedTrackerLiveRoom(saved, "NO_PRESENCE");
    }
    if (changed) {
        trackerRemoteUiDirty = true;
        scheduleTrackerSavedIdsSave();
    }
}

function updateTrackerPresenceCommand(): void {
    if (!trackerPresenceCommand) return;
    const now = Date.now();
    if (now < trackerPresenceCommandPollAt) return;
    trackerPresenceCommandPollAt = now + 250;
    const handle = trackerPresenceCommand;
    const targetId = trackerPresenceCommandTargetId;
    const savedId = trackerPresenceCommandSavedId;
    if (trackerPresenceCommandStartedAt > 0 && now - trackerPresenceCommandStartedAt > 8000) {
        try { handle.method("Cancel", 0).invoke(); } catch (_) {}
        clearTrackerPresenceCommand();
        const saved = savedPlayerIds.get(savedId);
        if (saved) startTrackerRawPresenceTask(saved, targetId, now);
        return;
    }

    let finalized = false;
    let command: any = null;
    let cancelled = false;
    let aborted = false;
    let done = false;
    try { finalized = unwrapTrackerValue(handle.method("get_hasFinalized", 0).invoke()) === true; } catch (_) {}
    try { command = handle.method("get_command", 0).invoke(); } catch (_) {}
    if (isObjectAlive(command)) {
        try { cancelled = unwrapTrackerValue(command.method("get_isCancelled", 0).invoke()) === true; } catch (_) {}
        try { aborted = unwrapTrackerValue(command.method("get_isAborted", 0).invoke()) === true; } catch (_) {}
        try { done = unwrapTrackerValue(command.method("get_isDone", 0).invoke()) === true; } catch (_) {}
    }
    if (!finalized && !cancelled && !aborted && !done) return;

    clearTrackerPresenceCommand();
    const saved = savedPlayerIds.get(savedId);
    if (!saved) return;
    const room = getTrackerRemoteRoomCodeForSaved(saved, true);
    if (isValidTrackerRoomCode(room)) {
        trackerRemoteRoomCache.set(targetId, { code: room, checkedAt: now });
        if (setSavedTrackerRoom(saved, room, "REMOTE")) {
            trackerRemoteUiDirty = true;
            scheduleTrackerSavedIdsSave();
        }
        clearTrackerPhotonSideLookup(saved.id);
        return;
    }
    startTrackerRawPresenceTask(saved, targetId, now);
}

function getTrackerChild(owner: any, methods: string[], fields: string[]): any {
    if (!isObjectAlive(owner)) return null;
    for (const methodName of methods) {
        try {
            const child = owner.method(methodName, 0).invoke();
            if (isObjectAlive(child)) return child;
        } catch (_) {}
    }
    for (const fieldName of fields) {
        try {
            const child = owner.field(fieldName).value;
            if (isObjectAlive(child)) return child;
        } catch (_) {}
    }
    return null;
}

function trackerRuntimeOwners(): any[] {
    const owners: any[] = [];
    const add = (owner: any): void => {
        if (isObjectAlive(owner) && !owners.some((candidate) => sameIl2CppObject(candidate, owner))) owners.push(owner);
    };
    try { add(NetworkManager?.method("get_instance").invoke()); } catch (_) {}
    try { add(AssemblyCSharp.class("AnimalCompany.NetSession").field("_instance").value); } catch (_) {}
    add(getAppState());
    try { add(NetPlayer.method("get_localPlayer").invoke()); } catch (_) {}
    add(getNetworkRunnerInstance());
    const now = Date.now();
    if (now >= trackerPresenceOwnersCacheAt) {
        trackerPresenceOwnersCacheAt = now + 30000;
        trackerPresenceOwnersCache = [];
        for (const className of [
            "AnimalCompany.PlayerPresenceManager",
            "AnimalCompany.PlayerPresence",
            "AnimalCompany.PlayerPresenceState",
            "AnimalCompany.PlayerState",
            "AnimalCompany.NetPlayerState",
            "AnimalCompany.PlayerRoomState",
            "AnimalCompany.PresenceManager",
            "AnimalCompany.PresenceState",
            "AnimalCompany.FriendPresenceManager",
            "AnimalCompany.UserPresenceManager",
            "AnimalCompany.UserPresenceState",
            "AnimalCompany.LobbyManager",
            "AnimalCompany.RoomManager",
            "AnimalCompany.NetSession",
        ]) {
            try {
                const klass = AssemblyCSharp.class(className);
                const instances = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke();
                for (let index = 0; index < getManagedSequenceLength(instances); index++) {
                    const instance = getManagedSequenceItem(instances, index);
                    if (isObjectAlive(instance) && !trackerPresenceOwnersCache.some((candidate) => sameIl2CppObject(candidate, instance))) {
                        trackerPresenceOwnersCache.push(instance);
                    }
                }
            } catch (_) {}
        }
        let scannedTypes = 0;
        for (const klass of getIl2CppImageClasses(AssemblyCSharp)) {
            if (scannedTypes >= 32) break;
            const className = `${String(klass?.namespace ?? "")}.${String(klass?.name ?? "")}`;
            if (!/network|session|lobby|room|presence|playerstate|userstate|playerinfo|social/i.test(className)) continue;
            scannedTypes++;
            try {
                const instances = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke();
                for (let index = 0; index < getManagedSequenceLength(instances); index++) {
                    const instance = getManagedSequenceItem(instances, index);
                    if (isObjectAlive(instance) && !trackerPresenceOwnersCache.some((candidate) => sameIl2CppObject(candidate, instance))) {
                        trackerPresenceOwnersCache.push(instance);
                    }
                }
            } catch (_) {}
        }
    }
    for (const owner of trackerPresenceOwnersCache) add(owner);
    return owners;
}

function getTrackerIdentityFromValue(value: any, depth = 0): string {
    const direct = getTrackerEncodedId(value);
    if (direct && !isObjectAlive(value)) return direct;
    if (!isObjectAlive(value)) return "";
    for (const fieldName of ["userID", "_userID", "userId", "_userId", "UserID", "UserId", "playerID", "_playerID", "playerId", "_playerId", "photonId", "_photonId", "actorId", "_actorId", "netId", "_netId", "playerRef", "_playerRef", "id", "_id", "ID", "Id", "user_id", "player_id"]) {
        try {
            const id = getTrackerEncodedId(value.field(fieldName).value);
            if (id) return id;
        } catch (_) {}
    }
    for (const methodName of ["get_userID", "get_UserID", "get_userId", "get_UserId", "get_playerID", "get_PlayerID", "get_playerId", "get_PlayerId", "get_photonId", "get_PhotonId", "get_actorId", "get_ActorId", "get_netId", "get_NetId", "get_playerRef", "get_PlayerRef", "get_id", "get_Id", "get_ID", "get_user_id", "get_player_id"]) {
        try {
            const id = getTrackerEncodedId(value.method(methodName, 0).invoke());
            if (id) return id;
        } catch (_) {}
    }
    if (depth < 2) {
        for (const methodName of ["get_user", "get_User", "get_friend", "get_Friend", "get_profile", "get_Profile", "get_metadata", "get_Metadata", "get_userMetadata", "get_UserMetadata", "get_account", "get_Account"]) {
            try {
                const id = getTrackerIdentityFromValue(value.method(methodName, 0).invoke(), depth + 1);
                if (id) return id;
            } catch (_) {}
        }
        for (const fieldName of ["user", "_user", "friend", "_friend", "profile", "_profile", "metadata", "_metadata", "userMetadata", "_userMetadata", "account", "_account"]) {
            try {
                const id = getTrackerIdentityFromValue(value.field(fieldName).value, depth + 1);
                if (id) return id;
            } catch (_) {}
        }
    }
    return "";
}

function getTrackerCollectionEntry(collection: any, id: string, allowEnumeration = true): any {
    if (!isObjectAlive(collection) || !id) return null;
    const candidates = ["get_Item", "GetItem", "GetPresence", "GetUserPresence", "GetFriendPresence", "GetFriendPresenceByUserID", "GetFriendPresenceByUserId", "get_friendPresenceByUserID", "get_friendPresenceByUserId", "FindFriendPresence", "FindByUserID", "FindByUserId", "GetByUserID", "GetByUserId"];
    let cacheKey = "";
    try { cacheKey = `${String(collection.class?.namespace ?? "")}.${String(collection.class?.name ?? "")}`; } catch (_) {}
    let methods = cacheKey ? trackerCollectionLookupMethodCache.get(cacheKey) : undefined;
    if (!methods) {
        methods = [];
        for (const methodName of candidates) {
            try { collection.method(methodName, 1); methods.push(methodName); } catch (_) {}
        }
        if (cacheKey) trackerCollectionLookupMethodCache.set(cacheKey, methods);
    }
    for (const methodName of methods) {
        try {
            const method = collection.method(methodName, 1);
            const parameterType = String(method.parameters?.[0]?.type?.name ?? "").toLowerCase();
            const numeric = /int16|int32|int64|uint16|uint32|uint64|byte|single|double/.test(parameterType);
            if (numeric && !/^-?\d+(?:\.\d+)?$/.test(id)) continue;
            const argument = numeric
                ? (/single|double/.test(parameterType) ? Number(id) : Number(id))
                : Il2Cpp.string(id);
            const result = method.invoke(argument);
            if (isObjectAlive(result)) return result;
        } catch (_) {}
    }
    if (!allowEnumeration) return null;
    try {
        const enumerator = collection.method("GetEnumerator").invoke();
        while (enumerator.method("MoveNext").invoke()) {
            const pair = enumerator.method("get_Current").invoke();
            let key: any = null;
            let value: any = null;
            try { key = pair.method("get_Key").invoke(); } catch (_) {}
            try { value = pair.method("get_Value").invoke(); } catch (_) {}
            if (getTrackerEncodedId(key) === id || getTrackerIdentityFromValue(value) === id) return value;
        }
    } catch (_) {}
    let found: any = null;
    try {
        forEachManagedCollectionValue(collection, (value) => {
            if (!found && getTrackerIdentityFromValue(value) === id) found = value;
        });
    } catch (_) {}
    return found;
}

function getTrackerStateChildren(owner: any): any[] {
    if (!isObjectAlive(owner)) return [];
    const children: any[] = [];
    const add = (child: any): void => {
        if (isObjectAlive(child) && !children.some((candidate) => sameIl2CppObject(candidate, child))) children.push(child);
    };
    const methods = [
        "get_user", "get_User", "get_friends", "get_Friends", "get_friendState", "get_FriendState",
        "get_friendPresences", "get_FriendPresences", "get_friendPresencesByUserID", "get_FriendPresencesByUserID",
        "get_presences", "get_Presences", "get_presence", "get_Presence", "get_userPresence", "get_UserPresence",
        "get_playerPresence", "get_PlayerPresence", "get_presenceByPlayerId", "get_PresenceByPlayerId",
        "get_richPresence", "get_RichPresence", "get_metaPresence", "get_MetaPresence", "get_netSession", "get_NetSession",
        "get_netSessionState", "get_NetSessionState", "get_netSessionProperties", "get_NetSessionProperties",
        "get_privateRoom", "get_PrivateRoom", "get_privateRoomState", "get_PrivateRoomState", "get_targetRoom", "get_TargetRoom",
        "get_lastSession", "get_LastSession", "get_lastSessionState", "get_LastSessionState", "get_session", "get_Session",
        "get_sessions", "get_Sessions", "get_lobbies", "get_Lobbies", "get_playerStates", "get_PlayerStates",
        "get_userStates", "get_UserStates", "get_playersById", "get_PlayersById", "get_allPlayers", "get_AllPlayers",
        "get_playerList", "get_PlayerList", "get_remotePlayers", "get_RemotePlayers", "get_roomMap", "get_RoomMap",
        "get_roomCodesByPlayerId", "get_RoomCodesByPlayerId", "get_roomCodeByPlayerId", "get_RoomCodeByPlayerId",
        "get_roomByPlayerId", "get_RoomByPlayerId", "get_playerRoomMap", "get_PlayerRoomMap",
    ];
    const fields = [
        "user", "_user", "friends", "_friends", "friendState", "_friendState", "friendPresences", "_friendPresences",
        "friendPresencesByUserID", "_friendPresencesByUserID", "presences", "_presences", "presence", "_presence",
        "userPresence", "_userPresence", "playerPresence", "_playerPresence", "presenceByPlayerId", "_presenceByPlayerId",
        "richPresence", "_richPresence", "metaPresence", "_metaPresence", "netSession", "_netSession",
        "netSessionState", "_netSessionState", "netSessionProperties", "_netSessionProperties", "privateRoom", "_privateRoom",
        "privateRoomState", "_privateRoomState", "targetRoom", "_targetRoom", "lastSession", "_lastSession",
        "lastSessionState", "_lastSessionState", "session", "_session", "sessions", "_sessions", "lobbies", "_lobbies",
        "playerStates", "_playerStates", "userStates", "_userStates", "playersById", "_playersById", "allPlayers", "_allPlayers",
        "playerList", "_playerList", "remotePlayers", "_remotePlayers", "roomMap", "_roomMap",
        "roomCodesByPlayerId", "_roomCodesByPlayerId", "roomCodeByPlayerId", "_roomCodeByPlayerId",
        "roomByPlayerId", "_roomByPlayerId", "playerRoomMap", "_playerRoomMap",
    ];
    for (const methodName of methods) {
        try { add(owner.method(methodName, 0).invoke()); } catch (_) {}
    }
    for (const fieldName of fields) {
        try { add(owner.field(fieldName).value); } catch (_) {}
    }
    try {
        for (const field of owner.class?.fields ?? []) {
            const fieldName = String(field.name ?? "");
            if (!/player|user|presence|room|lobby|session|state|friend|social/i.test(fieldName)) continue;
            try { add(field.bind(owner).value); } catch (_) {}
        }
    } catch (_) {}
    return children;
}

function getTrackerStateRoomCode(id: string): string {
    if (!id) return "";
    const queue: Array<{ owner: any; depth: number }> = trackerRuntimeOwners().map((owner) => ({ owner, depth: 0 }));
    const seen: any[] = [];
    while (queue.length > 0) {
        const current = queue.shift()!;
        const owner = current.owner;
        if (!isObjectAlive(owner) || seen.some((candidate) => sameIl2CppObject(candidate, owner))) continue;
        seen.push(owner);

        if (getTrackerIdentityFromValue(owner) === id) {
            const ownerCode = extractTrackerRoomCode(owner, id);
            if (isValidTrackerRoomCode(ownerCode)) return ownerCode;
        }

        const entry = getTrackerCollectionEntry(owner, id);
        if (isObjectAlive(entry)) {
            if (getTrackerIdentityFromValue(entry) === id) {
                const entryCode = extractTrackerRoomCode(entry, id);
                if (isValidTrackerRoomCode(entryCode)) return entryCode;
            }
            const directCode = extractTrackerRoomCode(entry, id);
            if (isValidTrackerRoomCode(directCode)) return directCode;
            for (const child of getTrackerStateChildren(entry)) {
                const childCode = extractTrackerRoomCode(child, id);
                if (isValidTrackerRoomCode(childCode)) return childCode;
            }
        }

        if (current.depth >= 2) continue;
        for (const child of getTrackerStateChildren(owner)) queue.push({ owner: child, depth: current.depth + 1 });
    }
    return "";
}

function getTrackerFastOwners(): any[] {
    const owners: any[] = [];
    const add = (owner: any): void => {
        if (isObjectAlive(owner) && !owners.some((candidate) => sameIl2CppObject(candidate, owner))) owners.push(owner);
    };
    try { add(NetworkManager?.method("get_instance").invoke()); } catch (_) {}
    try { add(AssemblyCSharp.class("AnimalCompany.NetSession").field("_instance").value); } catch (_) {}
    try { add(getAppState()); } catch (_) {}
    try { add(getNetworkRunnerInstance()); } catch (_) {}
    return owners;
}

function getTrackerRemotePresenceOwners(): any[] {
    const now = Date.now();
    let addedOwner = false;
    const add = (candidate: any): void => {
        if (isObjectAlive(candidate) && !trackerRemotePresenceOwnersCache.some((existing) => sameIl2CppObject(existing, candidate))) {
            trackerRemotePresenceOwnersCache.push(candidate);
            addedOwner = true;
        }
    };
    trackerRemotePresenceOwnersCache = trackerRemotePresenceOwnersCache.filter((owner) => isObjectAlive(owner));

    if (now >= trackerRemotePresenceDiscoveryAt) {
        trackerRemotePresenceDiscoveryAt = now + 2500;
        const className = TRACKER_REMOTE_PRESENCE_DISCOVERY_CLASSES[trackerRemotePresenceDiscoveryIndex];
        trackerRemotePresenceDiscoveryIndex = (trackerRemotePresenceDiscoveryIndex + 1) % TRACKER_REMOTE_PRESENCE_DISCOVERY_CLASSES.length;
        try {
            const klass = AssemblyCSharp.class(className);
            for (const methodName of ["get_instance", "get_Instance"]) {
                try { add(klass.method(methodName, 0).invoke()); } catch (_) {}
            }
            for (const fieldName of ["_instance", "instance", "Instance", "_state", "state", "State"]) {
                try { add(klass.field(fieldName).value); } catch (_) {}
            }
            try {
                const instances = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke();
                for (let index = 0; index < Math.min(4, getManagedSequenceLength(instances)); index++) add(getManagedSequenceItem(instances, index));
            } catch (_) {}
        } catch (_) {}
    }
    if (addedOwner) trackerRemotePresenceSourcesCacheAt = 0;
    return trackerRemotePresenceOwnersCache;
}

function getTrackerFastChildren(owner: any): any[] {
    if (!isObjectAlive(owner)) return [];
    const children: any[] = [];
    const add = (child: any): void => {
        if (isObjectAlive(child) && !children.some((candidate) => sameIl2CppObject(candidate, child))) children.push(child);
    };
    const groups: Array<[string[], string[]]> = [
        [["get_SessionInfo", "get_sessionInfo", "get_CurrentRoom", "get_currentRoom", "get_CurrentSession", "get_currentSession"], ["sessionInfo", "_sessionInfo", "<SessionInfo>k__BackingField", "currentRoom", "_currentRoom", "currentSession", "_currentSession"]],
        [["get_state", "get_State", "get_friendsState", "get_FriendsState", "get_friendState", "get_FriendState"], ["state", "_state", "<State>k__BackingField", "friendsState", "_friendsState", "friendState", "_friendState"]],
        [["get_friends", "get_Friends", "get_friendList", "get_FriendList"], ["friends", "_friends", "friendList", "_friendList"]],
        [["get_presence", "get_Presence", "get_playerPresence", "get_PlayerPresence"], ["presence", "_presence", "playerPresence", "_playerPresence"]],
        [["get_presences", "get_Presences", "get_playerPresences", "get_PlayerPresences"], ["presences", "_presences", "playerPresences", "_playerPresences"]],
        [["get_friendPresence", "get_FriendPresence", "get_userPresence", "get_UserPresence", "get_vrPresence", "get_VrPresence", "get_VRPresence"], ["friendPresence", "_friendPresence", "userPresence", "_userPresence", "vrPresence", "_vrPresence"]],
        [["get_friendPresences", "get_FriendPresences", "get_friendPresencesByUserID", "get_FriendPresencesByUserID", "get_userPresences", "get_UserPresences"], ["friendPresences", "_friendPresences", "friendPresencesByUserID", "_friendPresencesByUserID", "userPresences", "_userPresences"]],
        [["get_richPresence", "get_RichPresence", "get_metaPresence", "get_MetaPresence", "get_steamPresence", "get_SteamPresence", "get_status", "get_Status"], ["richPresence", "_richPresence", "metaPresence", "_metaPresence", "steamPresence", "_steamPresence", "status", "_status"]],
        [["get_roomMap", "get_RoomMap", "get_roomCodesByPlayerId", "get_RoomCodesByPlayerId"], ["roomMap", "_roomMap", "roomCodesByPlayerId", "_roomCodesByPlayerId"]],
        [["get_privateRoom", "get_PrivateRoom", "get_privateRoomSettings", "get_PrivateRoomSettings", "get_netSession", "get_NetSession"], ["privateRoom", "_privateRoom", "privateRoomSettings", "_privateRoomSettings", "netSession", "_netSession"]],
    ];
    for (const [methods, fields] of groups) add(getTrackerChild(owner, methods, fields));
    return children;
}

function getTrackerFastPresenceSources(force = false): any[] {
    const now = Date.now();
    if (!force && now < trackerRemotePresenceSourcesCacheAt) {
        return trackerRemotePresenceSourcesCache.filter((source) => isObjectAlive(source));
    }
    trackerRemotePresenceSourcesCacheAt = now + 15000;
    const sources: any[] = [];
    const add = (value: any): void => {
        if (isObjectAlive(value) && !sources.some((candidate) => sameIl2CppObject(candidate, value))) sources.push(value);
    };
    const queue: Array<{ value: any; depth: number }> = [];
    for (const owner of [...getTrackerFastOwners(), ...getTrackerRemotePresenceOwners()]) queue.push({ value: owner, depth: 0 });
    while (queue.length > 0 && sources.length < 32) {
        const current = queue.shift()!;
        if (!isObjectAlive(current.value) || sources.some((candidate) => sameIl2CppObject(candidate, current.value))) continue;
        add(current.value);
        if (current.depth >= 2) continue;
        for (const child of getTrackerFastChildren(current.value)) {
            if (isObjectAlive(child)) queue.push({ value: child, depth: current.depth + 1 });
        }
    }
    trackerRemotePresenceSourcesCache = sources;
    return sources;
}

function getTrackerSourceClassName(source: any): string {
    try { return String(source.class?.name ?? "").toLowerCase(); } catch (_) { return ""; }
}

function getTrackerFastRoomCode(id: string): string {
    if (!id) return "";
    getTrackerRemotePresenceOwners();
    const sources = getTrackerFastPresenceSources(false);
    for (const source of sources) {
        const className = getTrackerSourceClassName(source);
        if (/(friend|presence|player|user|profile|metadata)/i.test(className) && getTrackerIdentityFromValue(source) === id) {
            const direct = extractTrackerRoomCode(source, id);
            if (isValidTrackerRoomCode(direct)) return direct;
        }
        if (!/(friend|presence|dictionary|map|collection|state|manager|view|list)/i.test(className)) continue;
        const entry = getTrackerCollectionEntry(source, id, false);
        if (entry != null) {
            const direct = extractTrackerRoomCode(entry, id);
            if (isValidTrackerRoomCode(direct)) return direct;
        }
    }
    return "";
}

function trackerCurrentRoomOwners(): any[] {
    const owners: any[] = [];
    const add = (owner: any): void => {
        if (isObjectAlive(owner) && !owners.some((candidate) => sameIl2CppObject(candidate, owner))) owners.push(owner);
    };
    for (const owner of trackerRuntimeOwners()) add(owner);

    for (let index = 0; index < owners.length && index < 32; index++) {
        const owner = owners[index];
        add(getTrackerChild(owner,
            ["get_netSession", "get_NetSession"],
            ["netSession", "_netSession", "<netSession>k__BackingField", "<NetSession>k__BackingField"]));
        add(getTrackerChild(owner,
            ["get_privateRoom", "get_PrivateRoom"],
            ["privateRoom", "_privateRoom", "<privateRoom>k__BackingField", "<PrivateRoom>k__BackingField"]));
        add(getTrackerChild(owner,
            ["get_vrPresence", "get_VrPresence", "get_VRPresence"],
            ["vrPresence", "_vrPresence", "<vrPresence>k__BackingField", "<VRPresence>k__BackingField"]));
        add(getTrackerChild(owner,
            ["get_currentRoom", "get_CurrentRoom", "get_targetRoom", "get_TargetRoom"],
            ["currentRoom", "_currentRoom", "targetRoom", "_targetRoom", "<currentRoom>k__BackingField", "<targetRoom>k__BackingField"]));
        add(getTrackerChild(owner,
            ["get_room", "get_Room", "get_presence", "get_Presence"],
            ["room", "_room", "presence", "_presence", "<room>k__BackingField", "<presence>k__BackingField"]));
    }
    return owners;
}

function refreshSavedPlayerRooms(force = false): void {
    ensureTrackerSavedIdsLoaded();
    if (savedPlayerIds.size <= 0) return;
    const now = Date.now();
    if (!force && page !== "playerTrackerSaved" && page !== "playerTrackerDetails") return;
    if (!force && now < playerTrackerRoomRefreshAt) return;
    playerTrackerRoomRefreshAt = now + (force ? 500 : page === "playerTrackerDetails" ? 900 : 4000);

    let changed = false;
    const visibleIds = new Set<string>();
    const currentCode = getCurrentLobbyCode();
    for (const saved of savedPlayerIds.values()) {
        changed = scrubSavedTrackerRoom(saved) || changed;
    }
    for (const player of getTrackerUiPlayers()) {
        const id = getTrackerUiId(player);
        if (!id) continue;
        visibleIds.add(id);
        const identityIds = getTrackerPlayerIdentityCandidates(player);
        for (const identityId of identityIds) visibleIds.add(identityId);
        let saved = savedPlayerIds.get(id);
        if (!saved) {
            let legacySaved: SavedPlayerIdentity | undefined;
            let legacyId = "";
            for (const alias of identityIds) {
                if (alias === id) continue;
                const candidate = savedPlayerIds.get(alias);
                if (candidate) {
                    legacySaved = candidate;
                    legacyId = alias;
                    break;
                }
            }
            if (legacySaved) {
                savedPlayerIds.delete(legacyId);
                legacySaved.id = id;
                savedPlayerIds.set(id, legacySaved);
                if (selectedTrackerPlayerId === legacyId) selectedTrackerPlayerId = id;
                saved = legacySaved;
                changed = true;
            }
        }
        if (!saved) continue;
        const aliases = identityIds.filter((identityId) => identityId !== id);
        const mergedAliases = Array.from(new Set([...(saved.presenceIds ?? []), ...aliases]));
        if (mergedAliases.length !== (saved.presenceIds ?? []).length || mergedAliases.some((value, index) => value !== saved.presenceIds?.[index])) {
            saved.presenceIds = mergedAliases;
            changed = true;
        }
        const name = getTrackerUiName(player);
        if (name && saved.name !== name) {
            saved.name = name;
            changed = true;
        }
        saved.lastSeenAt = now;
        if (currentCode) changed = setSavedTrackerRoom(saved, currentCode, "VISIBLE") || changed;
    }

    const selectedSaved = savedPlayerIds.get(selectedTrackerPlayerId);
    if (selectedSaved && !visibleIds.has(selectedSaved.id)) {
        const code = getTrackerRemoteRoomCodeForSaved(selectedSaved, false);
        selectedSaved.lastCheckedAt = now;
        if (isValidTrackerRoomCode(code)) {
            changed = setSavedTrackerRoom(selectedSaved, code, "REMOTE") || changed;
        } else {
            requestTrackerPresenceForSaved(selectedSaved, false);
        }
    }

    if (changed && isObjectAlive(menu) && (page === "playerTrackerSaved" || page === "playerTrackerDetails")) {
        if (Date.now() - lastMenuRebuildAt >= 250) rebuildMenu();
        else pendingMenuRebuildAt = Math.max(pendingMenuRebuildAt, lastMenuRebuildAt + 250);
    }
    if (changed) scheduleTrackerSavedIdsSave();
}

function getTrackerJoinRoomCode(id: string): string {
    ensureTrackerSavedIdsLoaded();
    const saved = savedPlayerIds.get(id);
    const savedCode = /^(VISIBLE|REMOTE)$/i.test(saved?.roomStatus ?? "") ? (saved?.lastRoomCode || "") : "";
    if (!isValidTrackerRoomCode(savedCode)) return "";
    if (saved?.roomStatus === "REMOTE") {
        const liveSharedCode = getTrackerRemoteRoomCodeForSaved(saved, false);
        if (!liveSharedCode || liveSharedCode.toLowerCase() !== savedCode.toLowerCase()) return "";
    }
    const currentCode = getCurrentLobbyCode();
    return savedCode !== currentCode ? savedCode : "";
}

function getTrackerPresenceCandidates(): any[] {
    if (cachedTrackerPresenceCandidates) return cachedTrackerPresenceCandidates;
    const candidates: any[] = [];
    const seen = new Set<string>();
    const addCandidate = (owner: any, method: any, score: number): void => {
        let key = "";
        try { key = String(method.virtualAddress); } catch (_) {}
        if (key && seen.has(key)) return;
        if (key) seen.add(key);
        candidates.push({ owner, method, score });
    };
    const considerOwner = (owner: any, staticOnly = false): void => {
        const klass = owner?.class ?? owner;
        for (const method of klass?.methods ?? []) {
            try {
                if (method.isGeneric || method.parameterCount < 1 || method.parameterCount > 2) continue;
                if (staticOnly && !method.isStatic) continue;
                const name = String(method.name);
                if (/join|connect|enter|start|leave|disconnect|send|request|set|add|remove|spawn|kick|ban|teleport|rpc|update|create/i.test(name)) continue;
                if (!/room|lobby|session|presence|player|user|lookup|find|resolve|query/i.test(name)) continue;
                const parameters = method.parameters ?? [];
                let idParameter = false;
                let supported = true;
                for (const parameter of parameters) {
                    const typeName = String(parameter.type?.name ?? "").toLowerCase();
                    if (/system\.string|string/.test(typeName)) idParameter = true;
                    else if (/boolean|bool/.test(typeName)) continue;
                    else if (/int16|int32|int64|uint16|uint32|uint64|byte|single|double/.test(typeName) || parameter.type?.class?.isEnum) {
                        const parameterName = String(parameter.name ?? "").toLowerCase();
                        if (/id|player|user|actor|photon|room/.test(parameterName) || /player|user|presence|room|lobby|session/i.test(name)) idParameter = true;
                    }
                    else { supported = false; break; }
                }
                if (!supported || !idParameter) continue;
                const returnName = String(method.returnType?.name ?? "");
                if (/void/i.test(returnName)) continue;
                let score = 30;
                if (/player|user/i.test(name)) score += 80;
                if (/room|lobby|session/i.test(name)) score += 60;
                if (/presence|lookup|find|resolve|query/i.test(name)) score += 40;
                if (method.isStatic) score += 10;
                addCandidate(owner, method, score);
            } catch (_) {}
        }
    };

    for (const owner of trackerRuntimeOwners()) considerOwner(owner);
    for (const klass of getIl2CppImageClasses(AssemblyCSharp)) {
        const className = `${String(klass?.namespace ?? "")}.${String(klass?.name ?? "")}`;
        if (!/network|session|lobby|room|presence|player|user|social|backend/i.test(className)) continue;
        considerOwner(klass, true);
    }
    for (const candidate of candidates) {
        const ownerName = String(candidate.owner.class?.name ?? "").toLowerCase();
        if (ownerName.indexOf("devmenuteleportview") >= 0) candidate.score += 500;
    }
    candidates.sort((left, right) => right.score - left.score);
    cachedTrackerPresenceCandidates = candidates.slice(0, 24);
    console.log(`[Null] tracker presence methods: ${cachedTrackerPresenceCandidates.map((entry) => `${entry.method.class?.name ?? entry.owner?.name}.${entry.method.name}`).join(", ") || "none"}`);
    return cachedTrackerPresenceCandidates;
}

function getTrackerRemoteRoomCode(id: string, deepScan = false): string {
    if (!id) return "";
    const cached = trackerRemoteRoomCache.get(id);
    if (cached && Date.now() - cached.checkedAt < 750) return cached.code;
    const room = getTrackerDirectPresenceRoomCode(id);
    trackerRemoteRoomCache.set(id, { code: room, checkedAt: Date.now() });
    return room;
}

function getTrackerRemoteRoomCodeForSaved(saved: SavedPlayerIdentity, deepScan = false): string {
    if (!saved?.id) return "";
    const lookupIds = [saved.id, ...(saved.presenceIds ?? [])];
    const seen = new Set<string>();
    for (const lookupId of lookupIds) {
        const cleanId = cleanTrackerIdValue(lookupId);
        if (!cleanId || seen.has(cleanId)) continue;
        seen.add(cleanId);
        const code = getTrackerRemoteRoomCode(cleanId, deepScan);
        if (isValidTrackerRoomCode(code)) return code;
    }
    return "";
}

function scheduleTrackerRemoteLookup(id: string, delayMs = 180, force = false): void {
    const stableId = cleanTrackerIdValue(id);
    if (!isTrackerBackendUserId(stableId)) return;
    pendingTrackerRemoteLookupId = stableId;
    pendingTrackerRemoteLookupAt = Date.now() + Math.max(0, delayMs);
    pendingTrackerRemoteLookupForce = pendingTrackerRemoteLookupForce || force;
}

function runPendingTrackerRemoteLookup(): void {
    if (!pendingTrackerRemoteLookupId || Date.now() < pendingTrackerRemoteLookupAt) return;
    const id = pendingTrackerRemoteLookupId;
    const force = pendingTrackerRemoteLookupForce;
    pendingTrackerRemoteLookupId = "";
    pendingTrackerRemoteLookupAt = 0;
    pendingTrackerRemoteLookupForce = false;

    const saved = savedPlayerIds.get(id);
    if (!saved) return;
    try {
        const code = getTrackerRemoteRoomCodeForSaved(saved, false);
        if (isValidTrackerRoomCode(code)) {
            if (setSavedTrackerRoom(saved, code, "REMOTE")) trackerRemoteUiDirty = true;
            return;
        }
        requestTrackerPresenceForSaved(saved, force);
    } catch (error) {
        console.error(`[Null] tracker lookup failed for ${id}:`, error);
    }
}

function setTrackerReactiveString(target: any, code: string): boolean {
    if (!isObjectAlive(target)) return false;
    const value = Il2Cpp.string(code);
    for (const setter of ["set_Value", "set_value", "SetValue", "Set"]) {
        try { target.method(setter, 1).invoke(value); return true; } catch (_) {}
    }
    for (const field of ["_value", "value", "<Value>k__BackingField", "<value>k__BackingField"]) {
        try { target.field(field).value = value; return true; } catch (_) {}
    }
    return false;
}

function setTrackerTargetRoomCode(code: string): boolean {
    const cleanCode = code.trim();
    if (!isValidTrackerRoomCode(cleanCode)) return false;
    const appState = getAppState();
    const targetRoom = getTrackerChild(appState,
        ["get_targetRoom", "get_TargetRoom"],
        ["targetRoom", "_targetRoom", "<targetRoom>k__BackingField", "<TargetRoom>k__BackingField"]);
    if (!isObjectAlive(targetRoom)) return false;

    const codeValue = getTrackerChild(targetRoom,
        ["get_code", "get_Code"],
        ["code", "_code", "<code>k__BackingField", "<Code>k__BackingField"]);
    if (setTrackerReactiveString(codeValue, cleanCode)) return true;
    const value = Il2Cpp.string(cleanCode);
    for (const setter of ["set_code", "set_Code"]) {
        try { targetRoom.method(setter, 1).invoke(value); return true; } catch (_) {}
    }
    for (const field of ["code", "_code", "<code>k__BackingField", "<Code>k__BackingField"]) {
        try { targetRoom.field(field).value = value; return true; } catch (_) {}
    }
    return false;
}

function getTrackerJoinRoomCandidates(): any[] {
    if (cachedTrackerJoinRoomCandidates) return cachedTrackerJoinRoomCandidates;
    const candidates: any[] = [];
    const addCandidate = (owner: any, method: any, score: number): void => {
        if (!method || candidates.some((entry) => {
            try { return entry.method.virtualAddress.equals(method.virtualAddress); } catch (_) { return entry.method === method; }
        })) return;
        candidates.push({ owner, method, score });
    };
    const considerOwner = (owner: any): void => {
        const klass = owner?.class ?? owner;
        for (const method of klass?.methods ?? []) {
            try {
                if (method.isGeneric || method.parameterCount < 1 || method.parameterCount > 4) continue;
                const name = String(method.name);
                const lower = name.toLowerCase();
                if (/^(get_|set_)/.test(lower) || /leave|shutdown|disconnect|kick|ban|teleport|spawn|rpc_/i.test(name)) continue;
                if (!/join|connect|start|enter|goto|switch/i.test(name)) continue;
                if (!/room|lobby|session|code|private|match/i.test(name)) continue;
                if (!method.parameters.some((parameter: any) => /system\.string|string/i.test(String(parameter.type.name)))) continue;
                let score = 40;
                if (/join/i.test(name)) score += 70;
                if (/code|room|session/i.test(name)) score += 50;
                addCandidate(owner, method, score);
            } catch (_) {}
        }
    };

    for (const owner of trackerRuntimeOwners()) considerOwner(owner);
    for (const klass of getIl2CppImageClasses(AssemblyCSharp)) {
        const className = `${String(klass?.namespace ?? "")}.${String(klass?.name ?? "")}`;
        if (!/network|session|lobby|room|match|app/i.test(className)) continue;
        considerOwner(klass);
    }

    candidates.sort((left, right) => right.score - left.score);
    cachedTrackerJoinRoomCandidates = candidates.slice(0, 20);
    console.log(`[Null] tracker join room methods: ${cachedTrackerJoinRoomCandidates.map((entry) => `${entry.method.class?.name ?? entry.owner?.name}.${entry.method.name}`).join(", ") || "none"}`);
    return cachedTrackerJoinRoomCandidates;
}

function invokeTrackerJoinRoomNow(code: string): boolean {
    const cleanCode = code.trim();
    if (!isValidTrackerRoomCode(cleanCode)) return false;
    rpcProtectionOutboundBypassUntil = Date.now() + 3000;
    setTrackerTargetRoomCode(cleanCode);
    for (const owner of trackerRuntimeOwners()) {
        for (const methodName of ["AutoJoin", "ConnectToCurrentRoom", "JoinCurrentRoom", "RequestJoinRoom", "EnterRoom"]) {
            try {
                const method = owner.method(methodName, 0);
                const result = method.invoke();
                if (typeof result === "boolean" && !result) continue;
                console.log(`[Null] joining room ${cleanCode} via ${owner.class?.name ?? "owner"}.${methodName}`);
                return true;
            } catch (_) {}
        }
    }
    for (const candidate of getTrackerJoinRoomCandidates()) {
        const args: any[] = [];
        for (const parameter of candidate.method.parameters) {
            const lower = String(parameter.type.name).toLowerCase();
            if (/system\.string|string/.test(lower)) args.push(Il2Cpp.string(cleanCode));
            else if (/boolean|bool/.test(lower)) args.push(true);
            else if (/single|double/.test(lower)) args.push(0);
            else if (/int16|int32|int64|uint16|uint32|uint64|byte/.test(lower) || parameter.type.class?.isEnum) args.push(0);
            else args.push(makeDefaultValueForType(parameter.type));
        }
        try {
            const result = invokeInstance(candidate.method, candidate.owner, ...args);
            if (typeof result === "boolean" && !result) continue;
            console.log(`[Null] joining room ${cleanCode} via ${candidate.method.class?.name ?? "owner"}.${candidate.method.name}`);
            return true;
        } catch (_) {}
    }
    console.log(`[Null] could not find a join-room method for ${cleanCode}`);
    return false;
}

function joinTrackedPlayerRoom(id: string): void {
    const code = getTrackerJoinRoomCode(id);
    if (!code) return;
    setTrackerTargetRoomCode(code);
    if (invokeTrackerJoinRoomNow(code)) return;
    pendingTrackerJoinRoomCode = code;
    pendingTrackerJoinRoomAt = Date.now() + 850;
    disconnectFromLobby();
}

function requestTrackedPlayerJoin(id: string): void {
    ensureTrackerSavedIdsLoaded();
    const targetId = cleanTrackerIdValue(id);
    if (!isTrackerBackendUserId(targetId)) return;
    let saved = savedPlayerIds.get(targetId);
    if (!saved && targetId === selectedTrackerPlayerId) {
        saveSelectedTrackerId();
        saved = savedPlayerIds.get(targetId);
    }
    if (!saved) return;

    const readyCode = getTrackerJoinRoomCode(targetId);
    if (readyCode) {
        pendingTrackerJoinTargetId = "";
        pendingTrackerJoinTargetDeadlineAt = 0;
        pendingTrackerJoinTargetLookupAt = 0;
        joinTrackedPlayerRoom(targetId);
        return;
    }

    const now = Date.now();
    pendingTrackerJoinTargetId = targetId;
    pendingTrackerJoinTargetDeadlineAt = now + 9000;
    pendingTrackerJoinTargetLookupAt = now;
    for (const lookupId of [saved.id, ...(saved.presenceIds ?? [])]) {
        trackerRemoteRoomCache.delete(cleanTrackerIdValue(lookupId));
    }
    scheduleTrackerRemoteLookup(targetId, 0, true);
    requestTrackerPresenceForSaved(saved, true);
    trackerRemoteUiDirty = true;
}

function updatePendingTrackerJoinTarget(): void {
    const targetId = pendingTrackerJoinTargetId;
    if (!targetId) return;
    const now = Date.now();
    const saved = savedPlayerIds.get(targetId);
    if (!saved) {
        pendingTrackerJoinTargetId = "";
        pendingTrackerJoinTargetDeadlineAt = 0;
        pendingTrackerJoinTargetLookupAt = 0;
        return;
    }
    const code = getTrackerJoinRoomCode(targetId);
    if (code) {
        pendingTrackerJoinTargetId = "";
        pendingTrackerJoinTargetDeadlineAt = 0;
        pendingTrackerJoinTargetLookupAt = 0;
        joinTrackedPlayerRoom(targetId);
        return;
    }
    if (now >= pendingTrackerJoinTargetDeadlineAt) {
        console.log(`[Null] tracker could not verify a joinable room for ${saved.name || targetId}`);
        pendingTrackerJoinTargetId = "";
        pendingTrackerJoinTargetDeadlineAt = 0;
        pendingTrackerJoinTargetLookupAt = 0;
        trackerRemoteUiDirty = true;
        return;
    }
    if (now < pendingTrackerJoinTargetLookupAt) return;
    pendingTrackerJoinTargetLookupAt = now + 900;
    scheduleTrackerRemoteLookup(targetId, 0, true);
    requestTrackerPresenceForSaved(saved, true);
}

function runPendingTrackerJoinRoom(): void {
    if (!pendingTrackerJoinRoomCode || Date.now() < pendingTrackerJoinRoomAt) return;
    const code = pendingTrackerJoinRoomCode;
    pendingTrackerJoinRoomCode = "";
    pendingTrackerJoinRoomAt = 0;
    invokeTrackerJoinRoomNow(code);
}

function selectTrackedPlayer(player: any, fromSaved = false): void {
    if (!isObjectAlive(player)) return;
    selectedTrackerPlayerId = getTrackerUiId(player);
    selectedTrackerPlayerName = getTrackerUiName(player);
    if (selectedTrackerPlayerId) {
        const saved = savedPlayerIds.get(selectedTrackerPlayerId);
        if (saved) {
            const currentCode = getCurrentLobbyCode();
            saved.presenceIds = Array.from(new Set([
                ...(saved.presenceIds ?? []),
                ...getTrackerPlayerIdentityCandidates(player).filter((id) => id !== selectedTrackerPlayerId),
            ]));
            saved.name = selectedTrackerPlayerName || saved.name;
            const photonId = getTrackerLivePhotonUserId(player);
            if (photonId) saved.photonId = photonId;
            saved.lastSeenAt = Date.now();
            if (currentCode) setSavedTrackerRoom(saved, currentCode, "VISIBLE");
            scheduleTrackerRemoteLookup(selectedTrackerPlayerId, 180, true);
        }
    }
    trackerDetailsFromSaved = fromSaved;
    setPage("playerTrackerDetails");
}

function selectSavedTrackedPlayer(saved: SavedPlayerIdentity): void {
    selectedTrackerPlayerId = saved.id;
    selectedTrackerPlayerName = saved.name;
    trackerDetailsFromSaved = true;
    playerTrackerRoomRefreshAt = 0;
    scheduleTrackerRemoteLookup(selectedTrackerPlayerId, 180, true);
    setPage("playerTrackerDetails");
}

function saveSelectedTrackerId(): void {
    ensureTrackerSavedIdsLoaded();
    if (!selectedTrackerPlayerId) return;
    const currentCode = getCurrentLobbyCode();
    const currentKey = currentCode ? `session:${currentCode}` : "";
    const onlinePlayer = findTrackedPlayerById(selectedTrackerPlayerId);
    const photonId = isObjectAlive(onlinePlayer) ? getTrackerLivePhotonUserId(onlinePlayer) : "";
    const presenceIds = isObjectAlive(onlinePlayer)
        ? getTrackerPlayerIdentityCandidates(onlinePlayer).filter((id) => id !== selectedTrackerPlayerId)
        : [];
    savedPlayerIds.set(selectedTrackerPlayerId, {
        id: selectedTrackerPlayerId,
        name: selectedTrackerPlayerName || "Player",
        photonId,
        presenceIds,
        lastRoom: getCurrentLobbyCodeLabel(),
        lastRoomCode: currentCode,
        lastRoomKey: currentKey,
        lastKnownRoomCode: currentCode,
        lastKnownRoomKey: currentKey,
        lastSeenAt: Date.now(),
        lastCheckedAt: Date.now(),
        roomStatus: currentCode ? "VISIBLE" : "UNKNOWN",
    });
    scheduleTrackerSavedIdsSave();
    scheduleTrackerRemoteLookup(selectedTrackerPlayerId, 120, true);
    trackerDetailsFromSaved = true;
    rebuildMenu();
}

function removeSelectedTrackerId(): void {
    ensureTrackerSavedIdsLoaded();
    if (selectedTrackerPlayerId) savedPlayerIds.delete(selectedTrackerPlayerId);
    scheduleTrackerSavedIdsSave();
    setPage("playerTrackerSaved");
}

function getCurrentLobbyCodeLabel(): string {
    const code = getCurrentLobbyCode();
    if (code) return formatTrackerRoomCode(code);
    return "LOCAL CODE NOT PUBLISHED";
}

function trackerStatusLabel(id: string): string {
    if (!id) return "ID UNAVAILABLE";
    if (isObjectAlive(findTrackedPlayerById(id))) return getCurrentLobbyCodeLabel();
    const saved = savedPlayerIds.get(id);
    if (saved && /^(VISIBLE|REMOTE)$/i.test(saved.roomStatus ?? "") && isValidTrackerRoomCode(saved.lastRoomCode ?? "")) {
        return formatTrackerRoomCode(saved.lastRoomCode ?? "");
    }
    if (saved?.roomStatus === "CHECKING") return "FRIEND PRESENCE: CHECKING...";
    return "FRIEND PRESENCE NOT SHARED";
}

function trackerCodeLabel(id: string): string {
    if (!id) return "CODE: UNAVAILABLE";
    if (isObjectAlive(findTrackedPlayerById(id))) {
        const currentCode = getCurrentLobbyCode();
        return currentCode ? `CODE: ${currentCode.trim().toUpperCase()}` : "CODE: NOT PUBLISHED";
    }
    const saved = savedPlayerIds.get(id);
    const savedCode = saved?.lastRoomCode || "";
    if (saved && /^(VISIBLE|REMOTE)$/i.test(saved.roomStatus ?? "") && isValidTrackerRoomCode(savedCode)) {
        return `CURRENT CODE: ${savedCode.trim().toUpperCase()}`;
    }
    if (saved?.roomStatus === "CHECKING") return "FRIEND PRESENCE: CHECKING...";
    return "FRIEND ROOM: NOT SHARED";
}

function trackerSavedListRoomLabel(saved: SavedPlayerIdentity): string {
    if (/^(VISIBLE|REMOTE)$/i.test(saved.roomStatus ?? "") && saved.lastRoomCode && isValidTrackerRoomCode(saved.lastRoomCode)) {
        return formatTrackerRoomCode(saved.lastRoomCode);
    }
    if (saved.roomStatus === "CHECKING") return "CHECKING FRIEND PRESENCE...";
    return "FRIEND ROOM NOT SHARED";
}

function shortenMenuValue(value: string, max = 26): string {
    return value.length > max ? `${value.slice(0, Math.max(1, max - 3))}...` : value;
}

function updateOwnNameTagVisual(player: any, oldName: string, newName: string): boolean {
    try {
        const gameObject = getPlayerBodyObject(player);
        const textClass = TextMeshPro3D ?? TextMesh;
        if (!isObjectAlive(gameObject) || !textClass) return false;
        const texts = gameObject.method("GetComponentsInChildren", 1).inflate(textClass).invoke(true);
        let changed = false;
        for (let index = 0; index < Number(texts?.length ?? 0); index++) {
            const text = texts.get(index);
            let current = "";
            try { current = String(text.method("get_text").invoke()?.content ?? text.method("get_text").invoke() ?? "").trim(); } catch (_) {}
            if (current !== oldName && current !== customNameTagValue) continue;
            try {
                if (TextMeshPro3D) text.method("SetText", 1).invoke(Il2Cpp.string(newName));
                else text.method("set_text", 1).invoke(Il2Cpp.string(newName));
                changed = true;
            } catch (_) {}
        }
        return changed;
    } catch (_) {
        return false;
    }
}

function applyOwnNameTag(value: string): boolean {
    const clean = value.trim().replace(/\s+/g, " ").slice(0, 18);
    if (!clean) return false;
    let player: any = null;
    try { player = NetPlayer.method("get_localPlayer").invoke(); } catch (_) {}
    if (!isObjectAlive(player)) return false;
    const oldName = getPlayerName(player);
    if (!originalNameTagValue) originalNameTagValue = oldName;
    rpcProtectionOutboundBypassUntil = Date.now() + 750;
    let changed = false;
    for (const methodName of ["RPC_SetPlayerName", "RPC_SetName", "SetPlayerName", "set_PlayerName", "set_playerName", "set_DisplayName", "set_displayName", "set_NickName", "set_nickname"]) {
        try {
            player.method(methodName, 1).invoke(Il2Cpp.string(clean));
            changed = true;
            break;
        } catch (_) {}
    }
    for (const fieldName of ["_playerName", "playerName", "PlayerName", "displayName", "DisplayName", "nickname", "NickName"]) {
        try {
            player.field(fieldName).value = Il2Cpp.string(clean);
            changed = true;
        } catch (_) {}
    }
    if (updateOwnNameTagVisual(player, oldName, clean)) changed = true;
    customNameTagValue = clean;
    return changed;
}

function openNameTagEditor(): void {
    if (!customNameTagValue) {
        try { customNameTagValue = getPlayerName(NetPlayer.method("get_localPlayer").invoke()).slice(0, 18); } catch (_) {}
    }
    setPage("nameTagInput");
}

function resetOwnNameTag(): void {
    if (!originalNameTagValue) return;
    customNameTagEnabled = false;
    applyOwnNameTag(originalNameTagValue);
    customNameTagValue = "";
    rebuildMenu();
}

let persistentNameTagNextApplyAt = 0;

function runPersistentNameTag(): void {
    if (!customNameTagEnabled || !customNameTagValue) return;
    const now = Date.now();
    if (now < persistentNameTagNextApplyAt) return;
    persistentNameTagNextApplyAt = now + 650;
    let player: any = null;
    try { player = NetPlayer.method("get_localPlayer").invoke(); } catch (_) {}
    if (!isObjectAlive(player)) return;
    try {
        const current = getPlayerName(player);
        if (current !== customNameTagValue) applyOwnNameTag(customNameTagValue);
        else updateOwnNameTagVisual(player, current, customNameTagValue);
    } catch (_) {}
}

function getPlayerStableKey(player: any): string {
    if (!isObjectAlive(player)) return "";
    for (const fieldName of ["_userID", "userID", "_userId", "userId", "_playerID", "playerID", "PlayerID"]) {
        try {
            const value = player.field(fieldName).value;
            const text = String(value?.content ?? value ?? "").trim().toLowerCase();
            if (text && text !== "null" && text !== "undefined") return `${fieldName.toLowerCase()}:${text}`;
        } catch (_) {}
    }
    const name = getPlayerName(player).trim().toLowerCase();
    if (name && name !== "player") return `name:${name}`;
    try { return `handle:${String(player.handle)}`; } catch (_) { return ""; }
}

function toggleWhitelistedPlayer(player: any): void {
    const key = getPlayerStableKey(player);
    if (!key) return;
    if (whitelistedPlayerKeys.has(key)) {
        whitelistedPlayerKeys.delete(key);
        if (selectedWhitelistPlayerKey === key) {
            selectedWhitelistPlayerKey = "";
            selectedWhitelistPlayerName = "No player";
            whitelistInvincibleEnabled = false;
            whitelistSpeedBoostEnabled = false;
            whitelistRainbowEnabled = false;
            whitelistOrbitEnabled = false;
        }
    } else {
        whitelistedPlayerKeys.add(key);
        selectedWhitelistPlayerKey = key;
        selectedWhitelistPlayerName = getPlayerName(player);
    }
    rebuildMenu();
}

function getSelectedWhitelistPlayer(): any {
    if (!selectedWhitelistPlayerKey || !whitelistedPlayerKeys.has(selectedWhitelistPlayerKey)) return null;
    for (const player of getAllNetPlayersList(false)) {
        if (getPlayerStableKey(player) === selectedWhitelistPlayerKey) return player;
    }
    return null;
}

function runSelectedWhitelistAction(label: string, action: (player: any) => void): void {
    const player = getSelectedWhitelistPlayer();
    if (!isObjectAlive(player)) {
        console.log(`[Null] ${label}: selected whitelisted player is not in this lobby`);
        return;
    }
    rpcProtectionOutboundBypassUntil = Date.now() + 1000;
    try { action(player); }
    catch (e) { console.error(`[Null] ${label} error:`, e); }
}

function healWhitelistPlayer(player: any): void {
    try { player.method("set_healthLost").invoke(0); } catch (_) {}
    try { player.method("set_isDie").invoke(false); } catch (_) {}
    for (const fieldName of ["healthLost", "_healthLost", "isDie", "_isDie"]) {
        try { player.field(fieldName).value = fieldName.toLowerCase().indexOf("die") >= 0 ? false : 0; } catch (_) {}
    }
    try { player.method("RPC_DoPlayerDie").invoke(false); } catch (_) {}
}

function freezeWhitelistPlayer(player: any, frozen: boolean): void {
    let position: any = [0, 0, 0];
    try { position = getObjectTransform(player).method("get_position").invoke(); } catch (_) {}
    if (frozen) {
        try { player.method("RPC_PlayerStun", 4).invoke(position, 999, 9999, 0); return; } catch (_) {}
        try { player.method("RPC_PlayerStun").invoke(position, 999, 9999, 0); } catch (_) {}
    } else {
        try { player.method("RPC_PlayerStun", 4).invoke(position, 0, 0, 0); } catch (_) {}
        try { player.method("RPC_DoPlayerDie").invoke(false); } catch (_) {}
    }
}

function getWhitelistEntries(): Array<{ label: string; action: () => void; scale?: number }> {
    return [
        { label: "Choose Player", action: () => setPage("whitelistPlayers") },
        { label: `Selected: ${selectedWhitelistPlayerName}`, action: () => setPage("whitelistPlayers"), scale: 0.0102 },
        { label: "TP To WL", action: () => runSelectedWhitelistAction("TP To WL", teleportNearPlayer) },
        { label: "Bring WL To Me", action: () => runSelectedWhitelistAction("Bring WL", (player) => teleportRemotePlayer(player, getLocalPlayerWorldPosition())), scale: 0.0108 },
        { label: "Heal WL", action: () => runSelectedWhitelistAction("Heal WL", healWhitelistPlayer) },
        { label: "Revive WL", action: () => runSelectedWhitelistAction("Revive WL", queueRevivePlayer) },
        { label: whitelistSpeedBoostEnabled ? "Speed Boost WL: ON" : "Speed Boost WL: OFF", action: () => { whitelistSpeedBoostEnabled = !whitelistSpeedBoostEnabled; if (whitelistSpeedBoostEnabled) runSelectedWhitelistAction("Speed WL", applyPlayerSpeedBoost); rebuildMenu(); }, scale: 0.0098 },
        { label: whitelistInvincibleEnabled ? "WL Invincible: ON" : "WL Invincible: OFF", action: () => { whitelistInvincibleEnabled = !whitelistInvincibleEnabled; rebuildMenu(); }, scale: 0.0105 },
        { label: whitelistRainbowEnabled ? "WL Rainbow: ON" : "WL Rainbow: OFF", action: () => { whitelistRainbowEnabled = !whitelistRainbowEnabled; rebuildMenu(); }, scale: 0.0108 },
        { label: whitelistOrbitEnabled ? "WL Orbit: ON" : "WL Orbit: OFF", action: () => { whitelistOrbitEnabled = !whitelistOrbitEnabled; rebuildMenu(); }, scale: 0.0112 },
        { label: "Freeze WL", action: () => runSelectedWhitelistAction("Freeze WL", (player) => freezeWhitelistPlayer(player, true)) },
        { label: "Unfreeze WL", action: () => runSelectedWhitelistAction("Unfreeze WL", (player) => freezeWhitelistPlayer(player, false)) },
        { label: "Bounce WL", action: () => runSelectedWhitelistAction("Bounce WL", (player) => player.method("RPC_AddForce").invoke([(Math.random() - 0.5) * 1200, 1300, (Math.random() - 0.5) * 1200])) },
        { label: "Give 9999 Nuts WL", action: () => runSelectedWhitelistAction("Give Nuts WL", (player) => player.method("RPC_AddPlayerMoney").invoke(9999)), scale: 0.0102 },
        { label: "Kill WL", action: () => runSelectedWhitelistAction("Kill WL", killPlayerTarget) },
    ];
}

function applyPlayerSpeedBoost(player: any): void {
    if (!isObjectAlive(player)) return;
    rpcProtectionOutboundBypassUntil = Date.now() + 500;
    try { player.method("RPC_ApplyBuff", 1).invoke(1); return; } catch (_) {}
    try { player.method("RPC_ApplyBuff").invoke(1); } catch (_) {}
}

function applyPlayerBuffRpc(player: any, buffId: number): boolean {
    if (!isObjectAlive(player) || playerIsLocal(player)) return false;
    rpcProtectionOutboundBypassUntil = Date.now() + 500;
    try { player.method("RPC_ApplyBuff", 1).invoke(buffId); return true; } catch (_) {}
    try { player.method("RPC_ApplyBuff").invoke(buffId); return true; } catch (_) {}
    return false;
}

function tagPlayerStinky(player: any): boolean {
    if (!isObjectAlive(player) || playerIsLocal(player)) return false;
    rpcProtectionOutboundBypassUntil = Date.now() + 500;
    try { player.method("RPC_TagAsStinky", 0).invoke(); return true; } catch (_) {}
    try { player.method("RPC_TagAsStinky").invoke(); return true; } catch (_) {}
    return false;
}

function runAllRemotePlayerEffect(label: string, action: (player: any) => boolean | void): void {
    let changed = 0;
    for (const player of getAllNetPlayersList(false)) {
        if (!isObjectAlive(player) || playerIsLocal(player)) continue;
        try { if (action(player) !== false) changed++; } catch (_) {}
    }
    console.log(`[Null] ${label} applied to ${changed} player(s)`);
}

function applyAllPlayerStinky(): void {
    runAllRemotePlayerEffect("Stinky All", tagPlayerStinky);
}

function getPlayerGravityBodies(player: any): any[] {
    const bodies: any[] = [];
    const seen = new Set<string>();
    const add = (body: any): void => {
        if (!isObjectAlive(body)) return;
        try {
            const key = String(body.handle);
            if (key && seen.has(key)) return;
            if (key) seen.add(key);
        } catch (_) {}
        bodies.push(body);
    };
    const scan = (owner: any): void => {
        if (!isObjectAlive(owner)) return;
        for (const getterName of ["get_playerRigidbody", "get_playerRigidBody"]) {
            try { add(owner.method(getterName, 0).invoke()); } catch (_) {}
        }
        for (const fieldName of ["_playerRigidbody", "_playerRigidBody", "playerRigidbody", "playerRigidBody"]) {
            try { add(owner.field(fieldName).value); } catch (_) {}
        }
        let gameObject: any = null;
        try { gameObject = getPlayerBodyObject(owner); } catch (_) {}
        if (!isObjectAlive(gameObject)) return;
        try { add(gameObject.method("GetComponent", 1).inflate(Rigidbody).invoke()); } catch (_) {}
        try {
            const values = gameObject.method("GetComponentsInChildren", 1).inflate(Rigidbody).invoke(true);
            for (let index = 0; index < getManagedSequenceLength(values); index++) add(getManagedSequenceItem(values, index));
        } catch (_) {}
    };
    scan(player);
    try { scan(getPlayerControllerComponent(player)); } catch (_) {}
    if (playerIsLocal(player)) {
        try { scan(gtPlayer); } catch (_) {}
        try { scan(getLocalPlayerController()); } catch (_) {}
    }
    try {
        const view = player.method("get_view", 0).invoke();
        scan(view);
        try { add(view.method("get_ragdollRB", 0).invoke()); } catch (_) {}
    } catch (_) {}
    return bodies;
}

function setReactiveGravityValue(owner: any, getterNames: string[], fieldNames: string[], value: any): boolean {
    if (!isObjectAlive(owner)) return false;
    for (const getterName of getterNames) {
        try {
            const reactive = owner.method(getterName).invoke();
            if (!isObjectAlive(reactive)) continue;
            for (const setterName of ["set_value", "set_Value", "SetValue", "Set"]) {
                try { reactive.method(setterName, 1).invoke(value); return true; } catch (_) {}
            }
            for (const fieldName of ["_value", "value", "Value", "m_value"]) {
                try { reactive.field(fieldName).value = value; return true; } catch (_) {}
            }
        } catch (_) {}
    }
    for (const fieldName of fieldNames) {
        try {
            const reactive = owner.field(fieldName).value;
            if (!isObjectAlive(reactive)) continue;
            for (const setterName of ["set_value", "set_Value", "SetValue", "Set"]) {
                try { reactive.method(setterName, 1).invoke(value); return true; } catch (_) {}
            }
            for (const reactiveField of ["_value", "value", "Value", "m_value"]) {
                try { reactive.field(reactiveField).value = value; return true; } catch (_) {}
            }
        } catch (_) {}
    }
    return false;
}

function getPlayerPhysicsState(owner: any): any {
    if (!isObjectAlive(owner)) return null;
    for (const getterName of ["get_physics", "get_playerPhysics", "get_playerPhysicsState", "get_physicsState", "get_state"]) {
        try {
            const value = owner.method(getterName).invoke();
            if (isObjectAlive(value)) return value;
        } catch (_) {}
    }
    for (const fieldName of ["physics", "_physics", "playerPhysics", "_playerPhysics", "physicsState", "_physicsState", "<physics>k__BackingField"]) {
        try {
            const value = owner.field(fieldName).value;
            if (isObjectAlive(value)) return value;
        } catch (_) {}
    }
    return null;
}

function setPlayerPhysicsGravityState(player: any, noGravity: boolean): boolean {
    let changed = false;
    const owners: any[] = [player];
    try { owners.push(getPlayerControllerComponent(player)); } catch (_) {}
    if (playerIsLocal(player)) {
        try {
            const appState = getAppState();
            const appPlayer = isObjectAlive(appState) ? appState.method("get_player").invoke() : null;
            if (isObjectAlive(appPlayer)) owners.push(appPlayer);
        } catch (_) {}
    }
    const seen = new Set<string>();
    for (const owner of owners) {
        if (!isObjectAlive(owner)) continue;
        try {
            const key = String(owner.handle);
            if (key && seen.has(key)) continue;
            if (key) seen.add(key);
        } catch (_) {}
        const physicsState = getPlayerPhysicsState(owner);
        if (!isObjectAlive(physicsState)) continue;
        changed = setReactiveGravityValue(physicsState, ["get_useCustomGravity"], ["useCustomGravity", "_useCustomGravity", "<useCustomGravity>k__BackingField"], noGravity) || changed;
        changed = setReactiveGravityValue(physicsState, ["get_customGravity"], ["customGravity", "_customGravity", "<customGravity>k__BackingField"], noGravity ? [0, 0, 0] : [0, -9.81, 0]) || changed;
        changed = setReactiveGravityValue(physicsState, ["get_gravityScale"], ["gravityScale", "_gravityScale", "<gravityScale>k__BackingField"], noGravity ? 0 : 1) || changed;
    }
    return changed;
}

function setPlayerGravityMode(player: any, noGravity: boolean, knownBodies: any[] | null = null): boolean {
    if (!isObjectAlive(player)) return false;
    let changed = false;
    const writeOwner = (owner: any): void => {
        if (!isObjectAlive(owner)) return;
        for (const methodName of ["set_useGravity", "set_UseGravity"]) {
            try { owner.method(methodName, 1).invoke(!noGravity); changed = true; } catch (_) {}
        }
        for (const methodName of ["set_gravityEnabled", "set_GravityEnabled", "set_noGravity", "set_NoGravity"]) {
            try { owner.method(methodName, 1).invoke(/nogravity/i.test(methodName) ? noGravity : !noGravity); changed = true; } catch (_) {}
        }
        for (const methodName of ["set_gravityScale", "set_GravityScale", "set_gravityMultiplier", "set_GravityMultiplier", "set_gravity"]) {
            try { owner.method(methodName, 1).invoke(noGravity ? 0 : 1); changed = true; } catch (_) {}
        }
        for (const fieldName of ["useGravity", "_useGravity", "UseGravity"]) {
            try { owner.field(fieldName).value = !noGravity; changed = true; } catch (_) {}
        }
        for (const fieldName of ["gravityEnabled", "_gravityEnabled", "GravityEnabled", "noGravity", "_noGravity", "NoGravity"]) {
            try { owner.field(fieldName).value = /nogravity/i.test(fieldName) ? noGravity : !noGravity; changed = true; } catch (_) {}
        }
        for (const fieldName of ["gravityScale", "_gravityScale", "GravityScale", "gravityMultiplier", "_gravityMultiplier", "GravityMultiplier"]) {
            try { owner.field(fieldName).value = noGravity ? 0 : 1; changed = true; } catch (_) {}
        }
    };
    writeOwner(player);
    try { writeOwner(getPlayerControllerComponent(player)); } catch (_) {}
    changed = setPlayerPhysicsGravityState(player, noGravity) || changed;
    for (const body of (knownBodies ?? getPlayerGravityBodies(player))) {
        if (!isObjectAlive(body)) continue;
        writeOwner(body);
        try { body.method("set_isKinematic", 1).invoke(false); } catch (_) {}
        if (noGravity) try { body.method("WakeUp", 0).invoke(); } catch (_) {}
    }
    return changed;
}

function bounceAllPlayers(): void {
    runAllRemotePlayerEffect("Bounce All", (player) => {
        try { player.method("RPC_AddForce", 1).invoke([(Math.random() - 0.5) * 1200, 1350, (Math.random() - 0.5) * 1200]); return true; } catch (_) {}
        try { player.method("RPC_AddForce").invoke([(Math.random() - 0.5) * 1200, 1350, (Math.random() - 0.5) * 1200]); return true; } catch (_) {}
        return false;
    });
}

function giveAllPlayersNuts(): void {
    runAllRemotePlayerEffect("Give 9999 Nuts All", (player) => {
        try { player.method("RPC_AddPlayerMoney", 1).invoke(9999); return true; } catch (_) {}
        try { player.method("RPC_AddPlayerMoney").invoke(9999); return true; } catch (_) {}
        return false;
    });
}

function runWhitelistMods(): void {
    if ((!whitelistInvincibleEnabled && !whitelistSpeedBoostEnabled && !whitelistRainbowEnabled && !whitelistOrbitEnabled) || time < whitelistModDelay) return;
    whitelistModDelay = time + (menuPerformanceMode ? 0.16 : 0.08);
    const player = getSelectedWhitelistPlayer();
    if (!isObjectAlive(player)) return;
    rpcProtectionOutboundBypassUntil = Date.now() + 300;
    if (whitelistInvincibleEnabled) {
        applyInvincibleState(player, true);
    }
    if (whitelistSpeedBoostEnabled) {
        applyPlayerSpeedBoost(player);
    }
    if (whitelistRainbowEnabled) {
        const hue = ((time * 0.22) % 1 + 1) % 1;
        try { player.method("RPC_SetColorHSV").invoke(99999, hue, 1, 1); } catch (_) {}
    }
    if (whitelistOrbitEnabled) {
        const centerValue = getLocalPlayerWorldPosition();
        if (centerValue !== null) {
            const center = vec3Tuple(centerValue);
            const angle = time * 2.2;
            teleportRemotePlayer(player, [center[0] + Math.cos(angle) * 2.4, center[1] + 0.2, center[2] + Math.sin(angle) * 2.4]);
        }
    }
}

function getRendererMaterialArray(renderer: any, getter: string): any {
    try { return renderer.method(getter, 0).invoke(); } catch (_) { return null; }
}

function setRendererMaterialArray(renderer: any, setter: string, materials: any): boolean {
    if (!isObjectAlive(renderer) || materials === null || materials === undefined) return false;
    try {
        renderer.method(setter, 1).invoke(materials);
        return true;
    } catch (_) {
        return false;
    }
}

function readAppearanceNumber(owner: any, names: string[]): number | null {
    if (!isObjectAlive(owner)) return null;
    for (const name of names) {
        for (const methodName of [name, `get_${name}`, `get_${name.charAt(0).toUpperCase()}${name.slice(1)}`]) {
            try {
                const raw = owner.method(methodName, 0).invoke();
                const number = Number(raw?.value ?? raw);
                if (Number.isFinite(number)) return number;
            } catch (_) {}
        }
        try {
            const raw = owner.field(name).value;
            const number = Number(raw?.value ?? raw);
            if (Number.isFinite(number)) return number;
        } catch (_) {}
    }
    return null;
}

function readPlayerColorHsv(player: any): [number, number, number] | null {
    const hue = readAppearanceNumber(player, ["colorHue", "_colorHue", "playerColorHue", "_playerColorHue", "hue", "_hue"]);
    const saturation = readAppearanceNumber(player, ["colorSaturation", "_colorSaturation", "playerColorSaturation", "_playerColorSaturation", "saturation", "_saturation"]);
    const value = readAppearanceNumber(player, ["colorValue", "_colorValue", "playerColorValue", "_playerColorValue", "brightness", "_brightness", "colorBrightness", "_colorBrightness"]);
    if (hue !== null && saturation !== null && value !== null) {
        return [hue, saturation, value];
    }

    const hsvNames = ["colorHSV", "_colorHSV", "playerColorHSV", "_playerColorHSV", "hsv", "_hsv"];
    for (const name of hsvNames) {
        let hsv: any = null;
        try { hsv = player.field(name).value; } catch (_) {}
        if (!hsv) continue;
        for (const components of [["h", "s", "v"], ["x", "y", "z"]]) {
            try {
                const h = Number(hsv.field(components[0]).value);
                const s = Number(hsv.field(components[1]).value);
                const v = Number(hsv.field(components[2]).value);
                if ([h, s, v].every(Number.isFinite)) return [h, s, v];
            } catch (_) {}
        }
    }

    const colorNames = ["playerColor", "_playerColor", "bodyColor", "_bodyColor", "color", "_color"];
    for (const name of colorNames) {
        let color: any = null;
        try { color = player.field(name).value; } catch (_) {}
        if (!isObjectAlive(color)) {
            try { color = player.method(`get_${name.replace(/^_/, "")}`, 0).invoke(); } catch (_) {}
        }
        if (!color) continue;
        try {
            const r = Number(color.field("r").value);
            const g = Number(color.field("g").value);
            const b = Number(color.field("b").value);
            if (![r, g, b].every(Number.isFinite)) continue;
            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            const delta = max - min;
            let h = 0;
            if (delta > 0) {
                if (max === r) h = ((g - b) / delta) % 6;
                else if (max === g) h = (b - r) / delta + 2;
                else h = (r - g) / delta + 4;
                h /= 6;
                if (h < 0) h += 1;
            }
            return [h, max <= 0 ? 0 : delta / max, max];
        } catch (_) {}
    }
    return null;
}

function isAppearanceField(field: any): boolean {
    try {
        if (field.isStatic || field.isLiteral) return false;
        const name = String(field.name).toLowerCase();
        if (!/(avatar|cosmetic|outfit|skin|color|hue|saturation|brightness|accessory|headwear|hat|backpack|face)/.test(name)) return false;
        if (/(transform|renderer|material|gameobject|networkobject|controller|model|visual|root)/.test(name)) return false;
        const typeName = String(field.type?.name ?? field.type ?? "").toLowerCase();
        return !!field.type?.isPrimitive
            || !!field.type?.class?.isEnum
            || !!field.type?.class?.isValueType
            || /string|avatar|cosmetic|outfit|skin|color|item|accessory|hat|backpack/.test(typeName);
    } catch (_) {
        return false;
    }
}

function refreshLocalPlayerAppearance(player: any): void {
    for (const methodName of [
        "RefreshAvatar", "RefreshAvatarItems", "RefreshCosmetics", "UpdateAvatar", "UpdateCosmetics",
        "ApplyAvatar", "ApplyCosmetics", "RebuildAvatar", "RefreshPlayerModel", "UpdatePlayerModel",
        "ApplyCustomization", "ApplyAppearance",
    ]) {
        try { player.method(methodName, 0).invoke(); } catch (_) {}
    }
}

function getRendererHierarchyKey(renderer: any): string {
    if (!isObjectAlive(renderer)) return "";
    const names: string[] = [];
    let current: any = null;
    try { current = getObjectTransform(renderer); } catch (_) {}
    for (let depth = 0; depth < 12 && isObjectAlive(current); depth++) {
        try {
            const gameObject = current.method("get_gameObject").invoke();
            const nameValue = gameObject.method("get_name").invoke();
            const name = String(nameValue?.content ?? nameValue ?? "");
            if (name) names.push(name);
        } catch (_) {}
        try { current = current.method("get_parent").invoke(); } catch (_) { break; }
    }
    return names.reverse().join("/");
}

function getMissingPlayerShader(): any {
    if (missingPlayerShaderSearched) return cachedMissingPlayerShader;
    missingPlayerShaderSearched = true;
    try {
        const shader = Shader.method("Find").invoke(Il2Cpp.string("Hidden/InternalErrorShader"));
        if (isObjectAlive(shader)) cachedMissingPlayerShader = shader;
    } catch (_) {}
    return cachedMissingPlayerShader;
}

function getManagedSequenceLength(sequence: any): number {
    if (!isObjectAlive(sequence)) return 0;
    try { return Number(sequence.length ?? 0); } catch (_) {}
    try { return Number(sequence.method("get_Length").invoke()); } catch (_) {}
    try { return Number(sequence.method("get_Count").invoke()); } catch (_) {}
    return 0;
}

function getManagedSequenceItem(sequence: any, index: number): any {
    try { return sequence.get(index); } catch (_) {}
    try { return sequence.method("get_Item").invoke(index); } catch (_) {}
    return null;
}

function matchVhsItemId(value: string): string {
    const text = String(value ?? "").trim().toLowerCase();
    if (VHS_ITEM_IDS.has(text)) return text;
    let best = "";
    for (const id of VHS_ITEM_IDS) {
        if (id.length > best.length && text.indexOf(id) >= 0) best = id;
    }
    if (best) return best;
    const dynamicMatches = text.match(/[a-z0-9_./-]*vhs[a-z0-9_./-]*/g) ?? [];
    dynamicMatches.sort((left, right) => right.length - left.length);
    return dynamicMatches[0] ?? "";
}

function formatVhsLabel(itemId: string, objectName: string): string {
    const raw = itemId.toLowerCase().indexOf("item_quest_vhs") >= 0
        ? itemId.replace(/^item_quest_vhs_?/, "")
        : objectName.replace(/\(clone\)/ig, "").replace(/[_-]+/g, " ");
    const words = raw.trim().split(/\s+/).filter((word) => word.length > 0);
    const title = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
    return `VHS ${title || "Tape"}`.slice(0, 30);
}

function ensureVhsCatalogTargets(): void {
    if (vhsTargets.length > 0) return;
    vhsTargets = Array.from(VHS_ITEM_IDS)
        .map((itemId) => ({
            key: `catalog:${itemId}`,
            itemId,
            label: formatVhsLabel(itemId, itemId),
            object: null,
            transform: null,
        }))
        .sort((left, right) => left.label.localeCompare(right.label));
}

function refreshVhsTargets(force: boolean): void {
    if (!force && Date.now() < vhsRefreshAt) return;
    vhsRefreshAt = Date.now() + 30000;
    const found: VhsTarget[] = [];
    const seen = new Set<string>();
    const foundItemIds = new Set<string>();
    const addCandidate = (item: any, candidateObject: any): void => {
        try {
            let gameObject = candidateObject;
            if (!isObjectAlive(gameObject) && isObjectAlive(item)) gameObject = item.method("get_gameObject").invoke();
            if (!isObjectAlive(gameObject)) return;
            if (!isLoadedSceneGameObject(gameObject)) return;
            const objectName = String(gameObject.method("get_name").invoke()?.content ?? "");
            if (objectName.startsWith("Null.")) return;
            if (!isObjectAlive(item)) {
                try { item = gameObject.method("GetComponentInParent", 1).inflate(GrabbableItem).invoke(true); } catch (_) {}
            }
            if (isObjectAlive(item)) {
                try {
                    const itemObject = item.method("get_gameObject").invoke();
                    if (isObjectAlive(itemObject)) gameObject = itemObject;
                } catch (_) {}
            }
            let itemId = "";
            if (isObjectAlive(item)) {
                try { itemId = String(item.method("get_itemID").invoke()?.content ?? ""); } catch (_) {}
                if (!itemId) itemId = getGrabbableItemId(item);
            }
            const matchedId = matchVhsItemId(`${itemId} ${objectName}`);
            if (!matchedId) return;
            itemId = matchedId;
            foundItemIds.add(itemId);
            let transform: any = null;
            try { transform = isObjectAlive(item) ? item.method("get_transform").invoke() : gameObject.method("get_transform").invoke(); } catch (_) {}
            if (!isObjectAlive(transform)) return;
            const key = String(transform.handle);
            if (seen.has(key)) return;
            seen.add(key);
            found.push({ key, itemId, label: formatVhsLabel(itemId, objectName), object: isObjectAlive(item) ? item : gameObject, transform });
        } catch (_) {}
    };
    const scanComponents = (componentClass: any): void => {
        try {
            const items = Resources.method("FindObjectsOfTypeAll", 0).inflate(componentClass).invoke();
            const count = getManagedSequenceLength(items);
            for (let index = 0; index < count; index++) {
                const item = getManagedSequenceItem(items, index);
                if (!isObjectAlive(item)) continue;
                addCandidate(item, null);
            }
        } catch (e) {
            console.error("[Null] VHS scan error:", e);
        }
    };
    scanComponents(GrabbableItem);
    for (const itemId of VHS_ITEM_IDS) {
        if (foundItemIds.has(itemId)) continue;
        found.push({
            key: `catalog:${itemId}`,
            itemId,
            label: formatVhsLabel(itemId, itemId),
            object: null,
            transform: null,
        });
    }
    found.sort((a, b) => a.label.localeCompare(b.label));
    const labelCounts = new Map<string, number>();
    for (const target of found) {
        const next = (labelCounts.get(target.label) ?? 0) + 1;
        labelCounts.set(target.label, next);
        if (next > 1) target.label = `${target.label} ${next}`;
    }
    vhsTargets = found;
    const pageCount = Math.max(1, Math.ceil(vhsTargets.length / 4));
    if (vhsPage >= pageCount) vhsPage = 0;
    console.log(`[Null] found ${vhsTargets.length} VHS target(s)`);
}

function makeVhsTeleportData(areaId: number, itemId: string): any {
    try {
        const dataClass = AssemblyCSharp.class("AnimalCompany.TeleportData");
        const data = dataClass.alloc();
        const writeValue = (target: any, fieldName: string, typeName: string): void => {
            const lower = typeName.toLowerCase();
            try {
                if (/string/.test(lower)) target.field(fieldName).value = Il2Cpp.string(itemId);
                else if (/boolean|bool/.test(lower)) target.field(fieldName).value = true;
                else if (/int|uint|short|byte|areagroup|areaid|enum/.test(lower)) target.field(fieldName).value = areaId;
            } catch (_) {}
        };
        for (const field of dataClass.fields ?? []) {
            try {
                if (field.isStatic) continue;
                const fieldName = String(field.name ?? "");
                if (!/area|group|vhs|item|destination|teleport|code|id/i.test(fieldName)) continue;
                writeValue(data, fieldName, String(field.type?.name ?? ""));
            } catch (_) {}
        }
        for (const ctor of (dataClass.methods ?? []).filter((method: any) => String(method.name) === ".ctor")) {
            try {
                const args = (ctor.parameters ?? []).map((parameter: any) => {
                    const lower = String(parameter.type?.name ?? "").toLowerCase();
                    if (/string/.test(lower)) return Il2Cpp.string(itemId);
                    if (/boolean|bool/.test(lower)) return true;
                    if (/int|uint|short|byte|areagroup|areaid/.test(lower) || parameter.type?.class?.isEnum) return areaId;
                    return makeDefaultValueForType(parameter.type);
                });
                ctor.bind(data).invoke(...args);
                break;
            } catch (_) {}
        }
        return data;
    } catch (_) {
        return NULL;
    }
}

function makeVhsDestinationObject(className: string, areaId: number, itemId: string): any {
    if (/teleportdata/i.test(className)) return makeVhsTeleportData(areaId, itemId);
    try {
        const dataClass = AssemblyCSharp.class(`AnimalCompany.${className}`);
        const data = dataClass.alloc();
        for (const field of dataClass.fields ?? []) {
            try {
                if (field.isStatic) continue;
                const fieldName = String(field.name ?? "");
                const typeName = String(field.type?.name ?? "").toLowerCase();
                if (/string/.test(typeName) && /item|vhs|destination|name|id|code/i.test(fieldName)) data.field(fieldName).value = Il2Cpp.string(itemId);
                else if (/int|uint|short|byte|enum|areagroup|areaid/.test(typeName) && /area|group|id|destination/i.test(fieldName)) data.field(fieldName).value = areaId;
                else if (/boolean|bool/.test(typeName)) data.field(fieldName).value = true;
            } catch (_) {}
        }
        for (const ctor of (dataClass.methods ?? []).filter((method: any) => String(method.name) === ".ctor")) {
            try {
                const args = (ctor.parameters ?? []).map((parameter: any) => {
                    const typeName = String(parameter.type?.name ?? "").toLowerCase();
                    if (/string/.test(typeName)) return Il2Cpp.string(itemId);
                    if (/boolean|bool/.test(typeName)) return true;
                    if (/int|uint|short|byte|enum|areagroup|areaid/.test(typeName) || parameter.type?.class?.isEnum) return areaId;
                    return makeDefaultValueForType(parameter.type);
                });
                ctor.bind(data).invoke(...args);
                break;
            } catch (_) {}
        }
        return data;
    } catch (_) {
        return NULL;
    }
}

function triggerDirectVhsTransition(owners: any[], areaId: number, itemId: string): boolean {
    const methodNames = [
        "EnterAreaGroupID", "EnterAreaGroup", "LoadAreaGroup",
        "SwitchToAreaGroup", "TeleportToAreaGroup", "GoToAreaGroup", "LoadArea", "EnterArea",
        "TravelToArea", "TeleportToVhs", "SelectVhs", "SelectVHS", "HandleVhsSelected",
        "OnVhsSelected", "TravelToVhs", "SetSelectedAreaGroupID",
    ];
    const selectionOnly = new Set(["SelectVhs", "SelectVHS", "SetSelectedAreaGroupID"]);
    const args = [
        [areaId],
        [Il2Cpp.string(itemId)],
        [areaId, true],
        [Il2Cpp.string(itemId), true],
    ];
    for (const owner of owners) {
        for (const methodName of methodNames) {
            for (const candidateArgs of args) {
                try {
                    const method = owner.method(methodName, candidateArgs.length);
                    const result = method.isStatic
                        ? method.invoke(...candidateArgs)
                        : method.bind(owner).invoke(...candidateArgs);
                    if (typeof result === "boolean" && !result) continue;
                    if (selectionOnly.has(methodName)) continue;
                    console.log(`[Null] direct VHS transition via ${owner.class?.name ?? "owner"}.${methodName}`);
                    return true;
                } catch (_) {}
            }
        }
    }
    return false;
}

function triggerImmediateVhsTransition(manager: any, areaId: number, itemId: string): boolean {
    const owners: any[] = [];
    const addOwner = (owner: any): void => {
        if (isObjectAlive(owner) && !owners.some((candidate) => sameIl2CppObject(candidate, owner))) owners.push(owner);
    };
    addOwner(manager);
    try {
        const appState = AssemblyCSharp.class("AnimalCompany.App").method("get_state").invoke();
        addOwner(appState);
        if (isObjectAlive(appState)) addOwner(appState.method("get_mapMachine").invoke());
    } catch (_) {}
    return triggerDirectVhsTransition(owners, areaId, itemId);
    try {
        const devMenuClass = AssemblyCSharp.class("AnimalCompany.DevMenuTeleportView");
        const devMenus = Resources.method("FindObjectsOfTypeAll", 0).inflate(devMenuClass).invoke();
        for (let index = 0; index < getManagedSequenceLength(devMenus); index++) addOwner(getManagedSequenceItem(devMenus, index));
    } catch (_) {}
    for (const className of [
        "AnimalCompany.MapMachineVhsSlotManager",
        "AnimalCompany.MapMachineVhsSlotMediator",
        "AnimalCompany.MapMachineVhsSlotView",
        "AnimalCompany.DevMenuWorldTabView",
        "AnimalCompany.DevMenuWorldView",
        "AnimalCompany.DevMenuWorldTab",
        "AnimalCompany.DevMenuTeleportController",
        "AnimalCompany.MapMachine",
    ]) {
        try {
            const klass = AssemblyCSharp.class(className);
            const instances = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke();
            for (let index = 0; index < getManagedSequenceLength(instances); index++) addOwner(getManagedSequenceItem(instances, index));
        } catch (_) {}
    }

    if (triggerDirectVhsTransition(owners, areaId, itemId)) return true;

    const exactNames = new Set([
        "enterareagroup", "enterareagroupid", "enterselectedarea", "enterselectedareagroup",
        "teleporttoareagroup", "traveltoareagroup", "transitiontoareagroup", "loadareagroup",
        "entervhsarea", "teleporttovhs", "traveltoitemarea", "enterareafromitemid",
        "teleporttoarea", "traveltoarea", "transitiontoarea", "loadarea", "enterarea",
        "teleporttoselectedarea", "traveltoselectedarea", "setselectedareaandenter",
        "setselectedareagroupid", "loadscene", "switchscene", "switchtoareagroup",
        "loadareagroupasync", "enterareagroupasync", "teleporttoareagroupasync",
    ]);
    const candidates: Array<{ owner: any; method: any; score: number }> = [];
    for (const owner of owners) {
        for (const method of owner.class?.methods ?? []) {
            try {
                if (method.isGeneric || method.parameterCount > 5) continue;
                const lower = String(method.name).toLowerCase();
                if (/^(get_|set_)/.test(lower) || /tryget|canenter|validate|exit|leave|unload|return/.test(lower)) continue;
                const isDevMenuOwner = String(owner.class?.name ?? "").toLowerCase().indexOf("devmenuteleportview") >= 0 || String(owner.class?.name ?? "").toLowerCase().indexOf("devmenuworldtabview") >= 0;
                const hasVerb = /enter|teleport|travel|transition|warp|load/.test(lower);
                const hasDestination = /area|group|vhs|destination|selected|world|scene/.test(lower);
                if (!hasVerb || (!hasDestination && !isDevMenuOwner)) continue;
                let supported = true;
                let score = exactNames.has(lower) ? 200 : 40;
                if (isDevMenuOwner) score += 1000;
                if (/teleport|enter|travel/.test(lower)) score += 35;
                if (/selected|groupid|itemid|vhs/.test(lower)) score += 25;
                for (const parameter of method.parameters) {
                    const typeName = String(parameter.type.name).toLowerCase();
                    if (/int16|int32|int64|uint16|uint32|uint64|areagroup|areaid/.test(typeName)) continue;
                    if (/system\.string|string|boolean|bool|single|double|system\.action|delegate|callback|networkrunner/.test(typeName)) continue;
                    if (/teleportdata|teleportinfo|scene|mapmachine/.test(typeName)) continue;
                    try { if (parameter.type.class?.isEnum) continue; } catch (_) {}
                    supported = false;
                    break;
                }
                if (supported) candidates.push({ owner, method, score });
            } catch (_) {}
        }
    }
    candidates.sort((left, right) => right.score - left.score);
    for (const candidate of candidates) {
        const args: any[] = [];
        for (const parameter of candidate.method.parameters) {
            const typeName = String(parameter.type.name).toLowerCase();
            if (/system\.string|string/.test(typeName)) args.push(Il2Cpp.string(itemId));
            else if (/teleportdata/.test(typeName)) args.push(makeVhsDestinationObject("TeleportData", areaId, itemId));
            else if (/teleportinfo/.test(typeName)) args.push(makeVhsDestinationObject("TeleportInfo", areaId, itemId));
            else if (/boolean|bool/.test(typeName)) args.push(true);
            else if (/single|double/.test(typeName)) args.push(0);
            else if (/system\.action|delegate|callback/.test(typeName)) args.push(NULL);
            else if (/networkrunner/.test(typeName)) args.push(getNetworkRunnerInstance());
            else if (/vector3/.test(typeName)) args.push([0, 0, 0]);
            else args.push(areaId);
        }
        try {
            const result = candidate.method.isStatic
                ? candidate.method.invoke(...args)
                : candidate.method.bind(candidate.owner).invoke(...args);
            if (typeof result === "boolean" && !result) continue;
            console.log(`[Null] immediate VHS transition via ${candidate.owner.class.name}.${candidate.method.name}`);
            return true;
        } catch (_) {}
    }
    return false;
}

function moveLocalPlayerToSelectedVhsSpawn(): boolean {
    const owners: any[] = [];
    try {
        const localPlayer = NetPlayer.method("get_localPlayer").invoke();
        if (isObjectAlive(localPlayer)) {
            owners.push(localPlayer);
            const controller = getPlayerControllerComponent(localPlayer);
            if (isObjectAlive(controller)) owners.push(controller);
        }
    } catch (_) {}
    for (const methodName of ["TeleportToSpawn", "MoveToSpawn", "TeleportToRespawn", "ForceRespawn", "Respawn", "RPC_Respawn"]) {
        for (const owner of owners) {
            try {
                owner.method(methodName, 0).invoke();
                console.log(`[Null] moved to selected VHS spawn via ${owner.class.name}.${methodName}`);
                return true;
            } catch (_) {}
        }
    }
    return false;
}

function enterVhsArea(itemId: string): boolean {
    try {
        vhsImmediateTransitionSucceeded = false;
        const managerClass = AssemblyCSharp.class("AnimalCompany.MapMachineVhsSlotManager");
        const managerCandidates: any[] = [];
        const addManager = (candidate: any): void => {
            if (isObjectAlive(candidate) && !managerCandidates.some((entry) => sameIl2CppObject(entry, candidate))) managerCandidates.push(candidate);
        };
        addManager(cachedVhsSlotManager);
        try {
            const managers = Resources.method("FindObjectsOfTypeAll", 0).inflate(managerClass).invoke();
            for (let index = 0; index < getManagedSequenceLength(managers); index++) addManager(getManagedSequenceItem(managers, index));
        } catch (_) {}
        let manager: any = null;
        let areaId = -1;
        for (const candidate of managerCandidates) {
            const areaOutput = Memory.alloc(4);
            areaOutput.writeS32(-1);
            try {
                const result = candidate.method("TryGetGroupAreaIDFromItemID", 2).invoke(Il2Cpp.string(itemId), areaOutput);
                const resolvedArea = areaOutput.readS32();
                if (resolvedArea >= 0 && result !== false) {
                    manager = candidate;
                    areaId = resolvedArea;
                    break;
                }
            } catch (_) {}
        }
        if (areaId < 0) {
            try {
                const areaOutput = Memory.alloc(4);
                areaOutput.writeS32(-1);
                const resolver = managerClass.method("TryGetGroupAreaIDFromItemID", 2);
                const result = resolver.invoke(Il2Cpp.string(itemId), areaOutput);
                const resolvedArea = areaOutput.readS32();
                if (resolvedArea >= 0 && result !== false) areaId = resolvedArea;
            } catch (_) {}
        }
        if (areaId < 0) return false;
        if (!isObjectAlive(manager)) manager = managerCandidates[0] ?? managerClass;
        cachedVhsSlotManager = isObjectAlive(manager) ? manager : cachedVhsSlotManager;
        rpcProtectionTeleportBypassUntil = Date.now() + 20000;
        rpcProtectionPortalBypassUntil = Date.now() + 20000;
        rpcProtectionOutboundBypassUntil = Date.now() + 20000;
        rpcProtectionLastGoodPosition = null;
        pendingVhsTeleportItemId = itemId;
        pendingVhsTeleportUntil = Date.now() + 9000;
        pendingVhsTeleportCheckAt = Date.now() + 1800;
        pendingVhsTransitionRetryAt = 0;
        pendingVhsTeleportScanned = false;

        const actions: any[] = [];
        try {
            const selectAction = AssemblyCSharp.class("AnimalCompany.SetSelectedAreaGroupIDAction").alloc();
            selectAction.method(".ctor", 1).invoke(areaId);
            actions.push(selectAction);
        } catch (_) {}

        try {
            const enterAction = AssemblyCSharp.class("AnimalCompany.EnterAreaGroupIDAction").alloc();
            enterAction.method(".ctor", 1).invoke(areaId);
            actions.push(enterAction);
        } catch (_) {}
        const immediate = triggerImmediateVhsTransition(manager, areaId, itemId);
        if (!immediate && actions.length > 0) {
            const actionArray = Il2Cpp.array(AssemblyCSharp.class("AnimalCompany.BaseAction"), actions);
            AssemblyCSharp.class("AnimalCompany.App")
                .method("ExecuteAction")
                .overload("AnimalCompany.BaseAction[]")
                .invoke(actionArray);
        }
        vhsImmediateTransitionSucceeded = true;
        console.log(`[Null] entering VHS destination ${itemId}${immediate ? " immediately" : " through area action"}`);
        return true;
    } catch (e) {
        console.error(`[Null] VHS destination error for ${itemId}:`, e);
        return false;
    }
}

function teleportToVhs(target: VhsTarget): void {
    try {
        let transform = target.transform;
        if (!isObjectAlive(transform)) {
            refreshVhsTargets(true);
            const refreshed = vhsTargets.find((candidate) => candidate.itemId === target.itemId && isObjectAlive(candidate.transform));
            transform = refreshed?.transform ?? null;
        }
        if (!isObjectAlive(transform)) {
            if (enterVhsArea(target.itemId)) return;
            console.error(`[Null] VHS destination ${target.itemId} is unavailable`);
            return;
        }
        pendingVhsTeleportItemId = "";
        pendingVhsTeleportUntil = 0;
        pendingVhsTeleportCheckAt = 0;
        pendingVhsTransitionRetryAt = 0;
        pendingVhsTeleportScanned = false;
        rpcProtectionTeleportBypassUntil = Date.now() + 2000;
        rpcProtectionPortalBypassUntil = Date.now() + 2000;
        teleportTo(transform.method("get_position").invoke(), 0.35);
    }
    catch (e) { console.error("[Null] VHS teleport error:", e); }
}

function runPendingVhsTeleport(): void {
    if (!pendingVhsTeleportItemId) return;
    const now = Date.now();
    if (now > pendingVhsTeleportUntil) {
        pendingVhsTeleportItemId = "";
        pendingVhsTeleportUntil = 0;
        pendingVhsTeleportCheckAt = 0;
        pendingVhsTransitionRetryAt = 0;
        pendingVhsTeleportScanned = false;
        return;
    }
    if (now < pendingVhsTeleportCheckAt) return;
    pendingVhsTeleportCheckAt = 0;

    if (!pendingVhsTeleportScanned) {
        pendingVhsTeleportScanned = true;
        refreshVhsTargets(true);
    }
    const target = vhsTargets.find((candidate) => candidate.itemId === pendingVhsTeleportItemId && isObjectAlive(candidate.transform));
    if (target && isObjectAlive(target.transform)) {
        try {
            rpcProtectionTeleportBypassUntil = now + 2500;
            rpcProtectionPortalBypassUntil = now + 2500;
            teleportTo(target.transform.method("get_position").invoke(), 0.35);
        } catch (_) {}
    } else {
        console.log(`[Null] VHS scene loaded without ${pendingVhsTeleportItemId}`);
    }
    pendingVhsTeleportItemId = "";
    pendingVhsTeleportUntil = 0;
    pendingVhsTeleportCheckAt = 0;
    pendingVhsTransitionRetryAt = 0;
    pendingVhsTeleportScanned = false;
}

function getPlayerHandAnchorTransform(player: any, handIndex: number): any {
    try {
        const interactor = player.method("GetHandInteractor", 1).invoke(handIndex);
        if (!isObjectAlive(interactor)) return null;
        const itemAnchor = interactor.field("_itemAnchor").value;
        if (isObjectAlive(itemAnchor)) {
            const anchorTf = itemAnchor.method("get_transform").invoke();
            if (isObjectAlive(anchorTf)) return anchorTf;
        }
        const handTf = interactor.field("_handTransform").value;
        if (isObjectAlive(handTf)) return handTf;
    } catch (_) {}
    try {
        const fieldName = handIndex === 1 ? "rightHandTransform" : "leftHandTransform";
        const handTf = player.field(fieldName).value;
        if (isObjectAlive(handTf)) return handTf;
    } catch (_) {}
    return null;
}

function getGrabbableItemId(grabbable: any): string {
    const normalizeId = (value: any): string => {
        try {
            const text = String(value?.content ?? value ?? "").trim();
            const match = text.match(/item_[a-z0-9_/-]+/i);
            return match ? match[0] : "";
        } catch (_) {
            return "";
        }
    };
    const readOwner = (owner: any, includeFields: boolean): string => {
        if (!isObjectAlive(owner)) return "";
        for (const methodName of ["get_itemID", "get_ItemID", "get_itemId", "get_id", "get_Id", "get_gameplayItemId", "get_prefabName"]) {
            try {
                const id = normalizeId(owner.method(methodName, 0).invoke());
                if (id) return id;
            } catch (_) {}
        }
        if (!includeFields) return "";
        for (const field of owner.class?.fields ?? []) {
            try {
                if (field.isStatic || !/item|id|data|definition|prefab/i.test(String(field.name))) continue;
                const value = owner.field(field.name).value;
                const direct = normalizeId(value);
                if (direct) return direct;
                const nested = readOwner(value, false);
                if (nested) return nested;
            } catch (_) {}
        }
        return "";
    };

    for (const owner of [grabbable]) {
        const id = readOwner(owner, true);
        if (id) return id;
    }
    for (const componentClass of [GrabbableItem, GBIClass, GBOClass]) {
        try {
            const component = grabbable.method("GetComponent", 1).inflate(componentClass).invoke();
            const id = readOwner(component, true);
            if (id) return id;
        } catch (_) {}
        try {
            const component = grabbable.method("GetComponentInParent", 0).inflate(componentClass).invoke();
            const id = readOwner(component, true);
            if (id) return id;
        } catch (_) {}
    }
    try {
        let transform = grabbable.method("get_transform").invoke();
        for (let depth = 0; depth < 5 && isObjectAlive(transform); depth++) {
            const name = String(transform.method("get_gameObject").invoke().method("get_name").invoke()?.content ?? "").trim();
            const id = normalizeId(name);
            if (id) return id;
            transform = transform.method("get_parent").invoke();
        }
    } catch (_) {}
    try {
        const go = grabbable.method("get_gameObject").invoke();
        const name = String(go.method("get_name").invoke()?.content ?? "").trim();
        if (name) return name;
    } catch (_) {}
    return String(grabbable.class?.type?.name ?? "").trim();
}

function restoreSpawnedItemPhysics(obj: any): void {
    if (!isObjectAlive(obj)) return;
    try {
        const gbo = getAnyGBO(obj);
        if (isObjectAlive(gbo)) {
            try { gbo.method("set_forceDisableGrab").invoke(false); } catch (_) {}
            try { gbo.field("<forceDisableGrab>k__BackingField").value = false; } catch (_) {}
            try { gbo.field("_useGravity").value = true; } catch (_) {}
            try { gbo.field("_defaultIsKinematic").value = false; } catch (_) {}
            try { gbo.method("SetupColliders").invoke(); } catch (_) {}
        }
        const body = getBlueprintItemRigidbody(obj);
        if (isObjectAlive(body)) {
            try { body.method("set_detectCollisions").invoke(true); } catch (_) {}
            try { body.method("set_constraints").invoke(0); } catch (_) {}
            try { body.method("set_isKinematic").invoke(false); } catch (_) {}
            try { body.method("set_useGravity").invoke(true); } catch (_) {}
            try { body.method("WakeUp").invoke(); } catch (_) {}
        }
    } catch (_) {}
}

function prepareInfNutsStickAsNormalItem(item: any): void {
    if (!isObjectAlive(item)) return;
    restoreSpawnedItemPhysics(item);
    const root = getRootGameObject(item);
    if (!isObjectAlive(root)) return;
    try {
        const colliders = root.method("GetComponentsInChildren", 1).inflate(Collider).invoke(true);
        for (let index = 0; index < Number(colliders?.length ?? 0); index++) {
            try { colliders.get(index).method("set_enabled").invoke(true); } catch (_) {}
        }
    } catch (_) {}
    try {
        const gbo = getAnyGBO(root);
        if (isObjectAlive(gbo)) {
            try { gbo.method("set_forceDisableGrab").invoke(false); } catch (_) {}
            try { gbo.field("<forceDisableGrab>k__BackingField").value = false; } catch (_) {}
            try { gbo.method("SetupColliders").invoke(); } catch (_) {}
        }
    } catch (_) {}
}

function spawnItemAtPos(bareId: string, pos: any, rot: any): any {
    armMobSpawnSupport(4000);
    if (cachedSpawnItemMethods.length <= 0) {
        cachedSpawnItemMethods = discoverSpawnItemMethods();
        cachedSpawnItemMethod = cachedSpawnItemMethods.length > 0 ? cachedSpawnItemMethods[0] : null;
    }
    if (cachedSpawnItemMethods.length <= 0) return null;

    const trySpawn = (idArg: any): any => {
        const finish = (spawned: any): any => {
            if (!isObjectAlive(spawned)) return null;
            restoreSpawnedItemPhysics(spawned);
            return spawned;
        };
        let prefabGeneratorInstance: any = null;
        try { prefabGeneratorInstance = PrefabGen.field("_instance").value; } catch (_) {}

        for (const spawnMethod of cachedSpawnItemMethods) {
            const count = spawnMethod.parameterCount;
            const invokeSpawn = (args: any[]): any => {
                networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 2000);
                try {
                    const spawned = finish(spawnMethod.invoke(...args));
                    if (isObjectAlive(spawned)) return spawned;
                } catch (_) {}
                if (isObjectAlive(prefabGeneratorInstance)) {
                    try {
                        const spawned = finish(spawnMethod.bind(prefabGeneratorInstance).invoke(...args));
                        if (isObjectAlive(spawned)) return spawned;
                    } catch (_) {}
                }
                return null;
            };

            if (count === 5) {
                for (const source of [0, 1, 2, NULL]) {
                    const spawned = invokeSpawn([idArg, pos, rot || identityQuaternion, NULL, source]);
                    if (isObjectAlive(spawned)) return spawned;
                }
            } else if (count === 4) {
                const spawned = invokeSpawn([idArg, pos, rot || identityQuaternion, NULL]);
                if (isObjectAlive(spawned)) return spawned;
            } else if (count === 6) {
                const spawned = invokeSpawn([idArg, pos, rot || identityQuaternion, NULL, NULL, NULL]);
                if (isObjectAlive(spawned)) return spawned;
            } else if (count === 7) {
                const spawned = invokeSpawn([idArg, pos, rot || identityQuaternion, NULL, NULL, NULL, 0]);
                if (isObjectAlive(spawned)) return spawned;
            } else if (count === 3) {
                const spawned = invokeSpawn([idArg, pos, rot || identityQuaternion]);
                if (isObjectAlive(spawned)) return spawned;
            }
        }
        return null;
    };

    try {
        const prefab = PrefabGen.method("GetItemPrefab", 1).invoke(Il2Cpp.string(bareId));
        if (isObjectAlive(prefab)) {
            const spawned = trySpawn(prefab);
            if (isObjectAlive(spawned)) return spawned;
        }
    } catch (_) {}

    try {
        const spawned = trySpawn(Il2Cpp.string(bareId));
        if (isObjectAlive(spawned)) return spawned;
    } catch (_) {}

    try {
        return trySpawn(Il2Cpp.string(`item_prefab/${bareId}`));
    } catch (_) {
        return null;
    }
}

function getSpawnedItemNetworkObject(item: any): any {
    if (!isObjectAlive(item)) return null;
    const roots: any[] = [item];
    try { roots.push(getRootGameObject(item)); } catch (_) {}
    try { roots.push(getBlueprintGameObject(item)); } catch (_) {}
    for (const root of roots) {
        if (!isObjectAlive(root)) continue;
        for (const getter of ["get_networkObject", "get_NetworkObject", "get_Object"]) {
            try {
                const networkObject = root.method(getter, 0).invoke();
                if (isObjectAlive(networkObject)) return networkObject;
            } catch (_) {}
        }
        try {
            const networkObjectClass = images["PhotonFusionNetworking"]?.class("Fusion.NetworkObject");
            if (networkObjectClass) {
                const networkObject = root.method("GetComponentInChildren", 1).inflate(networkObjectClass).invoke(true);
                if (isObjectAlive(networkObject)) return networkObject;
            }
        } catch (_) {}
    }
    return null;
}

function spawnAuthoritativeItemAtPos(itemId: string, pos: any, rot: any): any {
    const spawned = spawnItemAtPos(itemId, pos, rot);
    if (!isObjectAlive(spawned)) return null;
    const networkObject = getSpawnedItemNetworkObject(spawned);
    if (!isObjectAlive(networkObject)) {
        console.warn(`[Null] ${itemId} spawned through SpawnItem; NetworkObject getter unavailable, keeping the real spawn`);
        return spawned;
    }
    networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 2500);
    requestItemAuthorityDeep(spawned);
    try {
        const runner = getNetworkRunnerInstance();
        if (isObjectAlive(runner) && isObjectAlive(networkObject)) {
            try { runner.method("SetIsSimulated", 2).invoke(networkObject, true); } catch (_) {}
            try { networkObject.method("RequestStateAuthority", 0).invoke(); } catch (_) {}
        }
    } catch (_) {}
    return spawned;
}

function enqueueDeferredItemSpawn(task: DeferredItemSpawn): boolean {
    const limit = task.kind === "ore"
        ? (menuPerformanceMode ? 900 : 2400)
        : (menuPerformanceMode ? 180 : 600);
    if (deferredItemSpawns.length >= limit) return false;
    if (deferredItemSpawns.length <= 0) deferredItemSpawnLobbyKey = getCurrentLobbyKey();
    deferredItemSpawns.push(task);
    return true;
}

function runDeferredItemSpawns(): void {
    if (deferredItemSpawns.length <= 0) return;
    const now = Date.now();
    if (now < deferredItemSpawnAt) return;
    const lobbyKey = getCurrentLobbyKey();
    if (deferredItemSpawnLobbyKey && lobbyKey && deferredItemSpawnLobbyKey !== lobbyKey) {
        deferredItemSpawns = [];
        deferredItemSpawnLobbyKey = "";
        console.log("[Null] cleared pending spawn queue after lobby change");
        return;
    }
    const burstKind = deferredItemSpawns[0]?.kind;
    const oreBurst = burstKind === "ore";
    const squishyBurst = burstKind === "squishy";
    const batchSize = oreBurst
        ? (menuPerformanceMode ? 3 : 5)
        : squishyBurst
            ? (menuPerformanceMode ? 1 : 2)
            : (menuPerformanceMode ? 1 : 3);
    deferredItemSpawnAt = now + (oreBurst ? (menuPerformanceMode ? 20 : 14) : squishyBurst ? (menuPerformanceMode ? 55 : 35) : (menuPerformanceMode ? 40 : 20));
    for (let index = 0; index < batchSize && deferredItemSpawns.length > 0; index++) {
        const task = deferredItemSpawns.shift();
        if (!task) break;
        try {
            const spawned = spawnItemAtPos(task.itemId, task.position, task.rotation);
            if (!isObjectAlive(spawned)) {
                task.attempts = (task.attempts ?? 0) + 1;
                if (task.attempts <= 5) deferredItemSpawns.push(task);
                deferredItemSpawnAt = Math.max(deferredItemSpawnAt, now + 45);
                continue;
            }
            if (task.onSpawn) task.onSpawn(spawned);
            if (task.velocity) trySetObjectVelocity(spawned, task.velocity);
        } catch (e) {
            console.error(`[Null] deferred ${task.kind} spawn error:`, e);
        }
    }
    if (deferredItemSpawns.length <= 0) deferredItemSpawnLobbyKey = "";
}


function getLaunchForward(sourceTransform: any, referenceTransform: any = null): any {
    try {
        return Vector3.method("Normalize").invoke(sourceTransform.method("get_forward").invoke());
    } catch (_) {
        return [0, 0, 1];
    }
}

function getLaunchUp(sourceTransform: any, forward: any): any {
    try {
        const worldUp = [0, 1, 0];
        const dot = Number(Vector3.method("Dot", 2).invoke(worldUp, forward));
        let projected = Vector3.method("op_Subtraction", 2).invoke(
            worldUp,
            Vector3.method("op_Multiply", 2).invoke(forward, dot),
        );
        const mag = Number(Vector3.method("Magnitude").invoke(projected));
        if (mag < 0.05) projected = sourceTransform.method("get_up").invoke();
        return Vector3.method("Normalize").invoke(projected);
    } catch (_) {
        return [0, 1, 0];
    }
}

function getLaunchRotation(sourceTransform: any, forward: any, up: any): any {
    try { return Quaternion.method("LookRotation", 2).invoke(forward, up); } catch (_) {}
    try { return Quaternion.method("LookRotation", 1).invoke(forward); } catch (_) {}
    try { return sourceTransform.method("get_rotation").invoke(); } catch (_) { return identity; }
}

function getPlayerLaunchTransform(player: any, handIndex: number, heldGrabbable: any = null): any {
    const anchor = getPlayerHandAnchorTransform(player, handIndex);
    if (isObjectAlive(anchor)) return anchor;
    if (isObjectAlive(heldGrabbable)) {
        try { return getObjectTransform(heldGrabbable); } catch (_) {}
    }
    try { return getObjectTransform(player); } catch (_) { return null; }
}

function getObjectRigidbody(obj: any): any {
    try {
        if (!isObjectAlive(obj)) return null;
        let body = getObjectComponent(obj, Rigidbody);
        if (!isObjectAlive(body)) {
            const go = obj.method("get_gameObject").invoke();
            body = getObjectComponent(go, Rigidbody);
        }
        if (!isObjectAlive(body)) {
            const go = obj.method("get_gameObject").invoke();
            body = go.method("GetComponentInChildren", 1).inflate(Rigidbody).invoke(true);
        }
        if (!isObjectAlive(body)) {
            const tf = getObjectTransform(obj);
            const go = tf.method("get_gameObject").invoke();
            body = go.method("GetComponentInParent", 1).inflate(Rigidbody).invoke(true);
        }
        return isObjectAlive(body) ? body : null;
    } catch (_) {
        return null;
    }
}

function trySetObjectVelocity(obj: any, velocity: any, useGravity = true): boolean {
    try {
        const gbo = getAnyGBO(obj);
        if (isObjectAlive(gbo)) {
            try { gbo.field("_useGravity").value = useGravity; } catch (_) {}
        }
        const localBody = getBlueprintItemRigidbody(obj);
        const body = isObjectAlive(localBody) ? localBody : getObjectRigidbody(obj);
        if (!isObjectAlive(body)) return false;
        try { body.method("set_isKinematic", 1).invoke(false); } catch (_) { body.method("set_isKinematic").invoke(false); }
        try { body.method("set_useGravity", 1).invoke(useGravity); } catch (_) { body.method("set_useGravity").invoke(useGravity); }
        try { body.method("set_linearVelocity", 1).invoke(velocity); } catch (_) {}
        try { body.method("set_velocity", 1).invoke(velocity); } catch (_) { body.method("set_velocity").invoke(velocity); }
        try { body.method("set_angularVelocity").invoke([0, 0, 0]); } catch (_) {}
        return true;
    } catch (_) {
        try {
            const body = getObjectRigidbody(obj);
            if (!isObjectAlive(body)) return false;
            try { body.method("set_isKinematic", 1).invoke(false); } catch (_) {}
            try { body.method("set_useGravity", 1).invoke(useGravity); } catch (_) {}
            try { body.method("AddForce", 2).invoke(velocity, 2); return true; } catch (_) {}
            try { body.method("AddForce", 1).invoke(velocity); return true; } catch (_) {}
            try { body.field("_velocity").value = velocity; return true; } catch (_) {}
        } catch (_) {}
        return false;
    }
}

function freezeRigidbody(body: any): void {
    if (!isObjectAlive(body)) return;
    try { body.method("set_velocity").invoke([0, 0, 0]); } catch (_) {}
    try { body.method("set_angularVelocity").invoke([0, 0, 0]); } catch (_) {}
    try { body.method("set_constraints").invoke(126); } catch (_) {}
    try { body.method("set_useGravity").invoke(false); } catch (_) {}
    try { body.method("set_isKinematic").invoke(true); } catch (_) {}
    try { body.method("Sleep").invoke(); } catch (_) {}
    try { body.field("useGravity").value = false; } catch (_) {}
    try { body.field("isKinematic").value = true; } catch (_) {}
    try { body.field("velocity").value = [0, 0, 0]; } catch (_) {}
    try { body.field("angularVelocity").value = [0, 0, 0]; } catch (_) {}
}

function removePhysicsFromHellOre(obj: any): void {
    if (!isObjectAlive(obj)) return;
    try {
        const colliders = obj.method("GetComponentsInChildren", 1).inflate(Collider).invoke(true);
        const count = Number(colliders?.length ?? 0);
        for (let index = 0; index < count; index++) {
            try {
                const collider = colliders.get(index);
                collider.method("set_enabled").invoke(false);
                destroyObject(collider);
            } catch (_) {}
        }
    } catch (_) {}
    try {
        const bodies = obj.method("GetComponentsInChildren", 1).inflate(Rigidbody).invoke(true);
        const count = Number(bodies?.length ?? 0);
        for (let index = 0; index < count; index++) {
            try { freezeRigidbody(bodies.get(index)); } catch (_) {}
        }
    } catch (_) {}
}

function stabilizeHellOreItem(ore: any, position: any, rotation: any): void {
    if (!isObjectAlive(ore)) return;
    try {
        const tf = getObjectTransform(ore);
        tf.method("set_position").invoke(position);
        tf.method("set_rotation").invoke(rotation);
        tf.method("set_localScale").invoke([0.82, 0.82, 0.82]);
    } catch (_) {}
    try {
        const gbo = getAnyGBO(ore);
        if (isObjectAlive(gbo)) {
            try { gbo.method("set_scaleModifier").invoke(-24); } catch (_) {}
            try { gbo.method("set_colorHue").invoke(-12); } catch (_) {}
            try { gbo.method("set_colorSaturation").invoke(127); } catch (_) {}
            try { gbo.method("set_forceDisableGrab").invoke(true); } catch (_) {}
            try { gbo.field("<forceDisableGrab>k__BackingField").value = true; } catch (_) {}
            try { gbo.field("_useGravity").value = false; } catch (_) {}
            try { gbo.field("_defaultIsKinematic").value = true; } catch (_) {}
            try { gbo.method("set_disableAutoDespawnTimer").invoke(true); } catch (_) {}
            try { gbo.field("_disableAutoDespawnTimer").value = true; } catch (_) {}
        }
    } catch (_) {}
    try { freezeRigidbody(getBlueprintItemRigidbody(ore)); } catch (_) {}
    try {
        const go = ore.method("get_gameObject").invoke();
        if (isObjectAlive(go)) removePhysicsFromHellOre(go);
    } catch (_) {
        removePhysicsFromHellOre(ore);
    }
    try {
        const tf = getObjectTransform(ore);
        tf.method("set_position").invoke(position);
        tf.method("set_rotation").invoke(rotation);
    } catch (_) {}
}

function getOreViewTransform(): any {
    try {
        const camera = Camera.method("get_main").invoke();
        if (isObjectAlive(camera)) return camera.method("get_transform").invoke();
    } catch (_) {}
    if (isObjectAlive(gtPlayer)) {
        const names = ["headTransform", "head", "cameraTransform", "vrCameraTransform", "bodyTransform"];
        for (const name of names) {
            try {
                const value = gtPlayer.field(name).value;
                if (isObjectAlive(value)) return value;
            } catch (_) {}
        }
    }
    try {
        const tf = playerTransform();
        if (isObjectAlive(tf)) return tf;
    } catch (_) {}
    return isObjectAlive(rightHand) ? getObjectTransform(rightHand) : null;
}

const ORE_TEXT_CHARACTER_GAP = 1.35;
const ORE_TEXT_BLOCK_SPACING = 0.18;

function oreTextColumns(text: string): number {
    let columns = 0;
    let previousWasGlyph = false;
    for (const ch of text.split("")) {
        if (ch === " ") {
            columns += 3;
            previousWasGlyph = false;
            continue;
        }
        const glyph = oreTextFont[ch] || oreTextFont["."];
        if (previousWasGlyph) columns += ORE_TEXT_CHARACTER_GAP;
        columns += glyph[0].length;
        previousWasGlyph = true;
    }
    return Math.max(0, columns);
}

function clearSpawnedOreTextObjects(): void {
    for (const object of spawnedOreTextObjects) {
        if (!isObjectAlive(object)) continue;
        try { destroyObject(getRootGameObject(object)); } catch (_) {
            try { destroyObject(object); } catch (_) {}
        }
    }
    spawnedOreTextObjects = [];
}

function getOreTextHorizontalForward(viewTransform: any): any {
    const flatten = (source: any): any => {
        const [x, , z] = vec3Tuple(getLaunchForward(source));
        const length = Math.sqrt((x * x) + (z * z));
        return length > 0.05 ? [x / length, 0, z / length] : null;
    };
    const viewForward = flatten(viewTransform);
    if (viewForward) return viewForward;
    try {
        const bodyForward = flatten(playerTransform());
        if (bodyForward) return bodyForward;
    } catch (_) {}
    return [0, 0, 1];
}

function getOreTextSpawnFrame(viewTransform: any): { origin: any; forward: any; up: any; right: any; rotation: any } | null {
    if (!isObjectAlive(viewTransform)) return null;
    try {
        const viewPosition = viewTransform.method("get_position").invoke();
        const aimForward = getLaunchForward(viewTransform);
        const forward = getOreTextHorizontalForward(viewTransform);
        const up = [0, 1, 0];
        const right = [forward[2], 0, -forward[0]];
        const origin = addVec3(viewPosition, scaleVec3(aimForward, 1.65));
        return { origin, forward, up, right, rotation: getLaunchRotation(viewTransform, forward, up) };
    } catch (_) {
        return null;
    }
}

function renderGun(): any {
    if (gunRenderFrame === lastMenuUpdateFrame && gunRenderData) {
        updateGunPointerVisual(gunRenderData.startPosition, gunRenderData.endPosition);
        return gunRenderData;
    }
    const start = rightHand.method("get_position").invoke();
    const direction = rightHand.method("get_forward").invoke();
    const rayStart = Vector3.method("op_Addition", 2).invoke(
        start,
        Vector3.method("op_Multiply", 2).invoke(direction, 0.08),
    );

    let finalRay: any = NULL;
    let endPosition = Vector3.method("op_Addition", 2).invoke(
        rayStart,
        Vector3.method("op_Multiply", 2).invoke(direction, 25.0),
    );

    try {
        if (!raycastAllMethod) {
            raycastAllMethod = Physics.method("RaycastAll").overload(
                "UnityEngine.Vector3",
                "UnityEngine.Vector3",
                "System.Single",
                "System.Int32",
            );
        }
        const hits = raycastAllMethod.invoke(rayStart, direction, 50.0, -1);
        if (hits && !hits.isNull?.() && hits.length > 0) {
            let nearestDistance = Number.POSITIVE_INFINITY;
            for (let index = 0; index < hits.length; index++) {
                const hit = hits.get(index);
                if (!isObjectAlive(hit)) continue;
                const point = hit.method("get_point").invoke();
                const distance = Number(Vector3.method("Distance", 2).invoke(start, point));
                if (distance >= 0.1 && distance < nearestDistance) {
                    nearestDistance = distance;
                    finalRay = hit;
                    endPosition = point;
                }
            }
        }
    } catch (_) {}

    updateGunPointerVisual(rayStart, endPosition);
    gunRenderFrame = lastMenuUpdateFrame;
    gunRenderData = { ray: finalRay, gunPointer: aimMarker, startPosition: rayStart, endPosition, direction };
    return gunRenderData;
}

function resolveGunTargetPlayer(gunData: any, maxDistance = 8.0): any {
    try {
        const ray = gunData?.ray;
        if (isObjectAlive(ray)) {
            const collider = ray.method("get_collider").invoke();
            if (isObjectAlive(collider)) {
                try {
                    const player = collider.method("GetComponentInParent", 0).inflate(NetPlayer).invoke();
                    if (isObjectAlive(player)) return player;
                } catch (_) {}
            }
        }
    } catch (_) {}

    try {
        const pointerPos = getObjectTransform(gunData.gunPointer).method("get_position").invoke();
        let nearest: any = null;
        let nearestDist = maxDistance;
        for (const player of getAllNetPlayersList(false)) {
            const playerPos = getObjectTransform(player).method("get_position").invoke();
            const dist = Number(Vector3.method("Distance", 2).invoke(pointerPos, playerPos));
            if (dist < nearestDist) {
                nearestDist = dist;
                nearest = player;
            }
        }
        return nearest;
    } catch (_) {
        return null;
    }
}

function installMobSpawnSupport(): void {
    if (mobSpawnHooksInstalled) return;
    mobSpawnHooksInstalled = true;
    const rememberHook = (method: any): void => {
        if (!method || mobSpawnHookedMethods.indexOf(method) >= 0) return;
        mobSpawnHookedMethods.push(method);
    };
    try {
        const networkRunnerClass = images["PhotonFusionNetworking"].class("Fusion.NetworkRunner");
        mobIsServerGetterHook = networkRunnerClass.method("get_IsServer");
        mobIsServerGetterHook.implementation = function(): any {
            if (Date.now() <= networkServerOverrideUntil) return true;
            return invokeInstance(mobIsServerGetterHook, this);
        };
        rememberHook(mobIsServerGetterHook);
    } catch (e) {
        console.error("[Null] mob server hook unavailable:", e);
    }
    try {
        const validator = AssemblyCSharp.class("AnimalCompany.MobSpawnValidator");
        for (const methodName of ["IsMobAllowed", "IsMobAllow"]) {
            try {
                const original = validator.method(methodName, 1);
                original.implementation = function(...args: any[]): any {
                    if (Date.now() <= networkServerOverrideUntil) return true;
                    return original.invoke(...args);
                };
                rememberHook(original);
            } catch (_) {}
        }
        for (const [methodName, parameterCount] of [["RemoveMob", 1], ["Clear", 0]] as Array<[string, number]>) {
            try {
                const original = validator.method(methodName, parameterCount);
                original.implementation = function(...args: any[]): any {
                    if (Date.now() <= networkServerOverrideUntil) return;
                    return invokeInstance(original, this, ...args);
                };
                rememberHook(original);
            } catch (_) {}
        }
    } catch (_) {}
    try {
        const guard = AssemblyCSharp.class("AnimalCompany.SpawnGuardPolicy");
        const hookBoolean = (methodName: string, parameterCount: number, overrideValue: boolean): void => {
            try {
                const original = guard.method(methodName, parameterCount);
                original.implementation = function(...args: any[]): any {
                    if (Date.now() <= networkServerOverrideUntil) return overrideValue;
                    if (original.isStatic === true || ["IsNoMobArea", "IsNoMobAre", "IsContextLegitimate"].includes(methodName)) return original.invoke(...args);
                    return invokeInstance(original, this, ...args);
                };
                rememberHook(original);
            } catch (_) {}
        };
        const hookVoid = (methodName: string, parameterCount: number): void => {
            try {
                const original = guard.method(methodName, parameterCount);
                original.implementation = function(...args: any[]): any {
                    if (Date.now() <= networkServerOverrideUntil) return;
                    return invokeInstance(original, this, ...args);
                };
                rememberHook(original);
            } catch (_) {}
        };
        for (const methodName of ["IsInNoMobArea", "IsNoMobArea", "IsNoMobAre", "IsDeniedAtProvider"]) {
            hookBoolean(methodName, 1, false);
        }
        hookBoolean("IsContextLegitimate", 2, true);
        hookBoolean("AllowSpawnFromSource", 1, true);
        hookBoolean("AllowSpawnFromSource", 2, true);
        hookBoolean("get_EnforceProviderDeny", 0, false);
        for (const [fieldName, value] of [["SPAWN_MAX_PER_WINDOW", 2147483647], ["SPAWN_RATE_WINDOW", 0]]) {
            try {
                const field = guard.field(String(fieldName));
                mobSpawnPatchedFields.push({ field, original: field.value });
                field.value = value;
            } catch (_) {}
        }
        for (const fieldName of ["_spawnRateBySource", "_reportedSources", "_reportedProviderDenies", "_noMobArea"]) {
            try { guard.field(fieldName).value.method("Clear").invoke(); } catch (_) {}
        }
        try { guard.method("set_EnforceProviderDeny", 1).invoke(false); } catch (_) {}
        try {
            const original = guard.method("get_MaxSpawnsPerWind", 0);
            original.implementation = function(...args: any[]): any {
                if (Date.now() <= networkServerOverrideUntil) return 2147483647;
                return original.isStatic === true ? original.invoke(...args) : invokeInstance(original, this, ...args);
            };
            rememberHook(original);
        } catch (_) {}
        try {
            const original = guard.method("get_SpawnRateWindow", 0);
            original.implementation = function(...args: any[]): any {
                if (Date.now() <= networkServerOverrideUntil) return 0;
                return original.isStatic === true ? original.invoke(...args) : invokeInstance(original, this, ...args);
            };
            rememberHook(original);
        } catch (_) {}
        hookVoid("HandleViolation", 4);
        hookVoid("RequestAuthoritativeDespawn", 1);
        hookVoid("NeutralizeLocally", 1);
    } catch (_) {}
}

function armMobSpawnSupport(durationMs = 8000): void {
    installMobSpawnSupport();
    mobSpawnSupportReleaseAt = Math.max(mobSpawnSupportReleaseAt, Date.now() + durationMs);
}

function runMobSpawnSupportCleanup(): void {
    if (!mobSpawnHooksInstalled || mobSpawnSupportReleaseAt <= 0 || Date.now() <= mobSpawnSupportReleaseAt) return;
    for (const method of mobSpawnHookedMethods) {
        try { Interceptor.revert(method.virtualAddress); } catch (_) {}
    }
    for (const entry of mobSpawnPatchedFields) {
        try { entry.field.value = entry.original; } catch (_) {}
    }
    try { Interceptor.flush(); } catch (_) {}
    mobSpawnHookedMethods = [];
    mobSpawnPatchedFields = [];
    mobIsServerGetterHook = null;
    mobSpawnHooksInstalled = false;
    mobSpawnSupportReleaseAt = 0;
}

function getPrefabGeneratorInstance(): any {
    try {
        const instance = PrefabGen.field("_instance").value;
        if (isObjectAlive(instance)) return instance;
    } catch (_) {}
    try {
        const instances = Resources.method("FindObjectsOfTypeAll", 0).inflate(PrefabGen).invoke();
        for (let index = 0; index < getManagedSequenceLength(instances); index++) {
            const instance = getManagedSequenceItem(instances, index);
            if (!isObjectAlive(instance)) continue;
            try {
                const runner = instance.method("get_runner", 0).invoke();
                if (isObjectAlive(runner)) return instance;
            } catch (_) {}
        }
    } catch (_) {}
    return null;
}

function getManagedEnumNumber(raw: any): number {
    let numeric = Number(raw?.value ?? raw);
    for (const valueField of ["value__", "m_value", "value"]) {
        if (Number.isFinite(numeric)) break;
        try { numeric = Number(raw.field(valueField).value); } catch (_) {}
    }
    return numeric;
}

function resolveMobEnumValue(mobId: number, mobName: string): any {
    try {
        const mobIdClass = AssemblyCSharp.class("AnimalCompany.MobID");
        for (const candidate of [mobName, mobName.replace(/Controller$/, ""), `${mobName}Controller`]) {
            try { return mobIdClass.field(candidate).value; } catch (_) {}
        }
        for (const field of mobIdClass.fields ?? []) {
            const name = String(field.name ?? "");
            if (!name || /value__|k__BackingField/i.test(name)) continue;
            try {
                const raw = field.value;
                const numeric = getManagedEnumNumber(raw);
                if (numeric === mobId) return raw;
            } catch (_) {}
        }
    } catch (_) {}
    return mobId;
}

function getMobBeforeSpawnDelegate(): any {
    if (mobBeforeSpawnDelegate) return mobBeforeSpawnDelegate;
    try {
        let delegateClass: any = null;
        try {
            const runnerClass = images["PhotonFusionNetworking"].class("Fusion.NetworkRunner");
            delegateClass = runnerClass.tryNested("OnBeforeSpawned");
        } catch (_) {}
        if (!delegateClass) try { delegateClass = Il2Cpp.domain.assembly("Fusion.Runtime").image.class("Fusion.NetworkRunner+OnBeforeSpawned"); } catch (_) {}
        if (!delegateClass) return NULL;
        const validator = AssemblyCSharp.class("AnimalCompany.MobSpawnValidator");
        mobBeforeSpawnDelegate = Il2Cpp.delegate(delegateClass, (_runner: any, networkObject: any) => {
            if (!isObjectAlive(networkObject)) return;
            try { validator.method("AddAllowMob", 1).invoke(networkObject.method("get_Id").invoke()); } catch (_) {}
        });
        return mobBeforeSpawnDelegate;
    } catch (_) {
        return NULL;
    }
}

function createMobSpawnFinishedDelegate(spawnPosition: any): any {
    try {
        const delegateClass = images["PhotonFusionNetworking"].class("Fusion.NetworkObjectSpawnDelegate");
        const callback = Il2Cpp.delegate(delegateClass, (networkObject: any) => {
            if (!isObjectAlive(networkObject)) return;
            try { networkObject.method("RequestStateAuthority").invoke(); } catch (_) {}
            try {
                const runner = networkObject.method("get_Runner").invoke();
                if (isObjectAlive(runner)) runner.method("SetIsSimulated", 2).invoke(networkObject, true);
            } catch (_) {}
            try {
                const validator = AssemblyCSharp.class("AnimalCompany.MobSpawnValidator");
                validator.method("AddAllowMob", 1).invoke(networkObject.method("get_Id").invoke());
            } catch (_) {}
            try { getObjectTransform(networkObject).method("set_position").invoke(spawnPosition); } catch (_) {}
            protectSpawnedMobNetworkState(networkObject, spawnPosition);
            mobSpawnSideEffects.push({ object: networkObject, until: Date.now() + 20000 });
            const protectionLimit = menuPerformanceMode ? 12 : 32;
            if (mobSpawnSideEffects.length > protectionLimit) {
                mobSpawnSideEffects.splice(0, mobSpawnSideEffects.length - protectionLimit);
            }
        });
        mobSpawnDelegates.push(callback);
        if (mobSpawnDelegates.length > 32) mobSpawnDelegates.splice(0, mobSpawnDelegates.length - 32);
        return callback;
    } catch (_) {
        return NULL;
    }
}

function spawnMobWithDabeansPath(mobEnum: any, pos: any, rot: any): boolean {
    const methodTypes = [
        "AnimalCompany.MobID",
        "UnityEngine.Vector3",
        "UnityEngine.Quaternion",
        "Fusion.NetworkRunner.OnBeforeSpawned",
        "Fusion.NetworkObjectSpawnDelegate",
        "System.String",
    ];
    const beforeSpawn = getMobBeforeSpawnDelegate();
    const afterSpawn = createMobSpawnFinishedDelegate(pos);
    const callbackVariants = [
        [beforeSpawn, afterSpawn],
        [beforeSpawn, NULL],
        [NULL, afterSpawn],
        [NULL, NULL],
    ];
    networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 2500);
    for (const methodName of ["SpawnMobAsync", "SpawnMobAsyncInternal"]) {
        for (const callbacks of callbackVariants) {
            try {
                const spawnMethod = PrefabGen.method(methodName, 6).overload(...methodTypes);
                spawnMethod.invoke(mobEnum, pos, rot || identityQuaternion, callbacks[0], callbacks[1], Il2Cpp.string("Null"));
                return true;
            } catch (_) {}
        }
    }
    return false;
}

function protectSpawnedMobNetworkState(networkObject: any, spawnPosition: any = null): void {
    if (!isObjectAlive(networkObject)) return;
    try { networkObject.method("RequestStateAuthority").invoke(); } catch (_) {}
    try { networkObject.method("SetHasStateAuthority", 1).invoke(true); } catch (_) {}
    try { networkObject.method("SetIsSceneObject", 1).invoke(false); } catch (_) {}
    try {
        const runner = networkObject.method("get_Runner").invoke();
        if (isObjectAlive(runner)) runner.method("SetIsSimulated", 2).invoke(networkObject, true);
    } catch (_) {}
    try {
        const validator = AssemblyCSharp.class("AnimalCompany.MobSpawnValidator");
        validator.method("AddAllowMob", 1).invoke(networkObject.method("get_Id").invoke());
    } catch (_) {}
    try {
        const mobControllerClass = AssemblyCSharp.class("AnimalCompany.MobController");
        let controller: any = null;
        try { controller = networkObject.method("GetComponent", 1).inflate(mobControllerClass).invoke(); } catch (_) {}
        if (!isObjectAlive(controller)) {
            const gameObject = networkObject.method("get_gameObject").invoke();
            controller = gameObject.method("GetComponentInChildren", 1).inflate(mobControllerClass).invoke(true);
        }
        if (!isObjectAlive(controller)) return;
        try { controller.field("_isForceReplicated").value = true; } catch (_) {}
        try { controller.method("set_n_isForceReplicated", 1).invoke(true); } catch (_) {}
        try { controller.method("set_n_deathAction", 1).invoke(0); } catch (_) {}
        try { controller.method("set_n_isDie", 1).invoke(false); } catch (_) {}
        try { controller.field("_isDieLoca").value = false; } catch (_) {}
        if (spawnPosition) try { controller.method("ApplySectorsFromSpawnPosition", 1).invoke(spawnPosition); } catch (_) {}
        try {
            const stateAuth = controller.field("_stateAuthHandler").value;
            if (isObjectAlive(stateAuth)) {
                for (const fieldName of ["_alwaysRequireStateAuth", "_isLocalWithinActiveRange"]) {
                    try { stateAuth.field(fieldName).value = true; } catch (_) {}
                }
                for (const fieldName of ["_deactivateOnInterestExit", "_isAuthInactive", "_isRequestingStateAuthority", "_despawnRequested"]) {
                    try { stateAuth.field(fieldName).value = false; } catch (_) {}
                }
                try { stateAuth.method("set_n_isAuthWithinActiveRange", 1).invoke(true); } catch (_) {}
                try { stateAuth.method("set_n_despawnRequested", 1).invoke(false); } catch (_) {}
                try { stateAuth.method("RequestStateAuthority").invoke(); } catch (_) {}
            }
        } catch (_) {}
    } catch (_) {}
}

function runMobSpawnProtection(): void {
    if (mobSpawnSideEffects.length <= 0 || time <= mobSpawnProtectionDelay) return;
    mobSpawnProtectionDelay = time + (menuPerformanceMode ? 0.3 : 0.1);
    const now = Date.now();
    mobSpawnSideEffects = mobSpawnSideEffects.filter((entry) => isObjectAlive(entry.object) && entry.until > now);
    for (const entry of mobSpawnSideEffects) protectSpawnedMobNetworkState(entry.object);
}

function getMobSpawnDataName(): string {
    try {
        const spawnGroupClass = AssemblyCSharp.class("AnimalCompany.NetworkedMobSpawnGroup");
        const groups = Resources.method("FindObjectsOfTypeAll", 0).inflate(spawnGroupClass).invoke();
        for (let index = 0; index < getManagedSequenceLength(groups); index++) {
            const group = getManagedSequenceItem(groups, index);
            if (!isObjectAlive(group)) continue;
            try {
                const rawName = group.field("_spawnDataName").value;
                const name = String(rawName?.content ?? rawName ?? "").trim();
                if (name.length > 0 && name !== "null") return name;
            } catch (_) {}
        }
    } catch (_) {}
    return "NetworkedMobSpawnGroup";
}

function discoverMobSpawnMethods(): any[] {
    if (cachedMobSpawnMethods.length > 0) return cachedMobSpawnMethods;
    const candidates: Array<{ method: any; score: number }> = [];
    try {
        for (const method of PrefabGen.methods) {
            try {
                if (method.isGeneric || method.parameterCount < 1 || method.parameterCount > 8) continue;
                const name = String(method.name);
                const lower = name.toLowerCase();
                if (!((lower.indexOf("spawn") >= 0 && lower.indexOf("mob") >= 0) || lower === "mobspawn")) continue;
                let score = 20;
                if (lower === "spawnmobnearby") score += 120;
                else if (lower === "spawnmobasync") score += 110;
                else if (lower.startsWith("spawnmob")) score += 90;
                if (method.parameters.some((parameter: any) => String(parameter.type.name).indexOf("MobID") >= 0)) score += 40;
                if (method.parameters.some((parameter: any) => String(parameter.type.name).indexOf("Vector3") >= 0)) score += 20;
                candidates.push({ method, score });
            } catch (_) {}
        }
    } catch (_) {}
    candidates.sort((a, b) => b.score - a.score);
    cachedMobSpawnMethods = candidates.map((entry) => entry.method);
    if (cachedMobSpawnMethods.length > 0) {
        console.log(`[Null] discovered mob spawn methods: ${cachedMobSpawnMethods.map((method) => `${method.name}/${method.parameterCount}`).join(", ")}`);
    }
    return cachedMobSpawnMethods;
}

function makeMobSpawnData(mobEnum: any, mobId: number, pos: any, rot: any, spawnDataName: any): any {
    try {
        const dataClass = AssemblyCSharp.class("AnimalCompany.MobSpawnData");
        const data = dataClass.alloc();
        for (const field of dataClass.fields ?? []) {
            try {
                if (field.isStatic) continue;
                const name = String(field.name ?? "").toLowerCase();
                const typeName = String(field.type?.name ?? "").toLowerCase();
                if (/mobid/.test(typeName) || /mobid|mobtype|mobenum/.test(name)) field.bind(data).value = mobEnum;
                else if (/vector3/.test(typeName) || /position|location|spawnpoint/.test(name)) field.bind(data).value = pos;
                else if (/quaternion/.test(typeName) || /rotation/.test(name)) field.bind(data).value = rot || identityQuaternion;
                else if (/string/.test(typeName) || /name|spawn/.test(name)) field.bind(data).value = spawnDataName;
                else if (/int|uint|short|byte/.test(typeName) || /id/.test(name)) field.bind(data).value = mobId;
                else if (/boolean|bool/.test(typeName)) field.bind(data).value = true;
            } catch (_) {}
        }
        return data;
    } catch (_) {
        return NULL;
    }
}

function invokeDiscoveredMobSpawn(method: any, instance: any, mobEnum: any, mobId: number, pos: any, rot: any, beforeSpawn: any, afterSpawn: any, spawnDataName: any): boolean {
    const args: any[] = [];
    let numericIndex = 0;
    for (const parameter of method.parameters) {
        const typeName = String(parameter.type.name);
        const lower = typeName.toLowerCase();
        if (lower.indexOf("mobspawndata") >= 0) args.push(makeMobSpawnData(mobEnum, mobId, pos, rot, spawnDataName));
        else if (lower.indexOf("mobid") >= 0) args.push(mobEnum);
        else if (lower.indexOf("vector3") >= 0) args.push(pos);
        else if (lower.indexOf("quaternion") >= 0) args.push(rot || identityQuaternion);
        else if (lower.indexOf("networkrunner.onbeforespawned") >= 0 || lower.indexOf("onbeforespawned") >= 0) args.push(beforeSpawn);
        else if (lower.indexOf("networkobjectspawndelegate") >= 0 || lower.indexOf("spawndelegate") >= 0) args.push(afterSpawn);
        else if (lower.indexOf("networkrunner") >= 0) args.push(getNetworkRunnerInstance());
        else if (lower === "system.string" || lower === "string") args.push(spawnDataName);
        else if (lower === "system.single" || lower === "single" || lower === "system.double" || lower === "double") args.push(8);
        else if (lower === "system.int32" || lower === "int32" || lower === "system.uint32" || lower === "uint32") {
            args.push(numericIndex++ === 0 ? mobId : 1);
        } else if (lower === "system.boolean" || lower === "boolean") args.push(true);
        else args.push(makeDefaultValueForType(parameter.type));
    }

    networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 2500);
    try {
        const result = method.invoke(...args);
        if (typeof result !== "boolean" || result) return true;
    } catch (_) {}
    if (isObjectAlive(instance)) {
        try {
            const result = method.bind(instance).invoke(...args);
            if (typeof result !== "boolean" || result) return true;
        } catch (_) {}
    }
    return false;
}

function getMobControllerCountNear(position: any, radius = 12): number {
    try {
        const mobController = AssemblyCSharp.class("AnimalCompany.MobController");
        const objects = Resources.method("FindObjectsOfTypeAll", 0).inflate(mobController).invoke();
        let count = 0;
        for (let index = 0; index < getManagedSequenceLength(objects); index++) {
            const controller = getManagedSequenceItem(objects, index);
            if (!isObjectAlive(controller)) continue;
            try {
                const gameObject = controller.method("get_gameObject").invoke();
                const scene = gameObject.method("get_scene").invoke();
                if (!scene.method("IsValid").invoke() || !scene.method("get_isLoaded").invoke()) continue;
                const distance = Number(Vector3.method("Distance", 2).invoke(getObjectTransform(controller).method("get_position").invoke(), position));
                if (distance <= radius) count++;
            } catch (_) {}
        }
        return count;
    } catch (_) {
        return 0;
    }
}

function generateMobWithRpc(mobId: number, pos: any, rot: any, prefabGeneratorInstance: any): boolean {
    try {
        const runner = getNetworkRunnerInstance();
        if (!isObjectAlive(runner)) return false;
        const prefabTypeClass = PrefabGen.tryNested("PrefabType");
        let mobPrefabType: any = 1;
        if (prefabTypeClass) {
            for (const field of prefabTypeClass.fields) {
                try {
                    if (field.isStatic && /mob/i.test(String(field.name))) {
                        mobPrefabType = field.value;
                        break;
                    }
                } catch (_) {}
            }
        }
        networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 3000);
        const generate = PrefabGen.method("RPC_GeneratePrefab", 5);
        try { generate.invoke(runner, mobPrefabType, mobId, pos, rot || identityQuaternion); return true; } catch (_) {}
        if (isObjectAlive(prefabGeneratorInstance)) {
            try { generate.bind(prefabGeneratorInstance).invoke(runner, mobPrefabType, mobId, pos, rot || identityQuaternion); return true; } catch (_) {}
        }
    } catch (_) {}
    return false;
}

function spawnMobPrefabFallback(mob: { id: number; name: string }, pos: any, rot: any): boolean {
    const names = mob.id >= 50 && mob.id <= 52
        ? [mob.name, `${mob.name}Controller`, "UFO", "UFOController", "mob_ufo_easy"]
        : [mob.name, `${mob.name}Controller`, `Mob${mob.name}`, `${mob.name}Mob`];
    for (const prefabName of names) {
        const spawned = spawnNetworkPrefab(prefabName, pos, rot || identityQuaternion);
        if (isObjectAlive(spawned)) return true;
    }
    return isObjectAlive(spawnLocalPrefabFallback(names, pos, rot || identityQuaternion));
}

function invokeNamedMobSpawnMethods(mobEnum: any, mobId: number, pos: any, rot: any, beforeSpawn: any, afterSpawn: any, spawnDataName: any, instance: any): boolean {
    const methodNames = new Set(["spawnmob", "spawnmobnearby", "spawnmobs"]);
    const owners: Array<{ klass: any; instance: any }> = [{ klass: PrefabGen, instance }];
    for (const className of [
        "AnimalCompany.MobSpawnable",
        "AnimalCompany.NetworkedMobSpawnGroup",
        "AnimalCompany.MobSpawner",
        "AnimalCompany.MobSpawnManager",
        "AnimalCompany.SimpleMobSpawner",
        "AnimalCompany.PointMobSpawner",
        "AnimalCompany.HordeMobSpawner",
    ]) {
        try {
            const klass = AssemblyCSharp.class(className);
            const instances = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke();
            for (let index = 0; index < getManagedSequenceLength(instances); index++) {
                const candidate = getManagedSequenceItem(instances, index);
                if (isObjectAlive(candidate)) owners.push({ klass, instance: candidate });
            }
        } catch (_) {}
    }
    for (const owner of owners) {
        try {
            for (const method of owner.klass.methods ?? []) {
                if (!methodNames.has(String(method.name).toLowerCase())) continue;
                if (invokeDiscoveredMobSpawn(method, owner.instance, mobEnum, mobId, pos, rot, beforeSpawn, afterSpawn, spawnDataName)) {
                    console.log(`[Null] spawned MobID ${mobId} through ${owner.klass.name}.${method.name}`);
                    return true;
                }
            }
        } catch (_) {}
    }
    return false;
}

function spawnMobById(mobId: number, pos: any, rot: any): boolean {
    armMobSpawnSupport(15000);
    const now = Date.now();
    if (now < mobSpawnInFlightUntil) return false;
    mobSpawnInFlightUntil = now + (menuPerformanceMode ? 120 : 60);
    const mob = mobIDs.find((entry) => entry.id === mobId) ?? { id: mobId, name: `Mob${mobId}` };
    const mobEnum = resolveMobEnumValue(mob.id, mob.name);
    const spawnDataName = Il2Cpp.string(getMobSpawnDataName());
    const prefabGeneratorInstance = getPrefabGeneratorInstance();
    const beforeSpawn = getMobBeforeSpawnDelegate();
    const afterSpawn = createMobSpawnFinishedDelegate(pos);

    if (spawnMobWithDabeansPath(mobEnum, pos, rot || identityQuaternion)) {
        recentMobSpawnTimes.push(now);
        return true;
    }

    try {
        const finalRotation = rot || identityQuaternion;
        const before = isObjectAlive(beforeSpawn) ? beforeSpawn : NULL;
        const after = isObjectAlive(afterSpawn) ? afterSpawn : NULL;
        const spawnName = spawnDataName || Il2Cpp.string("NetworkedMobSpawnGroup");
        const asyncSpawn = PrefabGen.method("SpawnMobAsync", 6).overload(
            "AnimalCompany.MobID", "UnityEngine.Vector3", "UnityEngine.Quaternion",
            "Fusion.NetworkRunner.OnBeforeSpawned", "Fusion.NetworkObjectSpawnDelegate", "System.String",
        );
        try {
            asyncSpawn.invoke(mobEnum, pos, finalRotation, before, after, spawnName);
            recentMobSpawnTimes.push(now);
            return true;
        } catch (_) {}
        if (isObjectAlive(prefabGeneratorInstance)) {
            try {
                asyncSpawn.bind(prefabGeneratorInstance).invoke(mobEnum, pos, finalRotation, before, after, spawnName);
                recentMobSpawnTimes.push(now);
                return true;
            } catch (_) {}
        }

        for (const [methodName, parameterCount, args] of [
            ["SpawnMob", 4, [mobEnum, pos, finalRotation, NULL]],
            ["SpawnMob", 5, [mobEnum, pos, finalRotation, NULL, spawnName]],
            ["SpawnMobNearbyAsync", 6, [mobEnum, pos, 8, before, after, spawnName]],
            ["SpawnMobNearbyPlayerAsync", 5, [mobEnum, 8, before, after, spawnName]],
        ] as Array<[string, number, any[]]>) {
            try {
                PrefabGen.method(methodName, parameterCount).invoke(...args);
                recentMobSpawnTimes.push(now);
                return true;
            } catch (_) {}
            if (isObjectAlive(prefabGeneratorInstance)) {
                try {
                    PrefabGen.method(methodName, parameterCount).bind(prefabGeneratorInstance).invoke(...args);
                    recentMobSpawnTimes.push(now);
                    return true;
                } catch (_) {}
            }
        }
    } catch (e) {
        console.error(`[Null] mob spawn failed for MobID ${mobId}:`, e);
    }

    if (invokeNamedMobSpawnMethods(mobEnum, mob.id, pos, rot || identityQuaternion, beforeSpawn, afterSpawn, spawnDataName, prefabGeneratorInstance)) {
        recentMobSpawnTimes.push(now);
        return true;
    }

    for (const method of discoverMobSpawnMethods()) {
        if (!invokeDiscoveredMobSpawn(method, prefabGeneratorInstance, mobEnum, mob.id, pos, rot || identityQuaternion, beforeSpawn, afterSpawn, spawnDataName)) continue;
        recentMobSpawnTimes.push(now);
        console.log(`[Null] spawned MobID ${mobId} through discovered spawn method ${method.name}`);
        return true;
    }
    if (generateMobWithRpc(mob.id, pos, rot || identityQuaternion, prefabGeneratorInstance)) {
        recentMobSpawnTimes.push(now);
        console.log(`[Null] spawned MobID ${mobId} through RPC prefab generation`);
        return true;
    }
    if (spawnMobPrefabFallback(mob, pos, rot || identityQuaternion)) {
        recentMobSpawnTimes.push(now);
        console.log(`[Null] spawned MobID ${mobId} through prefab fallback`);
        return true;
    }
    console.log(`[Null] safe mob spawn path rejected MobID ${mobId} (${mob.name})`);
    return false;
}

function getMomBossTargets(): any[] {
    const targets: any[] = [];
    const seen = new Set<string>();
    const add = (value: any): void => {
        try {
            if (!isObjectAlive(value)) return;
            const valueClassName = String(value.class?.name ?? "").toLowerCase();
            const gameObject = valueClassName.indexOf("gameobject") >= 0
                ? value
                : value.method("get_gameObject").invoke();
            if (!isLoadedSceneGameObject(gameObject)) return;
            const transform = getObjectTransform(value);
            if (!isObjectAlive(transform)) return;
            const key = String(transform.handle);
            if (seen.has(key)) return;
            seen.add(key);
            targets.push(value);
        } catch (_) {}
    };

    for (const className of [
        "AnimalCompany.MomBossController",
        "AnimalCompany.MomBossView",
        "AnimalCompany.MomBossGameBehaviour",
        "AnimalCompany.MomBossAnimationEventReceiver",
        "AnimalCompany.MomBoss",
        "AnimalCompany.MomBossBehaviour",
        "AnimalCompany.CircusMomController",
        "AnimalCompany.MomBossAI",
        "AnimalCompany.BossMomController",
    ]) {
        try {
            const klass = AssemblyCSharp.class(className);
            const instances = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke();
            for (let index = 0; index < getManagedSequenceLength(instances); index++) add(getManagedSequenceItem(instances, index));
            if (targets.length > 0 && className === "AnimalCompany.MomBossController") return targets;
        } catch (_) {}
    }

    if (targets.length > 0) return targets;
    try {
        const objects = Resources.method("FindObjectsOfTypeAll", 0).inflate(GameObject).invoke();
        for (let index = 0; index < getManagedSequenceLength(objects); index++) {
            const gameObject = getManagedSequenceItem(objects, index);
            if (!isObjectAlive(gameObject)) continue;
            let name = "";
            try { name = String(gameObject.method("get_name").invoke()?.content ?? "").toLowerCase(); } catch (_) {}
            if (!/(mom.*boss|boss.*mom|circus.*mom)/i.test(name)) continue;
            add(gameObject);
        }
    } catch (_) {}
    return targets;
}

function getMomBossTransform(): any {
    const targets = getMomBossTargets();
    if (targets.length <= 0) return null;
    for (const target of targets) {
        try {
            const name = String(target.class?.name ?? "").toLowerCase();
            if (name.indexOf("controller") >= 0) return getObjectTransform(target);
        } catch (_) {}
    }
    try { return getObjectTransform(targets[0]); } catch (_) { return null; }
}

const MOM_BOSS_AREA_VHS_IDS = [
    "item_quest_vhs_circus",
    "item_quest_vhs_circus_boss",
    "item_quest_vhs_circus_day",
    "item_quest_vhs_circus_ext",
    "item_quest_vhs_circus_fac",
];
let momBossAreaIndex = 0;
let momBossAreaNextAttemptAt = 0;

function enterMomBossArea(): boolean {
    if (momBossAreaIndex >= MOM_BOSS_AREA_VHS_IDS.length) momBossAreaIndex = 0;
    const itemId = MOM_BOSS_AREA_VHS_IDS[momBossAreaIndex++];
    const entered = enterVhsArea(itemId);
    momBossAreaNextAttemptAt = Date.now() + 4500;
    console.log(`[Null] searching Circus Mom through ${itemId}: ${entered ? "transition requested" : "area unavailable"}`);
    return entered;
}

function teleportAllPlayersToMomBoss(): void {
    const bossTransform = getMomBossTransform();
    if (!isObjectAlive(bossTransform)) {
        pendingMomBossTeleportUntil = Date.now() + 24000;
        pendingMomBossTeleportCheckAt = 0;
        momBossAreaIndex = 0;
        momBossAreaNextAttemptAt = 0;
        if (!enterMomBossArea()) console.log("[Null] Circus Mom area could not be selected");
        return;
    }
    try {
        const bossPosition = vec3Tuple(bossTransform.method("get_position").invoke());
        rpcProtectionTeleportBypassUntil = Date.now() + 12000;
        rpcProtectionPortalBypassUntil = Date.now() + 12000;
        rpcProtectionOutboundBypassUntil = Date.now() + 12000;
        teleportTo(bossPosition, 0.8);
        let moved = 0;
        const players = getAllNetPlayersList(false);
        for (let index = 0; index < players.length; index++) {
            const angle = (Math.PI * 2 * index) / Math.max(1, players.length);
            const targetPosition: Vec3Tuple = [
                bossPosition[0] + Math.cos(angle) * 1.2,
                bossPosition[1] + 0.45 + ((index % 3) * 0.22),
                bossPosition[2] + Math.sin(angle) * 1.2,
            ];
            if (teleportRemotePlayer(players[index], targetPosition)) moved++;
        }
        console.log(`[Null] teleported you and ${moved} player(s) to Circus Mom`);
    } catch (e) {
        console.error("[Null] TP all to Mom boss error:", e);
    }
}

function runPendingMomBossTeleport(): void {
    if (pendingMomBossTeleportUntil <= 0) return;
    const now = Date.now();
    if (now > pendingMomBossTeleportUntil) {
        pendingMomBossTeleportUntil = 0;
        pendingMomBossTeleportCheckAt = 0;
        momBossAreaIndex = 0;
        console.log("[Null] Circus Mom was not found in the available circus scenes");
        return;
    }
    if (now < pendingMomBossTeleportCheckAt) return;
    pendingMomBossTeleportCheckAt = now + 450;
    if (isObjectAlive(getMomBossTransform())) {
        pendingMomBossTeleportUntil = 0;
        pendingMomBossTeleportCheckAt = 0;
        teleportAllPlayersToMomBoss();
        return;
    }
    if (now >= momBossAreaNextAttemptAt) enterMomBossArea();
}

function killMomBoss(): void {
    const targets = getMomBossTargets();
    if (targets.length <= 0) {
        console.log("[Null] Circus Mom boss is not loaded in this lobby");
        return;
    }
    let changed = 0;
    for (const target of targets) {
        let touched = false;
        for (const setter of ["set_momHealth", "set_MomHealth", "set_health", "set_Health", "set_currentHealth", "set_CurrentHealth"]) {
            try { target.method(setter, 1).invoke(0); touched = true; } catch (_) {}
        }
        for (const fieldName of ["momHealth", "_momHealth", "n_momHealth", "health", "_health", "currentHealth", "_currentHealth"]) {
            try { target.field(fieldName).value = 0; touched = true; } catch (_) {}
        }
        for (const methodName of ["RPC_KillBoss", "KillBoss", "RPC_Kill", "Kill", "RPC_Die", "Die", "SetDead", "OnKilled"]) {
            if (tryCallObjectMethodNames(target, [methodName], 0)) touched = true;
        }
        for (const methodName of ["TakeDamage", "Damage", "ApplyDamage", "RPC_Damage", "RPC_TakeDamage"]) {
            for (const args of [[999999], [999999, NULL], [999999, [0, 0, 0], NULL]]) {
                try {
                    target.method(methodName, args.length).invoke(...args);
                    touched = true;
                    break;
                } catch (_) {}
            }
        }
        if (touched) changed++;
    }
    console.log(`[Null] applied Circus Mom kill action to ${changed} target component(s)`);
}

function killMobObject(target: any): boolean {
    if (!isObjectAlive(target)) return false;
    let changed = false;
    const components: any[] = [target];
    const addComponent = (value: any): void => {
        if (!isObjectAlive(value)) return;
        if (!components.some((candidate) => sameIl2CppObject(candidate, value))) components.push(value);
    };
    try {
        const gameObject = target.method("get_gameObject").invoke();
        addComponent(gameObject);
        for (const className of [
            "AnimalCompany.Health", "AnimalCompany.MobHealth", "AnimalCompany.EnemyHealth",
            "AnimalCompany.MobController", "AnimalCompany.EnemyController",
        ]) {
            try {
                const klass = AssemblyCSharp.class(className);
                const found = gameObject.method("GetComponentsInChildren", 1).inflate(klass).invoke(true);
                for (let index = 0; index < getManagedSequenceLength(found); index++) addComponent(getManagedSequenceItem(found, index));
            } catch (_) {}
        }
    } catch (_) {}

    for (const component of components) {
        for (const setter of ["set_n_isDie", "set_isDie", "set_IsDead", "set_isDead", "set_dead", "set_Dead", "set_isKilled", "set_IsKilled"]) {
            try { component.method(setter, 1).invoke(true); changed = true; } catch (_) {}
        }
        for (const setter of ["set_n_momHealth", "set_momHealth", "set_health", "set_Health", "set_currentHealth", "set_CurrentHealth", "set_hp", "set_Hp", "set_currentHp", "set_CurrentHp"]) {
            try { component.method(setter, 1).invoke(0); changed = true; } catch (_) {}
        }
        for (const fieldName of ["_isDie", "isDie", "_isDieLoca", "n_isDie", "isDead", "_isDead", "dead", "_dead", "isKilled", "_isKilled"]) {
            try { component.field(fieldName).value = true; changed = true; } catch (_) {}
        }
        for (const fieldName of ["_momHealth", "momHealth", "n_momHealth", "health", "_health", "currentHealth", "_currentHealth", "hp", "_hp", "currentHp", "_currentHp"]) {
            try { component.field(fieldName).value = 0; changed = true; } catch (_) {}
        }
        for (const methodName of ["RPC_DoMobDie", "RPC_DoEnemyDie", "RPC_SetDead", "RPC_Kill", "NetworkKill", "ServerKill", "Kill", "Die", "KillMob", "KillBoss", "OnKilled", "OnDeath", "OnMobDeath"]) {
            if (tryCallObjectMethodNames(component, [methodName], 0)) changed = true;
        }
        for (const methodName of ["RPC_TakeDamage", "TakeDamage", "ApplyDamage", "Damage", "DealDamage", "Hit"]) {
            for (const args of [[999999], [999999, NULL], [999999, [0, 0, 0], NULL], [999999, [0, 0, 0], NULL, true]]) {
                try {
                    component.method(methodName, args.length).invoke(...args);
                    changed = true;
                    break;
                } catch (_) {}
            }
        }
    }
    return changed;
}

function getLoadedMobTargets(): any[] {
    const targets: any[] = [];
    const seen = new Set<string>();
    const addTarget = (target: any): void => {
        if (!isObjectAlive(target)) return;
        try {
            const gameObject = target.method("get_gameObject").invoke();
            if (!isLoadedSceneGameObject(gameObject)) return;
            const transform = getObjectTransform(target);
            if (!isObjectAlive(transform)) return;
            const key = String(transform.handle);
            if (key && seen.has(key)) return;
            if (key) seen.add(key);
            targets.push(target);
        } catch (_) {}
    };
    const mobClassNames = [
        "AnimalCompany.MobController", "AnimalCompany.Mob", "AnimalCompany.MobBehaviour", "AnimalCompany.MobView",
        "AnimalCompany.EnemyController", "AnimalCompany.Enemy", "AnimalCompany.EnemyBehaviour",
        "AnimalCompany.CreatureController", "AnimalCompany.Creature", "AnimalCompany.AnimalController",
        "AnimalCompany.HostileController", "AnimalCompany.NpcController", "AnimalCompany.MomBossController",
        "AnimalCompany.MomBoss", "AnimalCompany.CircusMomController",
    ];
    for (const className of mobClassNames) {
        try {
            const klass = AssemblyCSharp.class(className);
            const objects = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke();
            for (let index = 0; index < getManagedSequenceLength(objects); index++) addTarget(getManagedSequenceItem(objects, index));
        } catch (_) {}
    }

    return targets;
}

function killAllMobs(): void {
    killAllMobsQueue = getLoadedMobTargets();
    console.log(`[Null] queued kill-all-mobs for ${killAllMobsQueue.length} loaded mob(s)`);
}

function runKillAllMobsQueue(): void {
    if (killAllMobsQueue.length <= 0) return;
    let budget = menuPerformanceMode ? 2 : 5;
    let killed = 0;
    while (budget-- > 0 && killAllMobsQueue.length > 0) {
        const target = killAllMobsQueue.shift();
        if (isObjectAlive(target) && killMobObject(target)) killed++;
    }
    if (killAllMobsQueue.length <= 0) console.log(`[Null] finished kill-all-mobs pass (${killed} targets changed)`);
}

function playSelectedVfxAt(position: any): boolean {
    const selectedVfx = getSelectedVfx();
    const vfxId = selectedVfx.id === 255 ? 174 : selectedVfx.id;
    let vfxValue: any = vfxId;
    for (const className of ["AnimalCompany.VFX", "AnimalCompany.VFX.VFX", "AnimalCompany.VFXTypes"]) {
        try {
            const enumClass = AssemblyCSharp.class(className);
            vfxValue = enumClass.field(selectedVfx.name).value;
            break;
        } catch (_) {}
    }
    const runner = getNetworkRunnerInstance();
    if (!isObjectAlive(runner)) {
        console.log("[Null] VFX dispatch has no active network runner");
        return false;
    }

    rpcProtectionOutboundBypassUntil = Date.now() + 250;
    networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 1000);
    try {
        ParticleManagerClass.method("RPC_PlayVFX", 4).invoke(runner, vfxValue, position, identityQuaternion);
        return true;
    } catch (_) {}
    try {
        ParticleManagerClass.method("RPC_PlayVFXRemoteOnly", 4).invoke(runner, vfxValue, position, identityQuaternion);
        return true;
    } catch (_) {}

    if (cachedVfxMethods.length <= 0) {
        const owners: any[] = [];
        for (const owner of [ParticleManagerClass, VFXManagerClass]) if (owner) owners.push(owner);
        for (const className of ["AnimalCompany.NetworkVFX", "AnimalCompany.VFX.NetworkVFX"]) {
            try { owners.push(AssemblyCSharp.class(className)); } catch (_) {}
        }
        const candidates: Array<{ owner: any; method: any; score: number }> = [];
        for (const owner of owners) {
            for (const method of owner.methods) {
                try {
                    if (method.isGeneric || method.parameterCount < 2 || method.parameterCount > 6) continue;
                    const name = String(method.name);
                    if (!/^RPC_|NetworkVFX/i.test(name) || !/vfx|effect|particle/i.test(name)) continue;
                    let score = 10;
                    if (name === "RPC_PlayVFX") score += 100;
                    else if (name.indexOf("RPC_") === 0) score += 65;
                    if (method.parameters.some((parameter: any) => String(parameter.type.name).indexOf("Vector3") >= 0)) score += 20;
                    candidates.push({ owner, method, score });
                } catch (_) {}
            }
        }
        candidates.sort((a, b) => b.score - a.score);
        cachedVfxMethods = candidates.map((entry) => ({ owner: entry.owner, method: entry.method }));
    }

    for (const entry of cachedVfxMethods) {
        const args: any[] = [];
        let usedVfx = false;
        for (const parameter of entry.method.parameters) {
            const lower = String(parameter.type.name).toLowerCase();
            if (lower.indexOf("networkrunner") >= 0) args.push(runner);
            else if (lower.indexOf("vector3") >= 0) args.push(position);
            else if (lower.indexOf("quaternion") >= 0) args.push(identityQuaternion);
            else if (lower.indexOf("vfx") >= 0) { args.push(vfxValue); usedVfx = true; }
            else if (lower.indexOf("rpcinfo") >= 0) args.push(makeDefaultValueForType(parameter.type));
            else if (!usedVfx && (lower.indexOf("int") >= 0 || lower.indexOf("byte") >= 0 || parameter.type.class?.isEnum)) {
                args.push(vfxValue);
                usedVfx = true;
            } else args.push(makeDefaultValueForType(parameter.type));
        }

        rpcProtectionOutboundBypassUntil = Date.now() + 250;
        try {
            entry.method.invoke(...args);
            return true;
        } catch (_) {}
        for (const fieldName of ["_instance", "<Instance>k__BackingField", "Instance", "instance"]) {
            try {
                const instance = entry.owner.field(fieldName).value;
                if (!isObjectAlive(instance)) continue;
                entry.method.bind(instance).invoke(...args);
                return true;
            } catch (_) {}
        }
    }

    console.log(`[Null] no VFX method accepted ${vfxId} (${selectedVfx.name})`);
    return false;
}

function tryCallObjectMethodNames(obj: any, names: string[], parameterCount = -1, ...args: any[]): boolean {
    if (!isObjectAlive(obj)) return false;
    for (const name of names) {
        try {
            const classMethod = parameterCount >= 0 ? obj.class.method(name, parameterCount) : obj.class.method(name);
            invokeInstance(classMethod, obj, ...args);
            return true;
        } catch (_) {}
        try {
            const method = parameterCount >= 0 ? obj.method(name, parameterCount) : obj.method(name);
            method.invoke(...args);
            return true;
        } catch (_) {}
    }
    return false;
}

function requestItemAuthorityDeep(obj: any, seen = new Set<string>()): void {
    if (!isObjectAlive(obj)) return;
    let key = "";
    try { key = String(obj.handle); } catch (_) {}
    if (key && seen.has(key)) return;
    if (key) seen.add(key);

    for (const methodName of ["RequestStateAuthority", "RequestInputAuthority", "TakeOwnership", "ClaimOwnership"]) {
        tryCallObjectMethodNames(obj, [methodName], 0);
    }
    for (const getter of ["get_Object", "get_NetworkObject", "get_networkObject"]) {
        try {
            const networkObject = obj.method(getter).invoke();
            if (!isObjectAlive(networkObject)) continue;
            requestItemAuthorityDeep(networkObject, seen);
        } catch (_) {}
    }
    try {
        const runner = obj.method("get_Runner").invoke();
        if (isObjectAlive(runner)) {
            tryCallObjectMethodNames(runner, ["RequestStateAuthority"], 1, obj);
            tryCallObjectMethodNames(runner, ["RequestInputAuthority"], 1, obj);
        }
    } catch (_) {}
    try {
        const gbo = getAnyGBO(obj);
        if (isObjectAlive(gbo) && !sameIl2CppObject(gbo, obj)) requestItemAuthorityDeep(gbo, seen);
    } catch (_) {}
}

function forceMovePlayerItemLikeSteal(item: any, worldPos: any, holdInHand = false, hand: any = null): boolean {
    if (!isObjectAlive(item)) return false;
    try {
        let itemGo = item;
        try {
            const candidate = item.method("get_gameObject").invoke();
            if (isObjectAlive(candidate)) itemGo = candidate;
        } catch (_) {}

        const rootGo = getRootGameObject(itemGo) ?? itemGo;

        for (const target of [item, itemGo, rootGo]) {
            tryCallObjectMethodNames(target, ["ForceDrop", "Drop", "Release", "ForceReleaseIfHolding", "ReleaseGrabHandles", "ReleaseHeldObject", "DropHeldObject", "Detach", "DetachFromPlayer", "Unequip", "UngrabAllHandles"], 0);
            requestItemAuthorityDeep(target);
        }

        const body = getObjectRigidbody(rootGo);
        if (isObjectAlive(body)) {
            try { body.method("set_isKinematic").invoke(true); } catch (_) {}
            try { body.method("set_detectCollisions").invoke(false); } catch (_) {}
            try { body.method("set_velocity").invoke([0, 0, 0]); } catch (_) {}
            try { body.method("set_angularVelocity").invoke([0, 0, 0]); } catch (_) {}
        }

        for (const target of [item, itemGo, rootGo]) {
            tryCallObjectMethodNames(target, ["RPC_Teleport", "TeleportTo", "SetWorldPosition", "SetPosition", "RPC_SetPosition", "RPC_SetWorldPosition"], 1, worldPos);
            try { getObjectTransform(target).method("set_position").invoke(worldPos); } catch (_) {}
        }
        if (holdInHand && isObjectAlive(hand)) {
            try {
                const itemTransform = getObjectTransform(rootGo);
                const handTransform = getObjectTransform(hand);
                if (isObjectAlive(itemTransform) && isObjectAlive(handTransform)) itemTransform.method("SetParent", 2).invoke(handTransform, true);
            } catch (_) {}
        }

        if (isObjectAlive(body)) {
            try { body.method("set_detectCollisions").invoke(!holdInHand); } catch (_) {}
            try { body.method("set_isKinematic").invoke(holdInHand); } catch (_) {}
            try { body.method("set_useGravity").invoke(!holdInHand); } catch (_) {}
            try { body.method("set_velocity").invoke([0, 0, 0]); } catch (_) {}
        }
        return true;
    } catch (_) {
        return false;
    }
}

function stabilizeHandPlacedItem(item: any, worldPos: any): void {
    if (!isObjectAlive(item)) return;
    let itemGo = item;
    try {
        const candidate = item.method("get_gameObject").invoke();
        if (isObjectAlive(candidate)) itemGo = candidate;
    } catch (_) {}
    const rootGo = getRootGameObject(itemGo) ?? itemGo;
    let name = "";
    try { name = `${getGrabbableItemId(item)} ${getUnityObjectName(rootGo)}`.toLowerCase(); } catch (_) {}
    if (name.indexOf("hell") < 0) return;

    requestItemAuthorityDeep(item);
    try { getObjectTransform(rootGo).method("set_position").invoke(worldPos); } catch (_) {}
    const body = getObjectRigidbody(rootGo);
    if (!isObjectAlive(body)) return;
    try { body.method("set_isKinematic").invoke(true); } catch (_) {}
    try { body.method("set_detectCollisions").invoke(true); } catch (_) {}
    try { body.method("set_useGravity").invoke(false); } catch (_) {}
    try { body.method("set_velocity").invoke([0, 0, 0]); } catch (_) {}
    try { body.method("set_angularVelocity").invoke([0, 0, 0]); } catch (_) {}
}

function collectPlayerItemCandidates(player: any): Array<{ anchor: any; held: any }> {
    const candidates: Array<{ anchor: any; held: any }> = [];
    const seen = new Set<string>();
    const add = (value: any, anchor: any = null): void => {
        if (!isObjectAlive(value)) return;
        let held: any = value;
        for (const getter of ["get_grabbableObject", "get_heldObject", "get_attachedObject", "get_grabbable", "get_item"]) {
            try {
                const child = held.method(getter, 0).invoke();
                if (isObjectAlive(child)) { held = child; break; }
            } catch (_) {}
        }
        let item = getAnyGBO(held);
        if (!isObjectAlive(item)) item = held;
        try {
            const key = String(item.handle);
            if (seen.has(key)) return;
            seen.add(key);
        } catch (_) {}
        if (isObjectAlive(item)) candidates.push({ anchor, held: item });
    };
    const addCollection = (value: any): void => {
        if (!isObjectAlive(value)) return;
        try { value.method("get_gameObject", 0); add(value); } catch (_) {}
        try { forEachManagedCollectionValue(value, (entry) => add(entry)); } catch (_) {}
    };

    const owners = [player, getPlayerControllerComponent(player)];
    const collectionMethods = [
        "get_anchors", "get_itemAnchors", "get_handAnchors", "get_attachedAnchors", "get_bodyAnchors",
        "get_backAnchor", "get_hipAnchor", "get_leftHipAnchor", "get_rightHipAnchor",
        "get_attachedItems", "get_heldItems", "get_equippedItems", "get_inventoryItems", "get_items",
        "get_backpackItems", "get_backItems", "get_hipItems",
    ];
    const collectionFields = [
        "anchors", "_anchors", "itemAnchors", "_itemAnchors", "handAnchors", "_handAnchors", "attachedAnchors", "_attachedAnchors",
        "backAnchor", "_backAnchor", "hipAnchor", "_hipAnchor", "leftHipAnchor", "_leftHipAnchor", "rightHipAnchor", "_rightHipAnchor",
        "attachedItems", "_attachedItems", "heldItems", "_heldItems", "equippedItems", "_equippedItems", "inventoryItems", "_inventoryItems",
        "items", "_items", "backpackItems", "_backpackItems", "backItems", "_backItems", "hipItems", "_hipItems",
    ];
    for (const owner of owners) {
        if (!isObjectAlive(owner)) continue;
        for (const methodName of collectionMethods) {
            try {
                const collection = owner.method(methodName, 0).invoke();
                if (methodName.toLowerCase().indexOf("anchor") >= 0) {
                    forEachManagedCollectionValue(collection, (anchor) => add(anchor, anchor));
                } else addCollection(collection);
            } catch (_) {}
        }
        for (const fieldName of collectionFields) {
            try {
                const value = owner.field(fieldName).value;
                if (fieldName.toLowerCase().indexOf("anchor") >= 0) forEachManagedCollectionValue(value, (anchor) => add(anchor, anchor));
                else addCollection(value);
            } catch (_) {}
        }
    }
    for (const handIndex of [0, 1]) {
        try { add(getPlayerHeldGrabbable(player, handIndex)); } catch (_) {}
    }

    try {
        const body = getPlayerBodyObject(player);
        const components = body.method("GetComponentsInChildren", 1).inflate(GBOClass).invoke(true);
        for (let index = 0; index < getManagedSequenceLength(components); index++) add(getManagedSequenceItem(components, index));
    } catch (_) {}
    return candidates;
}

function dropAllPlayerItems(player: any, deepScan = true): number {
    if (!isObjectAlive(player) || playerIsLocal(player)) return 0;

    const releaseNames = [
        "ForceDrop", "Drop", "Release", "ReleaseGrabHandle", "ReleaseGrabHandles",
        "ReleaseHeldObject", "DropHeldObject", "DropItem", "RPC_Drop", "TryDrop",
        "TryRelease", "ForceRelease", "Unequip", "UngrabAllHandles", "BreakGrabWithDistance",
    ];
    const heldItems: any[] = [];
    const allCandidates = deepScan ? collectPlayerItemCandidates(player) : [];
    for (const handIndex of [0, 1]) {
        try {
            const interactor = player.method("GetHandInteractor", 1).invoke(handIndex);
            if (!isObjectAlive(interactor)) continue;
            let anchor: any = null;
            try { anchor = interactor.field("_itemAnchor").value; } catch (_) {}
            if (!isObjectAlive(anchor)) {
                try { anchor = interactor.method("get_itemAnchor", 0).invoke(); } catch (_) {}
            }
            let held: any = null;
            if (isObjectAlive(anchor)) {
                try { held = anchor.method("get_grabbableObject", 0).invoke(); } catch (_) {}
            }
            if (!isObjectAlive(held)) {
                try { held = getPlayerHeldGrabbable(player, handIndex); } catch (_) {}
            }
            if (isObjectAlive(held)) heldItems.push(held);

            if (isObjectAlive(held)) requestItemAuthorityDeep(held);
            tryCallObjectMethodNames(interactor, releaseNames, -1);
            tryCallObjectMethodNames(interactor, releaseNames, 0);
            if (isObjectAlive(anchor)) {
                tryCallObjectMethodNames(anchor, ["RPC_UnattachObject", "UnattachObject"], -1);
                tryCallObjectMethodNames(anchor, ["RPC_UnattachObject", "UnattachObject"], 0);
                tryCallObjectMethodNames(anchor, ["RefreshCachedGrabbedObject"], 0);
            }
            if (isObjectAlive(held)) {
                tryCallObjectMethodNames(held, releaseNames, -1);
                tryCallObjectMethodNames(held, releaseNames, 0);
                tryCallObjectMethodNames(held, ["DetachFromBack", "DetachFromHip"], 0);
                tryCallObjectMethodNames(held, ["SetAttachedToBack", "SetAttachedToHip"], 1, false);
            }
        } catch (_) {}
    }

    let dropPosition: any = [0, 0.25, 0];
    try {
        const playerTransform = getObjectTransform(player);
        dropPosition = addVec3(playerTransform.method("get_position").invoke(), [0, 0.25, 0]);
    } catch (_) {}
    for (const candidate of allCandidates) {
        const item = candidate.held;
        if (!isObjectAlive(item)) continue;
        try {
            requestItemAuthorityDeep(item);
            if (isObjectAlive(candidate.anchor)) {
                tryCallObjectMethodNames(candidate.anchor, releaseNames, -1);
                tryCallObjectMethodNames(candidate.anchor, releaseNames, 0);
                tryCallObjectMethodNames(candidate.anchor, ["UnattachObject", "RPC_UnattachObject", "RefreshCachedGrabbedObject"], 0);
            }
            tryCallObjectMethodNames(item, releaseNames, -1);
            tryCallObjectMethodNames(item, releaseNames, 0);
            tryCallObjectMethodNames(item, [
                "DetachFromBack", "DetachFromHip", "DetachFromPlayer", "ReleaseAttachment", "Unattach", "UnattachObject",
            ], 0);
            tryCallObjectMethodNames(item, ["SetAttachedToBack", "SetAttachedToHip", "SetIsAttached"], 1, false);
            forceMovePlayerItemLikeSteal(item, dropPosition, false);
        } catch (_) {}
    }

    tryCallObjectMethodNames(player, ["ReleaseGrabHandles", "ReleaseHeldObject", "DropHeldObject", "DropItem"], -1);
    tryCallObjectMethodNames(player, ["ReleaseGrabHandles", "ReleaseHeldObject", "DropHeldObject", "DropItem"], 0);
    tryCallObjectMethodNames(player, ["DetachFromBack", "DetachFromHip"], 0);
    tryCallObjectMethodNames(player, ["SetAttachedToBack", "SetAttachedToHip"], 1, false);
    try {
        const dropAll = player.method("DropItemsIfHolding", 1);
        dropAll.invoke(buildNullableSpawnArg(dropAll.parameters[0].type, false, NULL));
    } catch (_) {}
    return Math.max(heldItems.length, allCandidates.length);
}

function queuePlayerDropRetry(player: any): void {
    if (!isObjectAlive(player) || playerIsLocal(player)) return;
    const existing = queuedPlayerDrops.find((entry) => sameIl2CppObject(entry.player, player));
    const now = Date.now();
    if (existing) {
        existing.nextAttemptAt = now + 180;
        existing.expiresAt = Math.max(existing.expiresAt, now + 1400);
        existing.attempts = 0;
        return;
    }
    queuedPlayerDrops.push({ player, nextAttemptAt: now + 280, expiresAt: now + 1500, attempts: 0 });
}

function runQueuedPlayerDrops(): void {
    if (!playerDropItemGunEnabled) {
        queuedPlayerDrops = [];
        return;
    }
    if (queuedPlayerDrops.length <= 0) return;
    const now = Date.now();
    const remaining: QueuedPlayerDrop[] = [];
    let workBudget = 1;
    for (const entry of queuedPlayerDrops) {
        if (!isObjectAlive(entry.player) || now >= entry.expiresAt) continue;
        if (now < entry.nextAttemptAt || workBudget <= 0) {
            remaining.push(entry);
            continue;
        }
        try {
            dropAllPlayerItems(entry.player, true);
            entry.attempts++;
            workBudget--;
            if (entry.attempts < 2) {
                entry.nextAttemptAt = now + 450;
                remaining.push(entry);
            }
        } catch (_) {
            entry.attempts++;
            entry.nextAttemptAt = now + 500;
            if (entry.attempts < 2) remaining.push(entry);
        }
    }
    queuedPlayerDrops = remaining;
}

function spawnItemById(itemId: string): any {
    try {
        const prefabGen = AssemblyCSharp.class("AnimalCompany.PrefabGen");
        const spawnMethod = prefabGen.method("SpawnItem", 5);
        return spawnMethod.invoke(Il2Cpp.string(itemId), NULL, NULL, NULL, NULL);
    } catch (e) {
        console.error("SpawnItem error:", e);
        return null;
    }
}


function getWhitelistGunTarget(gunData: any, requireWhitelisted = true, maxDistance = 8.0): any {
    const hitPlayer = resolveGunTargetPlayer(gunData, maxDistance);
    if (!isObjectAlive(hitPlayer) || playerIsLocal(hitPlayer)) return null;
    return { player: hitPlayer, id: getPlayerName(hitPlayer), blocked: false };
}

function spawnHeldItemDuplicateForPlayer(player: any, forwardSpeed = 14.0): boolean {
    try {
        if (!isObjectAlive(player)) return false;
        const held = getPlayerHeldGrabbable(player, 1) ?? getPlayerHeldGrabbable(player, 0);
        if (!isObjectAlive(held)) return false;

        const itemId = getGrabbableItemId(held);
        if (!itemId) return false;

        const handIndex = getPlayerHeldGrabbable(player, 1) === held ? 1 : 0;
        const handTf = getPlayerLaunchTransform(player, handIndex, held);
        if (!isObjectAlive(handTf)) return false;

        const forward = getLaunchForward(handTf, getObjectTransform(player));
        const up = getLaunchUp(handTf, forward);
        const rot = getLaunchRotation(handTf, forward, up);
        const pos = handTf.method("get_position").invoke();
        const spawnPos = Vector3.method("op_Addition").invoke(
            pos,
            Vector3.method("op_Addition").invoke(
                Vector3.method("op_Multiply", 2).invoke(forward, 0.42),
                Vector3.method("op_Multiply", 2).invoke(up, -0.02),
            ),
        );

        const spawned = spawnItemAtPos(itemId, spawnPos, rot);
        if (!isObjectAlive(spawned)) return false;

        try {
            const srcGbo = held.method("GetComponent", 1).inflate(GrabbableObject).invoke();
            const dstGbo = spawned.method("GetComponent", 1).inflate(GrabbableObject).invoke();
            if (isObjectAlive(srcGbo) && isObjectAlive(dstGbo)) {
                try { dstGbo.method("set_scaleModifier").invoke(srcGbo.method("get_scaleModifier").invoke()); } catch (_) {}
                try { dstGbo.method("set_colorHue").invoke(srcGbo.method("get_colorHue").invoke()); } catch (_) {}
                try { dstGbo.method("set_colorSaturation").invoke(srcGbo.method("get_colorSaturation").invoke()); } catch (_) {}
            }
        } catch (_) {}

        trySetObjectVelocity(spawned, Vector3.method("op_Addition").invoke(
            Vector3.method("op_Multiply", 2).invoke(forward, forwardSpeed),
            Vector3.method("op_Multiply", 2).invoke(up, 0.7),
        ));
        return true;
    } catch (_) {
        return false;
    }
}

function applyCustomItemVisualSettings(obj: any): void {
    if (!isObjectAlive(obj)) return;

    const gbo = getAnyGBO(obj);
    if (!gbo || gbo.isNull?.()) return;


    const desiredHue = clampCustomItemHue(customItemHue);
    const mappedScale = Math.max(-127, Math.min(127, Math.round(customItemScale)));

    const applyToGbo = (target: any): void => {
        if (!target || target.isNull?.()) return;
        const mappedHue = desiredHue;
        try { target.method("set_colorHue").invoke(mappedHue); } catch (_) {}
        try { target.method("set_colorSaturation").invoke(127); } catch (_) {}
        try { target.method("set_scaleModifier").invoke(mappedScale); } catch (_) {}
        try { target.field("_colorHue").value = mappedHue; } catch (_) {}
        try { target.field("_colorSaturation").value = 127; } catch (_) {}
        try { target.field("_scaleModifier").value = mappedScale; } catch (_) {}
    };

    applyToGbo(gbo);

    try {
        let gameObject: any = null;
        try { gameObject = obj.method("get_gameObject").invoke(); } catch (_) {}
        if (!isObjectAlive(gameObject)) gameObject = obj;
        const children = gameObject.method("GetComponentsInChildren", 1).inflate(GBOClass).invoke(true);
        const count = Number(children?.length ?? 0);
        for (let index = 0; index < count; index++) {
            try { applyToGbo(children.get(index)); } catch (_) {}
        }
    } catch (_) {}
}

function applyGiveawayItemVisualSettings(obj: any, hue: number, scale: number): void {
    if (!isObjectAlive(obj)) return;

    const gbo = getAnyGBO(obj);
    if (!gbo || gbo.isNull?.()) return;

    const mappedHue = Math.max(-127, Math.min(127, Math.round(hue)));
    const mappedScale = Math.max(-127, Math.min(127, Math.round(scale)));

    const applyToGbo = (target: any): void => {
        if (!target || target.isNull?.()) return;
        try { target.method("set_colorHue").invoke(mappedHue); } catch (_) {}
        try { target.method("set_colorSaturation").invoke(127); } catch (_) {}
        try { target.method("set_scaleModifier").invoke(mappedScale); } catch (_) {}
        try { target.field("_colorHue").value = mappedHue; } catch (_) {}
        try { target.field("_colorSaturation").value = 127; } catch (_) {}
        try { target.field("_scaleModifier").value = mappedScale; } catch (_) {}
    };

    applyToGbo(gbo);

    try {
        let gameObject: any = null;
        try { gameObject = obj.method("get_gameObject").invoke(); } catch (_) {}
        if (!isObjectAlive(gameObject)) gameObject = obj;
        const children = gameObject.method("GetComponentsInChildren", 1).inflate(GBOClass).invoke(true);
        const count = Number(children?.length ?? 0);
        for (let index = 0; index < count; index++) {
            try { applyToGbo(children.get(index)); } catch (_) {}
        }
    } catch (_) {}
}


  function runHandDuper(): void {
    if (!handDuperEnabled) return;

    if (!rightSecondary) return;


    if (time <= handDuperDelay) return;
    handDuperDelay = time + (menuPerformanceMode ? 0.2 : 0.12);

    try {
        const player = NetPlayer.method("get_localPlayer").invoke();
        if (!isObjectAlive(player)) return;

        const grabbable = getLocalHeldGrabbable(true);

        if (!isObjectAlive(grabbable)) return;


        const itemIDStr = getGrabbableItemId(grabbable) || "item_treestick";


        const spawnPos = rightHand.method("get_position").invoke();
        const spawnRot = rightHand.method("get_rotation").invoke();


        const result = spawnItemAtPos(itemIDStr, spawnPos, spawnRot);
        if (!isObjectAlive(result)) return;


        try { copyAppearance(grabbable, result); } catch (_) {}


        try {
            const srcBackpack = grabbable.method("GetComponent", 1).inflate(BackpackItemClass).invoke();
            const dstBackpack = result.method("GetComponent", 1).inflate(BackpackItemClass).invoke();

            if (isObjectAlive(srcBackpack) && isObjectAlive(dstBackpack)) {
                const containedList = srcBackpack.method("GetContainedItems").invoke();
                if (isObjectAlive(containedList)) {
                    const count = containedList.method("get_Count").invoke();
                    for (let c = 0; c < count; c++) {
                        const item = containedList.method("get_Item").invoke(c);
                        if (!isObjectAlive(item)) continue;

                        const childID = getGrabbableItemId(item);
                        if (!childID) continue;

                        const spawnedChild = spawnItemAtPos(childID, spawnPos, identityQuaternion);
                        if (!isObjectAlive(spawnedChild)) continue;

                        try { copyAppearance(item, spawnedChild); } catch (_) {}

                        const childGBI = spawnedChild.method("GetComponent", 1).inflate(GBIClass).invoke();
                        if (isObjectAlive(childGBI)) {
                            try { childGBI.method("AddToBag").invoke(dstBackpack); }
                            catch (_) { childGBI.method("AddToBagInternal").invoke(dstBackpack); }
                        }
                    }
                }
            }
        } catch (e) {
            console.error("Hand Duper bag copy error:", e);
        }

    } catch (e) {
        console.error("Hand Duper error:", e);
    }
}


function vec3Tuple(vector: any): [number, number, number] {
    return [
        Number(vector?.field?.("x")?.value ?? vector?.x ?? 0),
        Number(vector?.field?.("y")?.value ?? vector?.y ?? 0),
        Number(vector?.field?.("z")?.value ?? vector?.z ?? 0),
    ];
}

function quatTuple(rotation: any): QuatTuple {
    return [
        Number(rotation?.field?.("x")?.value ?? rotation?.x ?? 0),
        Number(rotation?.field?.("y")?.value ?? rotation?.y ?? 0),
        Number(rotation?.field?.("z")?.value ?? rotation?.z ?? 0),
        Number(rotation?.field?.("w")?.value ?? rotation?.w ?? 1),
    ];
}

function makeVec3(x: number, y: number, z: number): any {
    return [x, y, z];
}

function scaleVec3(vector: any, scale: number): any {
    try { return Vector3.method("op_Multiply", 2).invoke(vector, scale); } catch (_) {}
    const v = vec3Tuple(vector);
    return [v[0] * scale, v[1] * scale, v[2] * scale];
}

function addVec3(a: any, b: any): any {
    try { return Vector3.method("op_Addition", 2).invoke(a, b); } catch (_) {}
    const av = vec3Tuple(a);
    const bv = vec3Tuple(b);
    return [av[0] + bv[0], av[1] + bv[1], av[2] + bv[2]];
}

function getPlayerBodyObject(player: any): any {
    if (!isObjectAlive(player)) return null;
    for (const methodName of ["get_gameObject", "get_body", "get_playerBody", "get_playerModel", "get_visual", "get_avatar", "get_model"]) {
        try {
            const value = player.method(methodName, 0).invoke();
            if (isObjectAlive(value)) return value;
        } catch (_) {}
    }
    for (const fieldName of ["body", "_body", "playerBody", "_playerBody", "playerModel", "_playerModel", "visual", "_visual", "avatar", "_avatar", "model", "_model"]) {
        try {
            const value = player.field(fieldName).value;
            if (isObjectAlive(value)) return value;
        } catch (_) {}
    }
    return player;
}

function trySetWorldPosition(obj: any, position: any): boolean {
    try {
        const tf = getObjectTransform(obj);
        if (!isObjectAlive(tf)) return false;
        tf.method("set_position").invoke(position);
        try { obj.method("RPC_Teleport").invoke(position); } catch (_) {}
        trySetObjectVelocity(obj, [0, 0, 0]);
        return true;
    } catch (_) {
        return false;
    }
}

function setCollidersEnabled(obj: any, enabled: boolean): void {
    try {
        const go = getPlayerBodyObject(obj);
        const colliders = go.method("GetComponentsInChildren", 1).inflate(Collider).invoke(true);
        const count = Number(colliders?.length ?? 0);
        for (let index = 0; index < count; index++) {
            try { colliders.get(index).method("set_enabled").invoke(enabled); } catch (_) {}
        }
    } catch (_) {}
}

function applyLocalVelocity(velocity: any, useGravity = true): void {
    try { trySetObjectVelocity(NetPlayer.method("get_localPlayer").invoke(), velocity, useGravity); } catch (_) {}
    try { trySetObjectVelocity(gtPlayer, velocity, useGravity); } catch (_) {}
    try {
        const tf = playerTransform();
        if (isObjectAlive(tf)) tf.method("set_position").invoke(addVec3(tf.method("get_position").invoke(), scaleVec3(velocity, 0.018)));
    } catch (_) {}
}

function smoothVec3(current: [number, number, number], target: [number, number, number], alpha: number): [number, number, number] {
    return [
        current[0] + ((target[0] - current[0]) * alpha),
        current[1] + ((target[1] - current[1]) * alpha),
        current[2] + ((target[2] - current[2]) * alpha),
    ];
}

function selfRPC(action: () => void): void {
    try { action(); } catch (_) {}
}

function applyLocalGravityStateAction(enabled: boolean): boolean {
    let changed = false;
    try {
        const actionClass = AssemblyCSharp.class("AnimalCompany.SetPlayerUseCustomGravityAction");
        const action = actionClass.alloc();
        action.method(".ctor", 2).invoke(enabled, enabled ? [0, 0, 0] : [0, -9.81, 0]);
        changed = executeBaseAction(action) || changed;
    } catch (_) {}
    try {
        const actionClass = AssemblyCSharp.class("AnimalCompany.SetPlayerGravityScaleAction");
        const action = actionClass.alloc();
        action.method(".ctor", 1).invoke(enabled ? 0 : 1);
        changed = executeBaseAction(action) || changed;
    } catch (_) {}
    return changed;
}

function setLocalFlyGravity(enabled: boolean): void {
    const bodies: any[] = [];
    try {
        const player = NetPlayer.method("get_localPlayer").invoke();
        bodies.push(...getPlayerGravityBodies(player));
    } catch (_) {}
    try { bodies.push(getObjectRigidbody(gtPlayer)); } catch (_) {}
    const seen = new Set<string>();
    for (const body of bodies) {
        if (!isObjectAlive(body)) continue;
        try {
            const key = String(body.handle);
            if (key && seen.has(key)) continue;
            if (key) seen.add(key);
        } catch (_) {}
        try { body.method("set_useGravity", 1).invoke(enabled); } catch (_) {}
    }
}

function setLocalNoGravityEnabled(enabled: boolean): void {
    let player: any = null;
    try {
        player = NetPlayer.method("get_localPlayer").invoke();
    } catch (_) {}
    if (!isObjectAlive(player)) return;

    let playerHandle = "";
    try { playerHandle = String(player.handle); } catch (_) {}
    if (enabled && (playerHandle !== noGravityPlayerHandle || noGravityBodies.length <= 0 || noGravityBodies.some((body) => !isObjectAlive(body)))) {
        noGravityBodies = getPlayerGravityBodies(player);
        noGravityPlayerHandle = playerHandle;
    }

    const now = Date.now();
    if (!enabled || now >= noGravityStateActionAt) {
        noGravityStateActionAt = enabled ? now + 250 : 0;
        try { applyLocalGravityStateAction(enabled); } catch (_) {}
    }
    try { setPlayerGravityMode(player, enabled, noGravityBodies); } catch (_) {}
    try { setLocalFlyGravity(!enabled); } catch (_) {}
    try {
        const directBodies: any[] = [];
        try { directBodies.push(getObjectRigidbody(player)); } catch (_) {}
        try { directBodies.push(getObjectRigidbody(gtPlayer)); } catch (_) {}
        const seenBodies = new Set<string>();
        for (const body of directBodies) {
            if (!isObjectAlive(body)) continue;
            try {
                const handle = String(body.handle);
                if (handle && seenBodies.has(handle)) continue;
                if (handle) seenBodies.add(handle);
            } catch (_) {}
            body.method("set_useGravity", 1).invoke(!enabled);
            if (enabled) try { body.method("WakeUp", 0).invoke(); } catch (_) {}
        }
    } catch (_) {}
    noGravityNextApplyAt = Date.now() + 120;
}

function runLocalNoGravity(): void {
    if (!noGravityEnabled) {
        if (wasNoGravityEnabled) {
            setLocalNoGravityEnabled(false);
            noGravityBodies = [];
            noGravityPlayerHandle = "";
            noGravityNextApplyAt = 0;
            noGravityStateActionAt = 0;
        }
        wasNoGravityEnabled = false;
        return;
    }
    wasNoGravityEnabled = true;
    if (Date.now() < noGravityNextApplyAt) return;
    setLocalNoGravityEnabled(true);
}

function resetLocalFlyPhysics(): void {
    setLocalFlyGravity(false);
    fistFlyVelocity = [0, 0, 0];
    try {
        const player = NetPlayer.method("get_localPlayer").invoke();
        const body = getObjectRigidbody(player);
        if (isObjectAlive(body)) {
            body.method("set_isKinematic").invoke(false);
            body.method("set_velocity").invoke([0, 0, 0]);
            body.method("set_angularVelocity").invoke([0, 0, 0]);
        }
    } catch (_) {}
    try {
        const body = getObjectRigidbody(gtPlayer);
        if (isObjectAlive(body)) {
            body.method("set_isKinematic").invoke(false);
            body.method("set_velocity").invoke([0, 0, 0]);
            body.method("set_angularVelocity").invoke([0, 0, 0]);
        }
    } catch (_) {}
}

function runFly(): void {
    if (!flyEnabled) {
        if (wasFlyEnabled) {
            resetLocalFlyPhysics();
        }
        wasFlyEnabled = false;
        return;
    }
    wasFlyEnabled = true;
    setLocalFlyGravity(false);
    if (!isObjectAlive(rightHand) || !isObjectAlive(leftHand)) return;
    const rightFist = rightGrip && rightTrigger;
    const leftFist = leftGrip && leftTrigger;
    try {
        const player = NetPlayer.method("get_localPlayer").invoke();
        if (!player || player.handle.isNull()) return;

        let desired: [number, number, number] = [0, 0, 0];
        if (rightFist || leftFist) {
            if (rightFist) {
                const rightHandTransform = getObjectTransform(rightHand);
                const rightForward = readVec3Components(rightHandTransform.method("get_forward").invoke());
                desired[0] += rightForward[0];
                desired[1] += rightForward[1];
                desired[2] += rightForward[2];
            }
            if (leftFist) {
                const leftHandTransform = getObjectTransform(leftHand);
                const leftForward = readVec3Components(leftHandTransform.method("get_forward").invoke());
                desired[0] += leftForward[0];
                desired[1] += leftForward[1];
                desired[2] += leftForward[2];
            }
            const desiredMag = Math.sqrt((desired[0] * desired[0]) + (desired[1] * desired[1]) + (desired[2] * desired[2]));
            if (desiredMag > 0.01) {
                const speed = 1.0;
                desired = [
                    (desired[0] / desiredMag) * speed,
                    (desired[1] / desiredMag) * speed,
                    (desired[2] / desiredMag) * speed,
                ];
            }
        } else {
            const decel = 0.2;
            desired = [
                fistFlyVelocity[0] * (1 - decel),
                fistFlyVelocity[1] * (1 - decel),
                fistFlyVelocity[2] * (1 - decel),
            ];
        }
        const smoothed = smoothVec3(fistFlyVelocity, desired, 0.22);
        fistFlyVelocity = smoothed;
        selfRPC(() => player.method("RPC_AddForce").invoke(smoothed));
    } catch (e) { console.error("Fly:", e); }
}

function installRevolverHooks(): void {
    if (revolverHooksInstalled) return;
    revolverHooksInstalled = true;
    try {
        RevolverClass = AssemblyCSharp.class("AnimalCompany.Revolver");
        revolverAmmoGetterHook = RevolverClass.method("get_ammoLoaded");
        Memory.protect(revolverAmmoGetterHook.virtualAddress, 16, "rwx");
        revolverAmmoGetterHook.implementation = function(): any {
            if (infiniteRevolverAmmoEnabled) return 255;
            return invokeInstance(revolverAmmoGetterHook, this);
        };
    } catch (e) {
        console.error("[Null] Revolver ammo hook unavailable:", e);
    }
    try {
        if (!RevolverClass) RevolverClass = AssemblyCSharp.class("AnimalCompany.Revolver");
        revolverHammerGetterHook = RevolverClass.method("get_isHammerCocked");
        Memory.protect(revolverHammerGetterHook.virtualAddress, 16, "rwx");
        revolverHammerGetterHook.implementation = function(): any {
            if (autoCockEnabled) return true;
            return invokeInstance(revolverHammerGetterHook, this);
        };
    } catch (e) {
        console.error("[Null] Revolver hammer hook unavailable:", e);
    }
}

function uninstallRevolverHooks(): void {
    for (const hook of [revolverAmmoGetterHook, revolverHammerGetterHook]) {
        if (!hook) continue;
        try { Interceptor.revert(hook.virtualAddress); } catch (_) {}
    }
    try { Interceptor.flush(); } catch (_) {}
    revolverAmmoGetterHook = null;
    revolverHammerGetterHook = null;
    revolverHooksInstalled = false;
}

function getRevolverFromHeld(held: any): any {
    if (!isObjectAlive(held) || !RevolverClass) return null;
    try {
        if (String(held.class?.type?.name ?? "").toLowerCase().indexOf("revolver") >= 0) return held;
    } catch (_) {}
    try {
        const component = held.method("GetComponent", 1).inflate(RevolverClass).invoke();
        if (isObjectAlive(component)) return component;
    } catch (_) {}
    try {
        const gameObject = held.method("get_gameObject").invoke();
        const component = gameObject.method("GetComponentInChildren", 1).inflate(RevolverClass).invoke(true);
        if (isObjectAlive(component)) return component;
    } catch (_) {}
    return null;
}

function buffHeldRevolver(held: any): void {
    const revolver = getRevolverFromHeld(held);
    if (!isObjectAlive(revolver)) return;
    if (infiniteRevolverAmmoEnabled) {
        try { revolver.field("_ammoLoaded").value = 255; } catch (_) {}
        try { revolver.field("ammoLoaded").value = 255; } catch (_) {}
        try { revolver.field("_reloadTimer").value = 0.0; } catch (_) {}
    }
    if (autoCockEnabled) {
        let wasCocked = false;
        try { wasCocked = !!revolver.field("_isHammerCocked").value; } catch (_) {}
        if (!wasCocked) {
            tryCallObjectMethodNames(revolver, ["CockHammer", "PullBackHammer", "HandleSecondaryUse", "HandleGripUse"], 0);
            tryCallObjectMethodNames(revolver, ["HandleSecondaryButton", "HandleSecondaryUse", "HandleGripUse"], 1, true);
        }
        try { revolver.field("_isHammerCocked").value = true; } catch (_) {}
        try { revolver.field("isHammerCocked").value = true; } catch (_) {}
        try { revolver.method("set_isHammerCocked").invoke(true); } catch (_) {}
        try { revolver.field("_hammerPullbackAmount").value = 1.0; } catch (_) {}
    }
}

function runRevolverMods(): void {
    if (!infiniteRevolverAmmoEnabled && !autoCockEnabled) {
        if (revolverHooksInstalled) uninstallRevolverHooks();
        return;
    }
    if (!revolverHooksInstalled) installRevolverHooks();
    if (time < revolverModsDelay) return;
    revolverModsDelay = time + 0.08;
    try {
        const player = NetPlayer.method("get_localPlayer").invoke();
        if (!isObjectAlive(player)) return;
        for (let handIndex = 0; handIndex <= 1; handIndex++) {
            try {
                const interactor = player.method("GetHandInteractor", 1).invoke(handIndex);
                const anchor = isObjectAlive(interactor) ? interactor.field("_itemAnchor").value : null;
                const held = isObjectAlive(anchor) ? anchor.method("get_grabbableObject").invoke() : null;
                buffHeldRevolver(held);
            } catch (_) {}
        }
    } catch (e) {
        console.error("[Null] Revolver mods:", e);
    }
}

function findGiveAllNutsMachine(): any {
    if (isObjectAlive(giveAllNutsMachine) && Date.now() < giveAllNutsMachineRefreshAt) return giveAllNutsMachine;
    giveAllNutsMachine = null;
    giveAllNutsMachineRefreshAt = Date.now() + 5000;

    try {
        const controllerClass = AssemblyCSharp.class("AnimalCompany.ItemSellingMachineController");
        const controller = ObjectClass.method("FindObjectOfType", 0).inflate(controllerClass).invoke();
        if (isObjectAlive(controller)) {
            giveAllNutsMachine = controller;
            return controller;
        }
    } catch (_) {}

    for (const className of [
        "AnimalCompany.ItemSellingMachineController",
        "AnimalCompany.ItemSellingMachine",
        "AnimalCompany.ItemSellingMachineView",
        "AnimalCompany.SellingMachine",
        "AnimalCompany.SellingMachineView",
        "AnimalCompany.ItemSellingMachinePrefab",
        "AnimalCompany.SellingMachineController",
        "AnimalCompany.ResearchMachineController",
    ]) {
        try {
            const klass = AssemblyCSharp.class(className);
            const objects = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke();
            for (let index = 0; index < getManagedSequenceLength(objects); index++) {
                const candidate = getManagedSequenceItem(objects, index);
                let gameObject: any = candidate;
                try { gameObject = candidate.method("get_gameObject").invoke(); } catch (_) {}
                if (!isLoadedSceneGameObject(gameObject)) continue;
                giveAllNutsMachine = candidate;
                return candidate;
            }
        } catch (_) {}
    }
    return null;
}

function spawnGiveAllNutsMachineNearPlayer(): any {
    try {
        const player = NetPlayer.method("get_localPlayer").invoke();
        if (!isObjectAlive(player)) return null;
        const playerPosition = getObjectTransform(player).method("get_position").invoke();
        const machinePosition = Vector3.method("op_Addition", 2).invoke(playerPosition, [5, 0, 0]);
        const spawned = spawnNetworkPrefab("ItemSellingMachineController", machinePosition, identityQuaternion);
        if (isObjectAlive(spawned)) {
            giveAllNutsMachine = spawned;
            giveAllNutsMachineRefreshAt = Date.now() + 5000;
            console.log("[Null] Inf Selling Machine: spawned a selling-machine prefab");
            return spawned;
        }
    } catch (_) {}
    return null;
}

function getGiveAllNutsMachineTargets(machine: any): any[] {
    const targets: any[] = [];
    const addTarget = (target: any): void => {
        if (!isObjectAlive(target)) return;
        if (!targets.some((candidate) => sameIl2CppObject(candidate, target))) targets.push(target);
    };
    addTarget(machine);
    try { addTarget(machine.method("get_gameObject").invoke()); } catch (_) {}
    for (const className of [
        "AnimalCompany.ItemSellingMachineController",
        "AnimalCompany.ItemSellingMachine",
        "AnimalCompany.ItemSellingMachineView",
        "AnimalCompany.ItemSellingMachineButtonView",
        "AnimalCompany.SellingMachineController",
        "AnimalCompany.SellingMachine",
        "AnimalCompany.SellingMachineView",
        "AnimalCompany.ResearchMachineController",
    ]) {
        try {
            const klass = AssemblyCSharp.class(className);
            for (const target of [...targets]) {
                try { addTarget(target.method("GetComponent", 1).inflate(klass).invoke()); } catch (_) {}
                try { addTarget(target.method("GetComponentInChildren", 1).inflate(klass).invoke(true)); } catch (_) {}
            }
        } catch (_) {}
    }
    for (const getter of ["get_networkObject", "get_NetworkObject", "get_Object"]) {
        for (const target of [...targets]) {
            try { addTarget(target.method(getter).invoke()); } catch (_) {}
        }
    }
    return targets;
}

function applyGiveAllNutsMachineLimits(targets: any[]): void {
    for (const target of targets) {
        for (const fieldName of [
            "_sellLimit", "_maxSellValue", "_maxSellPrice", "_maxAllowedValue", "_maxAmount", "_amountLimit",
            "_maxPurchaseAmount", "_maxPurchaseValue", "_purchaseLimit", "_maxBuyAmount",
        ]) {
            try { target.field(fieldName).value = INFINITE_SELL_VALUE; } catch (_) {}
        }
        for (const fieldName of ["_isPurchaseLimited", "_hasReachedPurchaseThreshold", "isPurchaseLimited", "hasReachedPurchaseThreshold"]) {
            try { target.field(fieldName).value = false; } catch (_) {}
        }
        for (const methodName of ["set_sellLimit", "set_maxSellValue", "set_maxSellPrice", "set_maxAmount"]) {
            try { target.method(methodName, 1).invoke(INFINITE_SELL_VALUE); } catch (_) {}
        }
    }
}

function getGiveAllNutsMachineLoadPose(machine: any): { position: any; rotation: any } | null {
    if (!isObjectAlive(machine)) return null;
    try {
        const machineTransform = getObjectTransform(machine);
        const rootPosition = machineTransform.method("get_position").invoke();
        const up = machineTransform.method("get_up").invoke();
        return {
            position: addVec3(rootPosition, scaleVec3(up, 1.35)),
            rotation: machineTransform.method("get_rotation").invoke(),
        };
    } catch (_) {}
    const targets = getGiveAllNutsMachineTargets(machine);
    const pointNames = [
        "get_itemSpawnPoint", "get_itemSpawnTransform", "get_itemPoint", "get_inputPoint", "get_inputTransform",
        "get_insertPoint", "get_insertTransform", "get_loadingPoint", "get_loadingTransform", "get_itemSlot",
        "get_spawnPoint", "get_spawnTransform", "get_trigger", "get_triggerTransform", "get_centerPoint",
    ];
    const fieldNames = [
        "itemSpawnPoint", "_itemSpawnPoint", "itemSpawnTransform", "_itemSpawnTransform", "itemPoint", "_itemPoint",
        "inputPoint", "_inputPoint", "inputTransform", "_inputTransform", "insertPoint", "_insertPoint",
        "loadingPoint", "_loadingPoint", "loadingTransform", "_loadingTransform", "itemSlot", "_itemSlot",
        "spawnPoint", "_spawnPoint", "spawnTransform", "_spawnTransform", "trigger", "_trigger",
    ];
    const readPose = (value: any): { position: any; rotation: any } | null => {
        if (!isObjectAlive(value)) return null;
        try {
            const transform = getObjectTransform(value);
            return {
                position: transform.method("get_position").invoke(),
                rotation: transform.method("get_rotation").invoke(),
            };
        } catch (_) { return null; }
    };
    for (const target of targets) {
        for (const methodName of pointNames) {
            try {
                const pose = readPose(target.method(methodName, 0).invoke());
                if (pose) return pose;
            } catch (_) {}
        }
        for (const fieldName of fieldNames) {
            try {
                const pose = readPose(target.field(fieldName).value);
                if (pose) return pose;
            } catch (_) {}
        }
    }

    return null;
}

function submitGiveAllNutsItemFcsStyle(machine: any, card: any, cachedTargets: any[] = []): boolean {
    if (!isObjectAlive(machine) || !isObjectAlive(card)) return false;

    setItemInfiniteSellValue(card);
    try {
        const machineTransform = getObjectTransform(machine);
        const cardTransform = getObjectTransform(card);
        if (isObjectAlive(machineTransform) && isObjectAlive(cardTransform)) {
            cardTransform.method("set_position").invoke(machineTransform.method("get_position").invoke());
        }
    } catch (_) {}

    const tryMethods = [
        "TryUse", "HandleUse", "OnUse", "Use", "Interact", "HandleItemSelected", "OnItemSelected",
        "TrySell", "HandleSell", "SellItem", "ProcessSale",
    ];
    const targets: any[] = [];
    const addTarget = (target: any): void => {
        if (!isObjectAlive(target)) return;
        if (!targets.some((candidate) => sameIl2CppObject(candidate, target))) targets.push(target);
    };
    addTarget(machine);
    for (const target of cachedTargets) addTarget(target);
    if (targets.length <= 1) for (const target of getGiveAllNutsMachineTargets(machine)) addTarget(target);

    for (const target of targets) {
        for (const methodName of tryMethods) {
            if (tryCallObjectMethodNames(target, [methodName], 0, card) ||
                tryCallObjectMethodNames(target, [methodName], 1, card)) {
                return true;
            }
        }
    }
    return false;
}

function forceGiveAllNutsMachineSell(machine: any, card: any, cachedTargets: any[] = []): void {
    if (!isObjectAlive(machine) || !isObjectAlive(card)) return;
    const targets: any[] = [];
    const addTarget = (target: any): void => {
        if (!isObjectAlive(target)) return;
        if (!targets.some((candidate) => sameIl2CppObject(candidate, target))) targets.push(target);
    };
    addTarget(machine);
    for (const target of cachedTargets) addTarget(target);
    const loadedItemFields = [
        "_currentItem", "currentItem", "_loadedItem", "loadedItem", "_insertedItem", "insertedItem", "_item", "item",
    ];
    const sellButtons = [
        "Sell", "SellItems", "StartSelling", "Submit", "Activate", "OnSellButtonPressed", "RPC_Sell",
        "TryUse", "HandleUse", "OnUse", "Use", "Interact", "Click", "Press", "OnClick",
    ];
    for (const target of targets) {
        for (const fieldName of loadedItemFields) {
            try { target.field(fieldName).value = card; } catch (_) {}
        }
        for (const methodName of sellButtons) {
            tryCallObjectMethodNames(target, [methodName], 0);
            tryCallObjectMethodNames(target, [methodName], 1, true);
        }
    }
}

function tryInsertCardIntoSellingMachine(machine: any, card: any, cachedTargets: any[] = []): void {
    if (!isObjectAlive(machine) || !isObjectAlive(card)) return;
    setItemInfiniteSellValue(card);
    const holdAtMachine = (): void => {
        if (!isObjectAlive(card)) return;
        try {
            const cardTransform = getObjectTransform(card);
            const loadPose = getGiveAllNutsMachineLoadPose(machine);
            if (loadPose && isObjectAlive(cardTransform)) {
                cardTransform.method("set_position").invoke(loadPose.position);
                cardTransform.method("set_rotation").invoke(loadPose.rotation);
            }
        } catch (_) {}
        try {
            const body = getBlueprintItemRigidbody(card);
            if (!isObjectAlive(body)) return;
            try { body.method("set_velocity").invoke([0, 0, 0]); } catch (_) {}
            try { body.method("set_angularVelocity").invoke([0, 0, 0]); } catch (_) {}
        } catch (_) {}
    };

    if (submitGiveAllNutsItemFcsStyle(machine, card, cachedTargets)) {
        forceGiveAllNutsMachineSell(machine, card, cachedTargets);
        if (isObjectAlive(card)) holdAtMachine();
        return;
    }

    const targets = cachedTargets.length > 0 ? cachedTargets : getGiveAllNutsMachineTargets(machine);
    applyGiveAllNutsMachineLimits(targets);
    const itemMethods = [
        "AddItem", "AddCard", "InsertItem", "PlaceItem", "RegisterItem", "HandleItemInserted", "RPC_AddItem",
        "HandleItemSelected", "OnItemSelected", "TryInsert", "Insert", "LoadItem",
        "OnItemAdded", "ItemAdded", "SetItem", "SetLoadedItem", "TryUse", "HandleUse", "OnUse", "Use", "Interact",
        "TrySell", "HandleSell", "SellItem", "ProcessSale", "SellCard", "SubmitItem", "Sell", "SellItems", "Submit",
        "RPC_Sell", "RPC_SellItem", "RPC_SellCard",
    ];
    for (const target of targets) for (const methodName of itemMethods) {
        if (tryCallObjectMethodNames(target, [methodName], 0, card) ||
            tryCallObjectMethodNames(target, [methodName], 1, card)) {
            holdAtMachine();
            return;
        }
    }
    for (const target of targets) for (const methodName of [
        "AddItem", "AddCard", "InsertItem", "PlaceItem", "RegisterItem", "HandleItemInserted", "RPC_AddItem",
        "TryInsert", "Insert", "LoadItem",
    ]) {
        if (tryCallObjectMethodNames(target, [methodName], 0)) { holdAtMachine(); return; }
    }
    holdAtMachine();
}

function resetGiveAllNutsCycle(): void {
    for (const card of giveAllNutsCards) {
        if (isObjectAlive(card)) destroyObject(card);
    }
    giveAllNutsCards = [];
    giveAllNutsCardsRemaining = 0;
    giveAllNutsCycleActive = false;
    giveAllNutsSellAt = 0;
    giveAllNutsSellUntil = 0;
    giveAllNutsNextSpawnAt = 0;
    giveAllNutsNextSellAt = 0;
    giveAllNutsSellCursor = 0;
}

function startInfSellingMachineOnce(): void {
    resetGiveAllNutsCycle();
    infNutsEnabled = false;
    giveAllNutsDelay = 0;

    const machine = findGiveAllNutsMachine() ?? spawnGiveAllNutsMachineNearPlayer();
    if (!isObjectAlive(machine)) {
        console.log("[Null] Inf Selling Machine: no selling machine available");
        return;
    }
    const loadPose = getGiveAllNutsMachineLoadPose(machine);
    if (!loadPose) {
        console.log("[Null] Inf Selling Machine: machine intake was not found");
        return;
    }

    try {
        const stick = spawnAuthoritativeItemAtPos("item_treestick", loadPose.position, loadPose.rotation);
        if (!isObjectAlive(stick)) {
            console.log("[Null] Inf Selling Machine: SpawnItem returned no stick");
            return;
        }
        prepareInfNutsStickAsNormalItem(stick);
        const valueSet = setItemInfiniteSellValue(stick);
        const targets = getGiveAllNutsMachineTargets(machine);
        tryInsertCardIntoSellingMachine(machine, stick, targets);
        console.log(`[Null] Inf Selling Machine: spawned one real tree stick (${valueSet ? "max value" : "value unavailable"})`);
    } catch (error) {
        console.error("[Null] Inf Selling Machine one-shot error:", error);
    }
}

function queueGiveAllNutsCycle(machine: any): void {
    if (!isObjectAlive(machine)) return;
    giveAllNutsMachine = machine;
    giveAllNutsCards = [];
    giveAllNutsCardsRemaining = 1;
    giveAllNutsCycleActive = true;
    giveAllNutsNextSpawnAt = 0;
    giveAllNutsSellUntil = 0;
    giveAllNutsNextSellAt = 0;
    giveAllNutsSellCursor = 0;
    console.log("[Null] Inf Selling Machine: starting a one-stick max-value load");
}

function loadGiveAllNutsCards(machine: any): void {
    if (!isObjectAlive(machine) || giveAllNutsCardsRemaining <= 0) return;
    const machineTransform = getObjectTransform(machine);
    if (!isObjectAlive(machineTransform)) return;
    const loadPose = getGiveAllNutsMachineLoadPose(machine);
    if (!loadPose) return;
    const machineRotation = loadPose.rotation;
    const targets = getGiveAllNutsMachineTargets(machine);
    const position: any = loadPose.position;
    let spawnedStick = false;
    try {
        const stick = spawnAuthoritativeItemAtPos("item_treestick", position, machineRotation);
        if (isObjectAlive(stick)) {
            prepareInfNutsStickAsNormalItem(stick);
            setItemInfiniteSellValue(stick);
            giveAllNutsCards.push(stick);
            giveAllNutsCardsRemaining = 0;
            spawnedStick = true;
            tryInsertCardIntoSellingMachine(machine, stick, targets);
        }
    } catch (_) {}
    giveAllNutsNextSpawnAt = Date.now() + (spawnedStick ? 22 : 500);
}

function pressGiveAllNutsMachine(machine: any): void {
    if (!isObjectAlive(machine)) return;
    const targets = getGiveAllNutsMachineTargets(machine);
    applyGiveAllNutsMachineLimits(targets);
    for (const card of giveAllNutsCards) {
        if (!isObjectAlive(card)) continue;
        setItemInfiniteSellValue(card);
        submitGiveAllNutsItemFcsStyle(machine, card, targets);
        forceGiveAllNutsMachineSell(machine, card, targets);
        if (isObjectAlive(card)) tryInsertCardIntoSellingMachine(machine, card, targets);
    }
}

function runGiveAllInfiniteNuts(): void {
    if (!infNutsEnabled) {
        if (giveAllNutsCycleActive || giveAllNutsCards.length > 0) resetGiveAllNutsCycle();
        giveAllNutsDelay = 0;
        return;
    }

    const now = Date.now();
    if (giveAllNutsCycleActive) {
        if (!isObjectAlive(giveAllNutsMachine)) {
            resetGiveAllNutsCycle();
            giveAllNutsDelay = time + 1;
            return;
        }
        if (giveAllNutsCardsRemaining > 0) {
            if (now >= giveAllNutsNextSpawnAt) loadGiveAllNutsCards(giveAllNutsMachine);
            return;
        }
        if (giveAllNutsSellUntil <= 0) {
            giveAllNutsSellUntil = now + 2500;
            giveAllNutsSellAt = giveAllNutsSellUntil;
            giveAllNutsNextSellAt = now;
        }
        if (now < giveAllNutsSellUntil) {
            if (now >= giveAllNutsNextSellAt) {
                pressGiveAllNutsMachine(giveAllNutsMachine);
                giveAllNutsNextSellAt = now + 90;
            }
            return;
        }
        const remaining = giveAllNutsCards.filter((card) => isObjectAlive(card));
        if (remaining.length > 0) {
            giveAllNutsSellUntil = now + 2500;
            giveAllNutsNextSellAt = now;
            console.log("[Null] Inf Selling Machine: stick is still alive; sell callback did not consume it, retrying");
            return;
        }
        resetGiveAllNutsCycle();
        giveAllNutsDelay = 0;
        infNutsEnabled = false;
        console.log(`[Null] Inf Selling Machine: machine consumed the max-value networked tree stick`);
        return;
    }

    if (time < giveAllNutsDelay) return;
    const machine = findGiveAllNutsMachine() ?? spawnGiveAllNutsMachineNearPlayer();
    if (isObjectAlive(machine)) queueGiveAllNutsCycle(machine);
    else {
        giveAllNutsDelay = time + 1;
        console.log("[Null] Inf Selling Machine: selling machine is not loaded");
    }
}

const CURRENCY_GRANT_AMOUNT = 10000000;
const mineableResearchOrePrefabNames: string[] = [
    "R_CoreVein",
    "R_CoreVein_1",
    "Core Ore",
    "Ore Vein",
    "Ore Vein_1",
    "Ore Vein_2",
    "Ore Vein_3",
    "HealthOre",
    "LootOre",
    "B_CoreVein",
    "B_CoreVein_1",
];

function invokeNumericGrant(owner: any, methodNames: string[], amount: number): boolean {
    if (!isObjectAlive(owner)) return false;
    for (const methodName of methodNames) {
        try { owner.method(methodName, 1).invoke(amount); return true; } catch (_) {}
        try { owner.method(methodName).invoke(amount); return true; } catch (_) {}
    }
    return false;
}

function getCurrencyActionPlayerId(player: any): string {
    return getPlayerPhotonId(player) || getPlayerShortNetworkId(player);
}

function buildCurrencyActionArgument(parameter: any, player: any, amount: number): any {
    const typeName = String(parameter?.type?.name ?? parameter?.type ?? "").toLowerCase();
    if (/single|double|decimal|int8|int16|int32|int64|uint8|uint16|uint32|uint64|byte/.test(typeName)) return amount;
    if (/string/.test(typeName)) return Il2Cpp.string(getCurrencyActionPlayerId(player));
    if (/netplayer/.test(typeName)) return isObjectAlive(player) ? player : NULL;
    if (/guid/.test(typeName)) {
        try { return Il2Cpp.corlib.class("System.Guid").method("Parse").invoke(Il2Cpp.string(getCurrencyActionPlayerId(player))); } catch (_) {}
    }
    if (/boolean|bool/.test(typeName)) return true;
    return makeDefaultValueForType(parameter.type);
}

function executeBaseAction(action: any): boolean {
    if (!isObjectAlive(action)) return false;
    try {
        const appClass = AssemblyCSharp.class("AnimalCompany.App");
        const actionArray = Il2Cpp.array(AssemblyCSharp.class("AnimalCompany.BaseAction"), [action]);
        appClass.method("ExecuteAction").overload("AnimalCompany.BaseAction[]").invoke(actionArray);
        return true;
    } catch (_) {}
    return false;
}

function executeCurrencyAction(className: string, player: any, amount: number): boolean {
    try {
        const actionClass = AssemblyCSharp.class(`AnimalCompany.${className}`);
        const constructors = (actionClass.methods ?? []).filter((method: any) => String(method.name) === ".ctor");
        for (const constructor of constructors) {
            try {
                const action = actionClass.alloc();
                const args = constructor.parameters.map((parameter: any) => buildCurrencyActionArgument(parameter, player, amount));
                constructor.bind(action).invoke(...args);
                if (executeBaseAction(action)) return true;
            } catch (_) {}
        }
        for (const parameterCount of [1, 2, 3]) {
            try {
                const action = actionClass.alloc();
                const constructor = action.method(".ctor", parameterCount);
                const args = constructor.parameters.map((parameter: any) => buildCurrencyActionArgument(parameter, player, amount));
                constructor.invoke(...args);
                if (executeBaseAction(action)) return true;
            } catch (_) {}
        }
    } catch (_) {}
    return false;
}

function buildMiningRewardArgument(parameter: any, player: any, ore: any, amount: number): any {
    const typeName = String(parameter?.type?.name ?? parameter?.type ?? "").toLowerCase();
    const parameterName = String(parameter?.name ?? "").toLowerCase();
    if (/netplayer|playerstate|playerinfo/.test(typeName)) return isObjectAlive(player) ? player : NULL;
    if (/ore/.test(typeName)) return isObjectAlive(ore) ? ore : NULL;
    if (/vector3/.test(typeName)) {
        try { return getObjectTransform(player).method("get_position").invoke(); } catch (_) { return [0, 0, 0]; }
    }
    if (/quaternion/.test(typeName)) return identityQuaternion;
    if (/string/.test(typeName)) {
        return /ore|item|prefab|drop/.test(parameterName)
            ? Il2Cpp.string("item_ore_gold_l")
            : Il2Cpp.string(getCurrencyActionPlayerId(player));
    }
    if (/guid/.test(typeName)) {
        try { return Il2Cpp.corlib.class("System.Guid").method("Parse").invoke(Il2Cpp.string(getCurrencyActionPlayerId(player))); } catch (_) {}
    }
    if (/boolean|bool/.test(typeName)) return true;
    if (/single|double|decimal|int8|int16|int32|int64|uint8|uint16|uint32|uint64|byte/.test(typeName)) {
        if (/count|amount|value|reward|coin|research|point|quantity|damage/.test(parameterName)) return amount;
        return 1;
    }
    try { if (parameter.type?.class?.isEnum) return 0; } catch (_) {}
    return makeDefaultValueForType(parameter.type);
}

function executeMiningRewardAction(className: string, player: any, ore: any, amount: number): boolean {
    try {
        const actionClass = AssemblyCSharp.class(`AnimalCompany.${className}`);
        const constructors = (actionClass.methods ?? []).filter((method: any) => String(method.name) === ".ctor");
        for (const constructor of constructors) {
            try {
                const action = actionClass.alloc();
                const args = (constructor.parameters ?? []).map((parameter: any) => buildMiningRewardArgument(parameter, player, ore, amount));
                constructor.bind(action).invoke(...args);
                if (executeBaseAction(action)) return true;
            } catch (_) {}
        }
    } catch (_) {}
    return false;
}

function invokeMiningRewardMethods(player: any, ore: any, amount: number): boolean {
    const owners: any[] = [];
    const addOwner = (owner: any): void => {
        if (isObjectAlive(owner) && !owners.some((candidate) => sameIl2CppObject(candidate, owner))) owners.push(owner);
    };
    addOwner(player);
    addOwner(getAppState());
    const classNames = [
        "AnimalCompany.MiningRewardManager",
        "AnimalCompany.ResearchCommands",
        "AnimalCompany.OreSpawnManager",
        "AnimalCompany.SimpleOreGameMode",
    ];
    for (const className of classNames) {
        try {
            const klass = AssemblyCSharp.class(className);
            const objects = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke();
            for (let index = 0; index < getManagedSequenceLength(objects); index++) addOwner(getManagedSequenceItem(objects, index));
        } catch (_) {}
    }

    let changed = false;
    for (const owner of owners) {
        for (const method of owner.class?.methods ?? []) {
            try {
                if (method.isGeneric || method.parameterCount > 6) continue;
                const name = String(method.name);
                const lower = name.toLowerCase();
                if (/^(get_|set_|ctor|onenable|ondisable|awake|start|update|fixedupdate|lateupdate)/.test(lower)) continue;
                if (!/(mine|ore|reward|award|collect|currency|coin|research|rp)/.test(lower)) continue;
                const args = (method.parameters ?? []).map((parameter: any) => buildMiningRewardArgument(parameter, player, ore, amount));
                const result = method.isStatic ? method.invoke(...args) : method.bind(owner).invoke(...args);
                if (typeof result !== "boolean" || result) changed = true;
                if (changed) return true;
            } catch (_) {}
        }
    }
    for (const className of classNames) {
        try {
            const klass = AssemblyCSharp.class(className);
            for (const method of klass.methods ?? []) {
                try {
                    if (!method.isStatic || method.isGeneric || method.parameterCount > 6) continue;
                    const lower = String(method.name).toLowerCase();
                    if (/^(get_|set_|ctor|onenable|ondisable|awake|start|update|fixedupdate|lateupdate)/.test(lower)) continue;
                    if (!/(mine|ore|reward|award|collect|currency|coin|research|rp)/.test(lower)) continue;
                    const args = (method.parameters ?? []).map((parameter: any) => buildMiningRewardArgument(parameter, player, ore, amount));
                    const result = method.invoke(...args);
                    if (typeof result !== "boolean" || result) return true;
                } catch (_) {}
            }
        } catch (_) {}
    }
    return changed;
}

function findLoadedMineableResearchOreTemplate(): any {
    try {
        const allObjects = ObjectClass.method("FindObjectsByType", 1).inflate(GameObject).invoke(0);
        const count = getManagedSequenceLength(allObjects);
        for (let index = 0; index < count; index++) {
            try {
                const gameObject = getManagedSequenceItem(allObjects, index);
                if (!isObjectAlive(gameObject)) continue;
                const rawName = gameObject.method("get_name").invoke();
                const cleanName = String(rawName?.content ?? rawName ?? "")
                    .replace(/\(Clone\)/g, "")
                    .trim()
                    .toLowerCase();
                if (!cleanName) continue;
                if (mineableResearchOrePrefabNames.some((name) => cleanName.includes(name.toLowerCase()))) return gameObject;
                if ((cleanName.includes("ore") || cleanName.includes("vein")) && cleanName.includes("core")) return gameObject;
            } catch (_) {}
        }
    } catch (_) {}
    return null;
}

function cloneLoadedMineableResearchOre(pos: any, rot: any): any {
    try {
        const template = findLoadedMineableResearchOreTemplate();
        if (!isObjectAlive(template)) return null;
        const clone = ObjectClass.method("Instantiate", 3).invoke(template, pos, rot);
        if (!isObjectAlive(clone)) return null;
        try { clone.method("SetActive").invoke(true); } catch (_) {}
        try { clone.method("set_active").invoke(true); } catch (_) {}
        try { clone.method("set_name").invoke(Il2Cpp.string("Null.SpawnedResearchOre")); } catch (_) {}
        return clone;
    } catch (_) {
        return null;
    }
}

function spawnMineableResearchOreAt(pos: any, rot: any): any {
    for (const prefabName of mineableResearchOrePrefabNames) {
        try {
            const spawned = spawnNetworkPrefab(prefabName, pos, rot);
            if (isObjectAlive(spawned)) return spawned;
        } catch (_) {}
    }
    return cloneLoadedMineableResearchOre(pos, rot);
}

function spawnMiningOreForPlayer(player: any): any {
    try {
        const transform = getObjectTransform(player);
        if (!isObjectAlive(transform)) return null;
        const position = addVec3(transform.method("get_position").invoke(), [0, 0.5, 0]);
        const spawned = spawnMineableResearchOreAt(position, identityQuaternion);
        if (isObjectAlive(spawned)) {
            console.log(`[Null] spawned mineable research ore for ${getPlayerName(player)}`);
            return spawned;
        }
    } catch (_) {}
    return null;
}

function runMiningRewardPath(player: any, includeOreSpawn = true): boolean {
    const ore = includeOreSpawn ? spawnMiningOreForPlayer(player) : null;
    let changed = false;
    changed = invokeMiningRewardMethods(player, ore, CURRENCY_GRANT_AMOUNT) || changed;
    for (const actionName of ["OreBreakAction", "TeamOreBreakAction", "OreHitAction"]) {
        changed = executeMiningRewardAction(actionName, player, ore, CURRENCY_GRANT_AMOUNT) || changed;
    }
    return changed;
}

function addNumericFields(owner: any, fieldNames: string[], amount: number): boolean {
    if (!isObjectAlive(owner)) return false;
    let changed = false;
    for (const fieldName of fieldNames) {
        try {
            const field = owner.field(fieldName);
            const current = Number(field.value);
            if (!Number.isFinite(current)) continue;
            field.value = current + amount;
            changed = true;
        } catch (_) {}
    }
    return changed;
}

function getCurrencyOwners(player: any = null): any[] {
    const owners: any[] = [];
    const seen = new Set<string>();
    const add = (owner: any): void => {
        if (!isObjectAlive(owner)) return;
        try {
            const key = String(owner.handle);
            if (key && seen.has(key)) return;
            if (key) seen.add(key);
        } catch (_) {}
        owners.push(owner);
    };
    add(player);
    if (isObjectAlive(player)) {
        for (const methodName of ["get_user", "get_User", "get_inventory", "get_Inventory", "get_research", "get_Research", "get_researchInventory", "get_ResearchInventory"]) {
            try { add(player.method(methodName, 0).invoke()); } catch (_) {}
        }
    }
    if (!player || playerIsLocal(player)) {
        const appState = getAppState();
        add(appState);
        if (isObjectAlive(appState)) {
            for (const methodName of ["get_user", "get_User", "get_inventory", "get_Inventory", "get_research", "get_Research", "get_researchInventory", "get_ResearchInventory"]) {
                try { add(appState.method(methodName, 0).invoke()); } catch (_) {}
            }
        }
        for (const className of ["AnimalCompany.ResearchInventory", "AnimalCompany.ResearchWorld", "AnimalCompany.ResearchCommands", "AnimalCompany.ApiUserResearchInventory", "AnimalCompany.PlayerCurrency", "AnimalCompany.UserCurrency"]) {
            try {
                const klass = AssemblyCSharp.class(className);
                const objects = Resources.method("FindObjectsOfTypeAll", 0).inflate(klass).invoke();
                for (let index = 0; index < getManagedSequenceLength(objects); index++) add(getManagedSequenceItem(objects, index));
            } catch (_) {}
        }
    }
    return owners;
}

function grantResearchPoints(player: any): boolean {
    let changed = runMiningRewardPath(player, true);
    for (const actionName of ["SetUserResearchPointsAmountAction", "UpdateUserResearchInventoryAction"]) {
        changed = executeCurrencyAction(actionName, player, CURRENCY_GRANT_AMOUNT) || changed;
    }
    const methods = ["RPC_AddResearchPoints", "RPC_AddResearch", "AddResearchPoints", "AddResearch", "GiveResearchPoints", "GrantResearchPoints", "SetResearchPoints", "SetResearchPointsAmount", "SetUserResearchPointsAmount", "UpdateResearchPoints"];
    const fields = ["researchPoints", "_researchPoints", "ResearchPoints", "research", "_research", "rp", "_rp", "researchPointsAmount", "_researchPointsAmount"];
    for (const owner of getCurrencyOwners(player)) {
        changed = invokeNumericGrant(owner, methods, CURRENCY_GRANT_AMOUNT) || changed;
        changed = addNumericFields(owner, fields, CURRENCY_GRANT_AMOUNT) || changed;
        for (const setter of ["set_researchPoints", "set_ResearchPoints", "set_research", "set_Research"]) {
            try { owner.method(setter, 1).invoke(CURRENCY_GRANT_AMOUNT); changed = true; } catch (_) {}
        }
    }
    return changed;
}

function grantCompanyCoins(player: any): boolean {
    if (!isObjectAlive(player)) return false;

    try {
        player.method("RPC_AddPlayerMoney").invoke(CURRENCY_GRANT_AMOUNT);
        return true;
    } catch (_) {}

    let changed = runMiningRewardPath(player, false);
    for (const actionName of ["SetUserSoftCurrencyAmountAction", "AddPlayerGameCurrencyAction", "SetPlayerClassicGameCurrencyAction"]) {
        changed = executeCurrencyAction(actionName, player, CURRENCY_GRANT_AMOUNT) || changed;
    }
    const methods = ["RPC_AddPlayerMoney", "RPC_AddMoney", "RPC_AddCompanyCoins", "RPC_AddCoins", "AddPlayerMoney", "AddMoney", "AddCompanyCoins", "AddCoins", "SetSoftCurrencyAmount", "SetUserSoftCurrencyAmount", "SetClassicGameCurrencyAmount", "SetPlayerClassicGameCurrencyAmount", "UpdateSoftCurrency"];
    const fields = ["money", "_money", "playerMoney", "_playerMoney", "companyCoins", "_companyCoins", "coins", "_coins", "softCurrencyAmount", "_softCurrencyAmount", "hardCurrencyAmount", "_hardCurrencyAmount", "gameCurrency", "_gameCurrency", "classicGameCurrency", "_classicGameCurrency"];
    for (const owner of getCurrencyOwners(player)) {
        changed = invokeNumericGrant(owner, methods, CURRENCY_GRANT_AMOUNT) || changed;
        changed = addNumericFields(owner, fields, CURRENCY_GRANT_AMOUNT) || changed;
    }
    return changed;
}

function giveAllResearchPoints(): void {
    const players = getAllNetPlayersList(true);
    let changed = 0;
    for (const player of players) if (grantResearchPoints(player)) changed++;
    console.log(`[Null] research grant attempted for ${changed}/${players.length} player(s); mineable ore was spawned at each player`);
}

function giveAllCompanyCoins(): void {
    const players = getAllNetPlayersList(true);
    let changed = 0;
    for (const player of players) if (grantCompanyCoins(player)) changed++;
    console.log(`[Null] company coin RPC sent to ${changed}/${players.length} player(s)`);
}

function getIl2CppImageClasses(image: any): any[] {
    try {
        const classes = image.classes;
        if (Array.isArray(classes)) return classes;
        if (classes?.length !== undefined) {
            const result: any[] = [];
            for (let index = 0; index < Number(classes.length); index++) result.push(classes[index]);
            return result;
        }
        if (typeof classes?.toArray === "function") return classes.toArray();
    } catch (_) {}
    return [];
}

function forEachManagedCollectionValue(collection: any, visit: (value: any) => void): number {
    if (!isObjectAlive(collection)) return 0;
    let values = collection;
    try { values = collection.method("get_Values").invoke(); } catch (_) {}
    let count = 0;
    try {
        const enumerator = values.method("GetEnumerator").invoke();
        while (enumerator.method("MoveNext").invoke()) {
            const value = enumerator.method("get_Current").invoke();
            if (!isObjectAlive(value)) continue;
            visit(value);
            count++;
        }
        return count;
    } catch (_) {}
    try {
        const length = Number(values?.length ?? values.method("get_Count").invoke());
        for (let index = 0; index < length; index++) {
            const value = values.get ? values.get(index) : values.method("get_Item").invoke(index);
            if (!isObjectAlive(value)) continue;
            visit(value);
            count++;
        }
    } catch (_) {}
    return count;
}

function setReactiveBoolean(owner: any, getterName: string, value: boolean): void {
    try {
        const reactive = owner.method(getterName).invoke();
        if (isObjectAlive(reactive)) reactive.method("set_value").invoke(value);
    } catch (_) {}
}

function getAppState(): any {
    try { return AssemblyCSharp.class("AnimalCompany.App").method("get_state").invoke(); }
    catch (_) { return null; }
}

function unlockAllGameplayItems(): number {
    let unlocked = 0;
    try {
        if (!gameplayHiddenHook) {
            try {
                gameplayHiddenHook = AssemblyCSharp.class("AnimalCompany.GameplayItemState").method("get_isHidden");
                gameplayHiddenHook.implementation = () => false;
            } catch (_) { gameplayHiddenHook = null; }
        }
        const appState = getAppState();
        if (!isObjectAlive(appState)) return 0;
        let unlockedSet: any = null;
        try {
            const inventory = appState.method("get_user").invoke().method("get_inventory").invoke();
            if (isObjectAlive(inventory)) unlockedSet = inventory.method("get_unlockedGameplayItems").invoke();
        } catch (_) {}
        let all: any = null;
        try { all = appState.method("get_gameplayItems").invoke().method("get_all").invoke(); } catch (_) {}
        unlocked = forEachManagedCollectionValue(all, (item) => {
            setReactiveBoolean(item, "get_isUnlocked", true);
            setReactiveBoolean(item, "get_unlockDependenciesSatisfied", true);
            setReactiveBoolean(item, "get_unlockable", true);
            try {
                const itemId = item.method("get_id").invoke();
                if (isObjectAlive(unlockedSet) && itemId) unlockedSet.method("Add").invoke(itemId);
            } catch (_) {}
            for (const fieldName of ["isUnlocked", "_isUnlocked", "unlockDependenciesSatisfied", "_unlockDependenciesSatisfied"]) {
                try { item.field(fieldName).value = true; } catch (_) {}
            }
        });
        console.log(`[Null] unlocked ${unlocked} gameplay shop item(s)`);
    } catch (e) {
        console.error("[Null] Unlock All Items error:", e);
    }
    return unlocked;
}

function unlockAllCosmetics(): number {
    let unlocked = 0;
    try {
        const appState = getAppState();
        if (!isObjectAlive(appState)) return 0;
        try {
            const inventory = appState.method("get_user").invoke().method("get_inventory").invoke();
            const override = inventory.method("get_devOwnAllAvatarItemsOverride").invoke();
            if (isObjectAlive(override)) override.method("set_value").invoke(true);
        } catch (_) {}
        let all: any = null;
        try { all = appState.method("get_avatarItems").invoke().method("get_all").invoke(); } catch (_) {}
        unlocked = forEachManagedCollectionValue(all, (item) => {
            setReactiveBoolean(item, "get_isOwned", true);
            setReactiveBoolean(item, "get_canPurchaseDirectly", true);
            setReactiveBoolean(item, "get_isDevItem", true);
            for (const fieldName of ["isOwned", "_isOwned", "canPurchaseDirectly", "_canPurchaseDirectly", "isDevItem", "_isDevItem"]) {
                try { item.field(fieldName).value = true; } catch (_) {}
            }
        });
        console.log(`[Null] unlocked ${unlocked} cosmetic item(s)`);
    } catch (e) {
        console.error("[Null] Unlock All Cosmetics error:", e);
    }
    return unlocked;
}

function isShopLikeName(value: string): boolean {
    const name = value.toLowerCase();
    return name.indexOf("shop") >= 0
        || name.indexOf("store") >= 0
        || name.indexOf("sell") >= 0
        || name.indexOf("sale") >= 0
        || name.indexOf("market") >= 0
        || name.indexOf("economy") >= 0
        || name.indexOf("pedestal") >= 0
        || name.indexOf("buy") >= 0
        || name.indexOf("purchase") >= 0
        || name.indexOf("vendor") >= 0
        || name.indexOf("vending") >= 0
        || name.indexOf("terminal") >= 0
        || name.indexOf("checkout") >= 0;
}

function isCooldownLikeName(value: string): boolean {
    const name = value.toLowerCase();
    return name.indexOf("cooldown") >= 0
        || name.indexOf("cool_down") >= 0
        || name.indexOf("delay") >= 0
        || name.indexOf("timer") >= 0
        || name.indexOf("timeout") >= 0
        || name.indexOf("lockout") >= 0
        || name.indexOf("threshold") >= 0
        || name.indexOf("limit") >= 0
        || name.indexOf("wait") >= 0
        || name.indexOf("busy") >= 0
        || name.indexOf("ready") >= 0
        || name.indexOf("available") >= 0
        || name.indexOf("canbuy") >= 0
        || name.indexOf("canpurchase") >= 0
        || name.indexOf("next") >= 0
        || name.indexOf("last") >= 0
        || name.indexOf("interval") >= 0;
}

function noCooldownValueForField(field: any): number | boolean {
    const fieldName = String(field?.name ?? "").toLowerCase();
    const typeName = String(field?.type?.name ?? field?.type?.class?.name ?? "").toLowerCase();
    if (typeName.indexOf("boolean") >= 0 || typeName === "bool") {
        return /ready|available|canuse|canbuy|canpurchase/.test(fieldName);
    }
    if (fieldName.indexOf("last") >= 0) return -999999.0;
    return 0.0;
}

function resetShopPurchaseState(instance: any): void {
    if (!isObjectAlive(instance)) return;
    for (const fieldName of [
        "_lastBuyCheck", "lastBuyCheck", "_switchToBuyViewDelay", "switchToBuyViewDelay",
        "_hasReachedPurchaseThreshold", "hasReachedPurchaseThreshold", "_isPurchaseLimited", "isPurchaseLimited",
        "_useCooldownPurchase", "useCooldownPurchase", "_purchaseCooldown", "purchaseCooldown",
        "_cooldown", "cooldown", "_buyCooldown", "buyCooldown", "_purchaseLimit", "purchaseLimit",
    ]) {
        try {
            const typeName = String(instance.class.field(fieldName).type?.name ?? "").toLowerCase();
            instance.field(fieldName).value = /bool|boolean/.test(typeName)
                ? false
                : /last/.test(fieldName) ? -999999.0 : 0.0;
        } catch (_) {}
    }
    for (const methodName of ["ResetCooldown", "ResetPurchaseCooldown", "ClearCooldown", "MarkReady", "SetReady", "SetAvailable", "SetCanPurchase"]) {
        try { instance.method(methodName, 0).invoke(); } catch (_) {}
        try { instance.method(methodName, 1).invoke(true); } catch (_) {}
    }
}

function discoverShopCooldownTargets(): void {
    if (shopCooldownTargetsDiscovered) return;
    shopCooldownTargetsDiscovered = true;
    shopCooldownTargets = [];

    try {
        const classes: any[] = [];
        for (const className of [
            "AnimalCompany.ItemSellingMachineButtonView",
            "AnimalCompany.ItemSellingMachineController",
            "AnimalCompany.GrabbablePurchase",
            "AnimalCompany.ArenaGrabablePurchase",
            "AnimalCompany.ItemSalePedestal",
            "AnimalCompany.AnimalLabCart",
            "AnimalCompany.ShipMachine",
        ]) {
            try {
                const klass = AssemblyCSharp.class(className);
                if (!classes.some((candidate) => String(candidate?.name) === String(klass?.name))) classes.push(klass);
            } catch (_) {}
        }
        for (const klass of getIl2CppImageClasses(AssemblyCSharp)) {
            try {
                const className = `${String(klass?.namespace ?? "")}.${String(klass?.name ?? "")}`;
                if (!/(shop|store|purchase|purchas|sale|sell|cart|machine|vendor|market|buy)/i.test(className)) continue;
                if (!classes.some((candidate) => String(candidate?.name) === String(klass?.name))) classes.push(klass);
            } catch (_) {}
        }
        for (const klass of classes) {
            const className = `${String(klass?.namespace ?? "")}.${String(klass?.name ?? "")}`;
            const classLooksShopLike = isShopLikeName(className)
                || /grabbablepurchase|itemsalepedestal|animalcart|animallabcart|shipmachine/i.test(className);
            const fields = (klass?.fields ?? []).filter((field: any) => {
                try {
                    const fieldName = String(field?.name ?? "");
                    return isCooldownLikeName(fieldName) && (classLooksShopLike || isShopLikeName(fieldName));
                } catch (_) {
                    return false;
                }
            });
            if (fields.length > 0) shopCooldownTargets.push({ klass, fields, instances: [] });
            if (!classLooksShopLike) continue;
            for (const method of klass.methods ?? []) {
                try {
                    const methodName = String(method.name);
                    const lowerMethodName = methodName.toLowerCase();
                    const isPurchaseMethod = [
                        "handlepurchasebuttonactivated", "trytobuy", "trytobuytobackpack", "trytopurchase",
                        "triggerpurchase", "purchasecallback", "handlepurchaserequested", "handlebuygameplayitem",
                        "handlebuygameplayitemtobackpack", "handlepurchase", "purchase", "buy",
                    ].indexOf(lowerMethodName) >= 0;
                    if (isPurchaseMethod) {
                        if (shopCooldownHookedMethods.some((entry) => {
                            try { return entry.virtualAddress.equals(method.virtualAddress); } catch (_) {}
                            return String(entry.virtualAddress) === String(method.virtualAddress);
                        })) continue;
                        const original = method;
                        method.implementation = function(...args: any[]): any {
                            if (shopNoCooldownEnabled) resetShopPurchaseState(this);
                            const result = invokeInstance(original, this, ...args);
                            if (shopNoCooldownEnabled) resetShopPurchaseState(this);
                            return result;
                        };
                        shopCooldownHookedMethods.push(method);
                        continue;
                    }
                    if (method.parameterCount !== 0 || !isCooldownLikeName(methodName)) continue;
                    const returnType = String(method.returnType?.name ?? "").toLowerCase();
                    if (!/boolean|single|double|int16|int32|int64|uint16|uint32|uint64|byte/.test(returnType)) continue;
                    if (shopCooldownHookedMethods.some((entry) => {
                        try { return entry.virtualAddress.equals(method.virtualAddress); } catch (_) {}
                        return String(entry.virtualAddress) === String(method.virtualAddress);
                    })) continue;
                    method.implementation = function(): any {
                        if (/boolean/.test(returnType)) return /ready|available|canuse|canbuy|canpurchase/.test(lowerMethodName);
                        return 0;
                    };
                    shopCooldownHookedMethods.push(method);
                } catch (_) {}
            }
        }
        console.log(`[Null] shop no-cooldown targets: ${shopCooldownTargets.length}, hooks: ${shopCooldownHookedMethods.length}`);
    } catch (e) {
        console.error("discoverShopCooldownTargets error:", e);
    }
}

function runShopNoCooldown(): void {
    if (!shopNoCooldownEnabled) return;
    if (time <= shopCooldownScanDelay) return;
    shopCooldownScanDelay = time + (menuPerformanceMode ? 0.7 : 0.3);

    discoverShopCooldownTargets();
    if (shopCooldownTargets.length <= 0) return;
    const knownPurchaseFields = [
        "_lastBuyCheck", "_switchToBuyViewDelay", "_hasReachedPurchaseThreshold",
        "_isPurchaseLimited", "_useCooldownPurchase", "lastBuyCheck",
        "switchToBuyViewDelay", "hasReachedPurchaseThreshold", "isPurchaseLimited",
        "useCooldownPurchase",
    ];
    const targetCount = menuPerformanceMode ? Math.min(2, shopCooldownTargets.length) : shopCooldownTargets.length;
    for (let offset = 0; offset < targetCount; offset++) try {
        const target = shopCooldownTargets[(shopCooldownTargetIndex + offset) % shopCooldownTargets.length];
        for (const field of target.fields) {
            if (!field.isStatic) continue;
            try { target.klass.field(field.name).value = noCooldownValueForField(field); } catch (_) {}
        }
        for (const fieldName of knownPurchaseFields) {
            const isBoolean = /reached|limited|usecooldown/i.test(fieldName);
            try { target.klass.field(fieldName).value = isBoolean ? false : (/last/i.test(fieldName) ? -999999.0 : 0.0); } catch (_) {}
        }
        target.instances = target.instances.filter((instance) => isObjectAlive(instance));
        if (target.instances.length <= 0) {
            const objects = ObjectClass.method("FindObjectsOfType", 0).inflate(target.klass).invoke();
            const count = getManagedSequenceLength(objects);
            for (let index = 0; index < count; index++) {
                const instance = getManagedSequenceItem(objects, index);
                if (isObjectAlive(instance)) target.instances.push(instance);
            }
        }
        for (const instance of target.instances) {
            if (!isObjectAlive(instance)) continue;
            resetShopPurchaseState(instance);
            for (const field of target.fields) {
                if (field.isStatic) continue;
                try { instance.field(field.name).value = noCooldownValueForField(field); } catch (_) {}
            }
            for (const fieldName of knownPurchaseFields) {
                const isBoolean = /reached|limited|usecooldown/i.test(fieldName);
                try { instance.field(fieldName).value = isBoolean ? false : (/last/i.test(fieldName) ? -999999.0 : 0.0); } catch (_) {}
            }
            for (const methodName of ["ResetCooldown", "ResetPurchaseCooldown", "ResetTimer", "ClearCooldown", "RefreshCooldown", "MarkReady", "SetReady", "SetAvailable", "SetCanPurchase"]) {
                try { instance.method(methodName, 0).invoke(); } catch (_) {}
                try { instance.method(methodName, 1).invoke(true); } catch (_) {}
            }
        }
    } catch (_) {}
    shopCooldownTargetIndex = (shopCooldownTargetIndex + 1) % Math.max(1, shopCooldownTargets.length);
}

function setShopNoCooldownEnabled(enabled: boolean): void {
    shopNoCooldownEnabled = enabled;
    shopCooldownScanDelay = 0;
    shopCooldownTargetIndex = 0;
    if (enabled) {
        shopCooldownTargetsDiscovered = false;
        discoverShopCooldownTargets();
        runShopNoCooldown();
        return;
    }
    for (const method of shopCooldownHookedMethods) {
        try { Interceptor.revert(method.virtualAddress); } catch (_) {}
    }
    try { Interceptor.flush(); } catch (_) {}
    shopCooldownHookedMethods = [];
    shopCooldownTargetsDiscovered = false;
    shopCooldownTargets = [];
}

function makeDefaultValueForType(type: any): any {
    try {
        if (type.class?.isEnum || type.isPrimitive) return 0;
        if (!type.class?.isValueType) return NULL;
        const fields = type.class.fields.filter((f: any) => !f.isStatic);
        if (fields.length <= 0) return 0;
        return fields.map((f: any) => makeDefaultValueForType(f.type));
    } catch (_) {
        return NULL;
    }
}

function normalizeSpawnValue(type: any, value: any): any {
    try {
        if (typeof value === "boolean") return value ? 1 : 0;
        if (value instanceof Il2Cpp.ValueType) {
            const valueType = value.type ?? type;
            const fields = valueType.class.fields.filter((f: any) => !f.isStatic);
            if (fields.length <= 0) return 0;
            return fields.map((f: any) => normalizeSpawnValue(f.type, f.bind(value).value));
        }
        if (Array.isArray(value)) return value.map((v: any) => normalizeSpawnValue(type, v));
    } catch (_) {}
    return value;
}

function buildNullableSpawnArg(nullableType: any, hasValue: boolean, value: any): any {
    try {
        return nullableType.class.fields.filter((f: any) => !f.isStatic).map((f: any) => {
            const name = String(f.name).toLowerCase();
            if (name.indexOf("hasvalue") >= 0) return hasValue ? 1 : 0;
            if (name === "value") return hasValue ? value : makeDefaultValueForType(f.type);
            return makeDefaultValueForType(f.type);
        });
    } catch (_) {
        return NULL;
    }
}

function getNetworkRunnerInstance(): any {
    try {
        const inst = PrefabGen.field("_instance").value;
        if (isObjectAlive(inst)) {
            const currentRunner = inst.method("get_runner").invoke();
            if (isObjectAlive(currentRunner)) {
                cachedNetworkRunner = currentRunner;
                return cachedNetworkRunner;
            }
        }
    } catch (_) {}
    if (isObjectAlive(cachedNetworkRunner)) return cachedNetworkRunner;
    try {
        const networkRunner = images["PhotonFusionNetworking"].class("Fusion.NetworkRunner");
        const runners = Resources.method("FindObjectsOfTypeAll", 0).inflate(networkRunner).invoke();
        let count = 0;
        try { count = Number(runners.method("get_Length").invoke()); } catch (_) {}
        if (!count) try { count = Number(runners.length ?? 0); } catch (_) {}
        for (let index = 0; index < count; index++) {
            try {
                const runner = runners.get ? runners.get(index) : runners.method("get_Item").invoke(index);
                if (isObjectAlive(runner)) {
                    cachedNetworkRunner = runner;
                    return cachedNetworkRunner;
                }
            } catch (_) {}
        }
    } catch (_) {}
    return null;
}

function spawnNetworkPrefab(prefabName: string, pos: any, rot: any, allowSlowSearch = true): any {
    armMobSpawnSupport(5000);
    try {
        const runner = getNetworkRunnerInstance();
        if (!isObjectAlive(runner)) return null;
        networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 2500);
        if (!rpgNetworkSpawnOverload) {
            for (const method of runner.method("Spawn").overloads()) {
                try {
                    if (method.parameterCount !== 6 || method.isGeneric) continue;
                    const p = method.parameters;
                    const p0 = String(p[0].type.name);
                    const p1 = String(p[1].type.name);
                    const p2 = String(p[2].type.name);
                    if (p0.indexOf("NetworkObject") >= 0 &&
                        (p1.indexOf("Vector3") >= 0 || p1.indexOf("Nullable") >= 0) &&
                        (p2.indexOf("Quaternion") >= 0 || p2.indexOf("Nullable") >= 0)) {
                        rpgNetworkSpawnOverload = method;
                        break;
                    }
                } catch (_) {}
            }
        }
        if (!rpgNetworkSpawnOverload) return null;

        const networkObjectClass = images["PhotonFusionNetworking"].class("Fusion.NetworkObject");
        const coerceNetworkObjectPrefab = (sourceObject: any): any => {
            const queue: any[] = [sourceObject];
            const seen = new Set<string>();
            while (queue.length > 0) {
                const candidate = queue.shift();
                if (!isObjectAlive(candidate)) continue;
                let key = "";
                try { key = String(candidate.handle); } catch (_) {}
                if (key && seen.has(key)) continue;
                if (key) seen.add(key);

                let typeName = "";
                try { typeName = String(candidate.class.type.name); } catch (_) {}
                if (typeName === "Fusion.NetworkObject" || typeName.endsWith(".NetworkObject")) return candidate;

                try {
                    const component = candidate.method("GetComponent", 1).inflate(networkObjectClass).invoke();
                    if (isObjectAlive(component)) return component;
                } catch (_) {}
                try {
                    const component = candidate.method("GetComponentInChildren", 1).inflate(networkObjectClass).invoke(true);
                    if (isObjectAlive(component)) return component;
                } catch (_) {}
                try {
                    const gameObject = candidate.method("get_gameObject").invoke();
                    if (isObjectAlive(gameObject)) queue.push(gameObject);
                } catch (_) {}

                for (const methodName of ["WaitForResult", "get_Prefab", "get_NetworkObject", "get_PrefabObject", "get_Result", "Load"]) {
                    try {
                        const inner = candidate.method(methodName, 0).invoke();
                        if (isObjectAlive(inner)) queue.push(inner);
                    } catch (_) {}
                }
                for (const fieldName of ["Prefab", "_prefab", "NetworkObject", "_networkObject", "Result", "_result", "Source", "_source"]) {
                    try {
                        const inner = candidate.field(fieldName).value;
                        if (isObjectAlive(inner)) queue.push(inner);
                    } catch (_) {}
                }
            }
            return null;
        };

        const trySpawnPrefab = (prefabObj: any): any => {
            prefabObj = coerceNetworkObjectPrefab(prefabObj);
            if (!isObjectAlive(prefabObj)) return null;
            networkPrefabCache.set(prefabName.toLowerCase(), prefabObj);

            const posArg = buildNullableSpawnArg(rpgNetworkSpawnOverload.parameters[1].type, true, normalizeSpawnValue(rpgNetworkSpawnOverload.parameters[1].type, pos));
            const rotArg = buildNullableSpawnArg(rpgNetworkSpawnOverload.parameters[2].type, true, normalizeSpawnValue(rpgNetworkSpawnOverload.parameters[2].type, rot || identityQuaternion));
            const authArg = buildNullableSpawnArg(rpgNetworkSpawnOverload.parameters[3].type, false, NULL);
            const beforeArg = rpgNetworkSpawnOverload.parameters[4].type.class?.isValueType ? makeDefaultValueForType(rpgNetworkSpawnOverload.parameters[4].type) : NULL;
            try {
                networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 2500);
                const spawned = rpgNetworkSpawnOverload.bind(runner).invoke(prefabObj, posArg, rotArg, authArg, beforeArg, 0);
                if (isObjectAlive(spawned)) return spawned;
            } catch (_) {}
            return null;
        };

        const cachedPrefab = networkPrefabCache.get(prefabName.toLowerCase());
        if (isObjectAlive(cachedPrefab)) {
            const spawned = trySpawnPrefab(cachedPrefab);
            if (isObjectAlive(spawned)) return spawned;
        } else {
            networkPrefabCache.delete(prefabName.toLowerCase());
        }

        try {
            const prefab = PrefabGen.method("GetPrefab", 1).invoke(Il2Cpp.string(prefabName));
            const spawned = trySpawnPrefab(prefab);
            if (isObjectAlive(spawned)) return spawned;
        } catch (_) {}
        try {
            const prefab = PrefabGen.method("GetNetworkPrefab", 1).invoke(Il2Cpp.string(prefabName));
            const spawned = trySpawnPrefab(prefab);
            if (isObjectAlive(spawned)) return spawned;
        } catch (_) {}
        try {
            const prefab = PrefabGen.method("GetPrefabForName", 1).invoke(Il2Cpp.string(prefabName));
            const spawned = trySpawnPrefab(prefab);
            if (isObjectAlive(spawned)) return spawned;
        } catch (_) {}

        if (!allowSlowSearch) return null;

        const scanPrefabTable = (table: any, count: number): any => {
            for (let i = 0; i < count; i++) {
                try {
                    const source = table.method("get_Item").invoke(i);
                    if (!isObjectAlive(source)) continue;
                    const descriptions: string[] = [];
                    for (const methodName of ["get_Description", "get_Name", "get_AssetPath", "ToString"]) {
                        try {
                            const rawValue = source.method(methodName, 0).invoke();
                            const value = String(rawValue?.content ?? rawValue ?? "");
                            if (value.length > 0 && value.length < 500) descriptions.push(value);
                        } catch (_) {}
                    }
                    for (const fn of source.class.fields) {
                        if (fn.isStatic) continue;
                        descriptions.push(String(fn.name));
                        try {
                            const value = source.field(fn.name).value;
                            const text = String(value?.content ?? value?.toString?.() ?? value ?? "");
                            if (text.length > 0 && text.length < 500) descriptions.push(text);
                        } catch (_) {}
                    }
                    const desc = descriptions.join(" | ");
                    if (desc.toLowerCase().indexOf(prefabName.toLowerCase()) < 0) continue;

                    const directSpawn = trySpawnPrefab(source);
                    if (isObjectAlive(directSpawn)) return directSpawn;

                    let prefabObj: any = null;
                    for (const fn of ["Source", "Prefab", "_prefab", "_source", "NetworkObject", "_networkObject", "networkObject", "prefab", "source", "m_prefab", "m_source"]) {
                        if (isObjectAlive(prefabObj)) break;
                        try { const v = source.field(fn).value; if (isObjectAlive(v)) prefabObj = v; } catch (_) {}
                    }
                    for (const mn of ["get_Source", "get_Prefab", "get_NetworkObject", "get_PrefabObject", "WaitForResult"]) {
                        if (isObjectAlive(prefabObj)) break;
                        try { const v = source.method(mn).invoke(); if (isObjectAlive(v)) prefabObj = v; } catch (_) {}
                    }
                    if (!isObjectAlive(prefabObj)) {
                        let guid: any = null;
                        for (const gn of ["AssetGuid", "Guid", "_guid", "assetGuid", "PrefabGuid"]) {
                            if (guid) break;
                            try { guid = source.field(gn).value; } catch (_) {}
                            try { if (!guid) guid = source.method("get_" + gn).invoke(); } catch (_) {}
                        }
                        if (guid && !guid.isNull?.()) {
                            try {
                                const prefabs = runner.method("get_Prefabs").invoke();
                                for (const loadMethodName of ["Load", "Get", "GetPrefab"]) {
                                    if (isObjectAlive(prefabObj)) break;
                                    for (const getMethodName of ["GetId", "FindId", "Find"]) {
                                        try {
                                            const prefabId = prefabs.method(getMethodName, 1).invoke(guid);
                                            if (prefabId === null || prefabId === undefined) continue;
                                            try { prefabObj = prefabs.method(loadMethodName, 2).invoke(prefabId, true); } catch (_) {}
                                            if (!isObjectAlive(prefabObj)) {
                                                try { prefabObj = prefabs.method(loadMethodName, 1).invoke(prefabId); } catch (_) {}
                                            }
                                            if (isObjectAlive(prefabObj)) break;
                                        } catch (_) {}
                                    }
                                }
                            } catch (_) {}
                        }
                    }
                    const spawned = trySpawnPrefab(prefabObj);
                    if (isObjectAlive(spawned)) return spawned;
                } catch (_) {}
            }
            return null;
        };

        try {
            const prefabsObj = runner.method("get_Prefabs").invoke().method("get_Prefabs").invoke();
            const spawned = scanPrefabTable(prefabsObj, Number(prefabsObj.method("get_Count").invoke()));
            if (isObjectAlive(spawned)) return spawned;
        } catch (_) {}
        try {
            const runnerConfig = runner.field("_config").value;
            let sources: any = null;
            try { sources = runnerConfig.field("PrefabTable").value.field("_sources").value; } catch (_) {}
            if (!isObjectAlive(sources)) try { sources = runnerConfig.field("PrefabTable").value.field("Sources").value; } catch (_) {}
            if (!isObjectAlive(sources)) try { sources = runnerConfig.field("_prefabTable").value.field("_sources").value; } catch (_) {}
            if (!isObjectAlive(sources)) try { sources = runnerConfig.field("prefabTable").value; } catch (_) {}
            if (isObjectAlive(sources)) {
                const spawned = scanPrefabTable(sources, Number(sources.method("get_Count").invoke()));
                if (isObjectAlive(spawned)) return spawned;
            }
        } catch (_) {}
        try {
            const networkObject = images["PhotonFusionNetworking"].class("Fusion.NetworkObject");
            const allNetworkObjects = Resources.method("FindObjectsOfTypeAll", 0).inflate(networkObject).invoke();
            let count = 0;
            try { count = Number(allNetworkObjects.method("get_Length").invoke()); } catch (_) {}
            if (!count) try { count = Number(allNetworkObjects.length ?? 0); } catch (_) {}
            for (let index = 0; index < count; index++) {
                try {
                    const netObj = allNetworkObjects.get ? allNetworkObjects.get(index) : allNetworkObjects.method("get_Item").invoke(index);
                    if (!isObjectAlive(netObj)) continue;
                    let objectName = "";
                    try { objectName = String(netObj.method("get_gameObject").invoke().method("get_name").invoke()); } catch (_) {}
                    if (!objectName) try { objectName = String(netObj.method("get_name").invoke()); } catch (_) {}
                    if (objectName.toLowerCase().indexOf(prefabName.toLowerCase()) < 0) continue;
                    const spawned = trySpawnPrefab(netObj);
                    if (isObjectAlive(spawned)) return spawned;
                } catch (_) {}
            }
        } catch (_) {}
        try {
            const prefabs = runner.method("get_Prefabs").invoke();
            for (const method of prefabs.class.methods) {
                try {
                    const name = String(method.name).toLowerCase();
                    if (name.indexOf("get") < 0 || (name.indexOf("all") < 0 && name.indexOf("list") < 0 && name.indexOf("source") < 0 && name.indexOf("entry") < 0)) continue;
                    const list = method.bind(prefabs).invoke();
                    if (!isObjectAlive(list)) continue;
                    const count = Number(list.method("get_Count").invoke());
                    const spawned = scanPrefabTable(list, count);
                    if (isObjectAlive(spawned)) return spawned;
                } catch (_) {}
            }
        } catch (_) {}

        console.log("[Null] Network prefab not found: " + prefabName);
        return null;
    } catch (e) {
        console.error("spawnNetworkPrefab error:", e);
        return null;
    }
}

function getUnityObjectName(obj: any): string {
    if (!isObjectAlive(obj)) return "";
    try {
        const value = obj.method("get_name").invoke();
        return String(value?.content ?? value ?? "").trim();
    } catch (_) {}
    try {
        const gameObject = obj.method("get_gameObject").invoke();
        const value = gameObject.method("get_name").invoke();
        return String(value?.content ?? value ?? "").trim();
    } catch (_) {}
    return "";
}

function coercePrefabGameObject(source: any, seen = new Set<string>()): any {
    if (!isObjectAlive(source)) return null;
    let key = "";
    try { key = String(source.handle); } catch (_) {}
    if (key && seen.has(key)) return null;
    if (key) seen.add(key);
    try {
        const typeName = String(source.class.type.name);
        if (typeName === "UnityEngine.GameObject" || typeName.endsWith(".GameObject")) return source;
    } catch (_) {}
    try {
        const gameObject = source.method("get_gameObject").invoke();
        if (isObjectAlive(gameObject)) return gameObject;
    } catch (_) {}
    for (const methodName of ["WaitForResult", "get_Prefab", "get_PrefabObject", "get_Result", "Load"]) {
        try {
            const nested = source.method(methodName, 0).invoke();
            const gameObject = coercePrefabGameObject(nested, seen);
            if (isObjectAlive(gameObject)) return gameObject;
        } catch (_) {}
    }
    return null;
}

function findLocalPrefabSource(names: string[]): any {
    for (const name of names) {
        const cached = localPrefabSourceCache.get(name.toLowerCase());
        if (isObjectAlive(cached)) return cached;
        localPrefabSourceCache.delete(name.toLowerCase());
    }

    for (const name of names) {
        for (const methodName of ["GetPrefab", "GetNetworkPrefab", "GetPrefabForName"]) {
            try {
                const source = coercePrefabGameObject(PrefabGen.method(methodName, 1).invoke(Il2Cpp.string(name)));
                if (isObjectAlive(source)) {
                    localPrefabSourceCache.set(name.toLowerCase(), source);
                    return source;
                }
            } catch (_) {}
        }
        try {
            const resources = core.class("UnityEngine.Resources");
            const source = coercePrefabGameObject(resources.method("Load", 1).invoke(Il2Cpp.string(name)));
            if (isObjectAlive(source)) {
                localPrefabSourceCache.set(name.toLowerCase(), source);
                return source;
            }
        } catch (_) {}
    }

    if (Date.now() < localPrefabSearchAt) return null;
    localPrefabSearchAt = Date.now() + 5000;
    try {
        const allGameObjects = Resources.method("FindObjectsOfTypeAll", 0).inflate(GameObject).invoke();
        let bestSource: any = null;
        let bestMatch = "";
        let bestScore = 0;
        let bestVehicleSource: any = null;
        let bestVehicleScore = 0;
        const requested = names.join(" ").toLowerCase();
        const requestedKind = requested.indexOf("buggy") >= 0
            ? "buggy"
            : requested.indexOf("spacebike") >= 0 || requested.indexOf("space bike") >= 0
            ? "spacebike"
            : requested.indexOf("spaceship") >= 0 || requested.indexOf("space ship") >= 0
            ? "spaceship"
            : "";
        for (let index = 0; index < getManagedSequenceLength(allGameObjects); index++) {
            const source = getManagedSequenceItem(allGameObjects, index);
            if (!isObjectAlive(source)) continue;
            const sourceName = getUnityObjectName(source).toLowerCase().replace(/\(clone\)$/i, "").trim();
            for (const name of names) {
                const candidate = name.toLowerCase();
                const score = sourceName === candidate
                    ? 1000
                    : sourceName === `vehicle_${candidate}`
                    ? 900
                    : sourceName.startsWith(`${candidate}_`)
                    ? 500
                    : sourceName.indexOf(candidate) >= 0
                    ? 100
                    : 0;
                if (score > bestScore) {
                    bestSource = source;
                    bestMatch = name;
                    bestScore = score;
                }
            }
            if (requestedKind && /(vehicle|buggy|spacebike|spaceship|space.?bike)/i.test(sourceName)) {
                const kindMatches = requestedKind === "buggy"
                    ? /buggy/i.test(sourceName)
                    : requestedKind === "spacebike"
                    ? /space.?bike/i.test(sourceName)
                    : /spaceship|space.?ship/i.test(sourceName);
                if (kindMatches) {
                    const score = sourceName === `vehicle_${requestedKind}` ? 100 : sourceName.indexOf(requestedKind) >= 0 ? 60 : 20;
                    if (score > bestVehicleScore) {
                        bestVehicleSource = source;
                        bestVehicleScore = score;
                    }
                }
            }
        }
        if (isObjectAlive(bestSource)) {
            localPrefabSourceCache.set(bestMatch.toLowerCase(), bestSource);
            return bestSource;
        }
        if (isObjectAlive(bestVehicleSource)) {
            localPrefabSourceCache.set(names[0].toLowerCase(), bestVehicleSource);
            return bestVehicleSource;
        }
    } catch (_) {}
    return null;
}

function spawnLocalPrefabFallback(names: string[], position: any, rotation: any): any {
    try {
        const source = findLocalPrefabSource(names);
        if (!isObjectAlive(source)) return null;
        if (!cachedInstantiateAtPoseMethod) {
            for (const method of ObjectClass.method("Instantiate").overloads()) {
                try {
                    if (method.parameterCount !== 3 || method.isGeneric) continue;
                    const parameters = method.parameters.map((parameter: any) => String(parameter.type.name));
                    if (parameters[0].indexOf("Object") >= 0 && parameters[1].indexOf("Vector3") >= 0 && parameters[2].indexOf("Quaternion") >= 0) {
                        cachedInstantiateAtPoseMethod = method;
                        break;
                    }
                } catch (_) {}
            }
        }
        if (!cachedInstantiateAtPoseMethod) return null;
        const spawned = cachedInstantiateAtPoseMethod.invoke(source, position, rotation || identityQuaternion);
        const gameObject = coercePrefabGameObject(spawned) ?? spawned;
        if (!isObjectAlive(gameObject)) return null;
        try { gameObject.method("SetActive", 1).invoke(true); } catch (_) {}
        try {
            const networkObjectClass = images["PhotonFusionNetworking"].class("Fusion.NetworkObject");
            const networkObject = gameObject.method("GetComponentInChildren", 1).inflate(networkObjectClass).invoke(true);
            if (isObjectAlive(networkObject)) networkObject.method("RequestStateAuthority").invoke();
        } catch (_) {}
        console.log(`[Null] spawned local prefab fallback ${getUnityObjectName(gameObject) || names[0]}`);
        return gameObject;
    } catch (e) {
        console.error(`[Null] local prefab fallback failed for ${names.join(", ")}:`, e);
        return null;
    }
}

function spawnFirstNetworkPrefab(names: string[], position: any, rotation: any): any {
    for (const name of names) {
        const spawned = spawnNetworkPrefab(name, position, rotation);
        if (isObjectAlive(spawned)) {
            console.log(`[Null] spawned network prefab ${name}`);
            return spawned;
        }
    }
    console.log(`[Null] no network prefab matched: ${names.join(", ")}`);
    return null;
}

function spawnFirstVehiclePrefab(names: string[], position: any, rotation: any): any {
    const networked = spawnFirstNetworkPrefab(names, position, rotation);
    if (isObjectAlive(networked)) return networked;
    return spawnLocalPrefabFallback(names, position, rotation);
}

function spawnVehicleByKind(kind: "buggy" | "ufo" | "spaceBike" | "spaceShip"): any {
    if (Date.now() < vehicleSpawnDelay) return null;
    vehicleSpawnDelay = Date.now() + 500;
    try {
        const hand = isObjectAlive(rightHand) ? getObjectTransform(rightHand) : getObjectTransform(leftHand);
        if (!isObjectAlive(hand)) return null;
        const position = addVec3(addVec3(hand.method("get_position").invoke(), scaleVec3(hand.method("get_forward").invoke(), 2.4)), [0, 0.35, 0]);
        const rotation = hand.method("get_rotation").invoke();
        if (kind === "ufo") {
            if (spawnMobById(52, position, rotation)) return true;
            return spawnFirstVehiclePrefab(["Vehicle_Spaceship_7", "Spaceship_8", "Vehicle_Spaceship_6", "Spaceship_6"], position, rotation);
        }
        if (kind === "buggy") return spawnFirstVehiclePrefab(["Vehicle_Buggy", "Vehicle_Buggy_01", "Buggy", "Buggy_01"], position, rotation);
        if (kind === "spaceBike") return spawnFirstVehiclePrefab(["Vehicle_Spacebike_B", "Vehicle_Spacebike", "Vehicle_Spacebike_03", "SpaceBike_1", "Spacebike", "Spacebike2", "Spacebike3"], position, rotation);
        return spawnFirstVehiclePrefab(["Vehicle_Spaceship_5", "Vehicle_Spaceship_3", "Vehicle_Spaceship_2", "Vehicle_Spaceship_7", "Spaceship_5", "Spaceship_3", "Spaceship_2", "Spaceship_8"], position, rotation);
    } catch (e) {
        console.error(`[Null] ${kind} spawner error:`, e);
        return null;
    }
}

function getVehicleSpawnPose(): { position: any; rotation: any } | null {
    const hand = isObjectAlive(rightHand) ? getObjectTransform(rightHand) : getObjectTransform(leftHand);
    if (!isObjectAlive(hand)) return null;
    return {
        position: addVec3(addVec3(hand.method("get_position").invoke(), scaleVec3(hand.method("get_forward").invoke(), 2.4)), [0, 0.35, 0]),
        rotation: hand.method("get_rotation").invoke(),
    };
}

function spawnVehiclePrefabEntry(prefabNames: string[]): any {
    if (Date.now() < vehicleSpawnDelay) return null;
    vehicleSpawnDelay = Date.now() + 500;
    try {
        const pose = getVehicleSpawnPose();
        if (!pose) return null;
        return spawnFirstVehiclePrefab(prefabNames, pose.position, pose.rotation);
    } catch (e) {
        console.error("[Null] vehicle prefab spawner error:", e);
        return null;
    }
}

function spawnUfoVariant(mobId: number): boolean {
    if (Date.now() < vehicleSpawnDelay) return false;
    vehicleSpawnDelay = Date.now() + 500;
    const pose = getVehicleSpawnPose();
    if (!pose) return false;
    if (spawnMobById(mobId, pose.position, pose.rotation)) return true;
    const fallbackNames = mobId === 52
        ? ["Vehicle_Spaceship_7", "Spaceship_8", "Vehicle_Spaceship_6", "Spaceship_6"]
        : mobId === 51
        ? ["Vehicle_Spaceship_6", "Spaceship_6", "Vehicle_Spaceship_5", "Spaceship_5"]
        : ["Vehicle_Spaceship_5", "Spaceship_5", "Vehicle_Spaceship_3", "Spaceship_3"];
    return isObjectAlive(spawnFirstVehiclePrefab(fallbackNames, pose.position, pose.rotation));
}

function spawnVehicleIdAt(vehicle: VehicleIdEntry, position: any, rotation: any): boolean {
    if (vehicle.mobId !== undefined) {
        if (spawnMobById(vehicle.mobId, position, rotation)) return true;
        const fallbackNames = vehicle.mobId === 52
            ? ["Vehicle_Spaceship_7", "Spaceship_8", "Vehicle_Spaceship_6", "Spaceship_6"]
            : vehicle.mobId === 51
            ? ["Vehicle_Spaceship_6", "Spaceship_6", "Vehicle_Spaceship_5", "Spaceship_5"]
            : ["Vehicle_Spaceship_5", "Spaceship_5", "Vehicle_Spaceship_3", "Spaceship_3"];
        return isObjectAlive(spawnFirstVehiclePrefab(fallbackNames, position, rotation));
    }
    return isObjectAlive(spawnFirstVehiclePrefab(vehicle.prefabNames ?? [], position, rotation));
}

function getVehicleSpawnerEntries(): Array<{ label: string; action: () => void; scale?: number }> {
    const selected = getSelectedVehicle();
    const entries: Array<{ label: string; action: () => void; scale?: number }> = [
        {
            label: vehicleSpawnGunEnabled ? "Vehicle Gun: ON" : "Vehicle Gun: OFF",
            action: () => { vehicleSpawnGunEnabled = !vehicleSpawnGunEnabled; vehicleSpawnGunDelay = 0; rebuildMenu(); },
            scale: 0.0115,
        },
        { label: `Selected: ${formatVehicleIdLabel(selected)}`, action: () => setPage("vehicleIds"), scale: 0.0102 },
    ];
    for (const vehicle of vehicleIDs) {
        entries.push({
            label: vehicle.name,
            action: () => {
                if (vehicle.mobId !== undefined) spawnUfoVariant(vehicle.mobId);
                else spawnVehiclePrefabEntry(vehicle.prefabNames ?? []);
            },
            scale: 0.0108,
        });
    }
    return entries;
}

function getProjectileForward(handTransform: any): any {
    try {
        const handForward = handTransform.method("get_forward").invoke();
        const handVector = vec3Tuple(handForward);
        let referenceVector: [number, number, number] = [0, 0, 1];
        try {
            const viewTransform = getOreViewTransform();
            if (isObjectAlive(viewTransform)) referenceVector = vec3Tuple(viewTransform.method("get_forward").invoke());
        } catch (_) {}
        const dot = (handVector[0] * referenceVector[0]) + (handVector[1] * referenceVector[1]) + (handVector[2] * referenceVector[2]);
        const forward = dot >= 0 ? handForward : scaleVec3(handForward, -1);
        try { return Vector3.method("Normalize", 1).invoke(forward); } catch (_) { return forward; }
    } catch (_) {
        return [0, 0, 1];
    }
}

function spawnProjectileFromHand(prefabName: string, hand: any, speed: number): boolean {
    if (!isObjectAlive(hand)) return false;
    try {
        const handTransform = getObjectTransform(hand);
        const forward = getProjectileForward(handTransform);
        const spawnPosition = handTransform.method("get_position").invoke();
        let rotation = handTransform.method("get_rotation").invoke();
        try { rotation = Quaternion.method("LookRotation", 1).invoke(forward); } catch (_) {}
        let projectile = spawnNetworkPrefab(prefabName, spawnPosition, rotation);
        if (!isObjectAlive(projectile)) {
            const fallbackIds: Record<string, string[]> = {
                RPGRocket: ["item_rpg_ammo", "item_rpg"],
                RPGRocketEgg: ["item_rpg_ammo_egg", "item_egg"],
                RPGRocketSpear: ["item_rpg_ammo_spear", "item_rpg_spear"],
                RobotDogRPG: ["item_robo_monke", "item_rpg"],
            };
            for (const itemId of fallbackIds[prefabName] ?? []) {
                projectile = spawnItemAtPos(itemId, spawnPosition, rotation);
                if (isObjectAlive(projectile)) break;
            }
        }
        if (!isObjectAlive(projectile)) return false;
        trySetObjectVelocity(projectile, scaleVec3(forward, speed), false);
        return true;
    } catch (e) {
        console.error(`[Null] ${prefabName} hand projectile error:`, e);
        return false;
    }
}

let waterGunClasses: any[] | null = null;
let waterGunBulletClasses: any[] | null = null;
type WaterGunSourceEntry = {
    hand: any;
    object: any;
    controller: any;
    cleanupAt: number;
    lastShotAt: number;
    shots: number;
    retired?: boolean;
    cooldownTargets?: any[];
    concealed?: boolean;
};
let waterGunSources: WaterGunSourceEntry[] = [];
const WATER_GUN_SOURCE_LIFETIME_MS = 5000;
const WATER_GUN_SOURCE_POOL_NORMAL = 8;
const WATER_GUN_SOURCE_POOL_FAST = 12;
const WATER_GUN_SOURCE_MAX_SHOTS = 4;
const WATER_GUN_MUZZLE_CLEARANCE = 0.2;

function getWaterGunSourcePoolLimit(): number {
    return projectileFireSpeed >= 15 ? WATER_GUN_SOURCE_POOL_FAST : WATER_GUN_SOURCE_POOL_NORMAL;
}

function getWaterGunClasses(): any[] {
    if (waterGunClasses) return waterGunClasses;
    waterGunClasses = [];
    for (const className of [
        "AnimalCompany.WaterGun",
        "AnimalCompany.WaterGunController",
        "AnimalCompany.WaterGunItem",
        "AnimalCompany.WaterGunItemController",
        "AnimalCompany.WaterSprayer",
        "AnimalCompany.WaterSprayerController",
        "AnimalCompany.WaterSoaker",
        "AnimalCompany.WaterSuperSoaker",
        "AnimalCompany.SuperSoaker",
        "AnimalCompany.WaterMinigun",
        "AnimalCompany.WaterProjectileGun",
    ]) {
        try { waterGunClasses.push(AssemblyCSharp.class(className)); } catch (_) {}
    }
    return waterGunClasses;
}

function getWaterGunBulletClasses(): any[] {
    if (waterGunBulletClasses) return waterGunBulletClasses;
    waterGunBulletClasses = [];
    for (const className of [
        "AnimalCompany.WaterGun+Bullet",
        "AnimalCompany.WaterGun.Bullet",
        "AnimalCompany.WaterGun|Bullet",
    ]) {
        try { waterGunBulletClasses.push(AssemblyCSharp.class(className)); } catch (_) {}
    }
    return waterGunBulletClasses;
}

function getWaterGunObjectLabel(obj: any): string {
    if (!isObjectAlive(obj)) return "";
    const labels: string[] = [];
    try { labels.push(String(obj.class?.type?.name ?? "")); } catch (_) {}
    try { labels.push(String(obj.class?.name ?? "")); } catch (_) {}
    try { labels.push(getUnityObjectName(obj)); } catch (_) {}
    return labels.join(" ").toLowerCase();
}

function isWaterGunProjectileVisual(obj: any): boolean {
    const label = getWaterGunObjectLabel(obj);
    if (/(?:water.?gun|water).*(?:bullet|projectile)|(?:bullet|projectile).*water/.test(label)) return true;
    if (/(?:water.?ball|water.?shot|water.?stream|muzzle|splash|spray)/.test(label)) return true;
    let gameObject: any = null;
    try { gameObject = obj.method("get_gameObject").invoke(); } catch (_) {}
    if (!isObjectAlive(gameObject)) return false;
    for (const bulletClass of getWaterGunBulletClasses()) {
        try {
            const bullet = gameObject.method("GetComponentInParent", 1).inflate(bulletClass).invoke();
            if (isObjectAlive(bullet)) return true;
        } catch (_) {}
        try {
            const bullet = gameObject.method("GetComponentInChildren", 1).inflate(bulletClass).invoke(true);
            if (isObjectAlive(bullet)) return true;
        } catch (_) {}
    }
    return false;
}

function getWaterGunController(obj: any): any {
    if (!isObjectAlive(obj)) return null;
    for (const klass of getWaterGunClasses()) {
        try {
            const component = obj.method("GetComponent", 1).inflate(klass).invoke();
            if (isObjectAlive(component)) return component;
        } catch (_) {}
        try {
            const component = obj.method("GetComponentInChildren", 1).inflate(klass).invoke(true);
            if (isObjectAlive(component)) return component;
        } catch (_) {}
        try {
            const gameObject = obj.method("get_gameObject").invoke();
            const component = gameObject.method("GetComponentInChildren", 1).inflate(klass).invoke(true);
            if (isObjectAlive(component)) return component;
        } catch (_) {}
    }

    try {
        const root = getBlueprintGameObject(obj);
        if (!isObjectAlive(root)) return obj;
        const components = root.method("GetComponentsInChildren", 1).inflate(Component).invoke(true);
        let actionFallback: any = null;
        for (let index = 0; index < getManagedSequenceLength(components); index++) {
            const component = getManagedSequenceItem(components, index);
            if (!isObjectAlive(component)) continue;
            const className = String(component.class?.name ?? "").toLowerCase();
            if (/(water|soaker|spray)/.test(className) && /(gun|weapon|shoot|fire|controller|item)/.test(className)) {
                return component;
            }
            if (actionFallback) continue;
            for (const method of component.class?.methods ?? []) {
                const methodName = String(method.name ?? "").toLowerCase();
                if (!method.isStatic && /^(fire|shoot|tryfire|tryuse|use|activate|trigger|launch)/.test(methodName)) {
                    actionFallback = component;
                    break;
                }
            }
        }
        if (isObjectAlive(actionFallback)) return actionFallback;
    } catch (_) {}
    return obj;
}

function getWaterGunCooldownTargets(entry: WaterGunSourceEntry): any[] {
    const cached = (entry.cooldownTargets ?? []).filter((target) => isObjectAlive(target));
    if (cached.length > 0) return cached;

    const targets: any[] = [];
    const add = (target: any): void => {
        if (!isObjectAlive(target)) return;
        if (!targets.some((candidate) => sameIl2CppObject(candidate, target))) targets.push(target);
    };
    add(entry.controller);
    try {
        const root = getBlueprintGameObject(entry.object);
        const components = root.method("GetComponentsInChildren", 1).inflate(Component).invoke(true);
        for (let index = 0; index < getManagedSequenceLength(components); index++) {
            const component = getManagedSequenceItem(components, index);
            if (/(water|soak|throttle)/.test(getWaterGunObjectLabel(component)) && !isWaterGunProjectileVisual(component)) add(component);
        }
    } catch (_) {}
    try {
        for (const field of entry.controller.class?.fields ?? []) {
            if (field.isStatic || !/(soak|throttle|cooldown)/i.test(String(field.name ?? ""))) continue;
            try { add(field.bind(entry.controller).value); } catch (_) {}
        }
    } catch (_) {}
    entry.cooldownTargets = targets;
    return targets;
}

function clearWaterGunCooldowns(entry: WaterGunSourceEntry): void {
    for (const target of getWaterGunCooldownTargets(entry)) {
        tryCallObjectMethodNames(target, [
            "ResetCooldown", "ClearCooldown", "ResetFireCooldown", "ClearFireCooldown",
            "ResetShotCooldown", "ClearShotCooldown", "ResetThrottle", "ClearThrottle",
            "ResetUseCooldown", "RefillWater", "Refill", "Reload",
        ], 0);
        tryCallObjectMethodNames(target, ["SetReady", "SetCanFire", "SetCanUse"], 1, true);

        try {
            for (const field of target.class?.fields ?? []) {
                if (field.isStatic) continue;
                const name = String(field.name ?? "").toLowerCase();
                if (!/(fire|shoot|shot|use|cooldown|throttle)/.test(name)) continue;
                const type = String(field.type?.name ?? "").toLowerCase();
                if (/bool/.test(type)) {
                    if (/(cool|throttle|busy|charging|firing)/.test(name)) field.bind(target).value = false;
                    continue;
                }
                if (!/(float|single|double|int|long|short|byte)/.test(type)) continue;
                if (/(next|last|until)/.test(name)) field.bind(target).value = -999999.0;
                else if (/(elapsed|timesince)/.test(name)) field.bind(target).value = 999999.0;
                else if (/(remaining|cooldown.*(?:time|timer)|(?:time|timer).*cooldown)/.test(name)) field.bind(target).value = 0.0;
            }
        } catch (_) {}
    }
}

function invokeWaterGunFire(controller: any, forward: any, speed: number): boolean {
    if (!isObjectAlive(controller)) return false;
    const directNames = [
        "Fire", "Shoot", "TryFire", "FireProjectile", "ShootProjectile", "SpawnProjectile",
        "FireWater", "ShootWater", "HandleTriggerUse", "HandleTriggerDown", "OnTriggerUse",
        "RPC_Fire", "RPC_Shoot", "TryUse", "Use", "UseItem", "Activate",
    ];
    if (tryCallObjectMethodNames(controller, directNames, 0)) return true;

    try {
        for (const method of controller.class.methods ?? []) {
            const name = String(method.name ?? "");
            const lower = name.toLowerCase();
            if (method.isStatic || method.isGeneric || method.parameterCount > 3) continue;
            if (!/(fire|shoot|launch|projectile|water|spray|trigger|use|activate)/.test(lower) || /^(get_|set_|is|get|set|awake|start|update|lateupdate|onenable|ondisable)/.test(lower)) continue;
            if (method.parameterCount === 0) {
                try { method.bind(controller).invoke(); return true; } catch (_) {}
                continue;
            }
            const args: any[] = [];
            let supported = true;
            for (const parameter of method.parameters) {
                const typeName = String(parameter.type?.name ?? "").toLowerCase();
                if (typeName.indexOf("vector3") >= 0) args.push(forward);
                else if (typeName.indexOf("quaternion") >= 0) {
                    let rotation: any = identityQuaternion;
                    try { rotation = getObjectTransform(controller).method("get_rotation").invoke(); } catch (_) {}
                    args.push(rotation);
                }
                else if (typeName.indexOf("single") >= 0 || typeName.indexOf("float") >= 0) args.push(speed);
                else if (typeName.indexOf("boolean") >= 0 || typeName.indexOf("bool") >= 0) args.push(true);
                else if (typeName.indexOf("int32") >= 0 || typeName.indexOf("int") >= 0) args.push(1);
                else { supported = false; break; }
            }
            if (supported) {
                try { method.bind(controller).invoke(...args); return true; } catch (_) {}
            }
        }
    } catch (_) {}
    return false;
}

function hideWaterGunSource(obj: any): void {
    if (!isObjectAlive(obj)) return;
    const root = getBlueprintGameObject(obj);
    if (!isObjectAlive(root)) return;
    try {
        const renderers = root.method("GetComponentsInChildren", 1).inflate(Renderer).invoke(true);
        for (let index = 0; index < getManagedSequenceLength(renderers); index++) {
            try {
                const renderer = getManagedSequenceItem(renderers, index);
                const rendererName = String(renderer?.class?.name ?? "").toLowerCase();
                if (/particle|line|trail|visualeffect/.test(rendererName) || isWaterGunProjectileVisual(renderer)) continue;
                renderer.method("set_enabled").invoke(false);
            } catch (_) {}
        }
    } catch (_) {}
}

function freezeWaterGunSource(entry: WaterGunSourceEntry): void {
    if (!isObjectAlive(entry.object)) return;
    try {
        const body = getBlueprintItemRigidbody(entry.object);
        if (isObjectAlive(body)) {
            try { body.method("set_isKinematic").invoke(true); } catch (_) {}
            try { body.method("set_useGravity").invoke(false); } catch (_) {}
            try { body.method("set_detectCollisions").invoke(false); } catch (_) {}
            try { body.method("set_velocity").invoke([0, 0, 0]); } catch (_) {}
            try { body.method("set_angularVelocity").invoke([0, 0, 0]); } catch (_) {}
            try { body.method("set_linearVelocity").invoke([0, 0, 0]); } catch (_) {}
        }
    } catch (_) {}
}

function positionAndConcealWaterGunSource(entry: WaterGunSourceEntry, position: any, rotation: any): void {
    if (!isObjectAlive(entry.object)) return;
    try {
        const transform = getObjectTransform(entry.object);
        transform.method("set_position").invoke(position);
        transform.method("set_rotation").invoke(rotation);
    } catch (_) {}
    try { requestItemAuthorityDeep(entry.object); } catch (_) {}
    try { setBlueprintGrabDisabled(entry.object, true); } catch (_) {}
    freezeWaterGunSource(entry);
}

function concealWaterGunSourceAfterShot(entry: WaterGunSourceEntry): void {
    if (!isObjectAlive(entry.object) || entry.concealed) return;
    hideWaterGunSource(entry.object);
    entry.concealed = true;
}

function cleanupWaterGunSources(): void {
    for (const entry of waterGunSources) {
        if (isObjectAlive(entry.object)) destroyObject(entry.object);
    }
    waterGunSources = [];
}

function pruneWaterGunSources(): void {
    const now = Date.now();
    const active: WaterGunSourceEntry[] = [];
    for (const entry of waterGunSources) {
        if (!isObjectAlive(entry.object) || now >= entry.cleanupAt) {
            if (isObjectAlive(entry.object)) destroyObject(entry.object);
            continue;
        }
        active.push(entry);
    }
    waterGunSources = active;
}

function getWaterGunSourceForHand(hand: any, position: any, rotation: any): WaterGunSourceEntry | null {
    if (!isObjectAlive(hand)) return null;
    pruneWaterGunSources();
    const handSources = waterGunSources
        .filter((entry) => isObjectAlive(entry.object) && isObjectAlive(entry.controller) && sameIl2CppObject(entry.hand, hand))
        .sort((left, right) => left.lastShotAt - right.lastShotAt);
    const activeSources = handSources.filter((entry) => !entry.retired);
    const reuseLeastRecent = (sources = activeSources): WaterGunSourceEntry | null => {
        const entry = sources[0] ?? null;
        if (!entry) return null;
        entry.cleanupAt = Date.now() + WATER_GUN_SOURCE_LIFETIME_MS;
        return entry;
    };

    if (activeSources.length >= getWaterGunSourcePoolLimit()) return reuseLeastRecent();
    const sourceIds = [
        "item_water_gun_blue",
        "item_water_gun_red",
        "item_water_supersoaker_blue",
        "item_water_supersoaker_red",
        "item_water_massive_super_soaker",
    ];
    let waterGun: any = null;
    let controller: any = null;
    for (const sourceId of sourceIds) {
        const candidate = spawnItemAtPos(sourceId, position, rotation);
        if (!isObjectAlive(candidate)) continue;
        requestItemAuthorityDeep(candidate);
        const candidateController = getWaterGunController(candidate);
        if (isObjectAlive(candidateController)) {
            waterGun = candidate;
            controller = candidateController;
            break;
        }
        destroyObject(candidate);
    }
    if (!isObjectAlive(waterGun) || !isObjectAlive(controller)) return reuseLeastRecent() ?? reuseLeastRecent(handSources);
    const entry: WaterGunSourceEntry = {
        hand,
        object: waterGun,
        controller,
        cleanupAt: Date.now() + WATER_GUN_SOURCE_LIFETIME_MS,
        lastShotAt: 0,
        shots: 0,
    };
    waterGunSources.push(entry);
    return entry;
}

function spawnWaterProjectileFromHand(hand: any, speed: number): boolean {
    if (!isObjectAlive(hand)) return false;
    try {
        const handTransform = getObjectTransform(hand);
        const forward = getProjectileForward(handTransform);
        const handPosition = handTransform.method("get_position").invoke();
        const rotation = getLaunchRotation(handTransform, forward, getLaunchUp(handTransform, forward));
        const muzzlePosition = addVec3(handPosition, scaleVec3(forward, WATER_GUN_MUZZLE_CLEARANCE));
        const source = getWaterGunSourceForHand(hand, muzzlePosition, rotation);
        if (!source) return false;
        positionAndConcealWaterGunSource(source, muzzlePosition, rotation);
        clearWaterGunCooldowns(source);
        const fired = invokeWaterGunFire(source.controller, forward, speed);
        source.lastShotAt = Date.now();
        source.shots += 1;
        if (source.shots >= WATER_GUN_SOURCE_MAX_SHOTS) source.retired = true;
        concealWaterGunSourceAfterShot(source);
        return fired;
    } catch (e) {
        console.error("[Null] water hand projectile error:", e);
        return false;
    }
}

function runProjectileHands(): void {
    if (waterGunSources.length > 0) pruneWaterGunSources();
    const projectileTypes: Array<{ enabled: boolean; prefab: string; speed: number; water?: boolean }> = [
        { enabled: rpgHandsEnabled, prefab: "RPGRocket", speed: 45 },
        { enabled: eggHandsEnabled, prefab: "RPGRocketEgg", speed: 42 },
        { enabled: spearHandsEnabled, prefab: "RPGRocketSpear", speed: 48 },
        { enabled: roboDogHandsEnabled, prefab: "RobotDogRPG", speed: 40 },
        { enabled: waterHandsEnabled, prefab: "WaterGun", speed: 35, water: true },
    ];
    const activeTypes = projectileTypes.filter((entry) => entry.enabled);
    if (activeTypes.length <= 0 || time <= projectileHandsDelay) return;

    const firingHands: any[] = [];
    if (rightGrip && rightTrigger && isObjectAlive(rightHand)) firingHands.push(rightHand);
    if (leftGrip && leftTrigger && isObjectAlive(leftHand)) firingHands.push(leftHand);
    if (firingHands.length <= 0) return;

    projectileHandsDelay = time + (1 / Math.max(1, projectileFireSpeed));
    const firingTypes = menuPerformanceMode && activeTypes.length > 1
        ? [activeTypes[projectileRoundRobinIndex++ % activeTypes.length]]
        : activeTypes;
    for (const hand of firingHands) {
        for (const projectile of firingTypes) {
            if (projectile.water) spawnWaterProjectileFromHand(hand, projectile.speed);
            else spawnProjectileFromHand(projectile.prefab, hand, projectile.speed);
        }
    }
}

function disconnectFromLobby(): void {
    rpcProtectionOutboundBypassUntil = Date.now() + 3000;
    rpcProtectionTeleportBypassUntil = Date.now() + 3000;
    try {
        if (NetworkManager) {
            const manager = NetworkManager.method("get_instance").invoke();
            if (isObjectAlive(manager)) {
                try {
                    const runner = manager.field("_runner").value;
                    if (isObjectAlive(runner)) {
                        try { runner.method("Shutdown", 0).invoke(); return; } catch (_) {}
                        try { runner.method("Shutdown").invoke(); return; } catch (_) {}
                        try { runner.method("Disconnect", 0).invoke(); return; } catch (_) {}
                        try { runner.method("LeaveRoom", 0).invoke(); return; } catch (_) {}
                    }
                } catch (_) {}
                try { manager.method("TryShutdownAndCancelConnecting", 0).invoke(); return; } catch (_) {}
                try { manager.method("TryShutdownAndCancelConnecting").invoke(); return; } catch (_) {}
            }
        }
    } catch (_) {}

    try {
        const runner = PrefabGen.field("_instance").value.method("get_runner").invoke();
        if (isObjectAlive(runner)) {
            try { runner.method("Shutdown", 0).invoke(); return; } catch (_) {}
            try { runner.method("Disconnect", 0).invoke(); return; } catch (_) {}
            try { runner.method("LeaveRoom", 0).invoke(); return; } catch (_) {}
            for (const method of runner.method("Shutdown").overloads()) {
                try {
                    const args: any[] = [];
                    for (let index = 0; index < method.parameterCount; index++) {
                        args.push(makeDefaultValueForType(method.parameters[index].type));
                    }
                    method.bind(runner).invoke(...args);
                    return;
                } catch (_) {}
            }
        }
    } catch (_) {}

    try {
        const localPlayer = NetPlayer.method("get_localPlayer").invoke();
        if (isObjectAlive(localPlayer)) {
            for (const name of ["Disconnect", "Leave", "LeaveRoom", "LeaveSession", "QuitRoom"]) {
                try {
                    localPlayer.method(name, 0).invoke();
                    return;
                } catch (_) {}
            }
        }
    } catch (_) {}

    try {
        const netSession = AssemblyCSharp.class("AnimalCompany.NetSession");
        const instance = netSession.field("_instance").value;
        if (isObjectAlive(instance)) {
            for (const name of ["Disconnect", "Leave", "LeaveRoom", "LeaveSession", "Shutdown"]) {
                try {
                    instance.method(name, 0).invoke();
                    return;
                } catch (_) {}
            }
        }
    } catch (_) {}

    console.log("[Null] Disconnect button could not find a lobby leave method");
}

function setKidnapTargetsFromGun(gunData: any): void {
    if (time <= kidnapGunDelay) return;
    kidnapGunDelay = time + 0.1;
    const player = resolveGunTargetPlayer(gunData, 8.0);
    kidnapTargets = isObjectAlive(player) && !playerIsLocal(player) ? [player] : [];
}

function runKidnap(): void {
    if (!kidnapGunEnabled && !kidnapAllEnabled) {
        kidnapTargets = [];
        return;
    }
    if (!rightGrip || !isObjectAlive(rightHand)) {
        kidnapTargets = [];
        destroyTeleportAimMarker();
        return;
    }
    try {
        const gunData = (kidnapGunEnabled || kidnapAllEnabled) ? renderGun() : null;
        if (!rightTrigger) {
            kidnapTargets = [];
            return;
        }
        if (time < kidnapMoveDelay) return;
        kidnapMoveDelay = time + (menuPerformanceMode ? 0.16 : 0.08);
        if (kidnapAllEnabled) {
            kidnapTargets = getAllNetPlayersList(false);
        } else {
            setKidnapTargetsFromGun(gunData);
        }

        const handPos = rightHand.method("get_position").invoke();
        const handForward = rightHand.method("get_forward").invoke();
        const pointer = gunData?.endPosition ?? addVec3(handPos, scaleVec3(handForward, 25.0));
        const spreadRight = rightHand.method("get_right").invoke();
        let offset = -0.55;
        for (const player of kidnapTargets.slice(0, kidnapAllEnabled ? 12 : 1)) {
            if (!isObjectAlive(player) || playerIsLocal(player)) continue;
            const dragPos = kidnapAllEnabled
                ? addVec3(pointer, scaleVec3(spreadRight, offset))
                : pointer;
            teleportRemotePlayer(player, dragPos);
            offset += 0.35;
        }
    } catch (_) {}
}

function getLocalPlayerWorldPosition(): any {
    try {
        const localPlayer = NetPlayer.method("get_localPlayer").invoke();
        if (isObjectAlive(localPlayer)) {
            const localTransform = getObjectTransform(localPlayer);
            if (isObjectAlive(localTransform)) return localTransform.method("get_position").invoke();
        }
    } catch (_) {}
    try {
        const localTransform = playerTransform();
        if (isObjectAlive(localTransform)) return localTransform.method("get_position").invoke();
    } catch (_) {}
    return null;
}

function getGameTimeManager(): any {
    try {
        const managerClass = AssemblyCSharp.class("AnimalCompany.GameTimeManager");
        const singleton = managerClass.field("_instance").value;
        if (isObjectAlive(singleton)) return singleton;
        const managers = Resources.method("FindObjectsOfTypeAll", 0).inflate(managerClass).invoke();
        for (let index = 0; index < getManagedSequenceLength(managers); index++) {
            const manager = getManagedSequenceItem(managers, index);
            if (isObjectAlive(manager)) return manager;
        }
    } catch (_) {}
    return null;
}

function getEnvironmentVolumeManager(): any {
    try {
        const managerClass = AssemblyCSharp.class("AnimalCompany.EnvironmentVolumeManager");
        const singleton = managerClass.field("instance").value;
        if (isObjectAlive(singleton)) return singleton;
        const managers = Resources.method("FindObjectsOfTypeAll", 0).inflate(managerClass).invoke();
        for (let index = 0; index < getManagedSequenceLength(managers); index++) {
            const manager = getManagedSequenceItem(managers, index);
            if (isObjectAlive(manager)) return manager;
        }
    } catch (_) {}
    return null;
}

function applyWorldTimePhaseState(phase: number): boolean {
    const appState = getAppState();
    if (!isObjectAlive(appState)) return false;
    let playerState: any = null;
    try { playerState = appState.method("get_player", 0).invoke(); } catch (_) {}
    if (!isObjectAlive(playerState)) {
        try { playerState = appState.field("<player>k__BackingField").value; } catch (_) {}
    }
    if (!isObjectAlive(playerState)) return false;
    let updated = false;
    try {
        const useDayAndNight = playerState.method("get_useDayAndNight", 0).invoke();
        if (isObjectAlive(useDayAndNight)) {
            useDayAndNight.method("set_value", 1).invoke(true);
            updated = true;
        }
    } catch (_) {}
    try {
        const timeOfDayPhase = playerState.method("get_timeOfDayPhase", 0).invoke();
        if (isObjectAlive(timeOfDayPhase)) {
            timeOfDayPhase.method("set_value", 1).invoke(phase);
            updated = true;
        }
    } catch (_) {}
    return updated;
}

function forceWorldLightingPhase(phase: number): boolean {
    const isNight = phase === 4;
    try {
        const volumeManager = getEnvironmentVolumeManager();
        if (isObjectAlive(volumeManager)) {
            volumeManager.method("SetNight", 1).invoke(isNight);
            return true;
        }
    } catch (_) {}
    try {
        AssemblyCSharp.class("AnimalCompany.EnvironmentVolumeManager").method("SetNight", 1).invoke(isNight);
        return true;
    } catch (_) {}
    return false;
}

function setGameTimeManagerClock(manager: any, hour: number, minute: number): boolean {
    if (!isObjectAlive(manager)) return false;
    const safeHour = Math.max(0, Math.min(23, hour | 0));
    const safeMinute = Math.max(0, Math.min(59, minute | 0));
    let updated = false;
    try { manager.method("set_hour", 1).invoke(safeHour); updated = true; } catch (_) {}
    try { manager.method("set_minute", 1).invoke(safeMinute); updated = true; } catch (_) {}

    try { manager.field("_hour").value = safeHour; } catch (_) {}
    try { manager.field("_minute").value = safeMinute; } catch (_) {}
    return updated;
}

function applyNetworkWorldTime(hour: number, minute: number, phase: number, applyLightingNow = false): boolean {
    const manager = getGameTimeManager();
    let updated = false;

    if (applyWorldTimePhaseState(phase)) updated = true;

    if (isObjectAlive(manager)) {
        armMobSpawnSupport(1600);
        networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 1600);
        forceBlueprintNetworkAuthority(manager);
        if (setGameTimeManagerClock(manager, hour, minute)) updated = true;
        try { manager.method("OnTimeUpdated", 0).invoke(); } catch (_) {}
    } else if (applyLightingNow && forceWorldLightingPhase(phase)) {
        updated = true;
    }
    return updated;
}

function runPendingWorldTime(): void {
    const pending = pendingWorldTime;
    if (!pending) return;
    const now = Date.now();
    if (now < pending.nextAttemptAt) return;
    const applyLightingNow = !pending.lightingApplied;
    const applied = applyNetworkWorldTime(pending.hour, pending.minute, pending.phase, applyLightingNow);
    if (applyLightingNow) pending.lightingApplied = true;
    pending.attempts++;
    if (pending.attempts >= 28) {
        if (!applied) console.error("[Null] shared world clock was not available");
        pendingWorldTime = null;
        return;
    }
    pending.nextAttemptAt = now + 240;
}

function setWorldTimeOfDay(phase: number): void {
    const isNight = phase === 4;
    pendingWorldTime = {
        hour: isNight ? 22 : 12,
        minute: 0,
        phase,
        attempts: 0,
        nextAttemptAt: 0,
        lightingApplied: false,
    };
    runPendingWorldTime();

    try {
        const actionClass = AssemblyCSharp.class("AnimalCompany.SetTimeOfDayPhaseAction");
        const action = actionClass.alloc();
        action.method(".ctor", 1).invoke(phase);
        executeBaseAction(action);
    } catch (_) {}
    fullBrightRefreshAt = 0;
    console.log("[Null] shared world time set to " + (isNight ? "night" : "day"));
}

function getFullBrightSun(): any {
    if (!RenderSettings) return null;
    try { return RenderSettings.method("get_sun", 0).invoke(); } catch (_) {}
    return null;
}

function clearFullBrightState(): void {
    fullBrightStateCaptured = false;
    fullBrightOriginalAmbientLight = null;
    fullBrightOriginalReflectionIntensity = 1;
    fullBrightOriginalFogDensity = 0;
    fullBrightOriginalSun = null;
    fullBrightOriginalSunIntensity = 1;
}

function captureFullBrightState(): void {
    if (!RenderSettings) return;
    const currentSun = getFullBrightSun();
    if (fullBrightStateCaptured && isObjectAlive(currentSun) && (!isObjectAlive(fullBrightOriginalSun) || !sameIl2CppObject(currentSun, fullBrightOriginalSun))) {
        clearFullBrightState();
    }
    if (fullBrightStateCaptured) return;
    try { fullBrightOriginalAmbientLight = RenderSettings.method("get_ambientLight", 0).invoke(); } catch (_) {}
    try { fullBrightOriginalReflectionIntensity = Number(RenderSettings.method("get_reflectionIntensity", 0).invoke()); } catch (_) {}
    try { fullBrightOriginalFogDensity = Number(RenderSettings.method("get_fogDensity", 0).invoke()); } catch (_) {}
    fullBrightOriginalSun = currentSun;
    if (isObjectAlive(currentSun)) {
        try { fullBrightOriginalSunIntensity = Number(currentSun.method("get_intensity", 0).invoke()); } catch (_) {}
    }
    fullBrightStateCaptured = true;
}

function applyFullBrightState(): void {
    if (!RenderSettings) return;
    try { RenderSettings.method("set_ambientLight", 1).invoke([1.25, 1.25, 1.25, 1]); } catch (_) {}
    try { RenderSettings.method("set_reflectionIntensity", 1).invoke(1.6); } catch (_) {}
    try { RenderSettings.method("set_fogDensity", 1).invoke(0); } catch (_) {}
    const sun = getFullBrightSun();
    if (isObjectAlive(sun)) {
        try { sun.method("set_intensity", 1).invoke(3.2); } catch (_) {}
    }
}

function restoreFullBrightState(): void {
    if (!RenderSettings || !fullBrightStateCaptured) {
        clearFullBrightState();
        return;
    }
    try {
        if (fullBrightOriginalAmbientLight !== null) {
            RenderSettings.method("set_ambientLight", 1).invoke(fullBrightOriginalAmbientLight);
        }
    } catch (_) {}
    try { RenderSettings.method("set_reflectionIntensity", 1).invoke(fullBrightOriginalReflectionIntensity); } catch (_) {}
    try { RenderSettings.method("set_fogDensity", 1).invoke(fullBrightOriginalFogDensity); } catch (_) {}
    if (isObjectAlive(fullBrightOriginalSun)) {
        try { fullBrightOriginalSun.method("set_intensity", 1).invoke(fullBrightOriginalSunIntensity); } catch (_) {}
    }
    clearFullBrightState();
}

function setFullBrightEnabled(enabled: boolean): void {
    if (fullBrightEnabled === enabled) return;
    fullBrightEnabled = enabled;
    fullBrightRefreshAt = 0;
    if (enabled) runFullBright();
    else restoreFullBrightState();
}

function runFullBright(): void {
    if (!fullBrightEnabled) return;
    const now = Date.now();
    if (now < fullBrightRefreshAt) return;
    fullBrightRefreshAt = now + 850;
    captureFullBrightState();
    applyFullBrightState();
}

function spawnMeteorShowerBoulder(now: number): void {
    const center = getLocalPlayerWorldPosition();
    const prefab = getFireBoulderPrefabEntry();
    if (!center || !prefab) return;
    const base = vec3Tuple(center);
    const angle = Math.random() * Math.PI * 2;
    const radius = 12 + (Math.random() * 34);
    const spawnPosition: Vec3Tuple = [
        base[0] + (Math.cos(angle) * radius),
        base[1] + 22 + (Math.random() * 18),
        base[2] + (Math.sin(angle) * radius),
    ];
    let boulder = spawnFireBoulderByPrefabIndex(prefab.index, spawnPosition, identityQuaternion);
    if (!isObjectAlive(boulder)) boulder = spawnFireBoulderByAssetGuid(prefab.guid, spawnPosition, identityQuaternion);
    if (!isObjectAlive(boulder)) return;

    const velocity: Vec3Tuple = [
        (Math.cos(angle) * -2.2) + ((Math.random() - 0.5) * 1.4),
        -17 - (Math.random() * 4),
        (Math.sin(angle) * -2.2) + ((Math.random() - 0.5) * 1.4),
    ];
    trySetObjectVelocity(boulder, velocity, true);
    forcedProjectiles.push({ object: boulder, velocity, until: now + 400, useGravity: true });
}

function runMeteorShower(): void {
    if (!meteorShowerEnabled) {
        meteorShowerBurstRemaining = 0;
        meteorShowerNextMeteorAt = 0;
        return;
    }
    const now = Date.now();
    if (meteorShowerBurstRemaining <= 0) {
        if (now < meteorShowerDelay) return;
        meteorShowerBurstRemaining = menuPerformanceMode ? 3 : 4;
        meteorShowerNextMeteorAt = now;
        meteorShowerDelay = now + (menuPerformanceMode ? 1100 : 900);
    }
    if (now < meteorShowerNextMeteorAt) return;
    spawnMeteorShowerBoulder(now);
    meteorShowerBurstRemaining--;
    meteorShowerNextMeteorAt = now + (menuPerformanceMode ? 230 : 170);
}

function discoverRemoteTeleportMethods(): any[] {
    if (cachedRemoteTeleportMethods.length > 0) return cachedRemoteTeleportMethods;
    const candidates: Array<{ method: any; score: number }> = [];
    try {
        for (const method of NetPlayer.methods) {
            try {
                if (method.isGeneric || method.parameterCount < 1 || method.parameterCount > 5) continue;
                const name = String(method.name);
                const lower = name.toLowerCase();
                if (lower.indexOf("teleport") < 0) continue;
                if (!(method.parameters ?? []).some((parameter: any) => String(parameter.type?.name ?? "").indexOf("Vector3") >= 0)) continue;
                let score = 20;
                if (lower === "teleport") score += 120;
                else if (lower.indexOf("rpc") >= 0) score += 100;
                if (method.parameters.some((parameter: any) => String(parameter.type.name).indexOf("Vector3") >= 0)) score += 60;
                candidates.push({ method, score });
            } catch (_) {}
        }
    } catch (_) {}
    candidates.sort((a, b) => b.score - a.score);
    cachedRemoteTeleportMethods = candidates.map((entry) => entry.method);
    console.log(`[Null] remote teleport methods: ${cachedRemoteTeleportMethods.map((method) => `${method.name}/${method.parameterCount}`).join(", ") || "none"}`);
    return cachedRemoteTeleportMethods;
}

function buildRemoteTeleportArgs(method: any, player: any, position: any): any[] {
    const args: any[] = [];
    for (const parameter of method.parameters) {
        const lower = String(parameter.type.name).toLowerCase();
        if (lower.indexOf("vector3") >= 0) args.push(position);
        else if (lower.indexOf("quaternion") >= 0) args.push(identityQuaternion);
        else if (lower.indexOf("netplayer") >= 0 || lower.indexOf("playercontroller") >= 0) args.push(player);
        else if (lower.indexOf("boolean") >= 0) args.push(true);
        else if (lower.indexOf("single") >= 0 || lower.indexOf("double") >= 0) args.push(0);
        else args.push(makeDefaultValueForType(parameter.type));
    }
    return args;
}

function requestRemotePlayerAuthority(player: any): void {
    if (!isObjectAlive(player)) return;
    for (const getter of ["get_Object", "get_NetworkObject", "get_networkObject"]) {
        try {
            const networkObject = player.method(getter).invoke();
            if (!isObjectAlive(networkObject)) continue;
            try { networkObject.method("RequestStateAuthority").invoke(); } catch (_) {}
            try { networkObject.method("SetHasStateAuthority", 1).invoke(true); } catch (_) {}
        } catch (_) {}
    }
}

function invokeRemoteTeleport(player: any, position: any): boolean {
    requestRemotePlayerAuthority(player);
    networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 800);
    for (const method of discoverRemoteTeleportMethods()) {
        const args = buildRemoteTeleportArgs(method, player, position);
        try {
            if (method.isStatic) method.invoke(...args);
            else method.bind(player).invoke(...args);
            return true;
        } catch (_) {}
    }

    const gameObject = getPlayerBodyObject(player);
    for (const className of ["Fusion.NetworkTransform", "Fusion.NetworkCharacterController", "Fusion.NetworkRigidbody3D"]) {
        let componentClass: any = null;
        try { componentClass = images["PhotonFusionNetworking"].class(className); } catch (_) {}
        if (!componentClass || !isObjectAlive(gameObject)) continue;
        try {
            const component = gameObject.method("GetComponentInChildren", 1).inflate(componentClass).invoke(true);
            if (!isObjectAlive(component)) continue;
            for (const methodName of ["Teleport", "TeleportTo", "SetPosition", "SetPositionAndRotation"]) {
                for (const args of [[position], [position, identityQuaternion]]) {
                    try { component.method(methodName, args.length).invoke(...args); return true; } catch (_) {}
                }
            }
        } catch (_) {}
    }
    return false;
}

function teleportRemotePlayer(player: any, position: any): boolean {
    if (!isObjectAlive(player) || playerIsLocal(player) || position === null) return false;
    if (invokeRemoteTeleport(player, position)) return true;
    try { return trySetWorldPosition(player, position); } catch (_) { return false; }
}

function teleportAllPlayersToMe(): void {
    const localPosition = getLocalPlayerWorldPosition();
    if (localPosition === null) return;
    let moved = 0;
    for (const player of getAllNetPlayersList(false)) {
        if (teleportRemotePlayer(player, localPosition)) moved++;
    }
    console.log(`[Null] teleported ${moved} player(s) to you`);
}

function revivePlayerTarget(player: any): boolean {
    if (!isObjectAlive(player) || playerIsLocal(player)) return false;
    rpcProtectionOutboundBypassUntil = Date.now() + 750;
    networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 1200);
    let changed = false;

    const applyState = (owner: any): void => {
        if (!isObjectAlive(owner)) return;
        try { owner.method("RPC_DoPlayerDie", 1).invoke(false); changed = true; } catch (_) {}
        for (const setter of ["set_isDie", "set_n_isDie", "set_IsDead", "set_isDead", "set_dead", "set_Dead"]) {
            try { owner.method(setter, 1).invoke(false); changed = true; } catch (_) {}
        }
        for (const setter of ["set_healthLost", "set_n_healthLost", "set_deathAction", "set_n_deathAction", "set_timerRevive", "set_n_timerRevive", "set_deathTimer", "set_respawnTimer"]) {
            try { owner.method(setter, 1).invoke(0); changed = true; } catch (_) {}
        }
        for (const fieldName of ["isDie", "_isDie", "_isDieLoca", "n_isDie", "isDead", "_isDead", "dead", "_dead"]) {
            try { owner.field(fieldName).value = false; changed = true; } catch (_) {}
        }
        for (const fieldName of ["healthLost", "_healthLost", "n_healthLost", "deathAction", "n_deathAction", "timerRevive", "n_timerRevive", "deathTimer", "_deathTimer", "respawnTimer", "_respawnTimer"]) {
            try { owner.field(fieldName).value = 0; changed = true; } catch (_) {}
        }
        for (const methodName of ["RPC_Revive", "RPC_Respawn", "Revive", "Respawn", "OnRevived", "ResetDeathState"]) {
            try { owner.method(methodName, 0).invoke(); changed = true; } catch (_) {}
        }
    };

    requestRemotePlayerAuthority(player);
    const controller = getPlayerControllerComponent(player);
    const owners = [player, controller, ...getPlayerCollisionRoots(player)];
    const seen = new Set<string>();
    for (const owner of owners) {
        if (!isObjectAlive(owner)) continue;
        let key = "";
        try { key = String(owner.handle); } catch (_) {}
        if (key && seen.has(key)) continue;
        if (key) seen.add(key);
        applyState(owner);
    }
    try { player.method("RPC_DoPlayerDie", 1).invoke(false); changed = true; } catch (_) {}
    try { player.method("RPC_DoPlayerDie", 0).invoke(); changed = true; } catch (_) {}
    return changed;
}

function queueRevivePlayer(player: any, durationMs = 3500): boolean {
    if (!isObjectAlive(player) || playerIsLocal(player)) return false;
    const until = Date.now() + durationMs;
    let position: Vec3Tuple | undefined;
    try { position = vec3Tuple(getObjectTransform(player).method("get_position").invoke()); } catch (_) {}
    const existing = reviveTargets.find((entry) => sameIl2CppObject(entry.player, player));
    if (existing) {
        existing.until = Math.max(existing.until, until);
        if (position) existing.position = position;
    } else reviveTargets.push({ player, until, position });
    const revived = revivePlayerTarget(player);
    if (revived && position) teleportRemotePlayer(player, position);
    return revived;
}

function runReviveEnforcement(): void {
    if (reviveTargets.length <= 0 || time < reviveEnforceDelay) return;
    reviveEnforceDelay = time + (menuPerformanceMode ? 0.12 : 0.035);
    const now = Date.now();
    reviveTargets = reviveTargets.filter((entry) => isObjectAlive(entry.player) && entry.until > now);
    for (const entry of reviveTargets) {
        if (revivePlayerTarget(entry.player) && entry.position) teleportRemotePlayer(entry.player, entry.position);
    }
}

function reviveAllPlayers(): void {
    let revived = 0;
    for (const player of getAllNetPlayersList(false)) if (queueRevivePlayer(player)) revived++;
    console.log(`[Null] revived ${revived} player(s)`);
}

function getPlayerCollisionRoots(player: any): any[] {
    const roots: any[] = [];
    const seen = new Set<string>();
    const add = (value: any): void => {
        if (!isObjectAlive(value)) return;
        let key = "";
        try { key = String(value.handle); } catch (_) {}
        if (key && seen.has(key)) return;
        if (key) seen.add(key);
        roots.push(value);
        try { add(value.method("get_gameObject").invoke()); } catch (_) {}
        try { add(value.method("get_transform").invoke()); } catch (_) {}
    };
    const owners = [player, getPlayerControllerComponent(player)];
    for (const owner of owners) {
        add(owner);
        if (!isObjectAlive(owner)) continue;
        for (const field of owner.class?.fields ?? []) {
            try {
                if (field.isStatic || !/body|head|hand|collider|rig|root|transform|controller|locomotion/i.test(String(field.name))) continue;
                add(owner.field(field.name).value);
            } catch (_) {}
        }
    }
    return roots;
}

function forEachPlayerPhysicsComponent(player: any, componentClass: any, action: (component: any) => void): void {
    const seen = new Set<string>();
    const visit = (component: any): void => {
        if (!isObjectAlive(component)) return;
        let key = "";
        try { key = String(component.handle); } catch (_) {}
        if (key && seen.has(key)) return;
        if (key) seen.add(key);
        action(component);
    };
    for (const root of getPlayerCollisionRoots(player)) {
        try { visit(root.method("GetComponent", 1).inflate(componentClass).invoke()); } catch (_) {}
        for (const methodName of ["GetComponentsInChildren", "GetComponentsInParent"]) {
            let components: any = null;
            try { components = root.method(methodName, 1).inflate(componentClass).invoke(true); } catch (_) {
                try { components = root.method(methodName, 0).inflate(componentClass).invoke(); } catch (_) {}
            }
            for (let index = 0; index < getManagedSequenceLength(components); index++) visit(getManagedSequenceItem(components, index));
        }
    }
}

function setPlayerCollisionEnabled(player: any, enabled: boolean): void {
    if (!isObjectAlive(player)) return;
    forEachPlayerPhysicsComponent(player, Collider, (collider) => {
        try { collider.method("set_enabled").invoke(enabled); } catch (_) {}
    });
    forEachPlayerPhysicsComponent(player, Rigidbody, (body) => {
        try { body.method("set_detectCollisions").invoke(enabled); } catch (_) {}
        if (!enabled) {
            try { body.method("set_isKinematic").invoke(false); } catch (_) {}
            try { body.method("set_useGravity").invoke(true); } catch (_) {}
            try { body.method("set_velocity").invoke([0, -220, 0]); } catch (_) {}
            try { body.method("set_linearVelocity").invoke([0, -220, 0]); } catch (_) {}
        }
    });
    for (const owner of [player, getPlayerControllerComponent(player)]) {
        if (!isObjectAlive(owner)) continue;
        for (const setter of ["set_collisionEnabled", "set_collisionsEnabled", "set_enableCollision", "set_canCollide"]) {
            try { owner.method(setter, 1).invoke(enabled); } catch (_) {}
        }
        for (const fieldName of ["collisionEnabled", "_collisionEnabled", "collisionsEnabled", "_collisionsEnabled", "canCollide", "_canCollide"]) {
            try { owner.field(fieldName).value = enabled; } catch (_) {}
        }
    }
}

function refreshVoidTargetPhysics(entry: VoidTarget): void {
    entry.colliders = [];
    entry.bodies = [];
    forEachPlayerPhysicsComponent(entry.player, Collider, (collider) => entry.colliders.push(collider));
    forEachPlayerPhysicsComponent(entry.player, Rigidbody, (body) => entry.bodies.push(body));
    entry.nextPhysicsRefreshAt = Date.now() + 1200;
}

function enforceVoidTargetPhysics(entry: VoidTarget): void {
    for (const collider of entry.colliders) {
        if (!isObjectAlive(collider)) continue;
        try { collider.method("set_enabled").invoke(false); } catch (_) {}
    }
    for (const body of entry.bodies) {
        if (!isObjectAlive(body)) continue;
        try { body.method("set_detectCollisions").invoke(false); } catch (_) {}
        try { body.method("set_isKinematic").invoke(false); } catch (_) {}
        try { body.method("set_useGravity").invoke(true); } catch (_) {}
        try { body.method("set_velocity").invoke([0, -260, 0]); } catch (_) {}
        try { body.method("set_linearVelocity").invoke([0, -260, 0]); } catch (_) {}
    }
    for (const owner of [entry.player, getPlayerControllerComponent(entry.player)]) {
        if (!isObjectAlive(owner)) continue;
        for (const setter of ["set_collisionEnabled", "set_collisionsEnabled", "set_enableCollision", "set_canCollide"]) {
            try { owner.method(setter, 1).invoke(false); } catch (_) {}
        }
        for (const fieldName of ["collisionEnabled", "_collisionEnabled", "collisionsEnabled", "_collisionsEnabled", "canCollide", "_canCollide"]) {
            try { owner.field(fieldName).value = false; } catch (_) {}
        }
    }
}

function forcePlayerIntoVoid(entry: VoidTarget, sendNetwork: boolean): boolean {
    const player = entry.player;
    if (!isObjectAlive(player) || playerIsLocal(player)) return false;
    const now = Date.now();
    if (now >= entry.nextPhysicsRefreshAt || entry.colliders.length <= 0) refreshVoidTargetPhysics(entry);
    enforceVoidTargetPhysics(entry);

    let moved = false;
    if (sendNetwork) {
        rpcProtectionOutboundBypassUntil = now + 750;
        requestRemotePlayerAuthority(player);
        moved = invokeRemoteTeleport(player, entry.position) || moved;
    }
    for (const owner of [player, getPlayerControllerComponent(player)]) {
        if (!isObjectAlive(owner)) continue;
        try {
            const transform = getObjectTransform(owner);
            if (isObjectAlive(transform)) {
                transform.method("set_position").invoke(entry.position);
                moved = true;
            }
        } catch (_) {}
        if (sendNetwork) {
            for (const methodName of ["RPC_ForceTeleport", "RPC_Teleport", "RPC_SetPosition", "RPC_SetWorldPosition", "ForceTeleport", "TeleportTo", "SetPosition"]) {
                try { owner.method(methodName, 1).invoke(entry.position); moved = true; } catch (_) {}
            }
            try { owner.method("RPC_AddForce", 1).invoke([0, -6000, 0]); moved = true; } catch (_) {}
        }
    }
    return moved;
}

function queueVoidPlayer(player: any, durationMs = 12000): boolean {
    if (!isObjectAlive(player) || playerIsLocal(player)) return false;
    const now = Date.now();
    const until = now + durationMs;
    let existing = voidTargets.find((entry) => sameIl2CppObject(entry.player, player));
    if (!existing) {
        let current: Vec3Tuple = [0, 0, 0];
        try { current = vec3Tuple(getObjectTransform(player).method("get_position").invoke()); } catch (_) {}
        existing = {
            player,
            until,
            position: [current[0], -1800, current[2]],
            colliders: [],
            bodies: [],
            nextNetworkAt: 0,
            nextPhysicsRefreshAt: 0,
        };
        voidTargets.push(existing);
    } else {
        existing.until = Math.max(existing.until, until);
        existing.nextNetworkAt = 0;
    }
    refreshVoidTargetPhysics(existing);
    existing.nextNetworkAt = now + 280;
    return forcePlayerIntoVoid(existing, true);
}

function runVoidEnforcement(): void {
    if (voidTargets.length <= 0 || time < voidEnforceDelay) return;
    voidEnforceDelay = time + (menuPerformanceMode ? 0.12 : 0.06);
    const now = Date.now();
    const activeTargets: VoidTarget[] = [];
    for (const entry of voidTargets) {
        if (!isObjectAlive(entry.player)) continue;
        if (entry.until <= now) {
            setPlayerCollisionEnabled(entry.player, true);
            continue;
        }
        const sendNetwork = now >= entry.nextNetworkAt;
        if (sendNetwork) entry.nextNetworkAt = now + 280;
        forcePlayerIntoVoid(entry, sendNetwork);
        activeTargets.push(entry);
    }
    voidTargets = activeTargets;
}

function voidAllPlayers(): void {
    let moved = 0;
    for (const player of getAllNetPlayersList(false)) {
        if (queueVoidPlayer(player)) moved++;
    }
    console.log(`[Null] voided ${moved} player(s)`);
}

function flingPlayer(player: any): boolean {
    if (!isObjectAlive(player) || playerIsLocal(player)) return false;
    rpcProtectionOutboundBypassUntil = Date.now() + 500;
    const force = [(Math.random() - 0.5) * 5000, 6500 + Math.random() * 2500, (Math.random() - 0.5) * 5000];
    try { player.method("RPC_AddForce", 1).invoke(force); return true; } catch (_) {}
    try { player.method("RPC_AddForce").invoke(force); return true; } catch (_) {}
    return false;
}

function flingAllPlayers(): void {
    let count = 0;
    for (const player of getAllNetPlayersList(false)) if (flingPlayer(player)) count++;
    console.log(`[Null] flung ${count} player(s)`);
}

function runOrbitPlayers(): void {
    if (!orbitPlayersEnabled || time < orbitPlayersDelay) return;
    orbitPlayersDelay = time + (menuPerformanceMode ? 0.2 : 0.1);
    try {
        const centerPosition = getLocalPlayerWorldPosition();
        if (centerPosition === null) return;
        const center = vec3Tuple(centerPosition);
        const targets = getAllNetPlayersList(false);
        const radius = 3.5;
        const spin = time * 1.85;
        for (let index = 0; index < targets.length; index++) {
            const angle = spin + ((index / Math.max(targets.length, 1)) * Math.PI * 2);
            teleportRemotePlayer(targets[index], [
                center[0] + (Math.cos(angle) * radius),
                center[1] + 0.15 + (Math.sin((angle * 2.0) + (time * 0.4)) * 0.25),
                center[2] + (Math.sin(angle) * radius),
            ]);
        }
    } catch (e) {
        console.error("[Null] Orbit Players error:", e);
    }
}

function invokeProtectedOriginal(method: any, instance: any, args: any[]): any {
    if (method.isStatic) return method.invoke(...args);
    return method.bind(instance).invoke(...args);
}

function hookRpcProtectionMethod(method: any, alwaysBlock: boolean): void {
    if (!method || rpcProtectionHookedMethods.some((entry) => {
        try { return entry.virtualAddress.equals(method.virtualAddress); } catch (_) {}
        return String(entry.virtualAddress) === String(method.virtualAddress);
    })) return;
    let returnType = "";
    try { returnType = String(method.returnType.name); } catch (_) {}
    if (returnType !== "System.Void" && returnType !== "Void") return;

    const original = method;
    original.implementation = function(...args: any[]): any {
        if (!kickRpcProtectionEnabled) return invokeProtectedOriginal(original, this, args);
        if (alwaysBlock) {
            rpcProtectionBlockedCalls++;
            return;
        }

        const now = Date.now();
        if (now <= rpcProtectionOutboundBypassUntil) return invokeProtectedOriginal(original, this, args);
        if (now - rpcProtectionWindowStartedAt >= 1000) {
            rpcProtectionWindowStartedAt = now;
            rpcProtectionWindowCalls = 0;
        }
        rpcProtectionWindowCalls++;
        if (rpcProtectionWindowCalls > 180) {
            rpcProtectionBlockedCalls++;
            return;
        }
        return invokeProtectedOriginal(original, this, args);
    };
    rpcProtectionHookedMethods.push(original);
}

function installRpcProtectionHooks(): number {
    const kickPattern = /kicked|kickplayer.*invoker|notification.*kick|handle.*kick|on.*kick/i;
    const spamPattern = /^RPC_(PlayVFX|PlayVFXRemoteOnly|NetworkVFX[0-9]+|PlaySFX|SpawnExplosion|SpawnExplosionWithRotation|SpawnPickup_Internal|Splat|StartCharge)$/i;
    const inboundPattern = /invoker|receive|received|handler|onrpc/i;
    const hostilePattern = /kick|disconnect|shutdown|teleport|setposition|addforce|damage|kill|die|death|stun|freeze|splat|vfx|sfx|explosion/i;
    const mapTransitionPattern = /map|area|portal|gateway|wormhole|vhs|scene|travel|transition|enterlevel|loadlevel/i;
    let installed = 0;
    const classes: any[] = [];
    const addClass = (klass: any): void => {
        if (!klass) return;
        let name = "";
        try { name = String(klass.type.name); } catch (_) { try { name = String(klass.name); } catch (_) {} }
        if (classes.some((entry) => {
            try { return String(entry.type.name) === name; } catch (_) { return entry === klass; }
        })) return;
        classes.push(klass);
    };
    addClass(NetPlayer);
    addClass(PlayerController);
    addClass(PrefabGen);
    addClass(GBIClass);
    for (const className of [
        "AnimalCompany.NetSessionRPCs",
        "AnimalCompany.GrabbableObject",
        "AnimalCompany.MobController",
        "AnimalCompany.Health",
    ]) {
        try { addClass(AssemblyCSharp.class(className)); } catch (_) {}
    }

    for (const klass of classes) {
        for (const method of klass.methods ?? []) {
            try {
                const name = String(method.name);
                if (mapTransitionPattern.test(name)) continue;
                const shouldBlock = kickPattern.test(name) || (inboundPattern.test(name) && hostilePattern.test(name));
                const shouldRateLimit = spamPattern.test(name);
                if (!shouldBlock && !shouldRateLimit) continue;
                const before = rpcProtectionHookedMethods.length;
                hookRpcProtectionMethod(method, shouldBlock);
                if (rpcProtectionHookedMethods.length > before) installed++;
            } catch (_) {}
        }
    }
    return installed;
}

function objectOrParentLooksLikePortal(value: any): boolean {
    if (!isObjectAlive(value)) return false;
    const portalPattern = /portal|teleport|wormhole|gateway|vhs.?entrance|map.?entrance/i;
    let gameObject: any = value;
    try { gameObject = value.method("get_gameObject").invoke(); } catch (_) {}
    for (let depth = 0; depth < 7 && isObjectAlive(gameObject); depth++) {
        if (portalPattern.test(getUnityObjectName(gameObject))) return true;
        try {
            const transform = gameObject.method("get_transform").invoke();
            const parent = transform.method("get_parent").invoke();
            gameObject = isObjectAlive(parent) ? parent.method("get_gameObject").invoke() : null;
        } catch (_) {
            break;
        }
    }
    try { return portalPattern.test(String(value.class.type.name)); } catch (_) { return false; }
}

function isPositionNearPortal(position: any): boolean {
    try {
        let colliders: any = null;
        try { colliders = Physics.method("OverlapSphere", 2).invoke(position, 2.75); } catch (_) {}
        if (!colliders) {
            for (const method of Physics.method("OverlapSphere").overloads()) {
                try {
                    if (method.parameterCount < 2 || method.parameterCount > 4) continue;
                    const args: any[] = [position, 2.75];
                    if (method.parameterCount >= 3) args.push(-1);
                    if (method.parameterCount >= 4) args.push(2);
                    colliders = method.invoke(...args);
                    if (colliders) break;
                } catch (_) {}
            }
        }
        for (let index = 0; index < getManagedSequenceLength(colliders); index++) {
            if (objectOrParentLooksLikePortal(getManagedSequenceItem(colliders, index))) return true;
        }
    } catch (_) {}
    return false;
}

function runRpcProtectionPositionGuard(): void {
    if (!kickRpcProtectionEnabled) {
        rpcProtectionLastGoodPosition = null;
        rpcProtectionLastPositionAt = 0;
        rpcProtectionPortalBypassUntil = 0;
        rpcProtectionPortalScanAt = 0;
        rpcProtectionNextPositionCheckAt = 0;
        return;
    }
    const transform = playerTransform();
    if (!isObjectAlive(transform)) return;
    const now = Date.now();
    if (now < rpcProtectionNextPositionCheckAt) return;
    rpcProtectionNextPositionCheckAt = now + 50;
    let current: Vec3Tuple;
    try { current = vec3Tuple(transform.method("get_position").invoke()); } catch (_) { return; }

    if (!rpcProtectionLastGoodPosition || now <= rpcProtectionTeleportBypassUntil || snapTeleportTarget !== null) {
        rpcProtectionLastGoodPosition = current;
        rpcProtectionLastPositionAt = now;
        return;
    }

    const previous = rpcProtectionLastGoodPosition;
    const dx = current[0] - previous[0];
    const dy = current[1] - previous[1];
    const dz = current[2] - previous[2];
    const distance = Math.sqrt((dx * dx) + (dy * dy) + (dz * dz));
    const elapsed = now - rpcProtectionLastPositionAt;
    if (elapsed <= 500 && (distance > 14 || Math.abs(dy) > 10)) {
        if (now <= rpcProtectionPortalBypassUntil || isPositionNearPortal(previous) || isPositionNearPortal(current)) {
            rpcProtectionPortalBypassUntil = now + 4000;
            rpcProtectionLastGoodPosition = current;
            rpcProtectionLastPositionAt = now;
            return;
        }
        try { transform.method("set_position").invoke(previous); } catch (_) {}
        zeroPlayerVelocity();
        rpcProtectionBlockedCalls++;
        rpcProtectionLastPositionAt = now;
        return;
    }
    rpcProtectionLastGoodPosition = current;
    rpcProtectionLastPositionAt = now;
}

function setKickRpcProtectionEnabled(enabled: boolean): void {
    if (!enabled) {
        kickRpcProtectionEnabled = false;
        for (const method of rpcProtectionHookedMethods) {
            try { Interceptor.revert(method.virtualAddress); } catch (_) {}
        }
        try { Interceptor.flush(); } catch (_) {}
        rpcProtectionHookedMethods = [];
        kickRpcProtectionInstalled = false;
        rpcProtectionLastGoodPosition = null;
        rpcProtectionPortalBypassUntil = 0;
        rpcProtectionPortalScanAt = 0;
        rpcProtectionNextPositionCheckAt = 0;
        console.log("[Null] RPC protection disabled");
        return;
    }

    kickRpcProtectionEnabled = true;
    if (!kickRpcProtectionInstalled) {
        const installed = installRpcProtectionHooks();
        kickRpcProtectionInstalled = true;
        rpcProtectionWindowStartedAt = Date.now();
        rpcProtectionWindowCalls = 0;
        rpcProtectionBlockedCalls = 0;
        console.log(`[Null] RPC protection enabled with ${installed} receiver hook(s)`);
    }
}

function getPlayerControllerComponent(player: any): any {
    if (!isObjectAlive(player)) return null;
    try {
        const controller = player.method("GetComponent", 1).inflate(PlayerController).invoke();
        if (isObjectAlive(controller)) return controller;
    } catch (_) {}
    try {
        const gameObject = player.method("get_gameObject").invoke();
        const controller = gameObject.method("GetComponent", 1).inflate(PlayerController).invoke();
        if (isObjectAlive(controller)) return controller;
    } catch (_) {}
    try {
        const transform = getObjectTransform(player);
        const controller = transform.method("GetComponentInParent", 1).inflate(PlayerController).invoke();
        if (isObjectAlive(controller)) return controller;
    } catch (_) {}
    return null;
}

function getLocalPlayerController(): any {
    try {
        const controller = PlayerController.method("get_Instance").invoke();
        if (isObjectAlive(controller)) return controller;
    } catch (_) {}
    for (const fieldName of ["<Instance>k__BackingField", "_instance", "Instance"]) {
        try {
            const controller = PlayerController.field(fieldName).value;
            if (isObjectAlive(controller)) return controller;
        } catch (_) {}
    }
    try { return getPlayerControllerComponent(NetPlayer.method("get_localPlayer").invoke()); } catch (_) {}
    return null;
}

function applyInvincibleState(target: any, enabled: boolean): void {
    if (!isObjectAlive(target)) return;
    try { target.method("set_isInvincible", 1).invoke(enabled); } catch (_) {}
    if (!enabled) return;

    try { target.method("set_isDie", 1).invoke(false); } catch (_) {}
    for (const methodName of ["set_health", "set_Health", "set_currentHealth", "set_CurrentHealth"]) {
        try { target.method(methodName, 1).invoke(999999); } catch (_) {}
    }
    for (const fieldName of ["health", "_health", "currentHealth", "_currentHealth", "playerHealth", "_playerHealth"]) {
        try { target.field(fieldName).value = 999999; } catch (_) {}
    }
}

function setInvincibleEnabled(enabled: boolean): void {
    invincibleEnabled = enabled;
    invincibleEnforceDelay = 0;
    try { applyInvincibleState(NetPlayer.method("get_localPlayer").invoke(), enabled); } catch (_) {}
    try { applyInvincibleState(getLocalPlayerController(), enabled); } catch (_) {}
}

function forceBooleanStateValue(value: any, enabled: boolean): any {
    if (typeof value === "boolean") return enabled;
    if (!isObjectAlive(value)) return value;
    for (const methodName of ["set_value", "set_Value", "Set", "SetValue"]) {
        try { value.method(methodName, 1).invoke(enabled); break; } catch (_) {}
    }
    for (const fieldName of ["_value", "Value", "value", "_Value", "m_value"]) {
        try { value.field(fieldName).value = enabled; break; } catch (_) {}
    }
    return value;
}

function installDeveloperModeSupport(): void {
    if (developerModeHooksInstalled) return;
    developerModeHooksInstalled = true;
    try {
        const userStateClass = AssemblyCSharp.class("AnimalCompany.UserState");
        developerUserGetterHook = userStateClass.method("get_isDeveloper");
        developerUserGetterHook.implementation = function(): any {
            if (developerModeEnabled) return true;
            return invokeInstance(developerUserGetterHook, this);
        };
    } catch (e) {
        console.error("[Null] developer user-state hook unavailable:", e);
    }
    try {
        const appClass = AssemblyCSharp.class("AnimalCompany.App");
        const appState = appClass.method("get_state").invoke();
        const mapMachine = isObjectAlive(appState) ? appState.method("get_mapMachine").invoke() : null;
        if (isObjectAlive(mapMachine)) {
            developerMapGetterHook = mapMachine.class.method("get_useDevMode");
            developerMapGetterHook.implementation = function(): any {
                const value = invokeInstance(developerMapGetterHook, this);
                return developerModeEnabled ? forceBooleanStateValue(value, true) : value;
            };
        }
    } catch (e) {
        console.error("[Null] developer map-state hook unavailable:", e);
    }
}

function uninstallDeveloperModeSupport(): void {
    for (const hook of [developerUserGetterHook, developerMapGetterHook]) {
        if (!hook) continue;
        try { Interceptor.revert(hook.virtualAddress); } catch (_) {}
    }
    try { Interceptor.flush(); } catch (_) {}
    developerUserGetterHook = null;
    developerMapGetterHook = null;
    developerModeHooksInstalled = false;
}

function applyDeveloperModeState(enabled: boolean, openMenu: boolean): void {
    try {
        const appClass = AssemblyCSharp.class("AnimalCompany.App");
        const appState = appClass.method("get_state").invoke();
        if (!isObjectAlive(appState)) return;
        try {
            const userState = appState.method("get_user").invoke();
            if (isObjectAlive(userState)) {
                for (const fieldName of ["_isDeveloper", "isDeveloper", "m_isDeveloper", "IsDeveloper", "m_IsDeveloper", "developer", "_developer"]) {
                    try { userState.field(fieldName).value = enabled; } catch (_) {}
                }
                tryCallObjectMethodNames(userState, ["set_isDeveloper", "set_IsDeveloper", "SetIsDeveloper", "set_Developer", "set_developer"], 1, enabled);
                try { forceBooleanStateValue(userState.method("get_isDeveloper").invoke(), enabled); } catch (_) {}
            }
        } catch (_) {}
        try {
            const mapMachine = appState.method("get_mapMachine").invoke();
            if (isObjectAlive(mapMachine)) {
                try { forceBooleanStateValue(mapMachine.method("get_useDevMode").invoke(), enabled); } catch (_) {}
                for (const fieldName of ["_useDevMode", "useDevMode", "m_useDevMode"]) {
                    try { mapMachine.field(fieldName).value = enabled; } catch (_) {}
                }
                tryCallObjectMethodNames(mapMachine, ["set_useDevMode", "set_UseDevMode"], 1, enabled);
                if (openMenu) tryCallObjectMethodNames(mapMachine, ["RefreshDevMode", "Reload", "RefreshButtons", "UpdateButtons", "OpenDevMenu", "OpenDevPanel"], 0);
            }
        } catch (_) {}
    } catch (e) {
        console.error("[Null] developer state error:", e);
    }

    if (!enabled || !openMenu) return;
    try {
        const mediatorClass = AssemblyCSharp.class("AnimalCompany.PlayerWatchDevMenuMediator");
        const mediators = Resources.method("FindObjectsOfTypeAll", 0).inflate(mediatorClass).invoke();
        for (let index = 0; index < getManagedSequenceLength(mediators); index++) {
            const mediator = getManagedSequenceItem(mediators, index);
            if (!isObjectAlive(mediator)) continue;
            try { mediator.method("get_gameObject").invoke().method("SetActive", 1).invoke(true); } catch (_) {}
            tryCallObjectMethodNames(mediator, ["Open", "Show", "OpenMenu", "ShowMenu", "Refresh", "RefreshButtons", "OnEnable"], 0);
        }
    } catch (e) {
        console.error("[Null] developer menu refresh unavailable:", e);
    }
}

function setDeveloperModeEnabled(enabled: boolean): void {
    if (enabled) installDeveloperModeSupport();
    developerModeEnabled = enabled;
    developerModeEnforceDelay = 0;
    applyDeveloperModeState(enabled, enabled);
    if (!enabled) uninstallDeveloperModeSupport();
}

function runDeveloperMode(): void {
    if (!developerModeEnabled || time < developerModeEnforceDelay) return;
    developerModeEnforceDelay = time + 0.75;
    applyDeveloperModeState(true, false);
}

function runInvincible(): void {
    if (!invincibleEnabled) return;
    if (time < invincibleEnforceDelay) return;
    invincibleEnforceDelay = time + 0.12;
    try { applyInvincibleState(NetPlayer.method("get_localPlayer").invoke(), true); } catch (_) {}
    try { applyInvincibleState(getLocalPlayerController(), true); } catch (_) {}
}

function kickPlayerTarget(player: any): void {
    if (!isObjectAlive(player) || playerIsLocal(player)) return;
    try {
        const netSessionRpcs = AssemblyCSharp.class("AnimalCompany.NetSessionRPCs");
        const instance = netSessionRpcs.field("_instance").value;
        const userID = player.field("_userID").value;
        if (!isObjectAlive(instance) || !userID) return;
        try {
            instance.method("KickPlayer", 1).invoke(userID);
            return;
        } catch (_) {}
        try {
            const guid = Il2Cpp.corlib.class("System.Guid").method("Parse").invoke(userID);
            instance.method("RPC_KickPlayer", 1).invoke(guid);
        } catch (e) {
            console.error("kickPlayerTarget RPC fallback:", e);
        }
    } catch (e) {
        console.error("kickPlayerTarget:", e);
    }
}

function killPlayerTarget(player: any): void {
    if (!isObjectAlive(player) || playerIsLocal(player)) return;
    const lethalDamage = 9999;
    try { player.method("set_isInvincible", 1).invoke(false); } catch (_) {}
    try { player.method("set_isDie", 1).invoke(true); } catch (_) {}

    let damageSource: any = NULL;
    try {
        damageSource = AssemblyCSharp.class("AnimalCompany.DamageSourceInfo").method("get_Null").invoke();
    } catch (_) {
        try {
            const hitMethod = player.method("RPC_PlayerHit", 5);
            damageSource = makeDefaultValueForType(hitMethod.parameters[3].type);
        } catch (_) {}
    }

    let pos: any = [0, 0, 0];
    try { pos = getObjectTransform(player).method("get_position").invoke(); } catch (_) {}

    const targetController = getPlayerControllerComponent(player);
    if (isObjectAlive(targetController)) {
        try { targetController.method("set_isInvincible", 1).invoke(false); } catch (_) {}
        try {
            const safeZoneBypassHit = targetController.method("PlayerHit", 6);
            const noForce = buildNullableSpawnArg(safeZoneBypassHit.parameters[2].type, false, NULL);
            safeZoneBypassHit.invoke(lethalDamage, pos, noForce, damageSource, false, true);
        } catch (_) {
            try { targetController.method("PlayerHit", 4).invoke(lethalDamage, pos, damageSource, true); } catch (_) {}
        }
    }

    try { player.method("RPC_DoPlayerDie", 1).invoke(true); } catch (_) {}
    try {
        player.method("RPC_PlayerHit", 5).invoke(lethalDamage, pos, [0, 0, 0], damageSource, false);
    } catch (e) {
        console.error("killPlayerTarget hit RPC:", e);
    }

    try {
        const hitTransform = isObjectAlive(rightHand) ? rightHand : getObjectTransform(player);
        player.method("PlayerHit", 3).invoke(lethalDamage, hitTransform, damageSource);
    } catch (_) {}

    try { player.method("set_isInvincible", 1).invoke(false); } catch (_) {}
    try { player.method("set_isDie", 1).invoke(true); } catch (_) {}
    try {
        player.method("RPC_DoPlayerDie", 1).invoke(true);
    } catch (e) {
        console.error("killPlayerTarget death RPC:", e);
    }

}

function runKickGun(): void {
    if (!kickGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) {
        destroyTeleportAimMarker();
        return;
    }

    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger) return;
        if (time <= kickGunDelay) return;
        kickGunDelay = time + 0.5;
        const gunTarget = resolveGunTargetPlayer(gunData, 10.0);
        if (isObjectAlive(gunTarget) && !playerIsLocal(gunTarget)) {
            kickPlayerTarget(gunTarget);
        }
    } catch (e) {
        console.error("Kick Gun:", e);
    }
}

function runKickAll(): void {
    if (!kickAllEnabled) return;
    if (time <= kickAllDelay) return;
    kickAllDelay = time + 0.5;
    for (const player of getAllNetPlayersList(false)) {
        try { kickPlayerTarget(player); } catch (_) {}
    }
}

function runKillGun(): void {
    if (!killGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) {
        destroyTeleportAimMarker();
        return;
    }

    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger) return;
        if (time <= killGunDelay) return;
        killGunDelay = time + (menuPerformanceMode ? 0.18 : 0.06);
        const gunTarget = resolveGunTargetPlayer(gunData, 10.0);
        if (isObjectAlive(gunTarget) && !playerIsLocal(gunTarget)) {
            killPlayerTarget(gunTarget);
        }
    } catch (e) {
        console.error("Kill Gun:", e);
    }
}

function runKillAll(): void {
    if (!killAllEnabled) return;
    if (time <= killAllDelay) return;
    killAllDelay = time + (menuPerformanceMode ? 0.25 : 0.08);
    for (const player of getAllNetPlayersList(false)) {
        try { killPlayerTarget(player); } catch (_) {}
    }
}

function getPlayerTouchPoints(player: any): any[] {
    const points: any[] = [];
    const seen = new Set<string>();
    const addTransform = (value: any): void => {
        if (!isObjectAlive(value)) return;
        try {
            const transform = value.method("get_position").invoke
                ? value
                : getObjectTransform(value);
            if (!isObjectAlive(transform)) return;
            const key = String(transform.handle);
            if (key && seen.has(key)) return;
            if (key) seen.add(key);
            points.push(transform.method("get_position").invoke());
        } catch (_) {}
    };
    if (!isObjectAlive(player)) return points;
    addTransform(player);
    addTransform(getPlayerFaceTransform(player));
    for (const root of getPlayerCollisionRoots(player)) addTransform(root);
    return points;
}

function getFastTouchPoints(player: any): any[] {
    const points: any[] = [];
    const seen = new Set<string>();
    const add = (value: any): void => {
        if (!isObjectAlive(value)) return;
        try {
            let transform: any = null;
            try {
                value.method("get_position", 0);
                transform = value;
            } catch (_) {
                transform = getObjectTransform(value);
            }
            if (!isObjectAlive(transform)) return;
            const key = String(transform.handle ?? "");
            if (key && seen.has(key)) return;
            if (key) seen.add(key);
            points.push(transform.method("get_position").invoke());
        } catch (_) {}
    };
    add(player);
    try { add(getPlayerFaceTransform(player)); } catch (_) {}
    return points;
}

function getTouchPlayerKey(player: any): string {
    try {
        const handle = String(player?.handle ?? "");
        if (handle) return `handle:${handle}`;
    } catch (_) {}
    return getPlayerPhotonId(player);
}

function getTouchingPlayers(): { players: any[]; visibleIds: Set<string> } {
    const now = Date.now();
    if (now < touchContactRefreshAt) return { players: touchContactPlayers, visibleIds: touchContactVisibleIds };
    touchContactRefreshAt = now + 90;
    touchContactPlayers = [];
    touchContactVisibleIds = new Set<string>();

    let localPlayer: any = null;
    try { localPlayer = NetPlayer.method("get_localPlayer").invoke(); } catch (_) {}
    const localPoints = getFastTouchPoints(localPlayer);
    for (const hand of [leftHand, rightHand]) {
        if (!isObjectAlive(hand)) continue;
        try { localPoints.push(hand.method("get_position").invoke()); } catch (_) {}
    }
    if (localPoints.length <= 0) return { players: touchContactPlayers, visibleIds: touchContactVisibleIds };

    for (const player of getAllNetPlayersList(false)) {
        if (!isObjectAlive(player) || playerIsLocal(player)) continue;
        const id = getTouchPlayerKey(player);
        if (!id) continue;
        touchContactVisibleIds.add(id);
        const touched = getFastTouchPoints(player).some((playerPoint) => localPoints.some((localPoint) => {
            try {
                const distance = Number(Vector3.method("Distance", 2).invoke(localPoint, playerPoint));
                return Number.isFinite(distance) && distance <= 1.05;
            } catch (_) { return false; }
        }));
        if (touched) touchContactPlayers.push(player);
    }
    return { players: touchContactPlayers, visibleIds: touchContactVisibleIds };
}

function runTouchModeration(): void {
    if (!kickOnTouchEnabled && !killOnTouchEnabled) {
        touchModerationTargets.clear();
        return;
    }
    const now = Date.now();
    if (now < touchModerationDelay) return;
    touchModerationDelay = now + 90;
    const contacts = getTouchingPlayers();
    for (const player of contacts.players) {
        const id = getTouchPlayerKey(player);
        if (!id) continue;
        if (now < (touchModerationTargets.get(id) ?? 0)) continue;
        touchModerationTargets.set(id, now + 1200);
        if (kickOnTouchEnabled) kickPlayerTarget(player);
        if (killOnTouchEnabled) killPlayerTarget(player);
    }
    for (const [id, nextAllowedAt] of touchModerationTargets) {
        if (!contacts.visibleIds.has(id) && nextAllowedAt <= now) touchModerationTargets.delete(id);
    }
}

function runTouchFling(): void {
    if (!flingOnTouchEnabled) {
        touchFlingTargets.clear();
        return;
    }
    const now = Date.now();
    const contacts = getTouchingPlayers();
    for (const player of contacts.players) {
        const id = getTouchPlayerKey(player);
        if (!id) continue;
        if (now < (touchFlingTargets.get(id) ?? 0)) continue;
        try {
            if (flingPlayer(player)) touchFlingTargets.set(id, now + 900);
        } catch (_) {}
    }
    for (const [id, nextAllowedAt] of touchFlingTargets) {
        if (!contacts.visibleIds.has(id) && nextAllowedAt <= now) touchFlingTargets.delete(id);
    }
}

const oreTextFont: Record<string, string[]> = {
    "a": ["00000","00000","01110","00001","01111","10001","01111"],
    "b": ["10000","10000","10110","11001","10001","10001","11110"],
    "c": ["00000","00000","01110","10000","10000","10000","01110"],
    "d": ["00001","00001","01101","10011","10001","10001","01111"],
    "e": ["11111","10000","10000","11110","10000","10000","11111"],
    "f": ["11111","10000","10000","11110","10000","10000","10000"],
    "g": ["00000","00000","01110","10001","10001","01111","00001","01110"],
    "h": ["10000","10000","10110","11001","10001","10001","10001"],
    "i": ["010","010","110","010","010","010","111"],
    "j": ["0010","0010","0110","0010","0010","1010","0100"],
    "k": ["10000","10000","10010","10100","11000","10100","10010"],
    "l": ["110","010","010","010","010","010","111"],
    "m": ["00000","00000","11010","10101","10101","10101","10101"],
    "n": ["00000","00000","10110","11001","10001","10001","10001"],
    "o": ["00000","00000","01110","10001","10001","10001","01110"],
    "p": ["00000","11110","10001","10001","11110","10000","10000"],
    "q": ["01110","10001","10001","10001","10101","10010","01101"],
    "r": ["00000","00000","10110","11001","10000","10000","10000"],
    "s": ["00000","00000","01111","10000","01110","00001","11110"],
    "t": ["01000","01000","11100","01000","01000","01001","00110"],
    "u": ["00000","00000","10001","10001","10001","10011","01101"],
    "v": ["10001","10001","10001","10001","10001","01010","00100"],
    "w": ["10001","10001","10001","10101","10101","10101","01010"],
    "x": ["10001","10001","01010","00100","01010","10001","10001"],
    "y": ["00000","10001","10001","01111","00001","10001","01110"],
    "z": ["00000","00000","11110","00010","00100","01000","11110"],
    "0": ["01110","10001","10011","10101","11001","10001","01110"],
    "1": ["010","110","010","010","010","010","111"],
    "2": ["11110","00001","00001","01110","10000","10000","11111"],
    "3": ["11110","00001","00001","01110","00001","00001","11110"],
    "4": ["10001","10001","10001","11111","00001","00001","00001"],
    "5": ["11111","10000","10000","11110","00001","00001","11110"],
    "6": ["01111","10000","10000","11110","10001","10001","01110"],
    "7": ["11111","00001","00010","00100","01000","01000","01000"],
    "8": ["01110","10001","10001","01110","10001","10001","01110"],
    "9": ["01110","10001","10001","01111","00001","00001","11110"],
    ".": ["0","0","0","0","0","0","1"],
    ":": ["0","1","0","0","0","1","0"],
    "/": ["00001","00010","00010","00100","01000","01000","10000"],
    "A": ["01110","10001","10001","11111","10001","10001","10001"],
    "B": ["11110","10001","10001","11110","10001","10001","11110"],
    "C": ["01111","10000","10000","10000","10000","10000","01111"],
    "D": ["11110","10001","10001","10001","10001","10001","11110"],
    "E": ["11111","10000","10000","11110","10000","10000","11111"],
    "F": ["11111","10000","10000","11110","10000","10000","10000"],
    "G": ["01111","10000","10000","10011","10001","10001","01111"],
    "H": ["10001","10001","10001","11111","10001","10001","10001"],
    "I": ["111","010","010","010","010","010","111"],
    "J": ["00111","00010","00010","00010","10010","10010","01100"],
    "K": ["10001","10010","10100","11000","10100","10010","10001"],
    "L": ["10000","10000","10000","10000","10000","10000","11111"],
    "M": ["10001","11011","10101","10101","10001","10001","10001"],
    "N": ["10001","11001","10101","10011","10001","10001","10001"],
    "O": ["01110","10001","10001","10001","10001","10001","01110"],
    "P": ["11110","10001","10001","11110","10000","10000","10000"],
    "Q": ["01110","10001","10001","10001","10101","10010","01101"],
    "R": ["11110","10001","10001","11110","10100","10010","10001"],
    "S": ["01111","10000","10000","01110","00001","00001","11110"],
    "T": ["11111","00100","00100","00100","00100","00100","00100"],
    "U": ["10001","10001","10001","10001","10001","10001","01110"],
    "V": ["10001","10001","10001","10001","10001","01010","00100"],
    "W": ["10001","10001","10001","10101","10101","10101","01010"],
    "X": ["10001","10001","01010","00100","01010","10001","10001"],
    "Y": ["10001","10001","01010","00100","00100","00100","00100"],
    "Z": ["11111","00001","00010","00100","01000","10000","11111"],
};

function simplifyOreText(text: string): string {
    return text;
}

function destroyQuickWorldText(): void {
    if (isObjectAlive(quickWorldTextObject)) {
        try { destroyObject(quickWorldTextObject); } catch (_) {}
    }
    quickWorldTextObject = null;
    quickWorldTextLabel = "";
}

function spawnOreText(text: string): void {
    const label = simplifyOreText(text).replace(/\s+/g, " ").trim();
    if (!label) return;
    try {
        destroyQuickWorldText();
        clearSpawnedOreTextObjects();
        deferredItemSpawns = deferredItemSpawns.filter((task) => task.kind !== "ore");
        const viewTransform = getOreViewTransform();
        const frame = getOreTextSpawnFrame(viewTransform);
        if (!frame) {
            console.log("[Null] Lava Ore Text: no view transform available");
            return;
        }

        const totalColumns = oreTextColumns(label);
        let cursor = 0;
        let spawnedCount = 0;
        const blockSpacing = ORE_TEXT_BLOCK_SPACING;
        const centerOffset = totalColumns * 0.5;

        const characters = label.split("");
        for (let charIndex = 0; charIndex < characters.length; charIndex++) {
            const character = characters[charIndex];
            if (character === " ") {
                cursor += 3;
                continue;
            }
            const glyph = oreTextFont[character] || oreTextFont[character.toUpperCase()] || oreTextFont["."];
            const glyphWidth = glyph[0]?.length ?? 1;
            for (let row = 0; row < glyph.length; row++) {
                const rowBits = glyph[row] ?? "";
                for (let column = 0; column < rowBits.length; column++) {
                    if (rowBits[column] !== "1") continue;
                    const horizontal = ((cursor + column) - centerOffset) * blockSpacing;
                    const vertical = (((glyph.length - 1) * 0.5) - row) * blockSpacing;
                    const position = addVec3(
                        frame.origin,
                        addVec3(scaleVec3(frame.right, horizontal), scaleVec3(frame.up, vertical)),
                    );
                    const ore = spawnItemAtPos("item_ore_hell", position, frame.rotation);
                    if (!isObjectAlive(ore)) continue;
                    stabilizeHellOreItem(ore, position, frame.rotation);
                    spawnedOreTextObjects.push(ore);
                    spawnedCount++;
                }
            }
            cursor += glyphWidth;
            if (charIndex + 1 < characters.length && characters[charIndex + 1] !== " ") cursor += ORE_TEXT_CHARACTER_GAP;
        }

        quickWorldTextLabel = label;
        console.log(`[Null] Lava Ore Text: spawned ${spawnedCount} server-sided pieces for "${label}"`);
    } catch (e) {
        console.error("spawnOreText error:", e);
    }
}

function spawnGunItem(rainbow: boolean): void {
    if ((!spawnItemGunEnabled && !spawnRainbowItemsGunEnabled) || !isObjectAlive(rightHand)) return;
    if (!rightGrip) return;
    const gunData = renderGun();
    if (!rightTrigger) return;
    const now = Date.now();
    if (now <= spawnItemsDelay) return;
    spawnItemsDelay = now + (menuPerformanceMode ? 180 : 120);
    try {
        const handTf = getObjectTransform(rightHand);
        const origin = handTf.method("get_position").invoke();
        const target = gunData?.endPosition ?? aimPosition();
        const directionRaw = Vector3.method("op_Subtraction", 2).invoke(target, origin);
        let direction = directionRaw;
        try { direction = Vector3.method("Normalize").invoke(directionRaw); } catch (_) {}
        const up = getLaunchUp(handTf, direction);
        const itemId = selectedItemId;
        const spawnPos = addVec3(target, [0, 0.35, 0]);
        const spawned = spawnItemAtPos(itemId, spawnPos, getLaunchRotation(handTf, direction, up));
        if (!isObjectAlive(spawned)) return;
        if (rainbow) {
            rainbowGunHue += 30;
            if (rainbowGunHue > 127) rainbowGunHue = -127;
            const gbo = getAnyGBO(spawned);
            if (isObjectAlive(gbo)) {
                try { gbo.method("set_colorHue").invoke(rainbowGunHue); } catch (_) {}
                try { gbo.method("set_colorSaturation").invoke(127); } catch (_) {}
            }
        }
    } catch (e) {
        console.error("spawnGunItem error:", e);
    }
}

function getRandomSpawnableItemId(): string {
    try {
        const validIds = itemIDs.filter((id) => id.indexOf("item_prefab/") !== 0 && id !== "item_prefab/");
        if (validIds.length > 0) return validIds[Math.floor(Math.random() * validIds.length)];
    } catch (_) {}
    return selectedItemId;
}

function spawnRandomGunItem(colored: boolean): void {
    const enabled = colored ? spawnColoredRandomItemGunEnabled : spawnRandomItemGunEnabled;
    if (!enabled || !isObjectAlive(rightHand) || !rightGrip || !rightTrigger) return;
    const gunData = renderGun();
    if (!gunData) return;
    const now = Date.now();
    if (colored) {
        if (now <= coloredRandomItemGunDelay) return;
        coloredRandomItemGunDelay = now + (menuPerformanceMode ? 180 : 120);
    } else {
        if (now <= randomItemGunDelay) return;
        randomItemGunDelay = now + (menuPerformanceMode ? 180 : 120);
    }
    try {
        const handTf = getObjectTransform(rightHand);
        if (!isObjectAlive(handTf)) return;
        const origin = handTf.method("get_position").invoke();
        const target = gunData.endPosition ?? aimPosition();
        const directionRaw = Vector3.method("op_Subtraction", 2).invoke(target, origin);
        let direction = directionRaw;
        try { direction = Vector3.method("Normalize").invoke(directionRaw); } catch (_) {}
        const up = getLaunchUp(handTf, direction);
        const spawnPos = addVec3(target, [0, 0.35, 0]);
        const spawned = spawnItemAtPos(getRandomSpawnableItemId(), spawnPos, getLaunchRotation(handTf, direction, up));
        if (!isObjectAlive(spawned)) return;
        if (colored) {
            const hue = Math.floor(Math.random() * 255) - 127;
            const gbo = getAnyGBO(spawned);
            if (isObjectAlive(gbo)) {
                try { gbo.method("set_colorHue").invoke(hue); } catch (_) {}
                try { gbo.method("set_colorSaturation").invoke(127); } catch (_) {}
            }
        }
    } catch (e) {
        console.error(`${colored ? "Colored random" : "Random"} item gun error:`, e);
    }
}

function runVehicleSpawnGun(): void {
    if (!vehicleSpawnGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) {
        destroyTeleportAimMarker();
        return;
    }
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || previousRightTrigger) return;
        if (time <= vehicleSpawnGunDelay) return;
        vehicleSpawnGunDelay = time + 0.35;
        const spawnPos = gunData.endPosition ?? aimPosition();
        const selected = getSelectedVehicle();
        if (!spawnVehicleIdAt(selected, spawnPos, identityQuaternion)) {
            console.log(`[Null] Vehicle Gun could not spawn ${selected.name}`);
        }
    } catch (e) {
        console.error("Vehicle Spawn Gun error:", e);
    }
}

function runMobSpawnGun(): void {
    if (!mobSpawnGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) return;
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || previousRightTrigger) return;
        if (time <= mobSpawnGunDelay) return;
        mobSpawnGunDelay = time + (menuPerformanceMode ? 0.4 : 0.25);

        const selectedMob = getSelectedMob();
        const pointerPosition = gunData.endPosition ?? aimPosition();
        const spawnPos = pointerPosition;
        if (spawnMobById(selectedMob.id, spawnPos, identityQuaternion)) {
            console.log(`[Null] spawned MobID ${selectedMob.id} (${selectedMob.name})`);
        }
    } catch (e) {
        console.error("[Null] Mob Spawn Gun error:", e);
    }
}

function getFireBoulderPrefabEntry(): { index: number; guid: any } | null {
    if (cachedFireBoulderPrefabIndex >= 0) {
        return { index: cachedFireBoulderPrefabIndex, guid: cachedFireBoulderAssetGuid };
    }
    const now = Date.now();
    if (now < fireBoulderPrefabSearchAt) return null;
    fireBoulderPrefabSearchAt = now + 2000;
    try {
        const runner = getNetworkRunnerInstance();
        if (!isObjectAlive(runner)) return null;
        const sources = runner.field("_config").value.field("PrefabTable").value.field("_sources").value;
        const count = Number(sources.method("get_Count").invoke());
        for (let index = 0; index < count; index++) {
            try {
                const source = sources.method("get_Item").invoke(index);
                const rawDescription = source.method("get_Description").invoke();
                const description = String(rawDescription?.content ?? rawDescription ?? "").replace(/"/g, "").trim();
                if (description.toLowerCase() !== "resource: giantrockobject_fire") continue;
                cachedFireBoulderPrefabDescription = description;
                cachedFireBoulderPrefabIndex = index;
                try { cachedFireBoulderAssetGuid = source.field("AssetGuid").value; } catch (_) {}
                console.log(`[Null] Boulder Gun cached Dabeans prefab ${description} at index ${index}`);
                return { index, guid: cachedFireBoulderAssetGuid };
            } catch (_) {}
        }
    } catch (e) {
        console.error("[Null] Boulder prefab lookup error:", e);
    }
    return null;
}

function makeNetworkPrefabIdValue(type: any, indexValue: number): any {
    try {
        const fields = type.class.fields.filter((field: any) => !field.isStatic);
        if (fields.length <= 0) return indexValue;
        let used = false;
        return fields.map((field: any) => {
            const fieldName = String(field.name ?? "").toLowerCase();
            const typeName = String(field.type?.name ?? "").toLowerCase();
            if (!used && (fieldName.indexOf("id") >= 0 || fieldName.indexOf("index") >= 0 || fieldName.indexOf("value") >= 0 || fields.length === 1) &&
                (typeName.indexOf("int") >= 0 || field.type.isPrimitive)) {
                used = true;
                return indexValue;
            }
            return makeDefaultValueForType(field.type);
        });
    } catch (_) {
        return indexValue;
    }
}

function spawnFireBoulderByPrefabIndex(prefabIndex: number, position: any, rotation: any): any {
    if (prefabIndex < 0) return null;
    try {
        const runner = getNetworkRunnerInstance();
        if (!isObjectAlive(runner)) return null;
        if (!fireBoulderSpawnByIdMethod) {
            for (const method of runner.method("Spawn").overloads()) {
                try {
                    if (method.parameterCount !== 6 || method.isGeneric) continue;
                    const parameters = method.parameters;
                    if (String(parameters[0].type.name).indexOf("Fusion.NetworkPrefabId") < 0 ||
                        String(parameters[1].type.name).indexOf("Vector3") < 0 ||
                        String(parameters[2].type.name).indexOf("Quaternion") < 0 ||
                        String(parameters[3].type.name).indexOf("PlayerRef") < 0 ||
                        String(parameters[4].type.name).indexOf("OnBeforeSpawned") < 0) continue;
                    fireBoulderSpawnByIdMethod = method;
                    break;
                } catch (_) {}
            }
        }
        const method = fireBoulderSpawnByIdMethod;
        if (!method) return null;
        const parameters = method.parameters;
        const prefabId = makeNetworkPrefabIdValue(parameters[0].type, prefabIndex);
        const positionArg = buildNullableSpawnArg(parameters[1].type, true, normalizeSpawnValue(parameters[1].type, position));
        const rotationArg = buildNullableSpawnArg(parameters[2].type, true, normalizeSpawnValue(parameters[2].type, rotation));
        const authorityArg = buildNullableSpawnArg(parameters[3].type, false, NULL);
        const beforeArg = parameters[4].type.class?.isValueType ? makeDefaultValueForType(parameters[4].type) : NULL;
        networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 2500);
        return method.bind(runner).invoke(prefabId, positionArg, rotationArg, authorityArg, beforeArg, 0);
    } catch (e) {
        console.error("[Null] Boulder NetworkPrefabId spawn error:", e);
        return null;
    }
}

function spawnFireBoulderByAssetGuid(assetGuid: any, position: any, rotation: any): any {
    if (!isObjectAlive(assetGuid)) return null;
    try {
        const runner = getNetworkRunnerInstance();
        if (!isObjectAlive(runner)) return null;
        if (!fireBoulderSpawnByGuidMethod) {
            for (const method of runner.method("Spawn").overloads()) {
                try {
                    if (method.parameterCount !== 6 || method.isGeneric) continue;
                    const parameters = method.parameters;
                    if (String(parameters[0].type.name).indexOf("Fusion.NetworkObjectGuid") < 0 ||
                        String(parameters[1].type.name).indexOf("Vector3") < 0 ||
                        String(parameters[2].type.name).indexOf("Quaternion") < 0 ||
                        String(parameters[3].type.name).indexOf("PlayerRef") < 0 ||
                        String(parameters[4].type.name).indexOf("OnBeforeSpawned") < 0) continue;
                    fireBoulderSpawnByGuidMethod = method;
                    break;
                } catch (_) {}
            }
        }
        const method = fireBoulderSpawnByGuidMethod;
        if (!method) return null;
        const parameters = method.parameters;
        const positionArg = buildNullableSpawnArg(parameters[1].type, true, normalizeSpawnValue(parameters[1].type, position));
        const rotationArg = buildNullableSpawnArg(parameters[2].type, true, normalizeSpawnValue(parameters[2].type, rotation));
        const authorityArg = buildNullableSpawnArg(parameters[3].type, false, NULL);
        const beforeArg = parameters[4].type.class?.isValueType ? makeDefaultValueForType(parameters[4].type) : NULL;
        networkServerOverrideUntil = Math.max(networkServerOverrideUntil, Date.now() + 2500);
        return method.bind(runner).invoke(assetGuid, positionArg, rotationArg, authorityArg, beforeArg, 0);
    } catch (e) {
        console.error("[Null] Boulder NetworkObjectGuid spawn error:", e);
        return null;
    }
}

function spawnBoulderProjectile(gunData: any): boolean {
    if (!gunData || !isObjectAlive(rightHand)) return false;
    try {
        const prefab = getFireBoulderPrefabEntry();
        if (!prefab) return false;
        const handTransform = getObjectTransform(rightHand);
        const forward = getLaunchForward(handTransform);
        const up = getLaunchUp(handTransform, forward);
        const origin = handTransform.method("get_position").invoke();
        const spawnPosition = addVec3(addVec3(origin, scaleVec3(forward, 1.65)), scaleVec3(up, 0.02));
        const rotation = getLaunchRotation(handTransform, forward, up);
        let boulder = spawnFireBoulderByPrefabIndex(prefab.index, spawnPosition, rotation);
        if (!isObjectAlive(boulder)) boulder = spawnFireBoulderByAssetGuid(prefab.guid, spawnPosition, rotation);
        if (!isObjectAlive(boulder)) return false;
        const velocity = addVec3(scaleVec3(forward, 22.0), scaleVec3(up, 0.35));
        const velocityTuple = vec3Tuple(velocity);
        trySetObjectVelocity(boulder, velocity, true);
        forcedProjectiles.push({ object: boulder, velocity: velocityTuple, until: Date.now() + 180, useGravity: true });
        return true;
    } catch (e) {
        console.error("[Null] Boulder Gun projectile error:", e);
        return false;
    }
}

function runBoulderGun(): void {
    if (!boulderGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) {
        destroyTeleportAimMarker();
        return;
    }
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || previousRightTrigger || time <= boulderGunDelay) return;
        boulderGunDelay = time + 0.1;
        if (spawnBoulderProjectile(gunData)) console.log("[Null] Boulder Gun fired");
    } catch (e) {
        console.error("[Null] Boulder Gun error:", e);
    }
}

function spawnSelectedMobAtHand(): void {
    const hand = isObjectAlive(rightHand) ? rightHand : leftHand;
    if (!isObjectAlive(hand)) return;
    try {
        const handTransform = getObjectTransform(hand);
        const position = handTransform.method("get_position").invoke();
        const forward = handTransform.method("get_forward").invoke();
        const spawnPosition = addVec3(position, scaleVec3(forward, 0.8));
        const selectedMob = getSelectedMob();
        if (spawnMobById(selectedMob.id, spawnPosition, handTransform.method("get_rotation").invoke())) {
            console.log(`[Null] spawned MobID ${selectedMob.id} (${selectedMob.name}) at hand`);
        }
    } catch (e) {
        console.error("[Null] Spawn Selected Mob error:", e);
    }
}

function runVfxGun(): void {
    if (!vfxGunEnabled || !rightGrip || !isObjectAlive(rightHand)) return;
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || previousRightTrigger || time <= vfxGunDelay) return;
        vfxGunDelay = time + (menuPerformanceMode ? 0.25 : 0.18);
        const position = gunData.endPosition ?? aimPosition();
        if (playSelectedVfxAt(position)) {
            const selectedVfx = getSelectedVfx();
            console.log(`[Null] played VFX ${selectedVfx.id} (${selectedVfx.name})`);
        }
    } catch (e) {
        console.error("[Null] VFX Gun error:", e);
    }
}

function runPlayerDropItemGun(): void {
    if (!playerDropItemGunEnabled || !rightGrip || !isObjectAlive(rightHand)) return;
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || previousRightTrigger) return;
        if (time <= playerDropItemGunDelay) return;
        playerDropItemGunDelay = time + 0.25;

        const target = resolveGunTargetPlayer(gunData, 8.0);
        if (!isObjectAlive(target) || playerIsLocal(target)) return;
        const dropped = dropAllPlayerItems(target, false);
        queuePlayerDropRetry(target);
        console.log(`[Null] Player Drop Item Gun pulled ${dropped} equipped item(s) from ${getPlayerName(target)}`);
    } catch (e) {
        console.error("[Null] Player Drop Item Gun error:", e);
    }
}

function getPlayerFaceTransform(player: any): any {
    for (const owner of [player, getPlayerControllerComponent(player)]) {
        if (!isObjectAlive(owner)) continue;
        for (const fieldName of ["headCollider", "_headCollider", "headTransform", "_headTransform", "head", "_head"]) {
            try {
                const value = owner.field(fieldName).value;
                const transform = getObjectTransform(value);
                if (isObjectAlive(transform)) return transform;
            } catch (_) {}
        }
    }
    return getObjectTransform(player);
}

function getLaserEyePose(side: number): { position: any; rotation: any; forward: any } | null {
    try {
        const player = NetPlayer.method("get_localPlayer").invoke();
        const headTransform = getPlayerFaceTransform(player);
        if (!isObjectAlive(headTransform)) return null;
        const headPosition = headTransform.method("get_position").invoke();
        const forward = headTransform.method("get_forward").invoke();
        const right = headTransform.method("get_right").invoke();
        const up = headTransform.method("get_up").invoke();
        const position = addVec3(headPosition, addVec3(scaleVec3(forward, 0.105), addVec3(scaleVec3(right, side * 0.034), scaleVec3(up, 0.018))));
        return { position, rotation: headTransform.method("get_rotation").invoke(), forward };
    } catch (_) {
        return null;
    }
}

function getLaserEyeComponent(entry: any): any {
    if (!isObjectAlive(entry?.go)) return null;
    if (isObjectAlive(entry.laser)) return entry.laser;
    try {
        if (!entry.miningLaserClass) entry.miningLaserClass = AssemblyCSharp.class("AnimalCompany.MiningLaser");
        entry.laser = getObjectComponent(entry.go, entry.miningLaserClass);
        if (!isObjectAlive(entry.laser)) {
            entry.laser = entry.go.method("GetComponentInChildren", 1).inflate(entry.miningLaserClass).invoke(true);
        }
        if (!isObjectAlive(entry.laser)) {
            const components = entry.go.method("GetComponentsInChildren", 1).inflate(Component).invoke(true);
            for (let index = 0; index < getManagedSequenceLength(components); index++) {
                const component = getManagedSequenceItem(components, index);
                try {
                    const name = String(component?.class?.type?.name ?? component?.class?.name ?? "");
                    if (/MiningLaser/i.test(name)) { entry.laser = component; break; }
                } catch (_) {}
            }
        }
    } catch (_) {}
    return isObjectAlive(entry.laser) ? entry.laser : null;
}

function getLaserEyeGrabbable(entry: any): any {
    if (!isObjectAlive(entry?.go)) return null;
    if (isObjectAlive(entry.grabbable)) return entry.grabbable;
    try {
        entry.grabbable = getAnyGBO(entry.go);
        if (!isObjectAlive(entry.grabbable)) entry.grabbable = getObjectComponent(entry.go, GBIClass);
    } catch (_) {}
    if (!isObjectAlive(entry.grabbable)) {
        try { entry.grabbable = getLaserEyeComponent(entry).field("_grabbable").value; } catch (_) {}
    }
    if (!isObjectAlive(entry.grabbable)) {
        try { entry.grabbable = entry.go.method("GetComponentInChildren", 1).inflate(GBOClass).invoke(true); } catch (_) {}
    }
    if (!isObjectAlive(entry.grabbable)) {
        try { entry.grabbable = entry.go.method("GetComponentInChildren", 1).inflate(GBIClass).invoke(true); } catch (_) {}
    }
    return isObjectAlive(entry.grabbable) ? entry.grabbable : null;
}

function setLaserEyeFields(laser: any, names: string[], value: any): void {
    for (const name of names) {
        try { laser.field(name).value = value; } catch (_) {}
    }
}

function makeLaserEyeNetworkBool(value: boolean): any {
    try {
        for (const assemblyName of ["Fusion.Runtime", "Fusion.Common", "Fusion.Realtime", "AnimalCompany"]) {
            try {
                const networkBool = Il2Cpp.domain.assembly(assemblyName).image.class("Fusion.NetworkBool");
                try { return networkBool.method("op_Implicit", 1).invoke(value); } catch (_) {}
                try { return networkBool.method("op_Implicit", 1).invoke(value ? 1 : 0); } catch (_) {}
                try {
                    const boxed = networkBool.alloc();
                    try { boxed.method(".ctor", 1).invoke(value); return boxed; } catch (_) {}
                    try { boxed.method(".ctor", 1).invoke(value ? 1 : 0); return boxed; } catch (_) {}
                } catch (_) {}
            } catch (_) {}
        }
    } catch (_) {}
    return value ? 1 : 0;
}

function setLaserEyeNetworkBool(laser: any, fieldName: string, setterName: string, value: boolean): void {
    const networkBool = makeLaserEyeNetworkBool(value);
    try { laser.field(fieldName).value = networkBool; } catch (_) {}
    try { laser.field(fieldName).value = value ? 1 : 0; } catch (_) {}
    try { laser.method(setterName).invoke(networkBool); } catch (_) {}
    try { laser.method(setterName).invoke(value ? 1 : 0); } catch (_) {}
    try { laser.method(setterName).invoke(value); } catch (_) {}
    try { laser.method(setterName, 1).invoke(networkBool); } catch (_) {}
    try { laser.method(setterName, 1).invoke(value ? 1 : 0); } catch (_) {}
    try { laser.method(setterName, 1).invoke(value); } catch (_) {}
}

function callLaserEyeNative(laser: any, methodNames: string[], parameterCount = -1, ...args: any[]): boolean {
    if (!isObjectAlive(laser)) return false;
    if (tryCallObjectMethodNames(laser, methodNames, -1, ...args)) return true;
    return parameterCount >= 0
        ? tryCallObjectMethodNames(laser, methodNames, parameterCount, ...args)
        : false;
}

function configureLaserEyeRange(laser: any): void {
    setLaserEyeFields(laser, [
        "_maxDistance", "maxDistance", "_range", "range", "_maxRange", "maxRange",
        "_laserRange", "laserRange", "_beamRange", "beamRange", "_raycastDistance", "raycastDistance",
        "_laserDistance", "laserDistance", "_maxLaserDistance", "maxLaserDistance",
    ], 9999999.0);
}

function forceLaserEyeState(laser: any, firing: boolean): void {
    setLaserEyeFields(laser, ["_maxFuel", "maxFuel", "_fuel", "__fuel", "fuel"], 999999);
    setLaserEyeFields(laser, ["_didOverheat", "__didOverheat", "didOverheat"], false);
    setLaserEyeFields(laser, [
        "_triggerHeld", "__triggerHeld", "triggerHeld", "_isTriggered", "__isTriggered", "isTriggered",
        "_isFiring", "isFiring", "_firing", "__firing", "firing", "_isOn", "isOn", "_isActive", "isActive",
        "_activated", "activated",
    ], firing);
    setLaserEyeFields(laser, ["_heatTarget", "heatTarget"], firing ? 1.0 : 0.0);
    setLaserEyeFields(laser, ["_heatAmount", "heatAmount"], firing ? 1.0 : 0.0);
    setLaserEyeNetworkBool(laser, "__didOverheat", "set__didOverheat", false);
    setLaserEyeNetworkBool(laser, "__isFiring", "set__isFiring", firing);
    callLaserEyeNative(laser, ["set__fuel"], 1, 999999);
    callLaserEyeNative(laser, ["set_isFiring"], 1, firing);
    callLaserEyeNative(laser, ["set_isOn"], 1, firing);
    callLaserEyeNative(laser, ["set_isActive"], 1, firing);
}

function lockLaserEyeGrabbables(entry: any): void {
    if (!isObjectAlive(entry?.go)) return;
    try {
        const gbos = entry.go.method("GetComponentsInChildren", 1).inflate(GBOClass).invoke(true);
        for (let index = 0; index < getManagedSequenceLength(gbos); index++) {
            const gbo = getManagedSequenceItem(gbos, index);
            if (!isObjectAlive(gbo)) continue;
            try { gbo.method("set_forceDisableGrab", 1).invoke(true); } catch (_) {}
            try { gbo.field("<forceDisableGrab>k__BackingField").value = true; } catch (_) {}
            for (const fieldName of ["_allowGrabAnywhere", "allowGrabAnywhere", "_canBeGrabbed", "canBeGrabbed", "_isGrabbable", "isGrabbable", "_allowGrabWhenStuck", "allowGrabWhenStuck"]) {
                try { gbo.field(fieldName).value = false; } catch (_) {}
            }
            try { gbo.method("set_disableAutoDespawnTimer", 1).invoke(true); } catch (_) {}
            try { gbo.field("_disableAutoDespawnTimer").value = true; } catch (_) {}
        }
    } catch (_) {}
    const grabbable = getLaserEyeGrabbable(entry);
    if (isObjectAlive(grabbable)) {
        try { grabbable.method("set_forceDisableGrab", 1).invoke(true); } catch (_) {}
        try { grabbable.field("<forceDisableGrab>k__BackingField").value = true; } catch (_) {}
        try { grabbable.field("_allowGrabAnywhere").value = false; } catch (_) {}
        try { grabbable.field("_allowLocomotionWhenNotHeld").value = false; } catch (_) {}
        try { grabbable.field("_useGravity").value = false; } catch (_) {}
    }
}

function freezeLaserEyeEntry(entry: any): void {
    if (!isObjectAlive(entry?.go)) return;
    try {
        const bodies = entry.go.method("GetComponentsInChildren", 1).inflate(Rigidbody).invoke(true);
        for (let index = 0; index < getManagedSequenceLength(bodies); index++) {
            const body = getManagedSequenceItem(bodies, index);
            try { body.method("set_isKinematic", 1).invoke(true); } catch (_) {}
            try { body.method("set_useGravity", 1).invoke(false); } catch (_) {}
            try { body.method("set_velocity", 1).invoke([0, 0, 0]); } catch (_) {}
            try { body.method("set_angularVelocity", 1).invoke([0, 0, 0]); } catch (_) {}
        }
    } catch (_) {}
    try {
        const colliders = entry.go.method("GetComponentsInChildren", 1).inflate(Collider).invoke(true);
        for (let index = 0; index < getManagedSequenceLength(colliders); index++) {
            try { getManagedSequenceItem(colliders, index).method("set_enabled", 1).invoke(false); } catch (_) {}
        }
    } catch (_) {}
    lockLaserEyeGrabbables(entry);
    const grabbable = getLaserEyeGrabbable(entry);
    if (isObjectAlive(grabbable)) {
        try { grabbable.field("_useGravity").value = false; } catch (_) {}
        try { grabbable.method("set_useGravity", 1).invoke(false); } catch (_) {}
    }
}

function setLaserEyeActiveSafe(obj: any, active: boolean): void {
    if (!isObjectAlive(obj)) return;
    try { obj.method("SetActive").invoke(active); return; } catch (_) {}
    try { obj.method("set_enabled").invoke(active); return; } catch (_) {}
    try {
        const gameObject = obj.method("get_gameObject").invoke();
        if (isObjectAlive(gameObject)) gameObject.method("SetActive").invoke(active);
    } catch (_) {}
}

function forceLaserEyePose(entry: any, pose: { position: any; rotation: any; forward: any }): void {
    if (!entry || !pose) return;
    const applyPose = (obj: any): void => {
        if (!isObjectAlive(obj)) return;
        try {
            const transform = getObjectTransform(obj);
            transform.method("set_position").invoke(pose.position);
            transform.method("set_rotation").invoke(pose.rotation);
            transform.method("set_localScale").invoke([0.015, 0.015, 0.015]);
        } catch (_) {}
    };
    applyPose(entry.go);
    try {
        const laser = getLaserEyeComponent(entry);
        if (isObjectAlive(laser)) applyPose(laser);
    } catch (_) {}
    try {
        const grabbable = getLaserEyeGrabbable(entry);
        if (isObjectAlive(grabbable)) applyPose(grabbable);
    } catch (_) {}
}

function configureLaserEyeEntry(entry: any): void {
    if (!isObjectAlive(entry?.go)) return;
    try { getObjectTransform(entry.go).method("set_localScale").invoke([0.015, 0.015, 0.015]); } catch (_) {}
    freezeLaserEyeEntry(entry);
    try {
        const body = getObjectComponent(entry.go, Rigidbody);
        if (isObjectAlive(body)) {
            try { body.method("set_isKinematic").invoke(true); } catch (_) {}
            try { body.method("set_useGravity").invoke(false); } catch (_) {}
        }
    } catch (_) {}
    try {
        const collider = getObjectComponent(entry.go, Collider);
        if (isObjectAlive(collider)) collider.method("set_enabled").invoke(false);
    } catch (_) {}
    const laser = getLaserEyeComponent(entry);
    if (isObjectAlive(laser)) {
        configureLaserEyeRange(laser);
        setLaserEyeFields(laser, ["_maxFuel", "maxFuel"], 999999);
        callLaserEyeNative(laser, ["set__fuel"], 1, 999999);
        setLaserEyeFields(laser, ["_hitInterval"], 0.16);
    }
}

function driveNativeLaserEye(entry: any, firing: boolean): void {
    const laser = getLaserEyeComponent(entry);
    const pose = getLaserEyePose(entry.side);
    if (!isObjectAlive(laser) || !pose) return;
    const start = pose.position;
    const end = addVec3(start, scaleVec3(pose.forward, 9999999.0));
    try { entry.go.method("SetActive").invoke(true); } catch (_) { try { entry.go.method("SetActive", 1).invoke(true); } catch (_) {} }
    lockLaserEyeGrabbables(entry);
    configureLaserEyeRange(laser);
    try { laser.field("_maxDistance").value = 9999999.0; } catch (_) {}
    try { laser.field("_hitInterval").value = 0.08; } catch (_) {}
    try { laser.field("_needsBeamRender").value = firing; } catch (_) {}
    try { laser.field("_matBrightnessTarget").value = firing ? 10.0 : 0.0; } catch (_) {}
    try { laser.field("_matBrightness").value = firing ? 10.0 : 0.0; } catch (_) {}
    try {
        const barrelTip = laser.field("_barrelTip").value;
        if (isObjectAlive(barrelTip)) {
            barrelTip.method("set_position", 1).invoke(start);
            barrelTip.method("set_rotation", 1).invoke(pose.rotation);
        }
    } catch (_) {}
    try {
        const endPoint = laser.field("_beamEndPoint").value;
        if (isObjectAlive(endPoint)) {
            endPoint.method("set_position", 1).invoke(end);
            try { setLaserEyeActiveSafe(endPoint.method("get_gameObject").invoke(), firing); } catch (_) {}
        }
    } catch (_) {}
    try {
        const line = laser.field("_lineRenderer").value;
        if (isObjectAlive(line)) {
            setLaserEyeActiveSafe(line, firing);
            try { line.method("set_positionCount").invoke(2); } catch (_) { try { line.method("set_positionCount", 1).invoke(2); } catch (_) {} }
            try { line.method("set_useWorldSpace").invoke(true); } catch (_) { try { line.method("set_useWorldSpace", 1).invoke(true); } catch (_) {} }
            try { line.method("set_startWidth").invoke(0.035); } catch (_) { try { line.method("set_startWidth", 1).invoke(0.035); } catch (_) {} }
            try { line.method("set_endWidth").invoke(0.02); } catch (_) { try { line.method("set_endWidth", 1).invoke(0.02); } catch (_) {} }
            try { line.method("SetPosition").invoke(0, start); } catch (_) { try { line.method("SetPosition", 2).invoke(0, start); } catch (_) {} }
            try { line.method("SetPosition").invoke(1, end); } catch (_) { try { line.method("SetPosition", 2).invoke(1, end); } catch (_) {} }
        }
    } catch (_) {}
    if (!firing) {
        try { setLaserEyeActiveSafe(laser.field("_muzzleFlash").value, false); } catch (_) {}
        try { setLaserEyeActiveSafe(laser.field("_endPointLight").value, false); } catch (_) {}
        try { const particles = laser.field("_muzzleParticles").value; if (isObjectAlive(particles)) particles.method("Stop").invoke(); } catch (_) {}
        try { const hum = laser.field("_laserHumAudio").value; if (isObjectAlive(hum)) hum.method("Stop").invoke(); } catch (_) {}
        callLaserEyeNative(laser, ["ReleaseBudgetAndUntrack"]);
        try { setLaserEyeFields(laser, ["_ownsLightBudget", "_ownsParticleBudget", "_ownsAudioBudget"], false); } catch (_) {}
        return;
    }
    if (!entry.nativeLaserStarted) {
        entry.nativeLaserStarted = true;
        setLaserEyeFields(laser, ["_ownsLightBudget", "_ownsParticleBudget", "_ownsAudioBudget"], true);
        callLaserEyeNative(laser, ["SetLightBudget"], 1, true);
        callLaserEyeNative(laser, ["SetParticleBudget"], 1, true);
        callLaserEyeNative(laser, ["SetAudioBudget"], 1, true);
        try { setLaserEyeActiveSafe(laser.field("_muzzleFlash").value, true); } catch (_) {}
        try { setLaserEyeActiveSafe(laser.field("_endPointLight").value, true); } catch (_) {}
        try { const particles = laser.field("_muzzleParticles").value; if (isObjectAlive(particles)) particles.method("Play").invoke(); } catch (_) {}
        try {
            const hum = laser.field("_laserHumAudio").value;
            if (isObjectAlive(hum)) {
                try { hum.method("set_enabled").invoke(true); } catch (_) {}
                try { hum.method("set_loop").invoke(true); } catch (_) {}
                try { hum.method("set_volume").invoke(1.0); } catch (_) {}
                try { hum.method("set_spatialBlend").invoke(0.25); } catch (_) {}
                try { hum.method("set_minDistance").invoke(0.1); } catch (_) {}
                try { hum.method("set_maxDistance").invoke(80.0); } catch (_) {}
                try { hum.method("set_mute").invoke(false); } catch (_) {}
                try { hum.method("Play").invoke(); } catch (_) {}
            }
        } catch (_) {}
    }
    callLaserEyeNative(laser, ["RenderLaserLine"], 2, start, end);
    if (time >= Number(entry.nextVisualTick ?? 0)) {
        entry.nextVisualTick = time + 0.12;
        callLaserEyeNative(laser, ["FiringUpdate"]);
    }
    if (time >= Number(entry.nextDamageTick ?? 0)) {
        entry.nextDamageTick = time + 0.16;
        rpcProtectionOutboundBypassUntil = Date.now() + 300;
        callLaserEyeNative(laser, ["ProcessDamage"]);
    }
}

function setLaserEyeFiring(entry: any, firing: boolean): void {
    const laser = getLaserEyeComponent(entry);
    if (!isObjectAlive(laser)) return;
    const wasFiring = !!entry.lastFiring;
    if (firing && !wasFiring) {
        freezeLaserEyeEntry(entry);
        const grabbable = getLaserEyeGrabbable(entry);
        if (isObjectAlive(grabbable)) {
            try { tryCallObjectMethodNames(grabbable, ["HandleTriggerUse"], 0); } catch (_) {}
            try { tryCallObjectMethodNames(grabbable, ["HandleUse"], 0); } catch (_) {}
            try { grabbable.field("_controllerInput").value = grabbable.method("GetLocalGrabbedControllerInput").invoke(); } catch (_) {}
        }
        callLaserEyeNative(laser, ["HandleGrabbedChanged"]);
        callLaserEyeNative(laser, ["HandleTriggerPressed"]);
        callLaserEyeNative(laser, ["DebugTurnOn"]);
        try {
            const allFiring = laser.class.field("_allFiringLasers").value;
            if (isObjectAlive(allFiring)) {
                try { allFiring.method("Remove", 1).invoke(laser); } catch (_) {}
                try { allFiring.method("Add", 1).invoke(laser); } catch (_) {}
            }
        } catch (_) {}
    }
    if (!firing && wasFiring) {
        const grabbable = getLaserEyeGrabbable(entry);
        if (isObjectAlive(grabbable)) {
            try { tryCallObjectMethodNames(grabbable, ["HandleTriggerUseUp"], 0); } catch (_) {}
            try { tryCallObjectMethodNames(grabbable, ["HandleUseUp"], 0); } catch (_) {}
        }
        callLaserEyeNative(laser, ["HandleTriggerReleased", "HandleTriggerRelease"]);
    }
    if (firing !== wasFiring || time >= Number(entry.nextStateRefresh ?? 0)) {
        entry.nextStateRefresh = time + 0.8;
        forceLaserEyeState(laser, firing);
        callLaserEyeNative(laser, ["HandleIsFiringChanged"]);
        callLaserEyeNative(laser, ["HandleFuelChanged"]);
    }
    if (firing) {
        callLaserEyeNative(laser, ["TrackAndReevaluate"]);
    }
    if (!firing) entry.nativeLaserStarted = false;
    driveNativeLaserEye(entry, firing);
    entry.lastFiring = firing;
}

function spawnLaserEye(side: number): any {
    const pose = getLaserEyePose(side);
    if (!pose) return null;
    for (const itemId of ["item_mining_laser", "item_mining_laser_orange"]) {
        try {
            let spawned = spawnItemAtPos(itemId, pose.position, pose.rotation);
            if (!isObjectAlive(spawned)) spawned = spawnNetworkPrefab(itemId, pose.position, pose.rotation);
            if (!isObjectAlive(spawned)) continue;
            let go: any = null;
            try { go = spawned.method("get_gameObject").invoke(); } catch (_) {}
            if (!isObjectAlive(go)) go = spawned;
            const entry = { netObj: spawned, go, laser: null, grabbable: null, miningLaserClass: null, side, lastFiring: false, nextStateRefresh: 0, nextVisualTick: 0, nextDamageTick: 0, nativeLaserStarted: false };
            configureLaserEyeEntry(entry);
            forceLaserEyePose(entry, pose);
            setLaserEyeFiring(entry, true);
            return entry;
        } catch (_) {}
    }
    return null;
}

function destroyLaserEyesVisual(): void {
}

function runLaserEyes(): void {
}

function disableProjectileCollidersBriefly(obj: any): any[] {
    const disabled: any[] = [];
    if (!isObjectAlive(obj)) return disabled;
    try {
        let gameObject = obj;
        try {
            const candidate = obj.method("get_gameObject").invoke();
            if (isObjectAlive(candidate)) gameObject = candidate;
        } catch (_) {}
        const colliders = gameObject.method("GetComponentsInChildren", 1).inflate(Collider).invoke(true);
        for (let index = 0; index < getManagedSequenceLength(colliders); index++) {
            const collider = getManagedSequenceItem(colliders, index);
            if (!isObjectAlive(collider)) continue;
            try {
                collider.method("set_enabled").invoke(false);
                disabled.push(collider);
            } catch (_) {}
        }
    } catch (_) {}
    return disabled;
}

function restoreProjectileColliders(colliders: any[] | undefined): void {
    for (const collider of colliders ?? []) {
        if (!isObjectAlive(collider)) continue;
        try { collider.method("set_enabled").invoke(true); } catch (_) {}
    }
}

function launchGoopfishProjectileObject(goopfish: any, velocity: Vec3Tuple): boolean {
    if (!isObjectAlive(goopfish)) return false;
    requestItemAuthorityDeep(goopfish);
    trySetObjectVelocity(goopfish, velocity, true);
    const colliders = disableProjectileCollidersBriefly(goopfish);
    const now = Date.now();
    forcedProjectiles.push({
        object: goopfish,
        velocity,
        until: now + 280,
        useGravity: true,
        colliders,
        collisionsEnableAt: now + 120,
    });
    return true;
}

function fireGoopfishProjectile(gunData: any): boolean {
    if (!gunData) return false;
    try {
        const handTransform = getObjectTransform(rightHand);
        if (!isObjectAlive(handTransform)) return false;
        const ray = gunData.ray;
        if (!isObjectAlive(ray)) return false;
        const handPosition = vec3Tuple(handTransform.method("get_position", 0).invoke());
        const pointerPosition = vec3Tuple(ray.method("get_point", 0).invoke());
        const dx = pointerPosition[0] - handPosition[0];
        const dy = pointerPosition[1] - handPosition[1];
        const dz = pointerPosition[2] - handPosition[2];
        const distance = Math.max(0.001, Math.sqrt((dx * dx) + (dy * dy) + (dz * dz)));
        const direction: Vec3Tuple = [dx / distance, dy / distance, dz / distance];
        const spawnPosition: Vec3Tuple = handPosition;
        const velocity: Vec3Tuple = [direction[0] * 18.0, direction[1] * 18.0, direction[2] * 18.0];
        let rotation = handTransform.method("get_rotation", 0).invoke();
        try { rotation = Quaternion.method("LookRotation", 1).invoke(direction); } catch (_) {}
        const goopfish = spawnItemAtPos("item_goopfish", spawnPosition, rotation);
        if (isObjectAlive(goopfish)) return launchGoopfishProjectileObject(goopfish, velocity);

        return enqueueDeferredItemSpawn({
            kind: "goopfish",
            itemId: "item_goopfish",
            position: spawnPosition,
            rotation: quatTuple(rotation),
            velocity: null,
            onSpawn: (deferred: any) => { launchGoopfishProjectileObject(deferred, velocity); },
        });
    } catch (e) {
        console.error("[Null] Goopfish Gun error:", e);
        return false;
    }
}

function runForcedProjectiles(): void {
    if (forcedProjectiles.length <= 0 || time < forcedProjectilesDelay) return;
    forcedProjectilesDelay = time + (menuPerformanceMode ? 0.06 : 0.04);
    const now = Date.now();
    const active: typeof forcedProjectiles = [];
    for (const entry of forcedProjectiles) {
        if (!isObjectAlive(entry.object)) continue;
        if (entry.colliders && now >= Number(entry.collisionsEnableAt ?? 0)) {
            restoreProjectileColliders(entry.colliders);
            entry.colliders = [];
        }
        if (entry.until <= now) {
            restoreProjectileColliders(entry.colliders);
            continue;
        }
        trySetObjectVelocity(entry.object, entry.velocity, entry.useGravity ?? false);
        active.push(entry);
    }
    forcedProjectiles = active;
}

function runReviveGun(): void {
    if (!reviveGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) {
        destroyTeleportAimMarker();
        return;
    }
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || previousRightTrigger || time <= reviveGunDelay) return;
        reviveGunDelay = time + 0.2;
        const target = resolveGunTargetPlayer(gunData, 10.0);
        if (!isObjectAlive(target) || playerIsLocal(target)) return;
        if (queueRevivePlayer(target)) console.log(`[Null] Revive Gun revived ${getPlayerName(target)}`);
    } catch (e) {
        console.error("[Null] Revive Gun error:", e);
    }
}

function runGoopfishGun(): void {
    if (!goopfishBlindGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) {
        goopfishBlindGunDelay = 0;
        destroyTeleportAimMarker();
        return;
    }
    try {
        const gunData = renderGun();
        const now = Date.now();
        if (!gunData || !rightTrigger || now <= goopfishBlindGunDelay) return;
        goopfishBlindGunDelay = now + (menuPerformanceMode ? 140 : 100);
        if (!fireGoopfishProjectile(gunData)) goopfishBlindGunDelay = now + 35;
    } catch (e) {
        console.error("[Null] Goopfish Gun error:", e);
    }
}

function runStinkyGun(): void {
    if (!stinkyGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) {
        destroyTeleportAimMarker();
        return;
    }
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || time <= stinkyGunDelay) return;
        stinkyGunDelay = time + 0.35;
        const target = resolveGunTargetPlayer(gunData, 10.0);
        if (!isObjectAlive(target) || playerIsLocal(target)) return;
        if (tagPlayerStinky(target)) console.log(`[Null] Stinky Gun tagged ${getPlayerName(target)}`);
    } catch (e) {
        console.error("[Null] Stinky Gun error:", e);
    }
}

function runVoidGun(): void {
    if (!voidGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) {
        destroyTeleportAimMarker();
        return;
    }
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || previousRightTrigger || time <= voidGunDelay) return;
        voidGunDelay = time + 0.25;
        const target = resolveGunTargetPlayer(gunData, 10.0);
        if (!isObjectAlive(target) || playerIsLocal(target)) return;
        if (queueVoidPlayer(target)) {
            console.log(`[Null] Void Gun voided ${getPlayerName(target)}`);
        }
    } catch (e) {
        console.error("[Null] Void Gun error:", e);
    }
}

function runFlingGun(): void {
    if (!flingGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) {
        destroyTeleportAimMarker();
        return;
    }
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || previousRightTrigger || time <= flingGunDelay) return;
        flingGunDelay = time + 0.25;
        const target = resolveGunTargetPlayer(gunData, 10.0);
        if (!isObjectAlive(target) || playerIsLocal(target)) return;
        if (flingPlayer(target)) console.log(`[Null] Fling Gun flung ${getPlayerName(target)}`);
    } catch (e) {
        console.error("[Null] Fling Gun error:", e);
    }
}

function runPushEveryoneGun(): void {
    if (!pushEveryoneGunEnabled) return;
    if (!rightGrip || !isObjectAlive(rightHand)) {
        destroyTeleportAimMarker();
        return;
    }
    try {
        const gunData = renderGun();
        if (!gunData || !rightTrigger || time <= pushEveryoneGunDelay) return;
        pushEveryoneGunDelay = time + (menuPerformanceMode ? 0.9 : 0.6);
        const origin = vec3Tuple(gunData.endPosition ?? rightHand.method("get_position").invoke());
        let pushed = 0;
        for (const player of getAllNetPlayersList(false)) {
            if (!isObjectAlive(player) || playerIsLocal(player)) continue;
            let position: [number, number, number] = [origin[0], origin[1], origin[2]];
            try { position = vec3Tuple(getObjectTransform(player).method("get_position").invoke()); } catch (_) {}
            const dx = position[0] - origin[0];
            const dz = position[2] - origin[2];
            const length = Math.max(0.25, Math.sqrt((dx * dx) + (dz * dz)));
            const force = [(dx / length) * 1150, 700, (dz / length) * 1150];
            try { player.method("RPC_AddForce", 1).invoke(force); pushed++; continue; } catch (_) {}
            try { player.method("RPC_AddForce").invoke(force); pushed++; } catch (_) {}
        }
        if (pushed > 0) console.log(`[Null] Push Everyone Gun pushed ${pushed} player(s)`);
    } catch (e) {
        console.error("[Null] Push Everyone Gun error:", e);
    }
}

function runSpawnItems(): void {
    if (spawnItemsEnabled && isObjectAlive(rightHand) && rightGrip && rightSecondary) {
        const now = Date.now();
        if (now > spawnItemsDelay) {
            spawnItemsDelay = now + (menuPerformanceMode ? 180 : 120);
            try {
                const handTf = getObjectTransform(rightHand);
                if (isObjectAlive(handTf)) {
                    const pos = handTf.method("get_position").invoke();
                    const rot = handTf.method("get_rotation").invoke();
                    const spawned = spawnItemAtPos(selectedItemId, pos, rot);
                    if (isObjectAlive(spawned)) {
                        try {
                            const forward = rightHand.method("get_forward").invoke();
                            const velocity = Vector3.method("op_Multiply", 2).invoke(forward, 4.0);
                            trySetObjectVelocity(spawned, velocity);
                        } catch (_) {}
                    }
                }
            } catch (e) {
                console.error("runSpawnItems error:", e);
            }
        }
    }
    if (spawnColoredRandomItemGunEnabled) {
        spawnRandomGunItem(true);
        return;
    }
    if (spawnRandomItemGunEnabled) {
        spawnRandomGunItem(false);
        return;
    }
    if (spawnRainbowItemsGunEnabled) {
        spawnGunItem(true);
        return;
    }
    if (spawnItemGunEnabled) spawnGunItem(false);
}

    function updatePlayerMods(): void {
        updateEnabledModsHud();
        updateModDescriptionHud();
        updateSnapTeleport();
        runGunVisuals();
        updateTeleportGun();
        updatePlayerPlatforms();
        updateCheckpointMarkers();
        updateCustomColorHeldItem();
        updateCustomHueHeldItem();
        updateCustomScaleHeldItem();
        runHandDuper();
        runSpawnItems();
        runDeferredItemSpawns();
        runLobbyItemDeleteQueue();
        runNoGravityItemQueue();
        runDeleteItemGun();
        runItemsToHandQueue();
        runQueuedPlayerDrops();
        runStashEjectQueue();
        runVehicleSpawnGun();
        runBoulderGun();
        runMeteorShower();
        runFullBright();
        runForcedProjectiles();
        runMobSpawnGun();
        runMobSpawnProtection();
        runMobSpawnSupportCleanup();
        runVfxGun();
        runPlayerDropItemGun();
        runReviveGun();
        runGoopfishGun();
        runStinkyGun();
        runVoidGun();
        runFlingGun();
        runPushEveryoneGun();
        runReviveEnforcement();
        runVoidEnforcement();
        runWhitelistMods();
        runRevolverMods();
        runProjectileHands();
        runLocalNoGravity();
        runPersistentNameTag();
        runFly();
        runInvincible();
        runDeveloperMode();
        runRpcProtectionPositionGuard();
        runKidnap();
        runOrbitPlayers();
        runKickGun();
        runKickAll();
        runKillGun();
        runKillAll();
        runKillAllMobsQueue();
        runTouchModeration();
        runTouchFling();
        runShopNoCooldown();
        maintainGunPointer();
    }

function runInputUnused(): void {
    try {
        const rightDevice = InputDevices.method("GetDeviceAtXRNode", 1).invoke(1);
        rightDevice.method("TryGetFeatureValue", 2)
            .inflate(CommonUsages.field("secondaryButton").value)
            .invoke(inputBool);
        rightSecondary = !!inputBool.readU8();
        rightDevice.method("TryGetFeatureValue", 2)
            .inflate(CommonUsages.field("gripButton").value)
            .invoke(inputBool);
        rightGrab = !!inputBool.readU8();
    } catch (e) {
        console.log("Input error:", e);
    }
}

    function getImGuiCursorRay(root: any): { point: [number, number, number]; origin: any; hit: any } | null {
        if (!isObjectAlive(rightHand) || !isObjectAlive(root)) return null;
        try {
            const handTransform = getObjectTransform(rightHand);
            let origin: any = handTransform.method("get_position").invoke();
            try {
                origin = handTransform.method("TransformPoint", 1).invoke([0, -0.117, 0.05]);
            } catch (_) {}
            const forward = handTransform.method("get_forward").invoke();
            const far = Vector3.method("op_Addition", 2).invoke(origin, Vector3.method("op_Multiply", 2).invoke(forward, 8.0));
            const localOrigin = root.method("InverseTransformPoint", 1).invoke(origin);
            const localFar = root.method("InverseTransformPoint", 1).invoke(far);
            const ox = Number(localOrigin.field("x").value);
            const oy = Number(localOrigin.field("y").value);
            const oz = Number(localOrigin.field("z").value);
            const dx = Number(localFar.field("x").value) - ox;
            const dy = Number(localFar.field("y").value) - oy;
            const dz = Number(localFar.field("z").value) - oz;
            if (Math.abs(dx) < 0.0001) return null;
            const cursorX = MENU_BUTTON_X + 0.015;
            const distance = (cursorX - ox) / dx;
            if (distance < 0 || distance > 1) return null;
            const cursorY = oy + (dy * distance);
            const cursorZ = oz + (dz * distance);
            if (Math.abs(cursorY) > (0.218 * IMGUI_LAYOUT_SCALE) || Math.abs(cursorZ) > (0.315 * IMGUI_LAYOUT_SCALE)) return null;
            const point: [number, number, number] = [cursorX, cursorY, cursorZ];
            const hit = root.method("TransformPoint", 1).invoke(point);
            return { point, origin, hit };
        } catch (_) {
            return null;
        }
    }

    function getImGuiCursorPoint(root: any): [number, number, number] | null {
        const ray = getImGuiCursorRay(root);
        return ray ? ray.point : null;
    }

    function handlePointerButtonClick(): void {
        const usingImGui = imguiModeEnabled;
        if (!isObjectAlive(menu) || (!usingImGui && !isObjectAlive(pointerTransform)) || (usingImGui && !isObjectAlive(imguiCursorTransform))) {
            pointerTouching = false;
            if (usingImGui) {
                setImGuiCursorVisible(false);
                hideImGuiPointerRay();
            }
            return;
        }

        if (!usingImGui && Date.now() - pageAnimationStartedAt < 190) {
            return;
        }

        const root = getObjectTransform(menu);
        let lx = 0;
        let ly = 0;
        let lz = 0;
        if (usingImGui) {
            const cursorRay = getImGuiCursorRay(root);
            if (!cursorRay) {
                pointerTouching = false;
                setImGuiCursorVisible(false);
                hideImGuiPointerRay();
                return;
            }
            const cursorPoint = cursorRay.point;
            if (isObjectAlive(imguiCanvasTransform)) {
                setImGuiCanvasLocalPosition(imguiCursorTransform, cursorPoint[2], cursorPoint[1]);
            } else {
                imguiCursorTransform.method("set_localPosition").invoke(cursorPoint);
            }
            setImGuiCursorVisible(true);
            lx = cursorPoint[0];
            ly = isObjectAlive(imguiCanvasTransform)
                ? cursorPoint[1] * IMGUI_LAYOUT_SCALE
                : cursorPoint[1];
            lz = isObjectAlive(imguiCanvasTransform)
                ? cursorPoint[2] * IMGUI_CURSOR_HORIZONTAL_SIGN * IMGUI_LAYOUT_SCALE
                : cursorPoint[2];
        } else {
            setImGuiCursorVisible(false);
            hideImGuiPointerRay();
            const pointer = pointerTransform.method("get_position").invoke();
            const local = root.method("InverseTransformPoint", 1).invoke(pointer);
            lx = Number(local.field("x").value);
            ly = Number(local.field("y").value);
            lz = Number(local.field("z").value);
        }

        if (buttonPressAnimation) return;
        let closest: { button: typeof buttons[number]; distance: number } | null = null;

        for (const button of buttons) {
            if (!isObjectAlive(button.transform)) continue;

            const dx = Math.abs(lx - button.x);
            const dy = Math.abs(ly - button.y);
            const dz = Math.abs(lz - button.z);
            const touching = dx <= 0.016
                && dy <= 0.019
                && dz <= (button.width * 0.5 + 0.006);
            const distance = dx + dy + dz;
            if (touching && (!closest || distance < closest.distance)) {
                closest = { button, distance };
            }
        }

        if (!closest) {
            pointerTouching = false;
            if (usingImGui) {
                if (isObjectAlive(imguiCursorMaterial)) imguiCursorMaterial.method("set_color").invoke([1, 1, 1, 1]);
            } else if (isObjectAlive(pointerMaterial)) {
                pointerMaterial.method("set_color").invoke(getCurrentThemeColor());
            }
            return;
        }

        const wasPointerTouching = pointerTouching;
        pointerTouching = true;
        if (usingImGui) {
            if (isObjectAlive(imguiCursorMaterial)) imguiCursorMaterial.method("set_color").invoke([1, 1, 1, 1]);
        }

        if (!usingImGui) {
            if (!wasPointerTouching) {
                if (!menuAnimationsEnabled) {
                    closest.button.action();
                    return;
                }
                buttonPressAnimation = {
                    transform: closest.button.transform,
                    labelTransform: closest.button.labelTransform,
                    labelScale: closest.button.labelScale,
                    x: closest.button.x,
                    width: closest.button.width,
                    y: closest.button.y,
                    z: closest.button.z,
                    action: closest.button.action,
                    startedAt: Date.now(),
                };
            }
            return;
        }

        if (!rightTrigger || previousRightTrigger || pointerTriggerConsumed) return;
        pointerTriggerConsumed = true;
        if (!menuAnimationsEnabled) {
            closest.button.action();
            return;
        }
        buttonPressAnimation = {
            transform: closest.button.transform,
            labelTransform: closest.button.labelTransform,
            labelScale: closest.button.labelScale,
            x: closest.button.x,
            width: closest.button.width,
            y: closest.button.y,
            z: closest.button.z,
            action: closest.button.action,
            startedAt: Date.now(),
        };
    }

    function updateButtonClickAnimation(): void {
        const animation = buttonPressAnimation;
        if (!animation) return;
        if (!isObjectAlive(animation.transform)) {
            buttonPressAnimation = null;
            return;
        }

        const elapsed = Date.now() - animation.startedAt;
        const t = Math.max(0, Math.min(1, elapsed / 170));

        const pop = Math.sin(Math.PI * t);
        const overshoot = Math.sin(Math.PI * Math.min(1, t / 0.42));
        const recoil = t > 0.52 ? Math.sin(Math.PI * (t - 0.52) / 0.48) : 0;
        const faceScale = 1 + (overshoot * 0.09) - (recoil * 0.025);
        const depthScale = 1 - (pop * 0.1);
        const pushX = animation.x + (pop * 0.006);
        animation.transform.method("set_localPosition").invoke(
            imguiModeEnabled && isObjectAlive(imguiCanvasTransform)
                ? [(animation.z + (pop * 0.006 * IMGUI_LAYOUT_SCALE)) * IMGUI_CANVAS_HORIZONTAL_SIGN * IMGUI_CANVAS_PIXELS_PER_UNIT, animation.y * IMGUI_CANVAS_PIXELS_PER_UNIT, 0]
                : [pushX, animation.y, animation.z],
        );
        animation.transform.method("set_localScale").invoke([
            depthScale,
            faceScale,
            faceScale,
        ]);
        if (isObjectAlive(animation.labelTransform)) {
            const textScale = animation.labelScale * 1.055 * (1 + (overshoot * 0.08) - (recoil * 0.02));
            animation.labelTransform.method("set_localPosition").invoke([animation.x + 0.007 + (pop * 0.006), animation.y, animation.z]);
            animation.labelTransform.method("set_localScale").invoke([-(textScale * 0.68), textScale, textScale]);
        }

        if (t >= 1) {
            const action = animation.action;
            animation.transform.method("set_localPosition").invoke(
                imguiModeEnabled && isObjectAlive(imguiCanvasTransform)
                    ? [animation.z * IMGUI_CANVAS_HORIZONTAL_SIGN * IMGUI_CANVAS_PIXELS_PER_UNIT, animation.y * IMGUI_CANVAS_PIXELS_PER_UNIT, 0]
                    : [animation.x, animation.y, animation.z],
            );
            animation.transform.method("set_localScale").invoke([1, 1, 1]);
            if (isObjectAlive(animation.labelTransform)) {
                const textScale = animation.labelScale * 1.055;
                animation.labelTransform.method("set_localPosition").invoke([animation.x + 0.007, animation.y, animation.z]);
                animation.labelTransform.method("set_localScale").invoke([-(textScale * 0.68), textScale, textScale]);
            }
            buttonPressAnimation = null;
            action();
        }
    }

    function updatePageAnimation(): void {
        if (!isObjectAlive(menu) || pageAnimationStartedAt <= 0) return;
        if (menuSpawnAnimationStartedAt > 0) return;
        const root = getObjectTransform(menu);

        if (pageTransition) {
            if (!isObjectAlive(leftHand)) return;
            const elapsed = Date.now() - pageTransition.startedAt;
            const t = Math.max(0, Math.min(1, elapsed / 360));
            const smooth = t * t * (3 - (2 * t));
            const pop = Math.sin(Math.PI * smooth);
            const handPosition = getMenuFollowPosition(leftHand);
            const handRotation = leftHand.method("get_rotation").invoke();
            const baseRotation = getMenuHandRotation(handRotation);
            const forward = createHandForwardOffset(leftHand, pop * 0.06);
            const lifted = Vector3.method("op_Addition", 2).invoke(handPosition, forward);
            const spinDegrees = Math.sin(Math.PI * smooth) * -12;
            const spin = Quaternion.method("Euler").invoke(0, spinDegrees, 0);
            const currentRotation = Quaternion.method("op_Multiply").invoke(baseRotation, spin);
            root.method("set_position").invoke(lifted);
            root.method("set_rotation").invoke(currentRotation);
            const rootScale = getMenuRootScale();
            root.method("set_localScale").invoke([rootScale, rootScale, rootScale]);

            if (!pageTransition.swapped && t >= 0.5) {
                pageTransition.action();
                pageTransition.swapped = true;
                rebuildMenuAtPose(lifted, currentRotation);
                pageAnimationStartedAt = pageTransition.startedAt;
                return;
            }

            if (t >= 1) {
                pageTransition = null;
                pageAnimationStartedAt = 0;
                root.method("set_position").invoke(handPosition);
                root.method("set_rotation").invoke(baseRotation);
                const rootScale = getMenuRootScale();
                root.method("set_localScale").invoke([rootScale, rootScale, rootScale]);
            }
            return;
        }

        const elapsed = Date.now() - pageAnimationStartedAt;
        const t = Math.max(0, Math.min(1, elapsed / 190));
        const rootScale = getMenuRootScale();
        root.method("set_localScale").invoke([rootScale, rootScale, rootScale]);
        if (t >= 1) pageAnimationStartedAt = 0;
    }

    function updateRainbowThemeVisuals(): void {
        if (theme !== "rainbow") return;
        const now = Date.now();
        if (now < menuVisualRefreshAt) return;
        menuVisualRefreshAt = now + 34;
        const base = getCurrentThemeColor();
        if (menuAccentTrimEnabled && isObjectAlive(discMaterial)) discMaterial.method("set_color").invoke(base);
        if (isObjectAlive(imguiAccentMaterial)) imguiAccentMaterial.method("set_color").invoke(base);
        if (isObjectAlive(imguiCursorMaterial)) imguiCursorMaterial.method("set_color").invoke([1, 1, 1, 1]);
        if (isObjectAlive(pointerMaterial)) pointerMaterial.method("set_color").invoke(base);
        for (const button of buttons) {
            if (!isObjectAlive(button.material)) continue;
            button.material.method("set_color").invoke(base);
        }
    }

    function updateCustomItemPreviewColors(): void {
        if (page !== "getCustomItemPreviewColor") return;
        const target = clampCustomItemHue(customItemHue);
        let delta = target - customItemDisplayHue;
        customItemDisplayHue = Math.max(-127, Math.min(127, customItemDisplayHue + (delta * 0.22)));
        if (Math.abs(delta) < 0.08) customItemDisplayHue = target;
        const slots = getCustomItemColorSlots();
        for (let index = 0; index < customItemPreviewMaterials.length; index++) {
            const material = customItemPreviewMaterials[index];
            if (!isObjectAlive(material)) continue;
            const slot = slots[index] || slots[0];
            material.method("set_color").invoke(getCustomItemPartPreviewColor(customItemDisplayHue, slot.offset, slot.saturation, slot.value));
        }
    }

    function updateMenuTick(): void {
        try {
            const frame = Number(Time.method("get_frameCount").invoke());
            if (frame === lastMenuUpdateFrame) return;
            lastMenuUpdateFrame = frame;
        } catch (_) {}
        try {
            time = Number(Time.method("get_time").invoke());
        } catch (_) {
            return;
        }
        refreshHandReferences();
        readControllerInput();

        if (leftSecondary) {
            if (!isObjectAlive(menu)) spawnMenu();
            followHand();
            updatePageAnimation();
            ensureHandPointer();
            runPendingMenuBuild();
            updateRainbowThemeVisuals();
            updateCustomItemPreviewColors();
            updateButtonClickAnimation();
            handlePointerButtonClick();
        } else if (isObjectAlive(menu)) {
            releaseMenuWithGravity();
        } else {
            destroyHandPointer();
        }
        runPendingMenuRebuild();
        updatePlayerMods();
        if (!rightTrigger) pointerTriggerConsumed = false;
        previousRightTrigger = rightTrigger;
    }

    updateHook = findUpdateMethod([
        GorillaLocomotion,
        PlayerController,
        NetPlayer,
    ]);

    if (!updateHook) throw new Error("[Null] No player Update/LateUpdate method found");

    (globalThis as any).Interceptor.attach(updateHook.virtualAddress, {
        onEnter(args: any[]) {
            try {
                const instance = new Il2Cpp.Object(args[0]);
                if (isObjectAlive(instance)) gtPlayer = instance;
            } catch (_) {}
            try {
                updateMenuTick();
            } catch (error) {
                const now = Date.now();
                if (now - lastTickErrorAt >= 5000) {
                    lastTickErrorAt = now;
                    console.error(`[Null] updateMenuTick failed: ${String(error)}`);
                }
            }
        },
        onLeave() {
            try { syncBlueprintAssemblies(); } catch (_) {}
        },
    });

    setKickRpcProtectionEnabled(true);
    console.log(`[Null] ready; hooked ${updateHook.class.name}.${updateHook.name}`);

    function findShader(shaderClass: any): any {
        for (const name of ["Universal Render Pipeline/Unlit", "Standard", "Sprites/Default"]) {
            try {
                const shader = shaderClass.method("Find").invoke(Il2Cpp.string(name));
                if (isObjectAlive(shader)) return shader;
            } catch (_) {}
        }
        return null;
    }

    function findUpdateMethod(classes: any[]): any {
        for (const klass of classes) {
            for (const name of ["LateUpdate", "Update", "FixedUpdate", "Tick"]) {
                try { return klass.method(name, 0); }
                catch (_) {}
            }
        }
        return null;
    }
});

async function waitForAnyAssembly(names: string[], timeoutMs: number): Promise<any> {
    const deadline = Date.now() + timeoutMs;
    let lastError = "assembly lookup returned no result";

    while (Date.now() < deadline) {
        for (const name of names) {
            try {
                const assembly = Il2Cpp.domain.assembly(name);
                if (assembly?.image) return assembly;
            } catch (error) {
                lastError = String(error);
            }
        }
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    throw new Error(
        `[Null] Could not resolve ${names.join(" or ")} after ${timeoutMs / 1000}s. ` +
        `The IL2CPP export map is incompatible with this game build. Last error: ${lastError}`
    );
}

export {};
