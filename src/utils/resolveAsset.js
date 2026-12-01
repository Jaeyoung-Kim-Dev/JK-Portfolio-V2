/**
 * Resolves asset imports across webpack 5 asset modules (string) and file-loader ({ default }).
 */
export const resolveAsset = (asset) =>
  typeof asset === 'string' ? asset : asset?.default;
