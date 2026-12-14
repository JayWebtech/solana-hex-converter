import bs58 from "bs58";

const base64Key = "";

const bytes = Buffer.from(base64Key, "base64");

if (bytes.length !== 64) {
    throw new Error(`Expected 64 bytes, got ${bytes.length}`);
}

console.log("Base58 private key:", bs58.encode(bytes));

// cd /Users/mac/solana-hex-converter
// node convert.mjs
// 