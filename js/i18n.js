const translations = {
  zh: {
    nav_home: "首页", nav_services: "业务服务", nav_platforms: "覆盖平台",
    nav_cases: "成功案例", nav_data: "数据洞察", nav_culture: "企业文化",
    nav_team: "核心团队", nav_about: "关于我们", nav_contact: "联系我们", nav_lang: "EN",

    hero_tag: "中国电商运营管理专家",
    hero_title: "驱动电商增长，<br><span>实现利润最大化</span>",
    hero_subtitle: "和业集团以先进的运营经验与全链路数据可视化，助力品牌在淘宝、拼多多、抖音、微信等主流平台快速建店、高效运营、持续盈利。",
    hero_cta_primary: "了解更多", hero_cta_secondary: "免费咨询",
    hero_stat1_num: "500+", hero_stat1_label: "成功管理店铺",
    hero_stat2_num: "98%", hero_stat2_label: "客户续约率",
    hero_stat3_num: "5大", hero_stat3_label: "主流平台覆盖",
    hero_stat4_num: "¥2亿+", hero_stat4_label: "累计创造GMV",

    services_tag: "核心业务", services_title: "专业电商运营管理服务",
    services_subtitle: "从店铺搭建到数据驱动增长，提供电商全周期一体化解决方案",
    service1_title: "店铺快速建设", service1_desc: "从零到一完成店铺搭建，品牌视觉设计、产品上架、运营策略制定，实现最短周期内开店盈利。标准化SOP，最快30天跑通盈利模型。",
    service2_title: "全平台运营管理", service2_desc: "专业团队驻店管理，涵盖流量运营、活动策划、客服管理、供应链协同，多平台同步拓展，最大化利用平台资源。",
    service3_title: "数据可视化分析", service3_desc: "自研全链路数据报表系统，实时监控销售、流量、转化、利润等200+核心指标，让每一个运营决策都有数据支撑。",
    service4_title: "利润最大化策略", service4_desc: "基于大数据分析与行业经验，动态优化定价、选品、投流策略，持续提升ROI与净利润率，实现可持续盈利增长。",
    service5_title: "直播电商运营", service5_desc: "专业直播间搭建、主播培训、选品策划、流量投放，全流程直播电商运营支持，助力品牌抖音快速起量。",
    service6_title: "私域流量运营", service6_desc: "微信生态全链路运营，社群搭建、内容营销、小程序商城运营，将公域流量转化为高价值私域资产。",

    platforms_tag: "覆盖平台", platforms_title: "主流电商平台全覆盖",
    platforms_subtitle: "深耕中国电商生态，精通各平台规则与算法，实现多渠道协同增长",
    platform_taobao: "淘宝天猫", platform_taobao_desc: "阿里旗舰平台，亿级用户流量，精细化店铺运营，直通车+超级推荐精准投放", platform_taobao_users: "8亿+月活",
    platform_pdd: "拼多多", platform_pdd_desc: "下沉市场领导者，社交裂变玩法，百亿补贴资源，高性价比运营策略", platform_pdd_users: "7亿+月活",
    platform_douyin: "抖音电商", platform_douyin_desc: "内容电商新高地，直播带货、短视频种草，千川投放，内容与商业完美融合", platform_douyin_users: "6亿+月活",
    platform_wechat: "微信生态", platform_wechat_desc: "私域流量运营，小程序商城、视频号带货、社群精细化营销，高复购率", platform_wechat_users: "13亿月活",
    platform_jd: "京东（计划中）", platform_jd_desc: "品质电商平台，自营与POP双模式，品牌力提升，中高端用户精准触达", platform_jd_users: "5亿+月活",
    platform_badge_active: "已覆盖", platform_badge_plan: "规划中",

    cases_tag: "成功案例", cases_title: "真实数据，见证每一次增长",
    cases_subtitle: "我们帮助数百家品牌实现了电商突破，以下是部分代表性案例",
    case1_platform: "淘宝天猫", case1_brand: "某服装品牌", case1_result: "月销售额增长 39倍",
    case1_desc: "品牌入驻时月销不足5万元，经过我们6个月的精细化运营，重塑视觉体系、优化SEO权重、精准直通车投放，月销突破200万元，ROI达1:8.5。",
    case1_m1: "¥5万", case1_m1l: "入驻月销", case1_m2: "¥200万", case1_m2l: "6个月后月销", case1_m3: "1:8.5", case1_m3l: "投产比",
    case2_platform: "拼多多", case2_brand: "某美妆品牌", case2_result: "90天实现盈利",
    case2_desc: "新店冷启动，我们制定了基于百亿补贴+直播的双驱动策略，90天内完成从0到1的盈利突破，首年GMV突破800万元，复购率高达45%。",
    case2_m1: "90天", case2_m1l: "盈利周期", case2_m2: "¥800万", case2_m2l: "首年GMV", case2_m3: "45%", case2_m3l: "复购率",
    case3_platform: "抖音电商", case3_brand: "某食品品牌", case3_result: "单场直播破千万",
    case3_desc: "从0粉账号起步，通过内容矩阵+直播电商双轮驱动，3个月积累百万粉丝，618大促单场直播GMV突破1500万，跻身食品类目TOP10。",
    case3_m1: "100万+", case3_m1l: "粉丝积累", case3_m2: "¥1500万", case3_m2l: "单场直播GMV", case3_m3: "TOP10", case3_m3l: "类目排名",
    cases_cta: "查看更多案例",

    data_tag: "数据驱动", data_title: "全链路数据可视化，<br>每一分利润都看得见",
    data_subtitle: "自研智能报表系统，整合多平台数据，提供实时、精准、可视化的经营洞察",
    data_feature1_title: "实时数据监控", data_feature1_desc: "销售额、访客数、转化率实时更新，关键指标异动即时预警，让运营团队随时掌握店铺动态",
    data_feature2_title: "多维度归因分析", data_feature2_desc: "从流量来源到最终转化，完整还原用户购买路径，精准识别高价值流量渠道",
    data_feature3_title: "竞品情报系统", data_feature3_desc: "自动追踪竞品价格、销量、评价、活动策略，抢占市场先机，始终保持竞争优势",
    data_feature4_title: "智能利润核算", data_feature4_desc: "扣除平台佣金、推广费、物流成本后的真实利润自动核算，账目清晰透明",
    data_metric1: "数据来源平台", data_metric2: "核心监控指标", data_metric3: "数据更新", data_metric3_val: "实时",

    culture_tag: "企业文化", culture_title: "我们的价值观驱动一切",
    culture_subtitle: "和业集团的每一位成员都秉承共同的价值理念，以专业、诚信、创新推动客户与公司共同成长",
    culture_v1_title: "诚信为本", culture_v1_desc: "数据公开透明，账目清晰可查，与客户建立长期信任关系。我们相信，诚信是一切合作的基石。",
    culture_v2_title: "客户第一", culture_v2_desc: "客户利润最大化始终是我们工作的核心目标。我们将客户的成功视为自己的成功。",
    culture_v3_title: "数据思维", culture_v3_desc: "一切运营决策以数据为依据，拒绝经验主义，用真实数据驱动持续优化和增长。",
    culture_v4_title: "极致执行", culture_v4_desc: "制定策略后，以最高标准落地执行。每一个细节都关乎结果，我们追求卓越而非平庸。",
    culture_v5_title: "持续学习", culture_v5_desc: "电商行业瞬息万变，我们保持对新平台、新玩法、新趋势的持续学习，让客户永远走在前面。",
    culture_v6_title: "共赢生态", culture_v6_desc: "构建客户、团队、平台三方共赢的商业生态，实现长期可持续的价值创造。",
    culture_life_title: "团队生活",
    culture_life1_title: "定期培训", culture_life1_desc: "每月行业分享会，平台政策解读，保持团队专业竞争力",
    culture_life2_title: "团建活动", culture_life2_desc: "季度团队建设活动，增强凝聚力，打造高效协作文化",
    culture_life3_title: "成长通道", culture_life3_desc: "清晰的晋升路径，绩效驱动薪酬，让每位成员与公司共同成长",
    culture_life4_title: "弹性工作", culture_life4_desc: "结果导向的工作文化，弹性工时，关注工作与生活的平衡",

    timeline_tag: "发展历程", timeline_title: "从起步到行业引领",
    timeline_subtitle: "每一个里程碑都见证着我们与客户共同成长的足迹",
    tl1_year: "2021", tl1_title: "和业集团成立", tl1_desc: "由一批资深电商运营专家联合创立，聚焦于为品牌提供专业的淘宝天猫代运营服务，首批签约10家客户。",
    tl2_year: "2022", tl2_title: "规模快速扩张", tl2_desc: "管理店铺数量突破50家，营收规模实现300%增长。正式将拼多多纳入服务体系，建立跨平台运营标准化SOP。",
    tl3_year: "2023", tl3_title: "多平台战略布局", tl3_desc: "成功拓展抖音电商业务，成立直播运营中心。管理店铺突破200家，年GMV超5000万元，荣获多项行业认证。",
    tl4_year: "2024", tl4_title: "数字化转型升级", tl4_desc: "自研数据可视化报表系统正式上线，实现多平台数据统一管理。微信私域运营板块全面上线，客户续约率攀升至98%。",
    tl5_year: "2025", tl5_title: "行业引领突破", tl5_desc: "管理店铺突破500家，累计创造GMV超2亿元。荣获\"年度最佳电商运营服务商\"称号，品牌影响力持续扩大。",
    tl6_year: "2026", tl6_title: "战略新征程", tl6_desc: "京东平台战略布局正式启动，计划将服务覆盖拓展至全渠道。持续深化数据智能化能力，迈向新的增长阶段。",

    team_tag: "核心团队", team_title: "与你并肩的专业伙伴",
    team_subtitle: "我们的团队由电商行业顶尖专家组成，每一位成员都是你在中国电商市场的核心竞争力",
    team1_name: "陈和远", team1_role: "创始人 & CEO", team1_exp: "12年电商经验", team1_desc: "前阿里巴巴高级运营专家，深度参与多个亿级品牌建设，主导公司战略方向与核心客户关系。",
    team2_name: "李思琪", team2_role: "运营总监", team2_exp: "9年平台经验", team2_desc: "精通淘宝、拼多多、抖音三大平台算法，带领团队完成数百家店铺从0到规模化的运营突破。",
    team3_name: "王浩宇", team3_role: "数据分析总监", team3_exp: "8年数据经验", team3_desc: "主导研发公司全链路数据可视化系统，擅长多维度数据建模与利润优化策略制定。",
    team4_name: "张晓梦", team4_role: "直播电商总监", team4_exp: "6年直播经验", team4_desc: "抖音直播电商资深专家，操盘多个GMV千万级账号，精通千川投放与内容矩阵搭建。",
    team5_name: "刘子涵", team5_role: "私域运营总监", team5_exp: "7年微信生态经验", team5_desc: "专注微信生态全链路运营，社群、小程序、视频号三位一体，帮助品牌构建高价值私域资产。",
    team6_name: "赵雅文", team6_role: "客户成功总监", team6_exp: "8年客户管理经验", team6_desc: "负责客户全生命周期管理，推动公司98%客户续约率，是客户与团队之间最坚实的桥梁。",

    why_tag: "为什么选择我们", why_title: "和业集团的核心竞争力",
    why1_title: "深厚运营经验", why1_desc: "团队核心成员均有5年以上头部电商平台运营经验，熟悉各平台规则迭代与算法机制，丰富的实战经验降低试错成本",
    why2_title: "快速建店盈利", why2_desc: "标准化SOP流程，最快30天完成店铺建设并实现盈利，帮助客户以最低风险、最短周期踏上盈利轨道",
    why3_title: "数据完全透明", why3_desc: "客户可随时查阅实时报表，所有运营数据公开透明，利润账目清晰可核查，让你对自己的生意了如指掌",
    why4_title: "持续优化迭代", why4_desc: "专属运营团队定期复盘，根据市场变化动态调整策略，保持持续竞争优势，实现长期可持续增长",

    testimonials_tag: "客户评价", testimonials_title: "他们的成功是我们最大的荣耀",
    t1_name: "林总", t1_company: "某服装品牌创始人", t1_content: "和业集团的团队非常专业，帮我们的淘宝店从月销5万做到了200万。最让我满意的是数据报表系统，每天都能清楚看到利润状况，心里特别踏实。",
    t2_name: "王女士", t2_company: "某美妆品牌运营负责人", t2_content: "我们之前找了几家代运营公司效果都不好，遇到和业集团后完全不一样。他们对拼多多平台的理解非常深，3个月就让我们新店实现了盈利，数据都是真实的。",
    t3_name: "张先生", t3_company: "某食品品牌CEO", t3_content: "抖音电商是我们最大的增量渠道，和业的直播运营团队帮我们从0做到了单场1500万。更重要的是他们会教我们团队，不是只帮你做，是帮你建立能力。",
    t4_name: "陈总", t4_company: "某母婴品牌负责人", t4_content: "在和业集团管理下，我们的微信私域复购率超过了40%，这在行业里是非常高的水平。他们对私域运营的理解和执行力都让我非常认可。",

    news_tag: "新闻动态", news_title: "最新资讯",
    news1_date: "2026年3月", news1_tag: "公司动态", news1_title: "和业集团荣获\"2025年度最佳电商运营服务商\"", news1_desc: "在第三届中国电商服务业峰会上，和业集团凭借出色的客户服务质量和创新的数据化运营能力，荣获\"2025年度最佳电商运营服务商\"荣誉称号。",
    news2_date: "2026年2月", news2_tag: "产品升级", news2_title: "全链路数据报表系统 V3.0 正式发布", news2_desc: "历时8个月开发，和业集团自研数据报表系统迎来重大升级，新增AI智能选品推荐、跨平台利润对比、竞品实时监控等核心功能，全面赋能精细化运营。",
    news3_date: "2026年1月", news3_tag: "行业洞察", news3_title: "2026年电商趋势预测：AI+直播将主导增长", news3_desc: "和业集团发布《2026中国电商运营白皮书》，深度分析各平台流量变化趋势，预判AI辅助选品、直播电商规模化将成为今年核心增长引擎，为客户提供前瞻性策略参考。",
    news_read_more: "阅读全文 →",

    about_tag: "关于和业集团", about_title: "专注电商管理的服务型集团",
    about_p1: "和业集团（HeYeGroup）是一家专业提供电商店铺指导与管理服务的综合型集团公司。我们以\"让每一家店铺都实现最大化利润\"为使命，汇聚了一批深耕电商领域多年的资深运营专家。",
    about_p2: "我们的服务覆盖中国主流电商平台，包括淘宝天猫、拼多多、抖音电商、微信生态，并计划将京东纳入服务体系。通过先进的全链路数据可视化系统，我们让复杂的电商经营变得简单、透明、高效。",
    about_p3: "和业集团不仅是您的电商运营合伙人，更是您进入中国电商市场的最佳向导。我们相信，真正的服务价值不仅在于当下的业绩增长，更在于帮助客户构建可持续的品牌竞争力。",
    about_vision_label: "我们的愿景", about_vision: "成为中国最值得信赖的电商管理服务集团",
    about_stat1: "500+", about_stat1l: "管理店铺",
    about_stat2: "98%", about_stat2l: "客户续约率",
    about_stat3: "¥2亿+", about_stat3l: "创造GMV",
    about_stat4: "5年+", about_stat4l: "运营经验",

    contact_tag: "联系我们", contact_title: "开启您的电商增长之旅",
    contact_subtitle: "填写以下信息，我们的专业顾问将在24小时内与您联系，为您提供免费的电商运营诊断",
    contact_name: "您的姓名", contact_company: "公司名称", contact_phone: "联系电话", contact_email: "电子邮箱",
    contact_platform: "意向平台", contact_platform_default: "请选择平台",
    contact_scale: "月销售额规模", contact_scale_default: "请选择规模",
    contact_scale_0: "尚未开店", contact_scale_1: "10万元以下", contact_scale_2: "10-50万元",
    contact_scale_3: "50-200万元", contact_scale_4: "200万元以上",
    contact_message: "业务需求描述", contact_submit: "立即免费咨询",
    contact_info_title: "联系方式",
    contact_promise: "我们承诺：24小时内回复，为每位咨询者提供免费的平台运营健康度诊断报告。",

    footer_desc: "专业电商运营管理服务，覆盖中国主流电商平台，以先进运营经验与全链路数据可视化，驱动利润最大化。",
    footer_services: "业务服务", footer_s1: "店铺快速建设", footer_s2: "全平台运营", footer_s3: "数据可视化", footer_s4: "直播电商", footer_s5: "私域流量运营",
    footer_platforms_title: "覆盖平台", footer_company: "公司信息",
    footer_c1: "关于我们", footer_c2: "企业文化", footer_c3: "核心团队", footer_c4: "联系我们",
    footer_copyright: "© 2026 和业集团 HeYeGroup. 保留所有权利.",
  },

  en: {
    nav_home: "Home", nav_services: "Services", nav_platforms: "Platforms",
    nav_cases: "Cases", nav_data: "Data", nav_culture: "Culture",
    nav_team: "Team", nav_about: "About", nav_contact: "Contact", nav_lang: "中文",

    hero_tag: "China E-Commerce Operations Expert",
    hero_title: "Drive E-Commerce Growth,<br><span>Maximize Your Profits</span>",
    hero_subtitle: "HeYeGroup leverages advanced operational expertise and full-chain data visualization to help brands rapidly launch and profitably operate stores across Taobao, Pinduoduo, Douyin, WeChat, and more.",
    hero_cta_primary: "Learn More", hero_cta_secondary: "Free Consultation",
    hero_stat1_num: "500+", hero_stat1_label: "Stores Managed",
    hero_stat2_num: "98%", hero_stat2_label: "Client Renewal Rate",
    hero_stat3_num: "5", hero_stat3_label: "Major Platforms",
    hero_stat4_num: "¥200M+", hero_stat4_label: "Total GMV Generated",

    services_tag: "Core Services", services_title: "Professional E-Commerce Management",
    services_subtitle: "End-to-end solutions from store setup to data-driven growth",
    service1_title: "Rapid Store Launch", service1_desc: "Complete store setup from scratch — brand design, product listing, and strategy for the fastest path to profitability. Standardized SOP: profitable in as little as 30 days.",
    service2_title: "Full-Platform Operations", service2_desc: "Expert teams managing traffic, promotions, customer service, and supply chain across multiple platforms simultaneously to maximize platform resources.",
    service3_title: "Data Visualization Analytics", service3_desc: "Proprietary full-chain reporting with real-time monitoring of 200+ KPIs — every operational decision backed by data.",
    service4_title: "Profit Maximization", service4_desc: "Data-driven optimization of pricing, product selection, and ad strategies to continuously improve ROI and net profit margins.",
    service5_title: "Live Commerce Operations", service5_desc: "Professional livestream setup, host training, product curation, and traffic investment for full-cycle live commerce on Douyin.",
    service6_title: "Private Domain Operations", service6_desc: "End-to-end WeChat ecosystem management — communities, mini-programs, and video channels — converting traffic into high-value owned audiences.",

    platforms_tag: "Platform Coverage", platforms_title: "Full Coverage of Major Chinese Platforms",
    platforms_subtitle: "Deep expertise in China's e-commerce ecosystem, mastering platform rules and algorithms for multi-channel growth",
    platform_taobao: "Taobao / Tmall", platform_taobao_desc: "Alibaba's flagship platforms with billions of users — precision operations with Direct Train & Super Recommendation ad systems", platform_taobao_users: "800M+ MAU",
    platform_pdd: "Pinduoduo", platform_pdd_desc: "Value-market leader with social commerce mechanics, Billions Subsidy resources, and high-ROI operational strategies", platform_pdd_users: "700M+ MAU",
    platform_douyin: "Douyin Commerce", platform_douyin_desc: "Content commerce frontier — live streaming, short-video seeding, and Qianchuan ad platform for seamless content-to-purchase conversion", platform_douyin_users: "600M+ MAU",
    platform_wechat: "WeChat Ecosystem", platform_wechat_desc: "Private domain traffic operations — mini-program stores, Video Account commerce, community marketing, and high repeat-purchase rates", platform_wechat_users: "1.3B MAU",
    platform_jd: "JD.com (Planned)", platform_jd_desc: "Quality-focused platform with self-operated and POP models — ideal for brand building and reaching mid-to-high-end consumer segments", platform_jd_users: "500M+ MAU",
    platform_badge_active: "Active", platform_badge_plan: "Planned",

    cases_tag: "Success Cases", cases_title: "Real Data. Real Growth.",
    cases_subtitle: "We've helped hundreds of brands break through in e-commerce. Here are some representative results.",
    case1_platform: "Taobao", case1_brand: "Apparel Brand", case1_result: "39× Monthly Sales Growth",
    case1_desc: "Monthly sales were under ¥50K at launch. After 6 months of refined operations — visual revamp, SEO, and precision ad management — monthly sales hit ¥2M with an ROI of 1:8.5.",
    case1_m1: "¥50K", case1_m1l: "Initial Monthly Sales", case1_m2: "¥2M", case1_m2l: "After 6 Months", case1_m3: "1:8.5", case1_m3l: "ROI",
    case2_platform: "Pinduoduo", case2_brand: "Beauty Brand", case2_result: "Profitable in 90 Days",
    case2_desc: "New store cold-start. Dual-engine strategy combining Billions Subsidy and live streaming drove profitability within 90 days. First-year GMV hit ¥8M with a 45% repeat purchase rate.",
    case2_m1: "90 Days", case2_m1l: "Time to Profit", case2_m2: "¥8M", case2_m2l: "First-Year GMV", case2_m3: "45%", case2_m3l: "Repeat Rate",
    case3_platform: "Douyin Commerce", case3_brand: "Food Brand", case3_result: "Single Stream ¥15M GMV",
    case3_desc: "Started from zero followers. Content matrix + live commerce dual strategy built 1M followers in 3 months. A single 618 Festival livestream generated ¥15M GMV, reaching the Top 10 in the food category.",
    case3_m1: "1M+", case3_m1l: "Followers Built", case3_m2: "¥15M", case3_m2l: "Single Stream GMV", case3_m3: "Top 10", case3_m3l: "Category Rank",
    cases_cta: "View More Cases",

    data_tag: "Data-Driven", data_title: "Full-Chain Data Visibility —<br>Every Profit Dollar Accounted For",
    data_subtitle: "Proprietary intelligent reporting integrates multi-platform data for real-time, accurate, and visualized business insights",
    data_feature1_title: "Real-Time Monitoring", data_feature1_desc: "Sales, visitors, and conversion rates updated in real time with instant alerts on key metric anomalies",
    data_feature2_title: "Multi-Dimensional Attribution", data_feature2_desc: "Complete visibility from traffic source to final conversion — the full customer purchase journey mapped",
    data_feature3_title: "Competitive Intelligence", data_feature3_desc: "Automated tracking of competitor prices, volumes, reviews, and promotions to stay ahead of the market",
    data_feature4_title: "Smart Profit Calculation", data_feature4_desc: "True net profit automatically calculated after platform commissions, ad spend, and logistics costs",
    data_metric1: "Data Sources", data_metric2: "KPIs Tracked", data_metric3: "Data Updates", data_metric3_val: "Real-Time",

    culture_tag: "Company Culture", culture_title: "Values That Drive Everything We Do",
    culture_subtitle: "Every HeYeGroup member is guided by shared values — professionalism, integrity, and innovation propelling growth for clients and company alike",
    culture_v1_title: "Integrity First", culture_v1_desc: "Data is fully transparent and accounts are auditable. We build long-term trust with clients. We believe integrity is the foundation of all partnerships.",
    culture_v2_title: "Client-Centric", culture_v2_desc: "Maximizing client profit is always our core objective. We measure our success by the success of those we serve.",
    culture_v3_title: "Data Mindset", culture_v3_desc: "Every operational decision is grounded in data, not assumptions. Real numbers drive continuous optimization and sustainable growth.",
    culture_v4_title: "Flawless Execution", culture_v4_desc: "Once a strategy is set, we execute to the highest standard. Every detail matters — we pursue excellence, not adequacy.",
    culture_v5_title: "Continuous Learning", culture_v5_desc: "E-commerce evolves fast. We keep learning new platforms, mechanics, and trends so our clients are always a step ahead.",
    culture_v6_title: "Win-Win Ecosystem", culture_v6_desc: "We build a win-win commercial ecosystem for clients, team, and platforms — creating sustainable long-term value for all.",
    culture_life_title: "Life at HeYeGroup",
    culture_life1_title: "Monthly Training", culture_life1_desc: "Industry sharing sessions and platform policy briefings to keep the team sharp",
    culture_life2_title: "Team Building", culture_life2_desc: "Quarterly team activities to strengthen cohesion and foster high-performance collaboration",
    culture_life3_title: "Growth Path", culture_life3_desc: "Clear career progression, performance-driven compensation — grow with the company",
    culture_life4_title: "Flexible Work", culture_life4_desc: "Results-oriented culture with flexible hours, respecting work-life balance",

    timeline_tag: "Our Journey", timeline_title: "From Startup to Industry Leader",
    timeline_subtitle: "Every milestone marks a step forward alongside our clients",
    tl1_year: "2021", tl1_title: "HeYeGroup Founded", tl1_desc: "Founded by a team of senior e-commerce operations veterans, initially focused on Taobao/Tmall management services with 10 founding clients.",
    tl2_year: "2022", tl2_title: "Rapid Scale-Up", tl2_desc: "Stores under management exceeded 50. Revenue grew 300%. Pinduoduo was added to the service portfolio with cross-platform standardized SOP.",
    tl3_year: "2023", tl3_title: "Multi-Platform Strategy", tl3_desc: "Douyin Commerce was added. Live Commerce Operations Center established. Stores exceeded 200. Annual GMV passed ¥50M.",
    tl4_year: "2024", tl4_title: "Digital Transformation", tl4_desc: "Proprietary data visualization system launched. WeChat private domain fully operational. Client renewal rate reached 98%.",
    tl5_year: "2025", tl5_title: "Industry Leadership", tl5_desc: "500+ stores under management. Cumulative GMV exceeded ¥200M. Awarded 'Best E-Commerce Operations Service Provider of the Year.'",
    tl6_year: "2026", tl6_title: "New Strategic Chapter", tl6_desc: "JD.com integration initiated. Full omni-channel coverage in progress. AI-powered capabilities deepened for the next growth stage.",

    team_tag: "Core Team", team_title: "The Professionals in Your Corner",
    team_subtitle: "Our team is composed of top industry experts — each member is a core competitive advantage for your brand in China's e-commerce market",
    team1_name: "Chen Heyuan", team1_role: "Founder & CEO", team1_exp: "12 Yrs Experience", team1_desc: "Former senior operations expert at Alibaba, led construction of multiple ¥100M+ brands. Sets company strategy and owns key client relationships.",
    team2_name: "Li Siqi", team2_role: "Operations Director", team2_exp: "9 Yrs Experience", team2_desc: "Expert in Taobao, Pinduoduo, and Douyin algorithms, leading teams that have driven hundreds of stores from zero to scale.",
    team3_name: "Wang Haoyu", team3_role: "Head of Data Analytics", team3_exp: "8 Yrs Experience", team3_desc: "Lead architect of the proprietary data visualization system. Specializes in multi-dimensional data modeling and profit optimization strategies.",
    team4_name: "Zhang Xiaomeng", team4_role: "Live Commerce Director", team4_exp: "6 Yrs Experience", team4_desc: "Douyin live commerce veteran who has operated multiple ¥10M+ GMV accounts. Expert in Qianchuan ad buying and content matrix building.",
    team5_name: "Liu Zihan", team5_role: "Private Domain Director", team5_exp: "7 Yrs Experience", team5_desc: "WeChat ecosystem specialist managing communities, mini-programs, and Video Accounts in unison to build high-value private domain assets.",
    team6_name: "Zhao Yawen", team6_role: "Customer Success Director", team6_exp: "8 Yrs Experience", team6_desc: "Manages the full client lifecycle and is the driving force behind the company's 98% renewal rate — the bridge between clients and the team.",

    why_tag: "Why Choose Us", why_title: "The HeYeGroup Advantage",
    why1_title: "Deep Operational Expertise", why1_desc: "Core team members with 5+ years at top e-commerce platforms — deep mastery of platform rules, algorithm updates, and proven battle-tested experience",
    why2_title: "Fast Path to Profit", why2_desc: "Standardized SOP enables store setup and profitability in as little as 30 days, putting clients on the profit track with minimal risk and time",
    why3_title: "Fully Transparent Data", why3_desc: "Clients access real-time reports 24/7 — all operations data is fully open, accounts are auditable, giving you complete visibility into your business",
    why4_title: "Continuous Optimization", why4_desc: "Dedicated teams conduct regular reviews and dynamically adapt strategies to market changes, maintaining competitive advantage for sustained growth",

    testimonials_tag: "Client Reviews", testimonials_title: "Their Success Is Our Greatest Pride",
    t1_name: "Mr. Lin", t1_company: "Apparel Brand Founder", t1_content: "The HeYeGroup team is incredibly professional. They took our Taobao store from ¥50K to ¥2M monthly sales. What I appreciate most is the data dashboard — I can see our profit status every day, giving me total confidence.",
    t2_name: "Ms. Wang", t2_company: "Beauty Brand Operations Lead", t2_content: "We'd tried several e-commerce agencies before with poor results. HeYeGroup was completely different. Their deep understanding of Pinduoduo helped our new store turn profitable within 3 months — and every number was real.",
    t3_name: "Mr. Zhang", t3_company: "Food Brand CEO", t3_content: "Douyin is our biggest growth channel, and HeYeGroup's live commerce team helped us go from zero to ¥15M in a single stream. What matters most is they build your team's capabilities — they don't just do it for you.",
    t4_name: "Mr. Chen", t4_company: "Mother & Baby Brand Lead", t4_content: "Under HeYeGroup's management, our WeChat private domain repeat purchase rate exceeded 40% — a top-tier figure in the industry. Their understanding and execution of private domain operations have truly impressed me.",

    news_tag: "News", news_title: "Latest Updates",
    news1_date: "March 2026", news1_tag: "Company News", news1_title: "HeYeGroup Named '2025 Best E-Commerce Operations Service Provider'", news1_desc: "At the 3rd China E-Commerce Services Summit, HeYeGroup was honored with the 'Best E-Commerce Operations Service Provider of the Year' award for its outstanding service quality and innovative data-driven operations.",
    news2_date: "February 2026", news2_tag: "Product Launch", news2_title: "Full-Chain Data Reporting System V3.0 Released", news2_desc: "After 8 months of development, HeYeGroup's proprietary reporting system receives a major upgrade with AI-powered product selection, cross-platform profit comparison, and real-time competitive monitoring.",
    news3_date: "January 2026", news3_tag: "Industry Insight", news3_title: "2026 E-Commerce Forecast: AI + Live Commerce to Lead Growth", news3_desc: "HeYeGroup publishes the '2026 China E-Commerce Operations White Paper,' analyzing platform traffic trends and projecting AI-assisted selection and scaled live commerce as the core growth engines this year.",
    news_read_more: "Read More →",

    about_tag: "About HeYeGroup", about_title: "A Service-Oriented E-Commerce Management Group",
    about_p1: "HeYeGroup (和业集团) is a comprehensive group company specializing in e-commerce store guidance and management services. Driven by the mission to 'maximize the profit of every store,' we have assembled a team of seasoned experts with deep experience in China's e-commerce landscape.",
    about_p2: "Our services cover all major Chinese e-commerce platforms including Taobao/Tmall, Pinduoduo, Douyin Commerce, and WeChat, with JD.com integration planned. Through our advanced full-chain data visualization system, we make complex e-commerce operations simple, transparent, and highly efficient.",
    about_p3: "HeYeGroup is not just your e-commerce operations partner — we are your best guide to entering and succeeding in the Chinese e-commerce market. We believe true service value lies not just in immediate performance gains, but in helping clients build sustainable brand competitiveness.",
    about_vision_label: "Our Vision", about_vision: "To become China's most trusted e-commerce management service group",
    about_stat1: "500+", about_stat1l: "Stores Managed",
    about_stat2: "98%", about_stat2l: "Renewal Rate",
    about_stat3: "¥200M+", about_stat3l: "GMV Generated",
    about_stat4: "5 Yrs+", about_stat4l: "Operations Exp.",

    contact_tag: "Contact Us", contact_title: "Start Your E-Commerce Growth Journey",
    contact_subtitle: "Fill in your details and our consultant will contact you within 24 hours with a free e-commerce health diagnosis",
    contact_name: "Your Name", contact_company: "Company Name", contact_phone: "Phone Number", contact_email: "Email Address",
    contact_platform: "Target Platform", contact_platform_default: "Select a Platform",
    contact_scale: "Monthly Revenue Scale", contact_scale_default: "Select Scale",
    contact_scale_0: "Not yet launched", contact_scale_1: "Under ¥100K", contact_scale_2: "¥100K–500K",
    contact_scale_3: "¥500K–2M", contact_scale_4: "¥2M+",
    contact_message: "Describe Your Business Needs", contact_submit: "Get Free Consultation",
    contact_info_title: "Contact Information",
    contact_promise: "We promise: reply within 24 hours, including a complimentary e-commerce platform health diagnostic report for every inquiry.",

    footer_desc: "Professional e-commerce operations management covering China's major platforms. Advanced expertise and full-chain data visualization to maximize profits.",
    footer_services: "Services", footer_s1: "Store Setup", footer_s2: "Full-Platform Ops", footer_s3: "Data Analytics", footer_s4: "Live Commerce", footer_s5: "Private Domain",
    footer_platforms_title: "Platforms", footer_company: "Company",
    footer_c1: "About Us", footer_c2: "Culture", footer_c3: "Our Team", footer_c4: "Contact",
    footer_copyright: "© 2026 HeYeGroup 和业集团. All Rights Reserved.",
  }
};

let currentLang = 'zh';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('heyegroup_lang', lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  applyTranslations();
  updateLangToggle();
}

function applyTranslations() {
  const t = translations[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) el.placeholder = t[key];
  });
}

function updateLangToggle() {
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.textContent = translations[currentLang]['nav_lang'];
}

function toggleLanguage() {
  setLanguage(currentLang === 'zh' ? 'en' : 'zh');
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('heyegroup_lang');
  const browserLang = navigator.language || navigator.userLanguage;
  setLanguage(saved || (browserLang.startsWith('zh') ? 'zh' : 'en'));
});
