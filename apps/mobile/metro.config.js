const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "../..");

const config = getDefaultConfig(projectRoot);

// Watch the monorepo root so shared package changes are picked up
config.watchFolders = [workspaceRoot];

// Resolve modules from project and workspace node_modules
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, "node_modules"),
  path.resolve(workspaceRoot, "node_modules"),
];

// Allow importing from shared package (TS source)
config.resolver.disableHierarchicalLookup = true;

module.exports = config;
