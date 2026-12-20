export default defineAppConfig({
  title: 'Sink',
  description: '个人短链接服务',
  image: '/banner.png',
  previewTTL: 300, // 5 minutes
  slugRegex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/i,
  reserveSlug: [
    'dashboard',
    'p',
    'api',
  ],
})
