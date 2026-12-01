const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

const escape = s => s.replace(/[/\\^$*+?.()|[\]{}]/g, '\\$&');

const config = {
  transformer: {
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  },
  resolver: {
    assetExts: getDefaultConfig(__dirname).resolver.assetExts.filter(
      ext => ext !== 'svg'
    ),
    sourceExts: [...getDefaultConfig(__dirname).resolver.sourceExts, 'svg'],
    // The React web storefront lives in ./web with its own node_modules;
    // keep it out of the native bundle.
    blockList: [new RegExp(`^${escape(path.resolve(__dirname, 'web'))}\\/.*$`)],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
