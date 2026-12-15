export const home = 'https://deblx.com/'
export const catalog = home + 'dev/plugins/'

export const plugins: Record<string, { name: string, url: string }> = {
  'asset-size-analyzer': { name: 'Asset Size Analyzer', url: catalog + 'asset-size-analyzer/' },
  'duplicate-asset-detector': { name: 'Duplicate Asset Detector Pro', url: catalog + 'duplicate-asset-detector/' },
  'quick-notes': { name: 'Quick Notes / ToDo', url: catalog + 'quick-notes-todo/' },
  'loading-screen-pro': { name: 'Loading Screen Pro', url: catalog + 'loading-screen-pro/' }
}
