const paperDetails = {
  "spatial-outliers-heterogeneity": {
    title: "Spatial outliers as a pattern determinant for explaining heterogeneity",
    authors:
      "Kai Ren*, Yongze Song*, Xinyue Yang, Xi Wang, Min Chen, Qiang Yu",
    venue: "International Journal of Geographical Information Science",
    year: 2026,
    image: "image/paper/2026-ijgis-soh/2026-ijgis-soh-m.jpg",
    abstract:
      "This study proposed a second-dimension outlier-driven heterogeneity (SOH) model for incorporating local outlier configurations into spatial heterogeneity analysis. Applied to Australian barley production, SOH showed that multi-scale spatial outlier patterns strengthened heterogeneity explanation and produced synergistic gains through SOP interactions and SOP-variable interactions.",
    doi: "https://doi.org/10.1080/13658816.2026.2682957",
    pdf: "#",
    code: "#",
    data: "#",
    readMore: "details/papers/2026-ijgis-kai-soh/"
  },
  "singularity-regression-kriging": {
    title: "A singularity regression kriging for spatial prediction",
    authors: "Kai Ren, Yongze Song*, Min Chen, Qiang Yu",
    venue: "GIScience & Remote Sensing",
    year: 2026,
    image: "image/paper/2026-grs-srk/2026-grs-srk-m.jpg",
    abstract:
      "This study proposes singularity regression kriging (SRK), combining multi-scale covariate singularity features, random forest trend estimation, and residual kriging to improve prediction accuracy and reduce uncertainty in heterogeneous environments.",
    doi: "https://doi.org/10.1080/15481603.2026.2690341",
    pdf: "#",
    code: "#",
    data: "#",
    readMore: "details/papers/2026-grs-kai-srk/"
  },
  "second-dimension-outliers": {
    title: "Second-dimension outliers for spatial prediction",
    authors: "Kai Ren, Yongze Song*, Qiang Yu*",
    venue: "International Journal of Geographical Information Science",
    year: 2026,
    image: "image/paper/2025-ijgis-sdo/2025-ijgis-sdo-m.jpg",
    abstract:
      "This paper develops the concept of second-dimension outliers for spatial prediction, using spatial outlier patterns to improve the interpretation of heterogeneity and prediction behavior in geographic data.",
    doi: "https://doi.org/10.1080/13658816.2025.2580414",
    tutorial: "https://heterra.org/",
    pdf: "#",
    code: "#",
    data: "#",
    readMore: "details/papers/2026-ijgis-kai-sdo/"
  },
  "wheat-production": {
    title:
      "Identifying climate and environmental determinants of spatial disparities in wheat production using a geospatial machine learning model",
    authors:
      "Kai Ren, Yongze Song*, Linchao Li, Francesco Mancini, Zhuoyao Xiao, Xueyuan Zhang, Rui Qu, Qiang Yu*",
    venue: "GIScience & Remote Sensing",
    year: 2025,
    image: "image/paper/2025-grs-gozh/2025-grs-gozh-wheat-m.jpg",
    abstract:
      "This study uses a geospatial machine learning model to identify climate and environmental determinants of spatial disparities in wheat production, with evidence from Australian agricultural systems.",
    doi: "https://doi.org/10.1080/15481603.2025.2533487",
    pdf: "#",
    code: "#",
    data: "#",
    readMore: "details/papers/2025-grs-kai-gozh-wheat/"
  },
  "urban-heat-island": {
    title: "Irregular anisotropy in surface urban heat island footprint",
    authors: "Xinyue Yang, Yongze Song*, Cheolhee Yoo, Kai Ren, Peng Wu",
    venue: "Sustainable Cities and Society",
    year: 2025,
    image: "image/paper/2025-scs-co-xinyue/2025-scs-urban-heat-island-footprint-m.jpg",
    abstract:
      "This co-authored paper examines irregular anisotropy in surface urban heat island footprints, contributing spatial evidence for urban climate and environmental analysis.",
    doi: "https://doi.org/10.1016/j.scs.2025.106779",
    pdf: "#",
    code: "#",
    data: "#",
    readMore: "details/papers/2025-scs-xinyue-suhi-footprint/"
  },
  "aerosol-unmixing": {
    title:
      "A spatio-temporal unmixing with heterogeneity model for the identification of remotely sensed MODIS aerosols: Exemplified by the case of Africa",
    authors:
      "Longshan Yang, Peng Luo*, Zehua Zhang, Yongze Song*, Kai Ren, Ce Zhang, Joseph Awange, Peter M. Atkinson, Liqiu Meng",
    venue: "International Journal of Applied Earth Observation and Geoinformation",
    year: 2024,
    image: "image/paper/2024-jag-co-longshan/2024-jag-aerosol-unmixing-m.jpg",
    abstract:
      "This co-authored paper proposes a spatio-temporal unmixing model with heterogeneity for identifying remotely sensed MODIS aerosols, exemplified by the case of Africa.",
    doi: "https://doi.org/10.1016/j.jag.2024.104068",
    pdf: "#",
    code: "#",
    data: "#",
    readMore: "details/papers/2024-jag-longshan-aerosol-unmixing/"
  },
  "oasisation-ecology": {
    title: "Ecological influence of oasisation on peripheral regions",
    authors:
      "Xueyuan Zhang, Yongze Song, Ashraf Dewan, Zecheng Guo, Xiaoyan Cao, Qiang Bie, Yaowen Xie*, Xu Ma, Kai Ren, Haoyan Zhang, Guilin Xi, Lei He",
    venue: "International Journal of Applied Earth Observation and Geoinformation",
    year: 2024,
    image: "image/paper/2024-jag-oasisation-ecology/2024-jag-oasisation-ecology-m.jpg",
    abstract:
      "This co-authored paper studies the ecological influence of oasisation on peripheral regions using applied Earth observation and geospatial analysis.",
    doi: "https://doi.org/10.1016/j.jag.2024.104004",
    pdf: "#",
    code: "#",
    data: "#"
  }
};

const paperDetailsZh = {
  "spatial-outliers-heterogeneity": {
    ...paperDetails["spatial-outliers-heterogeneity"],
    abstract:
      "本文提出第二维异常驱动异质性（SOH）模型，将局部空间异常配置纳入空间异质性分析。以澳大利亚大麦生产为例，多尺度空间异常模式增强了异质性解释能力，并通过空间异常模式之间及其与变量之间的交互产生协同增益。",
    readMore: "details/papers/2026-ijgis-kai-soh/"
  },
  "singularity-regression-kriging": {
    ...paperDetails["singularity-regression-kriging"],
    abstract:
      "本文提出奇异回归克里金（SRK）模型，将多尺度协变量奇异性特征、随机森林趋势估计与残差克里金相结合，以提升异质环境中的空间预测精度并降低不确定性。",
    readMore: "details/papers/2026-grs-kai-srk/"
  },
  "second-dimension-outliers": {
    ...paperDetails["second-dimension-outliers"],
    abstract:
      "本文提出 second-dimension outliers 的概念，用空间异常模式辅助解释地理数据中的异质性和空间预测行为。",
    readMore: "details/papers/2026-ijgis-kai-sdo/"
  },
  "wheat-production": {
    ...paperDetails["wheat-production"],
    abstract:
      "本文使用地理空间机器学习模型识别影响小麦产量空间差异的气候与环境决定因素，以澳大利亚农业系统为案例。",
    readMore: "details/papers/2025-grs-kai-gozh-wheat/"
  },
  "urban-heat-island": {
    ...paperDetails["urban-heat-island"],
    abstract:
      "该合作论文研究地表城市热岛足迹中的不规则各向异性，为城市气候与环境分析提供空间证据。",
    readMore: "details/papers/2025-scs-xinyue-suhi-footprint/"
  }
};

const projectRoles = {
  pi: { en: "Principal Investigator", zh: "主持" },
  lead: { en: "Key Co-Lead", zh: "参与（主要负责人）" },
  member: { en: "Participant", zh: "参与" },
  visit: { en: "Scholarship Recipient", zh: "公派访问" },
  team: { en: "Team Leader", zh: "队长、负责人" }
};

const projectDetails = {
  "jiangsu-excellence-postdoctoral": {
    role: "pi",
    title: "江苏省卓越博士后计划 | Jiangsu Funding Program for Excellent Postdoctoral Talent",
    category: "省级项目 / Provincial-level Project",
    projectNumber: "2026ZB574",
    projectNumberLabel: "项目编号 / Project No.",
    period: "2027.01–2028.12",
    periodLabel: "研究周期 / Period",
    topic: "极端气候扰动下稻麦生产空间韧性的<wbr>地理空间智能诊断与模拟研究",
    topicEn:
      "Geospatial-intelligence diagnosis and simulation of the spatial resilience of rice–wheat production under extreme climate disturbance",
    topicLabel: "课题名称 / Research Topic",
    image: "image/project/2027-jiangsu-excellence-postdoctoral.jpg",
    imageFit: "contain",
    link: "#",
    methods: "",
    readMore: "#"
  },
  "dayou-zuowei": {
    role: "member",
    title: "大油作为: Oily Sludge Remediation Expert",
    category: "Environmental Remediation",
    image: "image/project/2022-project-oil-m.jpg",
    link: "https://you.renkaigis.cn/",
    summary:
      "An environmental project focused on oily sludge remediation, combining hot-washing equipment, biosurfactants, microbial agents, and ecological restoration services.",
    methods:
      "Component analysis, tailored remediation planning, hot-washing treatment, biosurfactant-assisted oil recovery, microbial degradation, and project website development.",
    readMore: "#"
  },
  "smart-agriculture": {
    role: "member",
    title: "Shaanxi Smart Agricultural Decision-Making System and Big Data Analysis Platform",
    category: "Smart Agriculture",
    image: "image/project/2021-project-smart-agriculture-m.jpg",
    link: "#",
    summary:
      "A big-data platform for dryland agricultural systems and smart orchard decision support, developed under the Sanqin Innovation Team of Smart Agriculture.",
    methods:
      "Agricultural climate data collection, crop growth data collection, GIS analysis, smart agriculture decision support, and field validation.",
    readMore: "#"
  },
  "xinjiang-cotton": {
    role: "member",
    title: "Xinjiang Cotton Decision Management Support System",
    category: "Agricultural GIS",
    image: "image/project/2020-project-xinjiang-cotton-m.png",
    link: "#",
    summary:
      "A cotton production decision management system for plot management, field tasks, crop growth, pest and disease warning, and agronomic service support.",
    methods:
      "GIS platform design, user and plot management, decision-support workflow design, crop monitoring, and system validation.",
    readMore: "#"
  },
  "dianchi-cyanobacteria": {
    role: "lead",
    title: "Remote Sensing Monitoring and Early Warning System of Cyanobacteria Bloom in Dianchi Lake",
    category: "Lake Hydrodynamic Modeling",
    image: "image/project/2017-project-dianchi-cyanobacteria-m.jpg",
    link: "#",
    summary:
      "A remote sensing monitoring and early-warning project for cyanobacteria bloom drift in Dianchi Lake, integrating FVCOM, ArcGIS Engine, Fortran, C#, and VTK.",
    methods:
      "Remote sensing retrieval, hydrodynamic numerical simulation, particle drift modeling, grid visualization, and GIS software development.",
    readMore: "#"
  },
  "dianchi-chla": {
    role: "lead",
    title: "Visualization of Chl-a Concentration in Dianchi Lake",
    category: "Lake Water Quality Visualization",
    image: "image/project/2017-project-dianchi-chla-m.jpg",
    link: "#",
    summary:
      "A visualization module for chlorophyll-a concentration in Dianchi Lake, built on discrete lake grids and hydrodynamic conditions.",
    methods:
      "Discrete grid modeling, wind and inflow/outflow condition integration, Chl-a concentration simulation, and VTK-based visual representation.",
    readMore: "#"
  },
  "dianchi-flow": {
    role: "lead",
    title: "Visualization of Flow Field in Dianchi Lake",
    category: "Lake Flow Field Visualization",
    image: "image/project/2017-project-dianchi-flow-m.jpg",
    link: "#",
    summary:
      "A flow-field visualization module for Dianchi Lake that converts numerical flow results into vector arrow graphics.",
    methods:
      "Hydrodynamic model calculation, vector field rendering, arrow radius and length encoding, and visual representation of flow direction and velocity.",
    readMore: "#"
  },
  "underground-space": {
    role: "pi",
    title: "3D Modeling and Analysis System of Underground Space",
    category: "Software Copyright",
    image: "image/project/2017-project-underground-space-m.jpg",
    link: "#",
    summary:
      "A system for modeling and analyzing urban underground 3D space, including borehole, vector, and raster data management.",
    methods:
      "3D modeling, mesh generation, borehole query, linear transformation, excavation analysis, model segmentation, and GIS software development.",
    readMore: "#"
  },
  "csc-study-abroad": {
    role: "visit",
    title: "State-Sponsored Postgraduate Study Abroad Program",
    category: "China Scholarship Council (CSC)",
    period: "2023.03 – 2025.03",
    periodLabel: "Period",
    image: "news/posts/20241025-isprs-tc-iv-2024-perth/2024_isprs_perth_01.jpg",
    link: "#",
    summary:
      "Scholarship Recipient funded by the China Scholarship Council (CSC) for a two-year state-sponsored research visit to Curtin University in Perth, Australia.",
    summaryEn:
      "国家建设高水平大学公派研究生项目（国家留学基金委资助），赴澳大利亚科廷大学公派访问两年。",
    methods:
      "Geospatial intelligence, spatial prediction, climate–agriculture analysis, and international academic collaboration.",
    readMore: "#"
  },
  "groundwater-vulnerability": {
    role: "lead",
    title: "Groundwater Vulnerability Assessment in Pizhou City",
    category: "Environmental GIS",
    image: "image/project/2017-project-pizhou-groundwater-m.jpg",
    link: "#",
    summary:
      "A groundwater vulnerability assessment project for Pizhou City using geological, meteorological, and physical geography data.",
    methods:
      "ArcGIS analysis, C# development, DRASTIC-based fuzzy evaluation, expert weighting, groundwater vulnerability mapping.",
    readMore: "#"
  },
  "national-science-innovation": {
    role: "pi",
    title: "Numerical Simulation and Mechanism Research of Loess Slope Cultivated Land Microtopography",
    category: "National Science & Technology Innovation Project",
    period: "2013.12 – 2015.06",
    periodLabel: "Period",
    image: "image/project/2015-National-Science-01.jpg",
    images: [
      {
        src: "image/project/2015-National-Science-01.jpg",
        alt: "Project team discussion and data analysis for loess slope microtopography research"
      },
      {
        src: "image/project/2015-National-Science-02.jpg",
        alt: "Loess slope experimental soil plots for rainfall and microtopography observation"
      },
      {
        src: "image/project/2015-National-Science-03.gif",
        alt: "3D numerical simulation of loess slope microtopography before rainfall"
      },
      {
        src: "image/project/2015-National-Science-04.jpg",
        alt: "Honor certificate for the National Science and Technology Innovation Project"
      }
    ],
    link: "#",
    summary:
      "Principal Investigator of the National Undergraduate Training Program for Innovation and Entrepreneurship at Northwest A&F University, evaluated with an Excellence Award upon completion.",
    summaryEn:
      "国家级大学生创新创业训练计划项目（主持，结题评审“优秀”）：黄土坡耕地微地形数值模拟及其机理研究。",
    methods:
      "Loess slope microtopography measurement, digital elevation modeling, numerical simulation, and soil–water erosion mechanism analysis.",
    readMore: "#"
  },
  "three-visits-ansai": {
    role: "team",
    title: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station",
    category: "University-Level “Three Visits to the Countryside” Social Practice",
    period: "2014.07",
    periodLabel: "Period",
    image: "image/project/2014-Three-visits-01.jpg",
    images: [
      {
        src: "image/project/2014-Three-visits-01.jpg",
        alt: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station (1/9)"
      },
      {
        src: "image/project/2014-Three-visits-02.jpg",
        alt: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station (2/9)"
      },
      {
        src: "image/project/2014-Three-visits-03.jpg",
        alt: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station (3/9)"
      },
      {
        src: "image/project/2014-Three-visits-04.jpg",
        alt: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station (4/9)"
      },
      {
        src: "image/project/2014-Three-visits-05.jpg",
        alt: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station (5/9)"
      },
      {
        src: "image/project/2014-Three-visits-06.jpg",
        alt: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station (6/9)"
      },
      {
        src: "image/project/2014-Three-visits-07.jpg",
        alt: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station (7/9)"
      },
      {
        src: "image/project/2014-Three-visits-08.jpg",
        alt: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station (8/9)"
      },
      {
        src: "image/project/2014-Three-visits-09.jpg",
        alt: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station (9/9)"
      }
    ],
    link: "#",
    summary:
      "Team Leader of the College of Natural Resources and Environment summer social practice team conducting soil and water conservation field surveys at Ansai Experimental Station, receiving the University-Level Excellent Award.",
    summaryEn:
      "校级“三下乡”社会实践（队长、负责人，校级优秀奖）：资环学院赴安塞水土保持试验站水土保持调研服务队。",
    methods:
      "Field investigation, soil and water conservation monitoring, farmer interviews, and team coordination.",
    readMore: "#"
  }
};

const projectDetailsZh = {
  "jiangsu-excellence-postdoctoral": {
    ...projectDetails["jiangsu-excellence-postdoctoral"],
    category: "省级项目 / Provincial-level Project"
  },
  "dayou-zuowei": {
    ...projectDetails["dayou-zuowei"],
    title: "大油作为：含油污泥修复专家",
    category: "生态修复",
    summary: "以团队自主研发产品为核心，面向石油开发企业提供含油污泥生态修复技术服务。",
    methods: "成分分析、修复方案制定、热洗设备、生物表面活性剂、生物菌剂、生态修复与项目网站开发维护。"
  },
  "smart-agriculture": {
    ...projectDetails["smart-agriculture"],
    category: "智慧农业",
    summary: "面向旱地农业系统和智慧果园决策支持的大数据平台，属于智慧农业“三秦创新团队”相关工作。",
    methods: "农业气候数据采集、作物生长数据采集、GIS 分析、智慧农业决策支持与田间验证。"
  },
  "xinjiang-cotton": {
    ...projectDetails["xinjiang-cotton"],
    category: "农业 GIS",
    summary: "面向棉花生产的决策管理系统，支持地块管理、田间任务、作物长势、病虫害预警与农技服务。",
    methods: "GIS 平台设计、用户与地块管理、决策支持流程设计、作物监测与系统验证。"
  },
  "dianchi-cyanobacteria": {
    ...projectDetails["dianchi-cyanobacteria"],
    category: "湖泊水动力模拟",
    summary: "面向滇池蓝藻水华漂移的遥感监测与预警系统，融合 FVCOM、ArcGIS Engine、Fortran、C# 与 VTK。",
    methods: "遥感反演、水动力数值模拟、质点漂移建模、栅格可视化与 GIS 软件开发。"
  },
  "dianchi-chla": {
    ...projectDetails["dianchi-chla"],
    title: "滇池 Chl-a 浓度可视化",
    category: "湖泊水质可视化",
    summary: "基于离散点网格、风速风向和出入湖径流等条件，对滇池 Chl-a 浓度进行模拟和可视化。",
    methods: "离散网格建模、动力条件耦合、Chl-a 浓度计算、VTK 可视化表达。"
  },
  "dianchi-flow": {
    ...projectDetails["dianchi-flow"],
    title: "滇池流场可视化",
    category: "湖泊流场可视化",
    summary: "将滇池流场数值计算结果以矢量箭头方式表达，用于展示网格点水流方向和流速大小。",
    methods: "水动力模型计算、矢量场渲染、箭头半径与长度编码、流向流速可视化。"
  },
  "underground-space": {
    ...projectDetails["underground-space"],
    title: "地下空间三维建模与分析系统",
    category: "软件著作权",
    summary: "面向城市地下三维空间的建模与分析系统，支持钻孔、矢量和栅格数据管理。",
    methods: "三维建模、网格剖分、钻孔查询、线性变换、挖方分析、模型切块与 GIS 软件开发。"
  },
  "csc-study-abroad": {
    ...projectDetails["csc-study-abroad"],
    title: "国家建设高水平大学公派研究生项目（CSC）",
    category: "国家留学基金委资助",
    periodLabel: "时间",
    summary: "国家留学基金委（CSC）资助公派访问学者/联合培养博士生，赴澳大利亚科廷大学公派访问两年。",
    summaryEn: "Two-year state-sponsored research visit to Curtin University, Australia.",
    methods: "地理空间智能、空间预测、气候变化与农业分析及国际学术合作。"
  },
  "groundwater-vulnerability": {
    ...projectDetails["groundwater-vulnerability"],
    title: "邳州市地下水脆弱性评价",
    category: "环境 GIS",
    summary: "基于地质、气象和自然地理数据，对江苏省邳州市地下水脆弱性进行评价与制图。",
    methods: "ArcGIS 分析、C# 开发、DRASTIC 模糊评价、专家赋权与地下水脆弱性制图。"
  },
  "national-science-innovation": {
    ...projectDetails["national-science-innovation"],
    title: "黄土坡耕地微地形数值模拟及其机理研究",
    category: "国家级科创项目（主持 · 结题优秀）",
    periodLabel: "时间",
    summary: "主持西北农林科技大学国家级大学生创新创业训练计划项目，通过结题验收并获评审“优秀”。",
    summaryEn: "Numerical Simulation and Mechanism Research of Loess Slope Cultivated Land Microtopography.",
    methods: "黄土坡耕地微地形观测、数字高程建模、数值模拟与水土侵蚀机理分析。"
  },
  "three-visits-ansai": {
    ...projectDetails["three-visits-ansai"],
    title: "资环学院赴安塞水土保持试验站水土保持调研服务队",
    category: "校级“三下乡”社会实践（队长 · 优秀奖）",
    periodLabel: "时间",
    summary: "担任队长及负责人，带队赴安塞水土保持试验站开展暑期水土保持调研服务，获校级社会实践优秀奖。",
    summaryEn: "Soil and Water Conservation Field Survey Team at Ansai Experimental Station.",
    methods: "野外调研、水土保持实地考察、团队组织与调研报告撰写。"
  }
};

const mainScript =
  document.currentScript ||
  document.querySelector('script[src*="assets/js/main.js"], script[src*="js/main.js"]');
const siteBasePath = (mainScript?.getAttribute("src") || "assets/js/main.js").replace(
  /(?:assets\/)?js\/main\.js(?:[?#].*)?$/,
  ""
);

function sitePath(path) {
  if (!path || /^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(path)) {
    return path;
  }

  return `${siteBasePath}${path}`;
}

function isChinesePage() {
  return document.documentElement.lang.toLowerCase().startsWith("zh");
}

function labels() {
  return isChinesePage()
    ? {
        authors: "作者",
        venue: "期刊",
        abstract: "摘要",
        methods: "方法",
        doi: "DOI",
        tutorial: "Tutorial",
        pdf: "PDF",
        code: "代码",
        data: "数据",
        link: "链接",
        readMore: "阅读详情"
      }
    : {
        authors: "Authors",
        venue: "Journal",
        abstract: "Abstract",
        methods: "Methods",
        doi: "DOI",
        tutorial: "Tutorial",
        pdf: "PDF",
        code: "Code",
        data: "Data",
        link: "Link",
        readMore: "Read more"
      };
}

function getStoredTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function storeTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Ignore storage errors in private or restricted browsing modes.
  }
}

function activeTheme() {
  const selectedTheme = document.documentElement.dataset.theme;
  return selectedTheme === "dark" ? "dark" : "light";
}

function updateThemeButtons() {
  const isDark = activeTheme() === "dark";
  const title = isChinesePage()
    ? (isDark ? "切换到日间模式" : "切换到夜间模式")
    : (isDark ? "Switch to light mode" : "Switch to dark mode");

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.setAttribute("aria-pressed", isDark.toString());
    button.title = title;
  });
}

function setupThemeToggle() {
  const storedTheme = getStoredTheme();

  if (storedTheme === "dark" || storedTheme === "light") {
    document.documentElement.dataset.theme = storedTheme;
  }

  updateThemeButtons();

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = activeTheme() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      storeTheme(nextTheme);
      updateThemeButtons();
    });
  });
}

function setCurrentYear() {
  const startYear = 2025;
  const currentYear = new Date().getFullYear();
  const yearRange = currentYear > startYear ? `${startYear}-${currentYear}` : `${startYear}`;
  document.querySelectorAll("#current-year").forEach((node) => {
    node.textContent = yearRange;
  });
}

function setupPaperAssetSizing() {
  const applyAssetClass = (image) => {
    const card = image.closest(".paper-asset-card");
    if (!card || !image.naturalWidth || !image.naturalHeight) {
      return;
    }

    card.classList.remove("is-portrait", "is-squareish", "is-narrow-landscape");
    const ratio = image.naturalWidth / image.naturalHeight;

    if (ratio < 0.95) {
      card.classList.add("is-portrait");
    } else if (ratio < 1.35) {
      card.classList.add("is-squareish");
    } else if (ratio < 1.6) {
      card.classList.add("is-narrow-landscape");
    }
  };

  document.querySelectorAll(".paper-asset-image").forEach((image) => {
    if (image.complete) {
      applyAssetClass(image);
    } else {
      image.addEventListener("load", () => applyAssetClass(image), { once: true });
    }
  });
}

function normalizeReversedOrderedLists() {
  document.querySelectorAll("ol[reversed]").forEach((list) => {
    const count = Array.from(list.children).filter((child) => child.tagName === "LI").length;

    if (count > 0) {
      list.start = count;
    }
  });
}

function setupNavigation() {
  const button = document.querySelector(".nav-toggle");
  const menu = document.querySelector("#site-menu");

  if (!button || !menu) {
    return;
  }

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
  };

  button.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
  document.addEventListener("click", (event) => {
    if (menu.classList.contains("is-open") && !button.contains(event.target)) {
      setOpen(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      button.focus();
    }
  });
  window.matchMedia("(max-width: 720px)").addEventListener("change", () => setOpen(false));
}

function openDialog(dialog, contentNode, html, project = null) {
  dialog.classList.remove("dialog-image-expanded");
  dialog.classList.toggle("project-dialog", Boolean(project));
  dialog.classList.toggle("featured-project-dialog", Boolean(project?.projectNumber));
  contentNode.innerHTML = html;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
  dialog.scrollTop = 0;
}

function optionalPaperLinks(paper, text) {
  const doiLink =
    paper.doi && paper.doi !== "#"
      ? `<a href="${paper.doi}" target="_blank" rel="noreferrer">${text.doi}<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`
      : "";

  const supportingLinks = [
    ["tutorial", text.tutorial],
    ["pdf", text.pdf],
    ["code", text.code],
    ["data", text.data]
  ]
    .filter(([key]) => paper[key] && paper[key] !== "#")
    .map(([key, label]) => {
      const className = key === "tutorial" ? ' class="dialog-tutorial-link"' : "";
      const icon = key === "tutorial" ? '<i class="fa-solid fa-book-open-reader" aria-hidden="true"></i>' : "";
      return `<a${className} href="${sitePath(paper[key])}" target="_blank" rel="noreferrer">${icon}${label}</a>`;
    })
    .join("");

  const detailsLink =
    paper.readMore && paper.readMore !== "#"
      ? `<a class="dialog-primary-link" href="${sitePath(paper.readMore)}" target="_blank" rel="noopener noreferrer">${text.readMore}<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`
      : "";

  return `${doiLink}${supportingLinks}${detailsLink}`;
}

function optionalProjectLink(project, text) {
  if (!project.link || project.link === "#") {
    return "";
  }

  return `<a href="${sitePath(project.link)}" target="_blank" rel="noreferrer">${text.link}</a>`;
}

function optionalProjectReadMore(project, text) {
  if (!project.readMore || project.readMore === "#") {
    return "";
  }

  return `<a class="dialog-primary-link" href="${sitePath(project.readMore)}" target="_blank" rel="noopener noreferrer">${text.readMore}</a>`;
}

function optionalProjectActions(project, text) {
  const actions = `${optionalProjectLink(project, text)}${optionalProjectReadMore(project, text)}`;

  if (!actions) {
    return "";
  }

  return `<div class="dialog-actions" aria-label="Project links">${actions}</div>`;
}

function projectMetadata(project) {
  if (project.projectNumber) {
    return `
      <dl class="project-dialog-facts">
        <div>
          <dt>${project.projectNumberLabel || "Project No."}</dt>
          <dd class="project-dialog-number">${project.projectNumber}</dd>
        </div>
        ${project.period ? `
          <div>
            <dt>${project.periodLabel || "Period"}</dt>
            <dd>${project.period}</dd>
          </div>
        ` : ""}
      </dl>
      ${project.topic || project.topicEn ? `
        <div class="project-dialog-topic">
          <div class="project-dialog-topic-label">${project.topicLabel || "Research Topic"}</div>
          ${project.topic ? `<p class="project-dialog-topic-primary" lang="zh-Hans">${project.topic}</p>` : ""}
          ${project.topicEn ? `<p class="project-dialog-topic-translation" lang="en">${project.topicEn}</p>` : ""}
        </div>
      ` : ""}
    `;
  }

  return `
    ${project.period ? `<p class="project-dialog-period"><i class="fa-regular fa-calendar" aria-hidden="true"></i><strong>${project.periodLabel || "Period"}:</strong> ${project.period}</p>` : ""}
    ${project.topic ? `<p><strong>${project.topicLabel || "Research Topic"}:</strong> ${project.topic}</p>` : ""}
    ${project.topicEn ? `<p class="dialog-translation">${project.topicEn}</p>` : ""}
  `;
}

function dialogImage(src, alt = "") {
  return `
    <button class="dialog-image-toggle" type="button" aria-label="${isChinesePage() ? "放大图片" : "Zoom image"}" aria-pressed="false">
      <img class="dialog-hero-image" src="${sitePath(src)}" alt="${alt}" />
    </button>
  `;
}

function projectRole(key) {
  const role = projectRoles[key];
  if (!role) return "";

  const zh = isChinesePage();
  const english = `<span lang="en">${role.en}</span>`;
  const chinese = `<span lang="zh-Hans">${role.zh}</span>`;
  return `
    <div class="project-dialog-role" data-role="${key}">
      <svg class="cv-icon" aria-hidden="true"><use href="${sitePath("assets/icons/overview.svg?v=6#profile")}"></use></svg>
      <dl>
        <dt>${zh ? "我的角色" : "My role"}</dt>
        <dd>${zh ? chinese + english : english + chinese}</dd>
      </dl>
    </div>
  `;
}

function projectHeading(project) {
  const [title, translation] = project.title.split(" | ");
  const icon = project.projectNumber ? '<i class="fa-solid fa-building-columns" aria-hidden="true"></i>' : "";
  return `
    <header class="project-dialog-heading">
      <h2 id="paper-dialog-title">
        <span class="dialog-title-category">${icon}${project.category}</span>
        <span class="dialog-title-primary">${title}</span>
        ${translation ? `<span class="dialog-title-translation">${translation}</span>` : ""}
      </h2>
      ${projectRole(project.role)}
    </header>
  `;
}

function renderProjectDialogMedia(project) {
  const zoomLabel = isChinesePage() ? "放大图片" : "Zoom image";
  if (Array.isArray(project.images) && project.images.length > 1) {
    const slides = project.images
      .map(
        (img, idx) => `
          <figure class="dialog-carousel-slide" data-slide-index="${idx}">
            <button class="dialog-image-toggle" type="button" aria-label="${zoomLabel}" aria-pressed="false" tabindex="${idx === 0 ? 0 : -1}">
              <img src="${sitePath(img.src)}" alt="${img.alt || ""}" loading="eager" />
            </button>
            ${img.caption ? `<figcaption class="dialog-carousel-caption">${img.caption}</figcaption>` : ""}
          </figure>
        `
      )
      .join("");

    const dots = project.images
      .map(
        (_, idx) => `
          <button class="dialog-carousel-dot${idx === 0 ? " is-active" : ""}" type="button" data-carousel-goto="${idx}" aria-label="Slide ${idx + 1}" aria-current="${idx === 0 ? "true" : "false"}"></button>
        `
      )
      .join("");

    return `
      <div class="dialog-carousel" data-carousel tabindex="0" role="group" aria-roledescription="carousel" aria-label="Project gallery">
        <div class="dialog-carousel-viewport">
          <div class="dialog-carousel-track" data-carousel-track>${slides}</div>
          <span class="dialog-carousel-counter" data-carousel-counter aria-live="polite" aria-atomic="true">1 / ${project.images.length}</span>
          <button class="dialog-carousel-nav is-prev" type="button" data-carousel-prev aria-label="Previous image">
            <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
          </button>
          <button class="dialog-carousel-nav is-next" type="button" data-carousel-next aria-label="Next image">
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
        <div class="dialog-carousel-dots" role="group" aria-label="Choose image">${dots}</div>
      </div>
    `;
  }

  const alt = project.projectNumber ? "研究框架图 / Research framework" : "";
  return dialogImage(project.image, alt);
}

function bindDialogCarousel(container) {
  const carousel = container.querySelector("[data-carousel]");
  if (!carousel) return;

  const track = carousel.querySelector("[data-carousel-track]");
  const prevBtn = carousel.querySelector("[data-carousel-prev]");
  const nextBtn = carousel.querySelector("[data-carousel-next]");
  const counter = carousel.querySelector("[data-carousel-counter]");
  const dots = Array.from(carousel.querySelectorAll("[data-carousel-goto]"));
  const images = carousel.querySelectorAll(".dialog-image-toggle");
  const total = dots.length;
  if (!track || total < 2) return;

  let current = 0;

  // Let a certificate or portrait use the available height instead of a landscape slot.
  const fitSlide = () => {
    const image = images[current].querySelector("img");
    if (image.naturalWidth) {
      carousel.style.setProperty("--slide-aspect", `${image.naturalWidth} / ${image.naturalHeight}`);
    }
  };
  track.addEventListener("load", fitSlide, true);

  const updateIndicators = (idx) => {
    current = Math.max(0, Math.min(total - 1, idx));
    fitSlide();
    if (counter) counter.textContent = `${current + 1} / ${total}`;
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-current", active ? "true" : "false");
      images[i].tabIndex = active ? 0 : -1;
    });
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === total - 1;
  };

  const goTo = (idx) => {
    const target = Math.max(0, Math.min(total - 1, idx));
    const slideW = track.clientWidth || 1;
    track.scrollTo({ left: target * slideW });
    updateIndicators(target);
  };

  prevBtn?.addEventListener("click", () => goTo(current - 1));
  nextBtn?.addEventListener("click", () => goTo(current + 1));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => goTo(Number(dot.dataset.carouselGoto)));
  });

  let scrollRaf = 0;
  track.addEventListener(
    "scroll",
    () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const slideW = track.clientWidth || 1;
        const idx = Math.round(track.scrollLeft / slideW);
        if (idx !== current) updateIndicators(idx);
      });
    },
    { passive: true }
  );

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(current - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(current + 1);
    }
  });

  updateIndicators(0);
}

function fitPaperColumns(dialog) {
  const citation = dialog.querySelector(".paper-citation");
  // Hidden content (including image zoom) and single-column layouts need no sizing.
  if (!citation?.offsetWidth || citation.offsetWidth === dialog.clientWidth) return;

  const abstract = dialog.querySelector(".paper-abstract");
  let low = 38;
  let high = 68;
  let best;

  // Widening the citation shortens it and lengthens the abstract. Search for
  // the crossover in at most five layouts, keeping the shortest overall row.
  while (low <= high) {
    const width = Math.floor((low + high) / 2);
    dialog.style.setProperty("--paper-citation-width", width + "%");
    const left = citation.offsetHeight;
    const right = abstract.offsetHeight;
    const height = Math.max(left, right);
    const gap = Math.abs(left - right);
    if (!best || height < best.height || (height === best.height && gap < best.gap)) {
      best = { width, height, gap };
    }
    if (left === right) break;
    if (left > right) low = width + 1;
    else high = width - 1;
  }
  dialog.style.setProperty("--paper-citation-width", best.width + "%");
}

function setupDetailDialog() {
  const dialog = document.querySelector("#paper-dialog");
  const content = document.querySelector("#paper-dialog-content");
  const closeButton = document.querySelector(".dialog-close");

  if (!dialog || !content) {
    return;
  }

  const text = labels();
  const papers = isChinesePage() ? { ...paperDetails, ...paperDetailsZh } : paperDetails;
  const projects = isChinesePage() ? { ...projectDetails, ...projectDetailsZh } : projectDetails;

  const paperTriggers = document.querySelectorAll("[data-paper]");
  if (paperTriggers.length) {
    let frame;
    const scheduleFit = () => {
      if (!dialog.open || dialog.classList.contains("project-dialog")) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => fitPaperColumns(dialog));
    };
    window.addEventListener("resize", scheduleFit);
    document.fonts?.addEventListener("loadingdone", scheduleFit);
  }

  paperTriggers.forEach((trigger) => {
    const paper = papers[trigger.dataset.paper];
    if (!paper) return;

    const card = trigger.closest(".publication-summary-card") || trigger;
    card.addEventListener("click", (event) => {
      // A separate link or a drag to copy the citation should not open the preview.
      if (event.target.closest("a")) return;
      if (!trigger.contains(event.target)) {
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed && selection.containsNode(event.target, true)) return;
        trigger.focus({ preventScroll: true });
      }

      // Keep each name together, including the comma before an initial in "Ren, K.".
      const authors = paper.authors
        .split(/, (?![A-Z]\.)/)
        .map((name) => `<span>${name.replace(/^(Kai Ren|Ren, K\.)/, "<strong>$1</strong>")}</span>`)
        .join(", ");
      openDialog(
        dialog,
        content,
        `
          <div class="dialog-visual">${dialogImage(paper.image, card.querySelector("img")?.alt)}</div>
          <header class="paper-citation" lang="en">
            <p class="paper-venue">
              <span class="dialog-sr-only">${text.venue}: </span>
              <cite>${paper.venue}</cite>&nbsp;<time datetime="${paper.year}">${paper.year}</time>
            </p>
            <h2 id="paper-dialog-title">${paper.title}</h2>
            <p class="paper-authors"><span class="dialog-sr-only">${text.authors}: </span>${authors}</p>
          </header>
          <section class="paper-abstract">
            <h3>${text.abstract}</h3>
            <p>${paper.abstract}</p>
          </section>
          <div class="paper-resources" role="group" aria-label="${isChinesePage() ? "论文链接" : "Publication links"}">
            ${optionalPaperLinks(paper, text)}
          </div>
        `
      );
      fitPaperColumns(dialog);
    });
  });

  document.querySelectorAll("[data-project]").forEach((card) => {
    card.addEventListener("click", () => {
      const project = projects[card.dataset.project];

      if (!project) {
        return;
      }

      openDialog(
        dialog,
        content,
        `
          <div class="dialog-visual">${renderProjectDialogMedia(project)}</div>
          ${projectHeading(project)}
          <div class="project-dialog-details">
            ${projectMetadata(project)}
            ${project.summary ? `<p>${project.summary}</p>` : ""}
            ${project.summaryEn ? `<p class="dialog-translation">${project.summaryEn}</p>` : ""}
            ${project.methods ? `<p class="project-dialog-methods"><strong>${text.methods}:</strong> ${project.methods}</p>` : ""}
            ${optionalProjectActions(project, text)}
          </div>
        `,
        project
      );
      bindDialogCarousel(content);
    });
  });

  function setImageZoom(expanded, event) {
    const image = content.querySelector('.dialog-image-toggle:not([tabindex="-1"]) img');
    const rect = image.getBoundingClientRect();
    const x = event?.detail ? (event.clientX - rect.left) / rect.width : 0.5;
    const y = event?.detail ? (event.clientY - rect.top) / rect.height : 0.5;
    dialog.classList.toggle("dialog-image-expanded", expanded);
    if (!expanded) fitPaperColumns(dialog);
    content.querySelectorAll(".dialog-image-toggle").forEach((button) => {
      button.setAttribute("aria-pressed", String(expanded));
      if (expanded) {
        // Center the point of interest, or the image center for keyboard activation.
        const active = button === image.parentElement;
        button.scrollLeft = button.scrollWidth * (active ? x : 0.5) - button.clientWidth / 2;
        button.scrollTop = button.scrollHeight * (active ? y : 0.5) - button.clientHeight / 2;
      }
    });
    dialog.scrollTop = 0;
  }

  content.addEventListener("click", (event) => {
    if (event.target.closest(".dialog-image-toggle")) {
      setImageZoom(!dialog.classList.contains("dialog-image-expanded"), event);
    }
  });

  dialog.addEventListener("cancel", (event) => {
    if (dialog.classList.contains("dialog-image-expanded")) {
      event.preventDefault();
      setImageZoom(false);
    }
  });

  closeButton?.addEventListener("click", () => {
    if (dialog.open && typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  });

  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (clickedOutside) {
      if (dialog.open && typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }
  });
}

function setupGalleryLightbox() {
  const cards = Array.from(document.querySelectorAll(".gallery-card[data-gallery-src]"));
  const awardLinks = Array.from(document.querySelectorAll(".award-preview-link[data-preview-src]"));

  if (!cards.length && !awardLinks.length) {
    return;
  }

  const resolveMediaSrc = (raw) => {
    if (!raw) return "";
    if (raw.startsWith("./") || raw.startsWith("../")) return raw;
    return sitePath(raw);
  };

  const zh = isChinesePage();

  if (cards.length) {
    const galleryItems = cards.map((card, idx) => {
      const figcaption = card.querySelector("figcaption");
      return {
        isGroupPhoto: true,
        src: () => resolveMediaSrc(card.dataset.gallerySrc || ""),
        alt: card.dataset.galleryAlt || "",
        label: zh ? `合影 ${String(idx + 1).padStart(2, "0")}` : `Photo ${String(idx + 1).padStart(2, "0")}`,
        captionHtml: figcaption ? figcaption.innerHTML : ""
      };
    });

    cards.forEach((card, idx) => {
      card.addEventListener("click", () => {
        openStudioFigureViewer(galleryItems, idx);
      });

      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openStudioFigureViewer(galleryItems, idx);
        }
      });
    });
  }

  if (awardLinks.length) {
    const awardItems = awardLinks.map((link, idx) => ({
      src: () => resolveMediaSrc(link.dataset.previewSrc || link.getAttribute("href") || ""),
      alt: link.dataset.previewAlt || "",
      label: zh ? `荣誉证书 ${String(idx + 1).padStart(2, "0")}` : `Award ${String(idx + 1).padStart(2, "0")}`,
      captionHtml: `<span>${link.innerHTML}</span>`
    }));

    awardLinks.forEach((link, idx) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        openStudioFigureViewer(awardItems, idx);
      });
    });
  }
}

function setupNewsPagination() {
  const list = document.querySelector(".notes-list[data-page-size]");
  const pagination = document.querySelector(".news-pagination");

  if (!list || !pagination) {
    return;
  }

  const cards = Array.from(list.querySelectorAll(".note-card"));
  const years = Array.from(list.querySelectorAll("[data-news-year]"));
  const filterBar = document.querySelector(".news-tag-filter");
  const filterButtons = filterBar ? Array.from(filterBar.querySelectorAll("[data-filter]")) : [];
  const entryTags = list.querySelectorAll(".note-tag[data-filter-tag]");
  const filterStatus = document.querySelector(".news-filter-status");
  const pageSize = Number.parseInt(list.dataset.pageSize || "10", 10);
  const validTags = new Set(filterButtons.map((button) => button.dataset.filter));

  const cardTags = (card) => (card.dataset.tags || "").trim().split(/\s+/).filter(Boolean);

  const labelForTag = (tag) => {
    const button = filterButtons.find((item) => item.dataset.filter === tag);
    return button?.querySelector("span")?.textContent?.trim() || tag;
  };

  const showFilters = () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    (filterBar || list).scrollIntoView({ behavior, block: "start" });
  };

  filterButtons.forEach((button) => {
    const tag = button.dataset.filter;
    const countNode = button.querySelector(".news-filter-count");
    if (!countNode) {
      return;
    }

    const count =
      tag === "all"
        ? cards.length
        : cards.filter((card) => cardTags(card).includes(tag)).length;
    countNode.textContent = count.toString();
  });

  const params = new URLSearchParams(window.location.search);
  const requestedTag = params.get("tag") || "all";
  let currentTag = validTags.has(requestedTag) ? requestedTag : "all";
  const requestedPage = Number.parseInt(params.get("page") || "1", 10);
  let currentPage = Math.max(requestedPage || 1, 1);

  const syncUrl = () => {
    const nextParams = new URLSearchParams(window.location.search);

    if (currentTag === "all") {
      nextParams.delete("tag");
    } else {
      nextParams.set("tag", currentTag);
    }

    if (currentPage <= 1) {
      nextParams.delete("page");
    } else {
      nextParams.set("page", currentPage.toString());
    }

    const nextQuery = nextParams.toString();
    const nextUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ""}${window.location.hash}`;
    window.history.replaceState({}, "", nextUrl);
  };

  const render = (options = {}) => {
    const matchingCards =
      currentTag === "all"
        ? cards
        : cards.filter((card) => cardTags(card).includes(currentTag));

    const effectivePageSize = Number.isFinite(pageSize) && pageSize >= 1 ? pageSize : cards.length || 10;
    const totalPages = Math.max(1, Math.ceil(matchingCards.length / effectivePageSize));
    currentPage = Math.min(Math.max(currentPage, 1), totalPages);

    filterButtons.forEach((button) => {
      button.setAttribute("aria-pressed", (button.dataset.filter === currentTag).toString());
    });
    entryTags.forEach((button) => {
      button.setAttribute("aria-pressed", (button.dataset.filterTag === currentTag).toString());
    });

    if (filterStatus) {
      const unit = matchingCards.length === 1 ? "post" : "posts";
      filterStatus.textContent =
        currentTag === "all"
          ? `${matchingCards.length} ${unit}`
          : `${matchingCards.length} ${unit} · ${labelForTag(currentTag)}`;
    }

    const startIndex = (currentPage - 1) * effectivePageSize;
    const visibleCards = new Set(matchingCards.slice(startIndex, startIndex + effectivePageSize));

    let staggerIndex = 0;
    cards.forEach((card) => {
      const isVisible = visibleCards.has(card);
      card.hidden = !isVisible;
      card.classList.remove("is-filter-enter");
      card.style.animationDelay = "";

      if (isVisible && options.animate) {
        void card.offsetWidth;
        card.style.animationDelay = `${Math.min(staggerIndex, 8) * 28}ms`;
        card.classList.add("is-filter-enter");
        staggerIndex += 1;
      }
    });

    years.forEach((year) => {
      const matching = matchingCards.filter((card) => year.contains(card));
      const shown = matching.filter((card) => visibleCards.has(card)).length;
      year.hidden = !shown;
      const countLabel = year.querySelector(".note-year-divider small");
      if (countLabel) {
        const count = shown < matching.length ? `${shown} of ${matching.length}` : shown;
        countLabel.textContent = `${count} ${matching.length === 1 ? "update" : "updates"}`;
      }
    });

    pagination.innerHTML = "";

    if (matchingCards.length <= effectivePageSize) {
      pagination.hidden = true;
      return;
    }

    const makeButton = (label, page, buttonOptions = {}) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.className = buttonOptions.edge ? "news-pagination-edge" : "news-pagination-page";
      button.disabled = Boolean(buttonOptions.disabled);

      if (buttonOptions.current) {
        button.setAttribute("aria-current", "page");
      }

      if (buttonOptions.label) {
        button.setAttribute("aria-label", buttonOptions.label);
      }

      button.addEventListener("click", () => {
        currentPage = page;
        render({ animate: true });
        syncUrl();
        showFilters();
      });

      return button;
    };

    const makeEllipsis = () => {
      const ellipsis = document.createElement("span");
      ellipsis.className = "news-pagination-ellipsis";
      ellipsis.textContent = "...";
      ellipsis.setAttribute("aria-hidden", "true");
      return ellipsis;
    };

    const visiblePages = [];

    if (totalPages <= 7) {
      for (let page = 1; page <= totalPages; page += 1) {
        visiblePages.push(page);
      }
    } else {
      visiblePages.push(1);

      if (currentPage > 3) {
        visiblePages.push("ellipsis-start");
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let page = start; page <= end; page += 1) {
        visiblePages.push(page);
      }

      if (currentPage < totalPages - 2) {
        visiblePages.push("ellipsis-end");
      }

      visiblePages.push(totalPages);
    }

    pagination.append(
      makeButton("Prev", currentPage - 1, {
        disabled: currentPage === 1,
        edge: true,
        label: "Previous page"
      })
    );

    visiblePages.forEach((page) => {
      if (typeof page === "string") {
        pagination.append(makeEllipsis());
        return;
      }

      pagination.append(
        makeButton(page.toString(), page, {
          current: page === currentPage,
          label: page === currentPage ? `Page ${page}, current page` : `Go to page ${page}`
        })
      );
    });

    pagination.append(
      makeButton("Next", currentPage + 1, {
        disabled: currentPage === totalPages,
        edge: true,
        label: "Next page"
      })
    );

    pagination.hidden = false;
  };

  const selectTag = (nextTag, scrollToFilter = false) => {
    const resolvedTag = nextTag !== "all" && currentTag === nextTag ? "all" : nextTag;
    if (!validTags.has(resolvedTag)) {
      return;
    }

    currentTag = resolvedTag;
    currentPage = 1;
    render({ animate: true });
    syncUrl();

    if (scrollToFilter && filterBar) {
      filterBar.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
      if (filterBar.getBoundingClientRect().top < 72) showFilters();
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectTag(button.dataset.filter || "all");
    });
  });

  entryTags.forEach((button) => {
    button.addEventListener("click", () => selectTag(button.dataset.filterTag || "all", true));
  });

  render();
}

function setupSelectableNewsCards() {
  document.querySelectorAll(".note-card > a").forEach((link) => {
    link.addEventListener("click", (event) => {
      const selection = window.getSelection();

      if (!selection || selection.isCollapsed || !selection.toString().trim()) {
        return;
      }

      for (let index = 0; index < selection.rangeCount; index += 1) {
        if (selection.getRangeAt(index).intersectsNode(link)) {
          event.preventDefault();
          return;
        }
      }
    });
  });
}

function setupPaperBibtexCopy() {
  const buttons = document.querySelectorAll("[data-copy-bibtex]");
  const bibNode = document.getElementById("paper-bibtex");
  if (!buttons.length || !bibNode) return;

  const textToCopy = bibNode.textContent.trim();

  const flashCopied = (btn) => {
    const label = btn.querySelector("span");
    const icon = btn.querySelector("i");
    const origText = label ? label.textContent : "";
    const origIcon = icon ? icon.className : "";
    btn.classList.add("is-copied");
    if (label) label.textContent = "Copied";
    if (icon) icon.className = "fa-solid fa-check";
    setTimeout(() => {
      btn.classList.remove("is-copied");
      if (label) label.textContent = origText;
      if (icon) icon.className = origIcon;
    }, 1800);
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(textToCopy);
        } else {
          const area = document.createElement("textarea");
          area.value = textToCopy;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          area.remove();
        }
        flashCopied(btn);
      } catch {
        // Ignore clipboard errors in restricted environments.
      }
    });
  });
}

function setupPaperTocSpy() {
  const nav = document.querySelector("[data-paper-toc], .note-showcase-page .note-toc");
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const targets = links
    .map((link) => ({
      link,
      section: document.getElementById(link.getAttribute("href").slice(1))
    }))
    .filter((item) => item.section);

  if (!targets.length) return;

  const setActive = (id) => {
    targets.forEach(({ link, section }) => {
      link.classList.toggle("is-active", section.id === id);
    });
  };

  setActive(targets[0].section.id);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0 }
    );
    targets.forEach(({ section }) => observer.observe(section));
  }
}

function ensurePaperFigureViewerDialog() {
  let dialog = document.getElementById("paper-figure-viewer");
  if (dialog) return dialog;

  dialog = document.createElement("dialog");
  dialog.className = "paper-figure-viewer";
  dialog.id = "paper-figure-viewer";
  dialog.setAttribute("aria-labelledby", "pfv-label");
  dialog.innerHTML = `
    <div class="pfv-shell">
      <div class="pfv-bar">
        <div class="pfv-bar-left">
          <span class="pfv-badge" id="pfv-label">Photo 01</span>
          <span class="pfv-counter" id="pfv-counter">1 / 1</span>
        </div>
        <div class="pfv-bar-actions">
          <button class="pfv-btn" type="button" id="pfv-zoom" aria-pressed="false" title="Toggle 100% zoom">
            <i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i>
            <span>Zoom</span>
          </button>
          <a class="pfv-btn" id="pfv-open-raw" href="#" target="_blank" rel="noreferrer" title="Open original image">
            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            <span>Original</span>
          </a>
          <button class="pfv-btn is-icon" type="button" id="pfv-prev" aria-label="Previous image">
            <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
          </button>
          <button class="pfv-btn is-icon" type="button" id="pfv-next" aria-label="Next image">
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
          </button>
          <button class="pfv-btn is-icon is-close" type="button" id="pfv-close" aria-label="Close image viewer">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <div class="pfv-stage" id="pfv-stage">
        <button class="pfv-side-nav is-prev" type="button" id="pfv-side-prev" aria-label="Previous image">
          <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
        </button>
        <img id="pfv-image" src="" alt="" />
        <button class="pfv-side-nav is-next" type="button" id="pfv-side-next" aria-label="Next image">
          <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
      </div>
      <div class="pfv-caption" id="pfv-caption"></div>
    </div>
  `;
  document.body.appendChild(dialog);
  return dialog;
}

let studioViewerController = null;

function getStudioFigureViewer() {
  if (studioViewerController) return studioViewerController;

  const dialog = ensurePaperFigureViewerDialog();
  const img = document.getElementById("pfv-image");
  const stage = document.getElementById("pfv-stage");
  const labelNode = document.getElementById("pfv-label");
  const counterNode = document.getElementById("pfv-counter");
  const captionNode = document.getElementById("pfv-caption");
  const zoomBtn = document.getElementById("pfv-zoom");
  const openRaw = document.getElementById("pfv-open-raw");
  const prevBtn = document.getElementById("pfv-prev");
  const nextBtn = document.getElementById("pfv-next");
  const sidePrev = document.getElementById("pfv-side-prev");
  const sideNext = document.getElementById("pfv-side-next");
  const closeBtn = document.getElementById("pfv-close");

  let activeItems = [];
  let activeIndex = 0;
  let zoomed = false;

  const setZoom = (state) => {
    zoomed = Boolean(state);
    stage?.classList.toggle("is-zoomed", zoomed);
    if (zoomBtn) {
      zoomBtn.setAttribute("aria-pressed", zoomed ? "true" : "false");
      const icon = zoomBtn.querySelector("i");
      const text = zoomBtn.querySelector("span");
      if (icon) icon.className = zoomed ? "fa-solid fa-magnifying-glass-minus" : "fa-solid fa-magnifying-glass-plus";
      if (text) text.textContent = zoomed ? "Fit" : "Zoom";
    }
    if (stage && !zoomed) {
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }
  };

  const renderSlide = (idx) => {
    if (!activeItems.length) return;
    activeIndex = Math.max(0, Math.min(activeItems.length - 1, idx));
    const item = activeItems[activeIndex];
    const src = item.src();
    const alt = item.alt || "";

    dialog.classList.toggle("is-group-photo", Boolean(item.isGroupPhoto));
    setZoom(false);
    if (img) {
      img.src = src;
      img.alt = alt;
    }
    if (openRaw) openRaw.href = src;
    if (labelNode) labelNode.textContent = item.label || `Photo ${activeIndex + 1}`;
    if (counterNode) counterNode.textContent = `${activeIndex + 1} / ${activeItems.length}`;
    if (captionNode) {
      if (item.captionHtml) {
        captionNode.innerHTML = item.captionHtml;
        captionNode.hidden = false;
      } else {
        captionNode.innerHTML = alt ? `<span>${alt}</span>` : "";
        captionNode.hidden = !alt;
      }
      captionNode.scrollTop = 0;
    }

    const atStart = activeIndex === 0;
    const atEnd = activeIndex === activeItems.length - 1;
    [prevBtn, sidePrev].forEach((b) => { if (b) b.disabled = atStart; });
    [nextBtn, sideNext].forEach((b) => { if (b) b.disabled = atEnd; });
  };

  const open = (items, idx = 0) => {
    if (!items || !items.length) return;
    activeItems = items;
    renderSlide(idx);
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  };

  const closeViewer = () => {
    setZoom(false);
    if (dialog.open && typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  };

  [prevBtn, sidePrev].forEach((b) => b?.addEventListener("click", () => renderSlide(activeIndex - 1)));
  [nextBtn, sideNext].forEach((b) => b?.addEventListener("click", () => renderSlide(activeIndex + 1)));
  zoomBtn?.addEventListener("click", () => setZoom(!zoomed));
  img?.addEventListener("click", () => setZoom(!zoomed));
  closeBtn?.addEventListener("click", closeViewer);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeViewer();
    }
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && activeIndex > 0) {
      event.preventDefault();
      renderSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight" && activeIndex < activeItems.length - 1) {
      event.preventDefault();
      renderSlide(activeIndex + 1);
    }
  });

  studioViewerController = { open, close: closeViewer };
  return studioViewerController;
}

function openStudioFigureViewer(items, startIndex = 0) {
  getStudioFigureViewer().open(items, startIndex);
}

function setupPaperFigureViewer() {
  let items = Array.from(document.querySelectorAll("[data-fig-src]")).map((el, idx) => {
    const figcap = el.querySelector("figcaption");
    return {
      el,
      src: () => sitePath(el.dataset.figSrc || ""),
      alt: el.dataset.figAlt || "",
      label: el.dataset.figLabel || `Figure ${idx + 1}`,
      captionHtml: figcap && !figcap.classList.contains("paper-hero-visual-bar") ? figcap.innerHTML : ""
    };
  });

  if (!items.length && document.querySelector(".note-article")) {
    const noteFigures = Array.from(
      document.querySelectorAll(".note-article .note-article-cover, .note-article .note-photo-card, .note-article .tutorial-figure")
    ).filter((fig) => {
      const image = fig.querySelector("img");
      return image && !image.closest("a");
    });

    let photoCounter = 0;
    items = noteFigures.map((fig) => {
      const image = fig.querySelector("img");
      const figcap = fig.querySelector("figcaption");
      const isCover = fig.classList.contains("note-article-cover");
      const label = isCover ? "Cover" : `Photo ${String((photoCounter += 1)).padStart(2, "0")}`;
      if (!fig.hasAttribute("tabindex")) {
        fig.setAttribute("tabindex", "0");
        fig.setAttribute("role", "button");
      }
      return {
        el: fig,
        src: () => image.currentSrc || image.getAttribute("src") || "",
        alt: image.getAttribute("alt") || "",
        label,
        captionHtml: figcap ? figcap.innerHTML : ""
      };
    });
  }

  if (!items.length) return;

  items.forEach(({ el }, idx) => {
    el.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      openStudioFigureViewer(items, idx);
    });
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openStudioFigureViewer(items, idx);
      }
    });
  });
}

function setupJustifiedPhotoGrids() {
  const grids = document.querySelectorAll(".note-showcase-page .conference-photo-grid, .note-showcase-page .note-photo-grid");
  if (!grids.length) return;

  const fallbackRatio = (card) => {
    const frame = card.querySelector(".conference-photo-frame");
    if (frame?.classList.contains("conference-photo-frame-portrait") || card.classList.contains("note-photo-card-portrait")) {
      return 0.75;
    }
    if (frame?.classList.contains("conference-photo-frame-wide")) {
      return 16 / 9;
    }
    return 4 / 3;
  };

  const applyRatio = (card, img) => {
    let ratio = fallbackRatio(card);
    if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
      ratio = Math.max(0.55, Math.min(2.2, img.naturalWidth / img.naturalHeight));
    }
    const rStr = ratio.toFixed(4);
    card.style.flex = `${rStr} 1 0%`;
    const frame = card.querySelector(".conference-photo-frame");
    if (frame) {
      frame.style.aspectRatio = rStr;
    } else if (img) {
      img.style.aspectRatio = rStr;
    }
  };

  grids.forEach((grid) => {
    if (grid.classList.contains("note-photo-grid-large") || grid.classList.contains("note-photo-grid-narrow")) {
      return;
    }

    const cards = Array.from(grid.children).filter((el) => el.classList.contains("note-photo-card"));
    if (cards.length < 2) return;

    const maxCols = grid.classList.contains("conference-photo-grid-three") ? 3 : 2;
    const rows = [];
    let currentRow = [];

    cards.forEach((card) => {
      const isWide = card.classList.contains("conference-photo-wide") || card.classList.contains("note-photo-card-wide");
      if (isWide) {
        if (currentRow.length) {
          rows.push(currentRow);
          currentRow = [];
        }
        rows.push([card]);
      } else {
        currentRow.push(card);
        if (currentRow.length >= maxCols) {
          rows.push(currentRow);
          currentRow = [];
        }
      }
    });
    if (currentRow.length) {
      rows.push(currentRow);
    }

    rows.forEach((rowCards) => {
      if (rowCards.length < 2) return;

      const wrapper = document.createElement("div");
      wrapper.className = "note-justified-row";
      grid.insertBefore(wrapper, rowCards[0]);

      rowCards.forEach((card) => {
        wrapper.appendChild(card);
        const img = card.querySelector("img");
        applyRatio(card, img);
        if (img && !(img.complete && img.naturalWidth > 0)) {
          img.addEventListener("load", () => applyRatio(card, img), { once: true });
        }
      });
    });
  });
}

const newsTimelinePosts = [
  {
    path: "news/posts/20261225-papers-2026/",
    date: "25 Dec 2026",
    category: "Publication News · Journal Articles",
    title: "Journal Publications in 2026",
    thumb: "news/posts/20261225-papers-2026/2026-ijgis-soh-00.jpg"
  },
  {
    path: "tools/journal-metrics/",
    date: "21 Nov 2026",
    category: "Research Tool · Journal Metrics",
    title: "地理、遥感、环境与农林科学期刊指标检索",
    thumb: "news/posts/20261121-journal-metrics/00_Journal_metrics.png",
    thumbPos: "right center",
    lang: "zh-Hans"
  },
  {
    path: "news/posts/20260820-singregkrig-tutorial/",
    date: "20 Aug 2026",
    category: "Tutorial · R Package",
    title: "SingRegKrig: A Complete R Tutorial for Singularity Regression Kriging",
    thumb: "news/posts/20260820-singregkrig-tutorial/00-cover-singregkrig.png",
    contain: true
  },
  {
    path: "details/papers/2026-grs-kai-srk/",
    date: "24 Jul 2026",
    category: "Publication · GIScience & Remote Sensing",
    title: "A singularity regression kriging for spatial prediction",
    thumb: "image/paper/2026-grs-srk/2026-grs-srk-s.jpg",
    contain: true
  },
  {
    path: "news/posts/20260722-cpgis2026/",
    date: "22 Jul 2026",
    category: "Conference Report · Oral Presentation",
    title: "Attending Geoinformatics 2026 and the CPGIS 2026 Annual Conference in Singapore",
    thumb: "news/posts/20260722-cpgis2026/00-conference-cover.jpg"
  },
  {
    path: "news/posts/20260717-summerschool-inner_mongolia/",
    date: "17 Jul 2026",
    category: "Academic Exchange · Invited Participant",
    title: "Attending the AI-Empowered Crop Modelling Forum and Vegetation Dynamics Summer School",
    thumb: "news/posts/20260717-summerschool-inner_mongolia/00-summer-school-cover.jpg"
  },
  {
    path: "details/papers/2026-ijgis-kai-soh/",
    date: "10 Jun 2026",
    category: "Publication · IJGIS",
    title: "Spatial outliers as a pattern determinant for explaining heterogeneity",
    thumb: "image/paper/2026-ijgis-soh/2026-ijgis-soh-s.jpg",
    contain: true
  },
  {
    path: "news/posts/20251125-two-top-journal-papers-2025/",
    date: "25 Nov 2025",
    category: "Publication News · Journal Articles",
    title: "Journal Publications in 2025",
    thumb: "news/posts/20251125-two-top-journal-papers-2025/2025-two-papers_00.jpg"
  },
  {
    path: "details/papers/2026-ijgis-kai-sdo/",
    date: "24 Nov 2025",
    category: "Publication · IJGIS",
    title: "Second-dimension outliers for spatial prediction",
    thumb: "image/paper/2025-ijgis-sdo/2025-ijgis-sdo-s.jpg",
    contain: true
  },
  {
    path: "news/posts/20250925-professor-qiang-yu-phd-supervisor/",
    date: "25 Sep 2025",
    category: "Academic Mentorship · PhD Supervisor in China",
    title: "My PhD Supervisor in China: Professor Qiang Yu",
    thumb: "news/posts/20250925-professor-qiang-yu-phd-supervisor/qiangyu_00.jpg"
  },
  {
    path: "news/posts/20250809-ipc2025-perth/",
    date: "09 Aug 2025",
    category: "Conference Service · Oral Report",
    title: "Organising IPC2025 and Presenting an Oral Report in Perth",
    thumb: "news/posts/20250809-ipc2025-perth/2025_IPC2025_committee_00.jpg"
  },
  {
    path: "details/papers/2025-grs-kai-gozh-wheat/",
    date: "14 Jul 2025",
    category: "Publication · GIScience & Remote Sensing",
    title: "Identifying climate and environmental determinants of spatial disparities in wheat production using a geospatial machine learning model",
    thumb: "image/paper/2025-grs-gozh/2025-grs-gozh-wheat-s.jpg",
    contain: true
  },
  {
    path: "news/posts/20250329-associate-professor-yongze-song/",
    date: "29 Mar 2025",
    category: "Academic Mentorship · PhD Supervisor in Australia",
    title: "My PhD Supervisor in Australia: Associate Professor Yongze Song",
    thumb: "news/posts/20250329-associate-professor-yongze-song/with_yongze_00.jpg"
  },
  {
    path: "news/posts/20241201-eastern-australia-travel-notes/",
    date: "01 Dec 2024",
    category: "Travel Notes · Eastern Australia",
    title: "Travel Fragments from Eastern Australia",
    thumb: "news/posts/20241201-eastern-australia-travel-notes/Sydney_00.jpg"
  },
  {
    path: "news/posts/20241025-isprs-tc-iv-2024-perth/",
    date: "25 Oct 2024",
    category: "Conference Service · ISPRS TC IV",
    title: "Serving at ISPRS TC IV 2024 in Perth and Meeting Geospatial Scholars",
    thumb: "news/posts/20241025-isprs-tc-iv-2024-perth/2024_isprs_perth_00.jpg"
  },
  {
    path: "news/posts/20240712-ipc2024-perth/",
    date: "12 Jul 2024",
    category: "Conference Service · IPC2024",
    title: "IPC2024 at Curtin University",
    thumb: "news/posts/20240712-ipc2024-perth/ipc-2024_00.jpg"
  },
  {
    path: "news/posts/20240430-western-australia-life-notes/",
    date: "30 Apr 2024",
    category: "Study Life · Western Australia",
    title: "Study and Daily Life Fragments from Western Australia",
    thumb: "news/posts/20240430-western-australia-life-notes/perth_00.jpg"
  },
  {
    path: "news/posts/20230910-cityplus-perth/",
    date: "10 Sep 2023",
    category: "Conference Report · City+@Perth",
    title: "City+@Perth 2023: Geospatial Big Data and AI for Cities",
    thumb: "news/posts/20230910-cityplus-perth/cityplus-2023_00.png"
  },
  {
    path: "news/posts/20230325-curtin-visiting-scholar/",
    date: "25 Mar 2023",
    category: "Academic Visit · Curtin University",
    title: "Academic Visit to Curtin University under Associate Professor Yongze Song",
    thumb: "news/posts/20230325-curtin-visiting-scholar/mine_curtin_00.jpg"
  }
];

function setupNewsPostPager() {
  const host =
    document.querySelector("article.note-article") ||
    document.querySelector("article.paper-detail");
  if (!host || host.querySelector(".post-pager")) return;

  const normalize = (p) =>
    String(p || "")
      .replace(/^\/+/, "")
      .replace(/index\.html$/i, "")
      .replace(/\/+$/, "");

  const currentPath = normalize(window.location.pathname);
  const currentIndex = newsTimelinePosts.findIndex((item) => {
    const target = normalize(item.path);
    return currentPath === target || currentPath.endsWith(`/${target}`);
  });

  if (currentIndex === -1) return;

  const prevItem = currentIndex > 0 ? newsTimelinePosts[currentIndex - 1] : null;
  const nextItem = currentIndex < newsTimelinePosts.length - 1 ? newsTimelinePosts[currentIndex + 1] : null;
  const total = newsTimelinePosts.length;
  const progressPct = (((currentIndex + 1) / total) * 100).toFixed(1);
  const zh = isChinesePage();

  const escapeHtml = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const renderPanel = (item, direction) => {
    const isPrev = direction === "prev";

    if (!item) {
      const dirLabel = isPrev
        ? (zh ? "已是最新" : "Latest")
        : (zh ? "最早一篇" : "Archive");
      const titleText = zh ? "浏览全部动态与文章归档" : "Explore the complete news archive";
      const subText = zh
        ? "2023 – 2026 · 按发布日期倒序排列"
        : "2023 – 2026 · Chronological timeline";
      const plate = `
        <div class="post-pager-plate" aria-hidden="true">
          <strong>${total}</strong>
          <span>${zh ? "全部动态" : "POSTS"}</span>
        </div>
      `;
      const copy = `
        <div class="post-pager-copy">
          <div class="post-pager-eyebrow">
            <span class="post-pager-dir"><span>${dirLabel}</span></span>
            <span class="post-pager-sep" aria-hidden="true">&middot;</span>
            <span class="post-pager-date">Index</span>
          </div>
          <p class="post-pager-title">${escapeHtml(titleText)}</p>
          <span class="post-pager-cat">${escapeHtml(subText)}</span>
        </div>
      `;
      return `
        <a class="post-pager-panel ${isPrev ? "is-prev" : "is-next"} is-archive" href="${sitePath("news/")}">
          ${isPrev ? plate + copy : copy + plate}
        </a>
      `;
    }

    const dirText = isPrev ? (zh ? "上一条" : "Newer") : (zh ? "下一条" : "Older");
    const arrow = isPrev
      ? '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
    const langAttr = item.lang ? ` lang="${item.lang}"` : "";
    const posStyle = item.thumbPos ? ` style="object-position: ${item.thumbPos}"` : "";
    const thumb = `
      <figure class="post-pager-thumb${item.contain ? " is-contain" : ""}">
        <img src="${sitePath(item.thumb)}" alt="" loading="lazy"${posStyle} />
      </figure>
    `;
    const eyebrow = isPrev
      ? `
        <span class="post-pager-dir">${arrow}<span>${dirText}</span></span>
        <span class="post-pager-sep" aria-hidden="true">&middot;</span>
        <span class="post-pager-date">${escapeHtml(item.date)}</span>
      `
      : `
        <span class="post-pager-date">${escapeHtml(item.date)}</span>
        <span class="post-pager-sep" aria-hidden="true">&middot;</span>
        <span class="post-pager-dir"><span>${dirText}</span>${arrow}</span>
      `;
    const copy = `
      <div class="post-pager-copy">
        <div class="post-pager-eyebrow">${eyebrow}</div>
        <p class="post-pager-title"${langAttr}>${escapeHtml(item.title)}</p>
        <span class="post-pager-cat">${escapeHtml(item.category)}</span>
      </div>
    `;

    return `
      <a class="post-pager-panel ${isPrev ? "is-prev" : "is-next"}" href="${sitePath(item.path)}">
        ${isPrev ? thumb + copy : copy + thumb}
      </a>
    `;
  };

  const nav = document.createElement("nav");
  nav.className = "post-pager";
  nav.setAttribute("aria-label", zh ? "文章上下篇导航" : "Previous and next post navigation");
  nav.innerHTML = `
    <div class="post-pager-head">
      <div class="post-pager-heading">
        <p class="post-pager-kicker">${zh ? "继续阅读" : "Continue Reading"}</p>
        <span class="post-pager-track" aria-hidden="true"><span class="post-pager-fill" style="width: ${progressPct}%"></span></span>
        <span class="post-pager-pos">${String(currentIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span>
      </div>
      <a class="post-pager-all" href="${sitePath("news/")}">
        <span>${zh ? `全部 ${total} 篇` : `All ${total} posts`}</span>
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>
    </div>
    <div class="post-pager-folio">
      ${renderPanel(prevItem, "prev")}
      <div class="post-pager-divider" aria-hidden="true"></div>
      ${renderPanel(nextItem, "next")}
    </div>
  `;

  host.appendChild(nav);
}

normalizeReversedOrderedLists();
setCurrentYear();
setupThemeToggle();
setupNavigation();
setupDetailDialog();
setupGalleryLightbox();
setupPaperAssetSizing();
setupNewsPagination();
setupSelectableNewsCards();
setupPaperBibtexCopy();
setupPaperTocSpy();
setupPaperFigureViewer();
setupJustifiedPhotoGrids();
setupNewsPostPager();
