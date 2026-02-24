const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add svg to assetExts if not already valid, or ensure it is treated as an asset.
// By default, Expo might not include svg in assetExts or might include it. 
// Explicitly adding it ensures require('./image.svg') Works.
config.resolver.assetExts.push('svg');

module.exports = config;
