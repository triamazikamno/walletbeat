import { mattmatt } from '@/data/contributors/0xmattmatt'
import { triamazikamno } from '@/data/contributors/triamazikamno'
import type { SoftwareWallet } from '@/data/software-wallets'
import { WalletProfile } from '@/schema/features/profile'
import {
	HardwareWalletConnection,
	HardwareWalletType,
	type SupportedHardwareWallet,
} from '@/schema/features/security/hardware-wallet-support'
import { TransactionSubmissionL2Type } from '@/schema/features/self-sovereignty/transaction-submission'
import { supported } from '@/schema/features/support'
import { FOSSLicense, LicensingType } from '@/schema/features/transparency/license'
import type { ArtifactSigningDetails } from '@/schema/features/transparency/release-transparency'
import { refTodo } from '@/schema/reference'
import { Variant } from '@/schema/variants'
import { mdParagraph } from '@/types/content'

const hardwareSigningNote = mdParagraph(`
	RailOxide connects to hardware wallets only over USB. WalletConnect is for decentralized applications.
	Ledger and Trezor sign public EVM account transactions on the device.
	For hardware-derived wallets, RailOxide signs private Railgun and public Tron transactions on the desktop.
	It derives the signing keys in memory after device approval.
	The optional Flatpak build without hardware support cannot connect to either device.
`)

export const railoxide: SoftwareWallet = {
	metadata: {
		id: 'railoxide',
		displayName: 'RailOxide',
		tableName: 'RailOxide',
		coinspectId: { type: 'NO_COINSPECT_ID' },
		contributors: [mattmatt, triamazikamno],
		iconExtension: 'png',
		lastUpdated: '2026-12-27',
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
		chainConfigurability: null,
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
						url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/LICENSE#L1-L21',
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
		multiAddress: null,
		privacy: {
			analytics: {
				crashReports: null,
				usage: null,
			},
			appIsolation: null,
			dataCollection: null,
			privacyPolicy: null,
			transactionPrivacy: null,
		},
		profile: WalletProfile.GENERIC,
		security: {
			accountRecovery: null,
			bugBountyProgram: null,
			duressResistance: null,
			hardwareWalletSupport: {
				ref: [
					{
						file: 'public/references/wallets/railoxide/screenshots/2026-12-27-railoxide-choices.png',
						label: 'RailOxide wallet setup with Ledger and Trezor options',
					},
					{
						file: 'public/references/wallets/railoxide/screenshots/2026-12-27-railoxide-ledger.png',
						label: 'Ledger connection and approval steps',
					},
					{
						file: 'public/references/wallets/railoxide/screenshots/2026-12-27-railoxide-trezor.png',
						label: 'Trezor connection and approval steps',
					},
					{
						label: 'Hardware wallet support and private transaction signing',
						url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/README.md#L146-L152',
					},
					{
						label: 'Public EVM transaction signing on Ledger and Trezor',
						url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/crates/wallet-ops/src/public_wallet/signer.rs#L642-L646,L675-L678',
					},
					{
						label: 'Desktop signing for hardware-derived Tron accounts',
						url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/bins/wallet/src/root/public_account/list.rs#L1405-L1415',
					},
					{
						label: 'USB access in the default and restricted Flatpak builds',
						url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/docs/flatpak.md#L70-L72',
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
				ethereumL1: null,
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
					ref: refTodo,
					selfBroadcastViaDirectGossip: null,
					selfBroadcastViaSelfHostedNode: null,
				},
				l2: {
					[TransactionSubmissionL2Type.arbitrum]: null,
					[TransactionSubmissionL2Type.opStack]: null,
					ref: refTodo,
				},
			},
		},
		transparency: {
			operationFees: null,
			orderflowPractices: null,
			releaseTransparency: {
				artifactSigning: supported<ArtifactSigningDetails>({
					ref: [
						{
							label: 'Signed release assets',
							url: 'https://github.com/triamazikamno/railoxide/releases/tag/v0.3.0-rc.5',
						},
						{
							explanation:
								'RailOxide signs the package checksums for all three platforms. The macOS and Windows build records have separate signatures. The signed Flatpak checksums cover the archive containing all four build records.',
							label: 'Release signatures',
							url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/docs/releasing.md#L36-L44',
						},
					],
					publication: 'GITHUB_RELEASE',
					signer: 'DEVELOPER_KEY',
				}),
				dependencyAgeGate: null,
				dependencyLocking: supported({
					ref: [
						{
							label: 'Flatpak build',
							url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/bins/wallet/packaging/flatpak/io.github.triamazikamno.RailOxide.yml#L39-L43',
						},
						{
							label: 'macOS build',
							url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/scripts/package-wallet-macos#L90-L94',
						},
						{
							label: 'Windows build',
							url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/scripts/windows-packaging.py#L170-L172',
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
				hermeticBuilds: supported({
					ref: {
						explanation:
							'RailOxide fetches and verifies dependencies before compiling the wallet and browser extension offline. On Windows, the system DNS Client can still resolve names on behalf of the restricted build account.',
						label: 'Offline release builds',
						url: 'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/docs/releasing.md#L17-L29',
					},
				}),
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
