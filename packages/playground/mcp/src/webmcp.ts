/**
 * WebMCP registration for WordPress Playground.
 *
 * Registers playground tools with `document.modelContext` (the
 * Chrome WebMCP API) so that browser-side AI agents can interact
 * with the running Playground site.
 */

import saveAs from 'file-saver';
import type { PlaygroundClient } from '@wp-playground/remote';
import {
	toolDefinitions,
	getSiteToolDefinitions,
	formatStorageLabel,
	paramsToJsonSchema,
	stringifyError,
} from './tools/tool-definitions';
import { toolExecutors, createToolClient } from './tools/tool-executors';
import type { PlaygroundBridgeConfig } from './bridge-client';

const siteToolDefinitions = getSiteToolDefinitions();

// -- WebMCP type declarations --

export interface ModelContextTool {
	name: string;
	description: string;
	inputSchema?: Record<string, unknown>;
	execute: (
		input: Record<string, unknown>,
		client?: ModelContextClient
	) => Promise<unknown>;
	annotations?: {
		readOnlyHint?: boolean;
		destructiveHint?: boolean;
		consequentialHint?: boolean;
		untrustedContentHint?: boolean;
		debugging?: boolean;
	};
}

interface ModelContextClient {
	signal?: AbortSignal;
	requestUserInteraction?(callback: () => Promise<unknown>): Promise<unknown>;
}

interface ModelContext {
	provideContext(options: { tools: ModelContextTool[] }): void;
	registerTool(
		tool: ModelContextTool,
		options?: { signal?: AbortSignal }
	): Promise<void> | void;
	readonly tools: ModelContextTool[];
}

declare global {
	interface Document {
		modelContext?: ModelContext;
	}
}

// -- Registration --

let registrationController: AbortController | null = null;

function getActiveSite(config: PlaygroundBridgeConfig) {
	const sites = config.list();
	const active = sites.find((s) => s.isActive);
	if (!active) {
		throw new Error('No active Playground site');
	}
	return active;
}

/**
 * Registers Playground's built-in WebMCP tools, replacing any previous registration.
 * Does nothing when WebMCP is unavailable. If registration fails, removes the tools
 * registered by this attempt and rejects. An aborted registration returns after its
 * pending registration operations settle.
 */
export async function registerWebMCPTools(
	config: PlaygroundBridgeConfig
): Promise<void> {
	const modelContext = getModelContext();
	if (!modelContext) {
		return;
	}

	// Abort any previous registration before re-registering.
	unregisterWebMCPTools();
	registrationController = new AbortController();
	const controller = registrationController;
	const signal = controller.signal;

	function getActiveClient(): PlaygroundClient {
		const client = config.getClient();
		if (!client) {
			throw new Error('No client for active site');
		}
		return client;
	}

	// Per-site tools
	const tools: ModelContextTool[] = Object.entries(toolDefinitions).map(
		([name, def]) => ({
			name,
			description: def.description,
			inputSchema: paramsToJsonSchema(def.params),
			annotations: def.annotations,
			execute: async (input, client) => {
				try {
					client?.signal?.throwIfAborted();
					const executor = toolExecutors[name];
					if (!executor) {
						return {
							error: `No executor for "${name}"`,
						};
					}
					const adapter = createToolClient(getActiveClient());
					const result = await executor(
						adapter,
						input,
						client?.signal
					);
					client?.signal?.throwIfAborted();
					return result;
				} catch (error) {
					return {
						error: `${def.errorPrefix}: ${stringifyError(error)}`,
					};
				}
			},
		})
	);

	// Site management tools
	tools.push(...createSiteManagementTools(config));
	if (config.exportZip) {
		const exportZip = config.exportZip;
		const def = siteToolDefinitions['playground_export_zip'];
		tools.push({
			name: 'playground_export_zip',
			description:
				def.description + ' Requests a download in this browser.',
			inputSchema: paramsToJsonSchema(def.params),
			annotations: def.annotations,
			execute: async (_input, client) => {
				try {
					client?.signal?.throwIfAborted();
					const { slug } = getActiveSite(config);
					const file = await exportZip(slug);
					client?.signal?.throwIfAborted();
					saveAs(file);
					return {
						siteId: slug,
						status: 'download_requested',
						filename: file.name,
						bytes: file.size,
					};
				} catch (error) {
					return {
						error: `${def.errorPrefix}: ${stringifyError(error)}`,
					};
				}
			},
		});
	}

	const results = await Promise.allSettled(
		tools.map(async (tool) => {
			await modelContext.registerTool(tool, { signal });
		})
	);
	if (signal.aborted) {
		return;
	}
	const failedRegistrations: Array<{ name: string; reason: unknown }> = [];
	for (const [index, result] of results.entries()) {
		if (result.status === 'rejected') {
			failedRegistrations.push({
				name: tools[index].name,
				reason: result.reason,
			});
		}
	}
	if (failedRegistrations.length > 0) {
		controller.abort();
		if (registrationController === controller) {
			registrationController = null;
		}
		throw new Error(
			'Failed to register WebMCP tools: ' +
				failedRegistrations
					.map(
						({ name, reason }) =>
							`${name} (${stringifyError(reason)})`
					)
					.join(', ')
		);
	}
}

/**
 * Unregisters Playground's built-in WebMCP tools and signals any pending registration
 * to stop. Tools registered separately by the application or site are unaffected.
 */
export function unregisterWebMCPTools(): void {
	registrationController?.abort();
	registrationController = null;
}

export function getModelContext(): ModelContext | undefined {
	if (typeof document === 'undefined') {
		return undefined;
	}
	const modelContext = document.modelContext;
	return typeof modelContext?.registerTool === 'function'
		? modelContext
		: undefined;
}

function createSiteManagementTools(
	config: PlaygroundBridgeConfig
): ModelContextTool[] {
	const listDef = siteToolDefinitions['playground_list_sites'];
	const saveDef = siteToolDefinitions['playground_save_in_browser'];
	const renameDef = siteToolDefinitions['playground_rename_site'];
	const websiteUrlDef = siteToolDefinitions['playground_get_website_url'];

	return [
		{
			name: 'playground_list_sites',
			description: listDef.description,
			inputSchema: paramsToJsonSchema(listDef.params),
			annotations: listDef.annotations,
			execute: async (_input, client) => {
				try {
					client?.signal?.throwIfAborted();
					return {
						connectedTabs: 1,
						sites: config.list().map((s) => ({
							siteId: s.slug,
							name: s.name,
							storage: formatStorageLabel(s.storage),
							isActive: s.isActive,
						})),
					};
				} catch (error) {
					return {
						error: `${listDef.errorPrefix}: ${stringifyError(error)}`,
					};
				}
			},
		},
		{
			name: 'playground_save_in_browser',
			description: saveDef.description,
			inputSchema: paramsToJsonSchema(saveDef.params),
			annotations: saveDef.annotations,
			execute: async (_input, client) => {
				try {
					client?.signal?.throwIfAborted();
					const site = getActiveSite(config);
					const storage = formatStorageLabel(site.storage);
					if (storage !== 'temporary') {
						return {
							success: true,
							alreadySaved: true,
							siteId: site.slug,
							name: site.name,
							storage,
						};
					}
					// Storage operations do not currently expose an interrupt API.
					const saved = await config.saveInBrowser();
					client?.signal?.throwIfAborted();
					return {
						success: true,
						alreadySaved: false,
						siteId: saved.slug,
						name: site.name ?? saved.slug,
						storage: formatStorageLabel(saved.storage),
					};
				} catch (error) {
					return {
						error: `${saveDef.errorPrefix}: ${stringifyError(error)}`,
					};
				}
			},
		},
		{
			name: 'playground_rename_site',
			description: renameDef.description,
			inputSchema: paramsToJsonSchema(renameDef.params),
			annotations: renameDef.annotations,
			execute: async (input, client) => {
				try {
					client?.signal?.throwIfAborted();
					const newName = input['newName'] as string;
					const sites = config.list();
					const activeSite = sites.find((s) => s.isActive);
					await config.rename(newName);
					client?.signal?.throwIfAborted();
					return {
						success: true,
						siteId: activeSite?.slug,
						newName,
					};
				} catch (error) {
					return {
						error: `${renameDef.errorPrefix}: ${stringifyError(error)}`,
					};
				}
			},
		},
		{
			name: 'playground_get_website_url',
			description: websiteUrlDef.description,
			inputSchema: paramsToJsonSchema(websiteUrlDef.params),
			annotations: websiteUrlDef.annotations,
			execute: async (_input, client) => {
				try {
					client?.signal?.throwIfAborted();
					return {
						url: window.location.href,
					};
				} catch (error) {
					return {
						error: `${websiteUrlDef.errorPrefix}: ${stringifyError(error)}`,
					};
				}
			},
		},
	];
}
