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

// @insforge/sdk dynamically imports Node's "crypto" for OAuth PKCE. Expo Crypto
// supplies the Web Crypto primitives that Hermes does not expose.
const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    moduleName === "crypto" &&
    context.originModulePath?.includes("@insforge")
  ) {
    return {
      filePath: path.resolve(projectRoot, "shims/crypto.ts"),
      type: "sourceFile",
    };
  }

  if (defaultResolveRequest) {
    return defaultResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
