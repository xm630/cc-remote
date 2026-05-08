"use strict";

/**
 * cc-remote local config store (relay mode).
 *
 *   ~/.cc-remote/config.json   { baseUrl, token, boundEmail? }   mode 0600
 *   ~/.cc-remote/state.json    { pause_global?: bool }            mode 0600
 *   ~/.cc-remote/hook.log      hook stderr / fail-open trace
 */

const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

const HOME = os.homedir();
const DIR = path.join(HOME, ".cc-remote");
const CONFIG_PATH = path.join(DIR, "config.json");
const STATE_PATH = path.join(DIR, "state.json");
const HOOK_LOG_PATH = path.join(DIR, "hook.log");

function ensureDir() {
  fs.mkdirSync(DIR, { recursive: true, mode: 0o700 });
  try {
    fs.chmodSync(DIR, 0o700);
  } catch {}
}

function readConfig() {
  try {
    const stat = fs.statSync(CONFIG_PATH);
    if ((stat.mode & 0o077) !== 0) {
      throw new Error(
        `${CONFIG_PATH} is group/world readable; run: chmod 600 ${CONFIG_PATH}`,
      );
    }
    return JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
  } catch (err) {
    if (err && err.code === "ENOENT") return null;
    throw err;
  }
}

function writeConfig(cfg) {
  ensureDir();
  const tmp = CONFIG_PATH + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(cfg, null, 2), { mode: 0o600 });
  fs.chmodSync(tmp, 0o600);
  fs.renameSync(tmp, CONFIG_PATH);
}

function deleteConfig() {
  try {
    fs.unlinkSync(CONFIG_PATH);
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
}

function readState() {
  try {
    return JSON.parse(fs.readFileSync(STATE_PATH, "utf8"));
  } catch {
    return {};
  }
}

function writeState(state) {
  ensureDir();
  const tmp = STATE_PATH + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, STATE_PATH);
}

module.exports = {
  DIR,
  CONFIG_PATH,
  STATE_PATH,
  HOOK_LOG_PATH,
  ensureDir,
  readConfig,
  writeConfig,
  deleteConfig,
  readState,
  writeState,
};
