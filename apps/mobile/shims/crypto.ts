// Metro shim for the InsForge SDK's OAuth-only dynamic `import("crypto")`.
// Expo Crypto supplies the Web Crypto primitives Hermes does not expose.
import * as ExpoCrypto from "expo-crypto";

const subtle = {
  digest(
    algorithm: AlgorithmIdentifier | { name: string },
    data: BufferSource,
  ): Promise<ArrayBuffer> {
    const name =
      typeof algorithm === "string" ? algorithm : algorithm.name;
    if (name.toLowerCase().replace(/-/g, "") !== "sha256") {
      throw new Error(`Unsupported digest algorithm: ${name}`);
    }
    return ExpoCrypto.digest(ExpoCrypto.CryptoDigestAlgorithm.SHA256, data);
  },
};

export const webcrypto = {
  getRandomValues: ExpoCrypto.getRandomValues,
  subtle,
};

// The SDK checks globalThis.crypto first; patch it when Hermes lacks WebCrypto.
type GlobalCrypto = { subtle?: unknown; getRandomValues?: unknown };
const nativeCrypto = (globalThis as { crypto?: GlobalCrypto }).crypto;
if (!nativeCrypto?.subtle || typeof nativeCrypto.getRandomValues !== "function") {
  Object.defineProperty(globalThis, "crypto", {
    value: webcrypto,
    configurable: true,
    writable: true,
  });
}

export default { webcrypto };
