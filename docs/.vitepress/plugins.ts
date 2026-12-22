export const home = 'https://deblx.com/'
export const catalog = home + 'dev/plugins/'

const fab = 'https://www.fab.com/listings/'

export const plugins: Record<string, { name: string, url: string, fab: string }> = {
  'asset-size-analyzer': { name: 'Asset Size Analyzer', url: catalog + 'asset-size-analyzer/', fab: fab + '0442fae4-fd97-4444-9eac-f9e4decdcad2' },
  'duplicate-asset-detector': { name: 'Duplicate Asset Detector Pro', url: catalog + 'duplicate-asset-detector/', fab: fab + 'dd014910-235d-48d1-8e35-b6e903d5a051' },
  'quick-notes': { name: 'Quick Notes / ToDo', url: catalog + 'quick-notes-todo/', fab: fab + '6876f0eb-2133-47b1-bbec-4015730e0c91' },
  'loading-screen-pro': { name: 'Loading Screen Pro', url: catalog + 'loading-screen-pro/', fab: fab + '8949447f-3ce4-4f40-8b37-df3f3db9bb9b' }
}
