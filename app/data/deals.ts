/**
 * Local content source for the public AI & cloud deals site.
 *
 * To add or update an article:
 * 1. Duplicate one object in `deals` and give it a unique `slug` (lowercase letters, numbers, hyphens).
 * 2. Update the content fields and keep `lastVerified` in YYYY-MM-DD format.
 * 3. Create a short link in the Sink dashboard and put its full URL in `cta.url`.
 *    Leave `cta.url` empty to show the built-in configuration hint instead of a button link.
 */

export const DEALS_SITE_BRAND = '云福利精选'
export const DEALS_SITE_TITLE = '免费 AI 与云资源福利精选'
export const DEALS_SITE_TAGLINE = '每一条都经人工实测验证'
export const DEALS_SITE_DESCRIPTION = '专注整理免费 AI、免费 Tokens、免费云服务器与免费开发资源，每一条都经人工实测验证。'

export const DEAL_STATUS_OPTIONS = [
  { id: 'all', label: '全部' },
  { id: 'active', label: '进行中' },
  { id: 'ended', label: '已结束' },
] as const

export type DealStatus = Exclude<typeof DEAL_STATUS_OPTIONS[number]['id'], 'all'>
export type DealStatusFilter = typeof DEAL_STATUS_OPTIONS[number]['id']

export const DEAL_CATEGORY_OPTIONS = [
  { id: 'all', label: '全部' },
  { id: 'free-ai', label: '免费 AI' },
  { id: 'free-tokens', label: '免费 Tokens' },
  { id: 'free-cloud', label: '免费云服务器' },
  { id: 'free-resources', label: '免费资源' },
] as const

export type DealCategory = Exclude<typeof DEAL_CATEGORY_OPTIONS[number]['id'], 'all'>
export type DealCategoryFilter = typeof DEAL_CATEGORY_OPTIONS[number]['id']

export interface DealQuota {
  label: string
  value: string
}

export interface DealStep {
  title: string
  detail: string
}

export interface Deal {
  slug: string
  title: string
  categories: DealCategory[]
  status: DealStatus
  lastVerified: string
  audience: string[]
  highlight: string
  intro: string
  quotas: DealQuota[]
  steps: DealStep[]
  pitfalls: string[]
  cta: {
    label: string
    url: string
    inviteNote?: string
  }
  keywords?: string[]
}

export const deals: Deal[] = [
  {
    slug: 'sensetime-xiaohuanxiong-credits',
    title: '商汤小浣熊新用户 9300~12000 积分领取与实测',
    categories: ['free-tokens', 'free-ai'],
    status: 'active',
    lastVerified: '2026-12-20',
    audience: [
      '需要 AI 编程助手的开发者',
      '准备把个人项目免费部署上线的学生与独立开发者',
      '想低成本体验 AI 编程与多模型能力的新用户',
    ],
    highlight: '新用户注册并完成端内任务可领 9000 积分，每日再领 300 分；实测迁移并全栈部署 Go 项目仅耗 255 积分。',
    intro: '商汤小浣熊新用户积分活动适合用来体验 AI 编程与项目部署。按官网注册、桌面端、移动端分别完成任务，合计可领取 9000 积分；配合每日 300 分与邀新奖励，积分上限可进一步接近 9300~12000。',
    quotas: [
      { label: '新用户首轮积分', value: '官网注册 + 桌面端 + 移动端任务合计 9000 积分' },
      { label: '每日可领', value: '每日 300 积分' },
      { label: '邀请奖励', value: '邀请新用户可额外获得积分，具体以活动页为准' },
      { label: '实测消耗', value: '迁移 Go 项目并完成 Cloudflare 全栈部署仅消耗 255 积分' },
      { label: '耐用度观察', value: '编程场景高缓存命中 + 半价折算后，积分非常耐用' },
    ],
    steps: [
      {
        title: '注册并登录官网',
        detail: '通过页面底部活动入口进入商汤小浣熊官网，完成新用户注册与登录。',
      },
      {
        title: '完成三端新用户任务',
        detail: '按活动页指引分别完成官网注册、桌面端登录和移动端登录任务，合计领取 9000 积分。',
      },
      {
        title: '每天领取日常积分',
        detail: '每日登录后完成活动页提示的日常任务，可再领取 300 积分。',
      },
      {
        title: '按需参与邀新',
        detail: '活动页如有邀请入口，邀请新用户可额外获得积分；奖励门槛与到账规则以页面展示为准。',
      },
      {
        title: '优先用于高缓存编程场景',
        detail: '实测将 Go 项目迁上 Cloudflare 全栈部署仅耗 255 积分。建议从高缓存命中的编程任务开始体验，把更多额度留作后续调试。',
      },
    ],
    pitfalls: [
      '9000 积分通常需要分别完成官网、桌面端和移动端任务，并非注册后自动一次性到账。',
      '每日 300 积分与邀新奖励会随活动规则调整，领取门槛、到账时间和有效期以活动页为准。',
      '积分消耗与所选模型、上下文长度、缓存命中情况有关；大型项目建议分阶段执行，避免一次性提交过多上下文。',
      '请只通过官方活动页领取，不要向第三方提供验证码、密码或账号代领。',
    ],
    cta: {
      label: '直达活动 / 领取福利',
      // Fill this with a Sink short link after generating one in the dashboard.
      url: '',
      inviteNote: '注：包含博主邀请通道，也可自行搜索官网直达。',
    },
    keywords: ['商汤', '小浣熊', '积分', 'AI 编程', '免费 Tokens', 'Cloudflare'],
  },
  {
    slug: 'openai-gpt-6-3-astra-72h',
    title: 'OpenAI GPT-6.3 Astra (Medium) 限时 72 小时免费试用指南',
    categories: ['free-ai'],
    status: 'active',
    lastVerified: '2026-12-20',
    audience: [
      '想体验前沿模型对话与推理能力的 AI 用户',
      '需要短期横向对比模型效果的产品与研发人员',
    ],
    highlight: '限时 72 小时免费体验；仅限 Arena 网页端 Direct Mode，Arena API 需充值计费。',
    intro: 'OpenAI GPT-6.3 Astra (Medium) 提供限时 72 小时免费试用，适合在网页端快速体验模型效果。需要特别注意：免费权益只覆盖 Arena 网页端 Direct Mode，Arena API 不在免费范围内。',
    quotas: [
      { label: '免费时长', value: '限时 72 小时' },
      { label: '使用入口', value: '仅限 Arena 网页端 Direct Mode' },
      { label: 'API 计费', value: 'Arena API 需充值计费，不包含在免费试用内' },
      { label: '适合场景', value: '网页端对话、推理测试、模型效果对比' },
    ],
    steps: [
      {
        title: '进入 Arena 网页端',
        detail: '通过页面底部配置的活动入口打开 Arena，并登录你的账号。',
      },
      {
        title: '选择指定模型与模式',
        detail: '在模型列表中选择 OpenAI GPT-6.3 Astra (Medium)，确认使用 Direct Mode。',
      },
      {
        title: '在 72 小时内完成测试',
        detail: '直接在网页端发起对话或任务测试，无需申请 Arena API Key。',
      },
      {
        title: '保存测试结论',
        detail: '如需对比效果，建议在免费窗口内完成测试并记录关键结果。',
      },
    ],
    pitfalls: [
      '免费试用仅限 Arena 网页端 Direct Mode；通过 Arena API 调用会产生费用。',
      'Arena API 需要先充值计费，使用前请确认账户余额与计价规则，避免误用。',
      '72 小时为限时窗口，起止时间与可用模型以活动页面实际显示为准。',
      '不要将 API Key 写入公开仓库或分享给他人。',
    ],
    cta: {
      label: '直达活动 / 领取福利',
      // Fill this with a Sink short link after generating one in the dashboard.
      url: '',
    },
    keywords: ['OpenAI', 'GPT-6.3 Astra', 'Arena', 'Direct Mode', '免费试用', '72 小时'],
  },
  {
    slug: 'cloudflare-free-fullstack-workers-d1-kv',
    title: 'Cloudflare 免费全栈部署方案（Workers + D1 + KV 零元建站）',
    categories: ['free-cloud', 'free-resources'],
    status: 'active',
    lastVerified: '2026-12-20',
    audience: [
      '想零成本上线个人网站、API 或短链服务的开发者',
      '不希望在初期绑卡或维护服务器的学生与独立开发者',
    ],
    highlight: 'Workers 每日 10 万次请求，D1 每日 500 万读 / 10 万写，KV 每日 10 万读；无需绑卡即可 0 元部署全栈站点与短链服务。',
    intro: 'Cloudflare Workers + D1 + KV 是一套对个人开发者非常友好的免费全栈方案：Workers 负责运行前后端代码与静态资源，D1 提供 SQL 数据库，KV 承担缓存与键值数据。无需绑卡即可 0 元部署完整网站与短链服务。',
    quotas: [
      { label: 'Workers', value: '每日 100,000 次请求' },
      { label: 'D1', value: '每日 5,000,000 行读取 / 100,000 行写入' },
      { label: 'KV', value: '每日 100,000 次读取' },
      { label: '部署门槛', value: '无需绑卡，基础额度内 0 元运行' },
    ],
    steps: [
      {
        title: '注册并进入 Workers 控制台',
        detail: '登录 Cloudflare 控制台，打开 Workers & Pages，准备创建 Worker 项目。',
      },
      {
        title: '准备全栈代码',
        detail: '使用 Workers 支持的框架（例如 Nuxt / Nitro）构建前端与 API，确认产物可部署到 Workers。',
      },
      {
        title: '创建 D1 与 KV',
        detail: '在控制台分别创建 D1 数据库和 KV 命名空间，并记录绑定名称与资源 ID。',
      },
      {
        title: '绑定资源并配置变量',
        detail: '把 D1、KV 绑定到 Worker，敏感信息通过 Secret 配置，不要提交到公开仓库。',
      },
      {
        title: '执行部署并验证',
        detail: '部署后访问线上地址，检查页面、API、数据库读写与 302 跳转是否正常，并观察每日用量。',
      },
    ],
    pitfalls: [
      '免费额度按日计算，但 CPU 时间、存储空间等还有独立限制，上线前应核对官方最新配额。',
      'D1 的写入额度明显低于读取额度，频繁写入或批量导入时要先评估上限。',
      'KV 最终一致性适合缓存与读多写少场景，不适合强一致计数或频繁更新。',
      '免费方案更适合个人项目与低频服务；如需高并发或商业 SLA，应提前核算升级成本。',
    ],
    cta: {
      label: '直达活动 / 领取福利',
      // Fill this with a Sink short link after generating one in the dashboard.
      url: '',
    },
    keywords: ['Cloudflare', 'Workers', 'D1', 'KV', '免费云服务器', '全栈部署', '零元建站'],
  },
]

export function getDealBySlug(slug: string): Deal | undefined {
  return deals.find(deal => deal.slug === slug)
}

export function getDealCategoryLabel(category: DealCategory): string {
  return DEAL_CATEGORY_OPTIONS.find(option => option.id === category)?.label ?? category
}

export function formatVerifiedDate(value: string): string {
  const [year, month, day] = value.split('-')
  if (!year || !month || !day)
    return value
  return `${year} 年 ${Number(month)} 月 ${Number(day)} 日`
}
