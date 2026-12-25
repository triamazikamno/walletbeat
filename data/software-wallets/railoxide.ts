import { mattmatt } from '@/data/contributors/0xmattmatt'
import { triamazikamno } from '@/data/contributors/triamazikamno'
import type { SoftwareWallet } from '@/data/software-wallets'
import {
	PrivateTransferTechnology,
	type RailgunSupport,
} from '@/schema/features/privacy/transaction-privacy'
import { WalletProfile } from '@/schema/features/profile'
import {
	HardwareWalletConnection,
	HardwareWalletType,
	type SupportedHardwareWallet,
} from '@/schema/features/security/hardware-wallet-support'
import { RpcEndpointConfiguration } from '@/schema/features/self-sovereignty/chain-configurability'
import {
	TransactionSubmissionL2Support,
	TransactionSubmissionL2Type,
} from '@/schema/features/self-sovereignty/transaction-submission'
import {
	featureSupported,
	notSupported,
	notSupportedWithRef,
	supported,
} from '@/schema/features/support'
import {
	FeeDisplayLevel,
	FeeType,
	WalletServiceFeeDisplayUnit,
} from '@/schema/features/transparency/fee-display'
import { FOSSLicense, LicensingType } from '@/schema/features/transparency/license'
import type { ArtifactSigningDetails } from '@/schema/features/transparency/release-transparency'
import { refTodo } from '@/schema/reference'
import { Variant } from '@/schema/variants'
import { mdParagraph } from '@/types/content'

const hardwareSigningNote = mdParagraph(`
	Ledger and Trezor sign public account transactions on the device.
	For private Railgun accounts, RailOxide uses the device to derive wallet keys.
	The desktop app temporarily holds the spending keys in memory and signs private transactions itself.
`)

export const railoxide: SoftwareWallet = {
	metadata: {
		id: 'railoxide',
		displayName: 'RailOxide',
		tableName: 'RailOxide',
		coinspectId: { type: 'NO_COINSPECT_ID' },
		contributors: [mattmatt, triamazikamno],
		iconExtension: 'png',
		lastUpdated: '2026-12-25',
		urls: {
			docs: ['https://github.com/triamazikamno/railoxide/tree/main/docs'],
			repositories: ['https://github.com/triamazikamno/railoxide'],
			socials: {
				telegram: 'https://t.me/railoxide',
				x: 'https://x.com/railoxide',
			},
			websites: ['https://railoxide.eth.link/'],
		},
	},
	features: {
		accountSupport: null,
		addressResolution: {
			ref: refTodo,
			chainSpecificAddressing: {
				erc7828: null,
				erc7831: null,
			},
			nonChainSpecificEnsResolution: null,
		},
		chainAbstraction: null,
		chainConfigurability: supported({
			ref: [
				{
					explanation:
						'During initial setup, users can choose their own node for each chain. This changes where the wallet reads data. Transaction submission has a separate setting.',
					label: 'RPC setup',
					url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/docs/privacy-model.md#L70-L78',
				},
				{
					explanation:
						'Users can add an EVM chain by entering its chain ID and RPC endpoint. Custom chains support public accounts only.',
					label: 'Custom chains',
					url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/crates/ui/src/chain_editor.rs#L860-L874',
				},
			],
			customChainRpcEndpoint: featureSupported,
			l1: null,
			nonL1: supported({
				rpcEndpointConfiguration: RpcEndpointConfiguration.YES_BEFORE_ANY_REQUEST,
			}),
		}),
		ecosystem: {
			delegation: null,
		},
		integration: {
			browser: {
				ref: refTodo,
				'1193': null,
				'2700': null,
				'6963': null,
			},
		},
		licensing: {
			type: LicensingType.SINGLE_WALLET_REPO_AND_LICENSE,
			walletAppLicense: {
				ref: [
					{
						label: 'RailOxide license',
						url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/LICENSE#L1-L21',
					},
					{
						label: 'Railgun Rust library license',
						url: 'https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/LICENSE#L1-L21',
					},
				],
				license: FOSSLicense.MIT,
			},
		},
		monetization: null,
		multiAddress: featureSupported,
		privacy: {
			analytics: {
				crashReports: notSupported,
				usage: notSupported,
			},
			appIsolation: null,
			dataCollection: null,
			privacyPolicy: 'https://github.com/triamazikamno/railoxide/blob/main/docs/privacy-policy.md',
			transactionPrivacy: {
				defaultFungibleTokenTransferMode: 'EXPLICIT_CHOICE',
				[PrivateTransferTechnology.STEALTH_ADDRESSES]: notSupported,
				[PrivateTransferTechnology.TORNADO_CASH_NOVA]: notSupported,
				[PrivateTransferTechnology.PRIVACY_POOLS]: notSupported,
				[PrivateTransferTechnology.RAILGUN]: supported<RailgunSupport>({
					ref: [
						{
							explanation:
								'Users choose between a private transfer and a withdrawal to a public address.',
							label: 'Private balance actions',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/bins/wallet/src/root/private_assets/balance_hero.rs#L38-L78',
						},
						{
							explanation:
								'On Ethereum, the public balance form opens on Shield. Users switch to Send for a public transfer.',
							label: 'Public balance actions',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/bins/wallet/src/root/public_action/root/dialog.rs#L30-L35',
						},
						{
							explanation:
								'The wallet builds a transfer to a Railgun address using its local commitment tree and unspent notes.',
							label: 'Private transfers',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/crates/wallet-ops/src/desktop/private_tx/plan.rs#L680-L703',
						},
						{
							explanation:
								'The wallet uses its viewing key to decrypt incoming notes and check their commitments on the device.',
							label: 'Local note scanning',
							url: 'https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/railgun-wallet/src/scan.rs#L470-L494',
						},
						{
							explanation:
								'The wallet signs contract calls to withdraw funds for a swap and shield the proceeds.',
							label: 'Private swaps',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/crates/wallet-ops/src/desktop/executors/swap/order.rs#L1-L16',
						},
						{
							explanation:
								'Shield warns that observers can match deposits to withdrawals by token, amount, and timing. The timing warning on withdrawal applies when the transaction spends funds deposited less than 24 hours ago.',
							label: 'Deposit and withdrawal warnings',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/docs/privacy-model.md#L109-L113',
						},
						{
							explanation:
								'The wallet flags a withdrawal to one of the user’s public accounts only if local history shows that the account previously made a successful deposit on the same chain.',
							label: 'Withdrawal destination check',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/crates/wallet-ops/src/amount_privacy.rs#L326-L339,L467-L500',
						},
						{
							label: 'Timing and destination warnings on the withdrawal form',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/bins/wallet/src/root/amount_privacy/presentation.rs#L304-L311',
						},
						{
							explanation:
								'Before revealing the key, the wallet warns that access to past and future private transactions cannot be revoked.',
							label: 'Viewing key export',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/bins/wallet/src/root/key_export.rs#L651-L665',
						},
						{
							explanation:
								'The wallet selects a public broadcaster at random by default. Users can also submit through a public account that pays for gas.',
							label: 'Transaction submission',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/bins/wallet/src/root/private_action/form_lifecycle/send.rs#L219-L234,L391-L406',
						},
						{
							explanation:
								'Users can select a specific broadcaster for private transfers and withdrawals.',
							label: 'Broadcaster selection',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/bins/wallet/src/root/broadcaster_picker.rs#L1114-L1139',
						},
						{
							explanation:
								'The wallet routes Waku traffic through Tor by default. In Direct mode, peers can see the user’s IP address.',
							label: 'Broadcaster connections',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/crates/wallet-ops/src/desktop/public_broadcaster_node.rs#L224-L245',
						},
						{
							explanation:
								'The form shows the total payment in tokens and adds a dollar estimate when a price is available.',
							label: 'Transaction fee estimate',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/bins/wallet/src/root/public_broadcaster_cost/cost_render.rs#L15-L53',
						},
						{
							explanation: 'Expanding the total shows gas and the broadcaster fee separately.',
							label: 'Fee breakdown',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/bins/wallet/src/root/public_broadcaster_cost/cost_display.rs#L163-L185',
						},
					],
					broadcasterBasedTransactionSubmission: supported({
						broadcasterFee: {
							feesInvolved: {
								[FeeType.NETWORK_FEE]: true,
								[FeeType.ONCHAIN_APP_FEE]: false,
								[FeeType.WALLET_FEE]: false,
							},
							shownAfterSingleAction: {
								comprehensiveness: FeeDisplayLevel.COMPREHENSIVE,
								units: {
									[WalletServiceFeeDisplayUnit.TOKEN_AMOUNT]: true,
									[WalletServiceFeeDisplayUnit.FIAT]: true,
								},
							},
							shownByDefault: {
								comprehensiveness: FeeDisplayLevel.AGGREGATED,
								units: {
									[WalletServiceFeeDisplayUnit.TOKEN_AMOUNT]: true,
									[WalletServiceFeeDisplayUnit.FIAT]: true,
								},
							},
						},
						broadcasterLearnsUserIpAddress: false,
						customizableBroadcaster: featureSupported,
					}),
					crossContractCalls: featureSupported,
					defaultTransactionSubmissionType: 'BROADCASTER',
					merkleTreeSync: 'ON_USER_DEVICE',
					privateTransfers: featureSupported,
					selfRelayedTransactionSubmission: featureSupported,
					warnAboutShieldingCorrelation: featureSupported,
					warnAboutSuccessiveOperations: featureSupported,
					warnAboutUnshieldingDestinationCorrelation: featureSupported,
					warnAboutViewingKeySharing: featureSupported,
				}),
			},
		},
		profile: WalletProfile.GENERIC,
		security: {
			accountRecovery: null,
			bugBountyProgram: null,
			duressResistance: null,
			hardwareWalletSupport: {
				ref: [
					{
						label: 'Public account signing and private Railgun key derivation',
						url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/README.md#L34-L37,L152',
					},
					{
						explanation:
							'The default desktop package supports Ledger and Trezor over USB. The optional Linux build without hardware support omits both.',
						label: 'Hardware wallet support',
						url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/docs/flatpak.md#L67-L69',
					},
				],
				wallets: {
					[HardwareWalletType.LEDGER]: supported<SupportedHardwareWallet>({
						connectionTypes: [HardwareWalletConnection.USB],
					}),
					[HardwareWalletType.TREZOR]: supported<SupportedHardwareWallet>({
						connectionTypes: [HardwareWalletConnection.USB],
					}),
				},
			},
			keysHandling: null,
			lightClient: {
				ethereumL1: notSupportedWithRef({
					ref: {
						explanation:
							'RailOxide relies on RPC providers and indexed chain data. Its local Railgun commitment tree does not verify Ethereum consensus.',
						label: 'Chain data sources',
						url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/docs/privacy-model.md#L86-L88',
					},
				}),
			},
			passkeyVerification: null,
			publicSecurityAudits: null,
			scamAlerts: null,
			securityBestPractices: null,
			transactionLegibility: null,
		},
		selfSovereignty: {
			permissionsManagement: null,
			transactionSubmission: {
				l1: {
					ref: [
						{
							explanation:
								'To submit exclusively through their own node, users must enable Submit for that node and disable it for other endpoints.',
							label: 'Node settings',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/docs/privacy-model.md#L70-L78',
						},
						{
							explanation:
								'The test checks that only the designated submission endpoint receives the signed transaction.',
							label: 'RPC submission test',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/crates/wallet-ops/src/public_wallet/submission/tests.rs#L1064-L1089,L1117-L1134',
						},
					],
					selfBroadcastViaDirectGossip: notSupported,
					selfBroadcastViaSelfHostedNode: featureSupported,
				},
				l2: {
					[TransactionSubmissionL2Type.arbitrum]:
						TransactionSubmissionL2Support.SUPPORTED_BUT_NO_FORCE_INCLUSION,
					[TransactionSubmissionL2Type.opStack]:
						TransactionSubmissionL2Support.SUPPORTED_BUT_NO_FORCE_INCLUSION,
					ref: {
						explanation:
							'RailOxide includes Arbitrum and Base. It has no dedicated flow for forcing transactions through Ethereum.',
						label: 'Built-in networks',
						url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/crates/wallet-ops/src/settings/presets.rs#L135-L144,L348-L357',
					},
				},
			},
		},
		transparency: {
			operationFees: null,
			orderflowPractices: null,
			releaseTransparency: {
				artifactSigning: supported<ArtifactSigningDetails>({
					ref: {
						explanation:
							'RailOxide publishes signed checksums for Linux, macOS, and Windows with each GitHub release.',
						label: 'Release signatures',
						url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/docs/releasing.md#L3-L11,L19-L23',
					},
					publication: 'GITHUB_RELEASE',
					signer: 'DEVELOPER_KEY',
				}),
				dependencyAgeGate: null,
				dependencyLocking: supported({
					ref: [
						{
							label: 'Flatpak build',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/bins/wallet/packaging/flatpak/io.github.triamazikamno.RailOxide.yml#L39-L42',
						},
						{
							label: 'macOS build',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/scripts/package-wallet-macos#L80-L84',
						},
						{
							label: 'Windows build',
							url: 'https://github.com/triamazikamno/railoxide/blob/3c06e8f0872db8e596e858d8bedecdf035250dce/scripts/windows-packaging.py#L141-L146',
						},
					],
				}),
				dependencySandboxing: null,
				dependencyVulnerabilityScanning: null,
				hasPublicChangelog: supported({
					ref: {
						label: 'RailOxide release notes',
						url: 'https://github.com/triamazikamno/railoxide/releases',
					},
				}),
				hermeticBuilds: null,
				repositoryChangeControls: null,
				reproducibleBuilds: null,
			},
		},
		walletCall: null,
	},
	overrides: {
		attributes: {
			ecosystem: {
				hardwareWalletInteroperability: { note: hardwareSigningNote },
			},
			security: {
				hardwareWalletSupport: { note: hardwareSigningNote },
			},
		},
	},
	variants: {
		[Variant.DESKTOP]: true,
	},
}
