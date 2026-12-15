// Discord Premium-role automation (Phase 5 — Community and Membership
// Automation). SERVER-SIDE ONLY: never import this from a client component.
// It reads the Discord bot token from the environment; the token must never
// appear in code, in the browser, or in any NEXT_PUBLIC_* variable.
//
// Disabled-safe by design: until ALL THREE environment variables below are
// set on the deployment, every call returns { ok: false, skipped: true }
// without touching the network, and Premium Discord access stays manual
// (the owner grants the role by hand). Nothing here claims automation is
// live before those variables exist.
//
// Required environment variables (set on the deployment, e.g. Netlify
// Site settings -> Environment variables; never commit real values):
//   DISCORD_BOT_TOKEN       Bot token from the Discord Developer Portal.
//                           The bot must be a member of the guild, have the
//                           "Manage Roles" permission, and its own role must
//                           sit ABOVE the Premium role in Server Settings ->
//                           Roles, or Discord will refuse with 403.
//   DISCORD_GUILD_ID        The ForexMasterPro server id (numeric).
//   DISCORD_PREMIUM_ROLE_ID The Premium role id (numeric).
//
// Note: adding a role only works if the member is already IN the server.
// The server has no public invite links, so a new member still needs an
// invite from the owner before the role can be granted; a 404 result below
// means "not in the server yet", not a code failure.

export type DiscordRoleResult = {
  ok: boolean;
  /** True when Discord env vars are missing — nothing was attempted. */
  skipped?: boolean;
  /** HTTP status from Discord, when a request was made. */
  status?: number;
  /** Human-readable failure reason, when ok is false and not skipped. */
  error?: string;
};

/** Discord user IDs are numeric snowflakes, currently 17-20 digits. */
export function isValidDiscordUserId(value: unknown): value is string {
  return typeof value === 'string' && /^\d{17,20}$/.test(value.trim());
}

function discordConfig(): {
  token: string;
  guildId: string;
  roleId: string;
} | null {
  const token = process.env.DISCORD_BOT_TOKEN?.trim() || '';
  const guildId = process.env.DISCORD_GUILD_ID?.trim() || '';
  const roleId = process.env.DISCORD_PREMIUM_ROLE_ID?.trim() || '';
  if (!token || !/^\d{17,20}$/.test(guildId) || !/^\d{17,20}$/.test(roleId)) {
    return null;
  }
  return { token, guildId, roleId };
}

/** True only when all Discord env vars are present and well-formed. */
export function discordConfigured(): boolean {
  return discordConfig() !== null;
}

async function setPremiumRole(
  discordUserId: string,
  grant: boolean,
): Promise<DiscordRoleResult> {
  const config = discordConfig();
  if (!config) {
    return {
      ok: false,
      skipped: true,
      error:
        'Discord automation not configured (DISCORD_BOT_TOKEN, ' +
        'DISCORD_GUILD_ID and DISCORD_PREMIUM_ROLE_ID must all be set).',
    };
  }
  if (!isValidDiscordUserId(discordUserId)) {
    return { ok: false, error: 'Invalid Discord user id.' };
  }

  const userId = discordUserId.trim();
  const url =
    `https://discord.com/api/v10/guilds/${config.guildId}` +
    `/members/${userId}/roles/${config.roleId}`;

  try {
    const response = await fetch(url, {
      method: grant ? 'PUT' : 'DELETE',
      headers: {
        Authorization: `Bot ${config.token}`,
        'User-Agent': 'DiscordBot (https://forexmasterprofx.com, 1.0)',
      },
    });
    // Discord returns 204 No Content on success for both PUT and DELETE.
    if (response.ok) {
      return { ok: true, status: response.status };
    }
    let detail = '';
    try {
      const body = (await response.json()) as { message?: unknown };
      if (typeof body?.message === 'string') detail = body.message;
    } catch {
      // Non-JSON error body — the status alone is enough to act on.
    }
    const hint =
      response.status === 404
        ? ' Member or role not found — the member may not have joined ' +
          'the server yet (there are no public invite links).'
        : response.status === 403
          ? ' Forbidden — check the bot has Manage Roles and its role ' +
            'sits above the Premium role.'
          : '';
    return {
      ok: false,
      status: response.status,
      error:
        `Discord ${grant ? 'grant' : 'revoke'} failed ` +
        `(HTTP ${response.status})${detail ? `: ${detail}` : ''}.${hint}`,
    };
  } catch (err) {
    return {
      ok: false,
      error:
        `Discord ${grant ? 'grant' : 'revoke'} request failed: ` +
        (err instanceof Error ? err.message : 'network error'),
    };
  }
}

/** Give the Premium role to a Discord user. Never throws. */
export function grantPremiumRole(
  discordUserId: string,
): Promise<DiscordRoleResult> {
  return setPremiumRole(discordUserId, true);
}

/** Remove the Premium role from a Discord user. Never throws. */
export function revokePremiumRole(
  discordUserId: string,
): Promise<DiscordRoleResult> {
  return setPremiumRole(discordUserId, false);
}
