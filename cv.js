const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, AlignmentType, BorderStyle, WidthType, ShadingType,
  VerticalAlign, PageNumber, LevelFormat, TabStopType, TabStopPosition,
  ExternalHyperlink
} = require('docx');
const fs = require('fs');

// ── Palette ─────────────────────────────────────────────────────────────────
const NAVY   = "1A2E4A";
const BRAND  = "2E5FA3";
const ACCENT = "F2A500";
const LIGHT  = "EAF0FA";
const WHITE  = "FFFFFF";
const DARK   = "1A1A1A";
const MUTED  = "4A5568";
const GREEN  = "16A34A";
const RULE   = "CBD5E0";
const LGREY  = "F7F9FC";

// ── Core helpers ─────────────────────────────────────────────────────────────
const bdr  = (c=RULE) => ({ style:BorderStyle.SINGLE, size:1, color:c });
const allB = (c=RULE) => ({ top:bdr(c), bottom:bdr(c), left:bdr(c), right:bdr(c) });
const noB  = ()       => ({ style:BorderStyle.NONE, size:0, color:WHITE });
const noBs = ()       => ({ top:noB(), bottom:noB(), left:noB(), right:noB() });
const sp   = (n=70)   => new Paragraph({ spacing:{before:0,after:n}, children:[new TextRun({text:"",size:20})] });

// Section heading — all caps + amber rule
function SH(text) {
  return new Paragraph({
    spacing:{ before:220, after:55 },
    border:{ bottom:{ style:BorderStyle.SINGLE, size:8, color:ACCENT, space:3 } },
    children:[new TextRun({ text:text.toUpperCase(), font:"Calibri", size:21,
               bold:true, color:NAVY, characterSpacing:60 })]
  });
}

// Body paragraph
function B(text, opts={}) {
  return new Paragraph({
    spacing:{ before:55, after:55, line:264 },
    children:[new TextRun({ text, font:"Calibri", size:20, color:DARK, ...opts })]
  });
}

// Bullet point
function BU(runs_arr) {
  return new Paragraph({
    numbering:{ reference:"cv", level:0 },
    spacing:{ before:45, after:45 },
    children: runs_arr
  });
}

// Bold + normal inline text helper
const R  = (t, opts={}) => new TextRun({ text:t, font:"Calibri", size:20, color:DARK, ...opts });
const RB = (t, opts={}) => new TextRun({ text:t, font:"Calibri", size:20, color:DARK, bold:true, ...opts });
const RC = (t, col=BRAND) => new TextRun({ text:t, font:"Calibri", size:20, color:col, bold:true });

// Role header — left title, right dates
function RH(title, org, period, location="Remote") {
  return new Table({
    width:{ size:9360, type:WidthType.DXA },
    columnWidths:[6000,3360],
    borders:{ top:noB(),bottom:noB(),left:noB(),right:noB(),insideH:noB(),insideV:noB() },
    rows:[new TableRow({ children:[
      new TableCell({ borders:noBs(), children:[new Paragraph({
        spacing:{ before:130, after:15 },
        children:[
          new TextRun({ text:title, font:"Calibri", size:21, bold:true, color:NAVY }),
          new TextRun({ text:"   "+org, font:"Calibri", size:20, color:BRAND }),
        ]
      })]}),
      new TableCell({ borders:noBs(), children:[new Paragraph({
        alignment:AlignmentType.RIGHT,
        spacing:{ before:130, after:15 },
        children:[
          new TextRun({ text:period, font:"Calibri", size:19, color:MUTED, italics:true }),
          new TextRun({ text:"  ·  "+location, font:"Calibri", size:19, color:MUTED }),
        ]
      })]})
    ]})]
  });
}

// Skill table
function SKT(rows_data) {
  return new Table({
    width:{ size:9360, type:WidthType.DXA },
    columnWidths:[1700,7660],
    rows: rows_data.map((row, ri) => new TableRow({ children:[
      new TableCell({
        width:{ size:1700, type:WidthType.DXA },
        borders: allB(LIGHT),
        shading:{ fill:LIGHT, type:ShadingType.CLEAR },
        margins:{ top:55, bottom:55, left:110, right:110 },
        children:[new Paragraph({ children:[R(row[0], { bold:true, color:BRAND })] })]
      }),
      new TableCell({
        width:{ size:7660, type:WidthType.DXA },
        borders: allB(RULE),
        shading:{ fill: ri%2===0 ? WHITE : LGREY, type:ShadingType.CLEAR },
        margins:{ top:55, bottom:55, left:110, right:110 },
        children:[new Paragraph({ children:[R(row[1])] })]
      }),
    ]}))
  });
}

// ═══════════════════════════════════════════════════════════════════════════
// HEADER BANNER
// ═══════════════════════════════════════════════════════════════════════════
const HEADER = [
  new Paragraph({
    alignment:AlignmentType.CENTER,
    spacing:{ before:240, after:40 },
    shading:{ fill:NAVY, type:ShadingType.CLEAR },
    children:[new TextRun({ text:"AUGUSTINE CUDJOE", font:"Calibri",
               size:56, bold:true, color:WHITE })]
  }),
  new Paragraph({
    alignment:AlignmentType.CENTER,
    spacing:{ before:0, after:70 },
    shading:{ fill:NAVY, type:ShadingType.CLEAR },
    children:[new TextRun({ text:"Junior Data Analyst  ·  Business Intelligence  ·  Machine Learning",
               font:"Calibri", size:22, color:"BFD4F5", italics:true })]
  }),
  new Paragraph({
    alignment:AlignmentType.CENTER,
    spacing:{ before:0, after:10 },
    shading:{ fill:NAVY, type:ShadingType.CLEAR },
    border:{ bottom:{ style:BorderStyle.SINGLE, size:8, color:ACCENT } },
    children:[
      new TextRun({ text:"augustine.cudjoe@email.com", font:"Calibri", size:19, color:WHITE }),
      new TextRun({ text:"  |  ", font:"Calibri", size:19, color:"7A9CC8" }),
      new TextRun({ text:"linkedin.com/in/augustine-cudjoe", font:"Calibri", size:19, color:WHITE }),
      new TextRun({ text:"  |  ", font:"Calibri", size:19, color:"7A9CC8" }),
      new TextRun({ text:"github.com/Augustine-cudjoe", font:"Calibri", size:19, color:WHITE }),
      new TextRun({ text:"  |  ", font:"Calibri", size:19, color:"7A9CC8" }),
      new TextRun({ text:"Open to Remote Roles Worldwide", font:"Calibri", size:19, color:WHITE }),
    ]
  }),
];

// ═══════════════════════════════════════════════════════════════════════════
// PROFESSIONAL SUMMARY
// ═══════════════════════════════════════════════════════════════════════════
const SUMMARY = [
  SH("Professional Summary"),
  B("Career-changer and data analyst with a portfolio of four end-to-end analytics projects spanning retail BI, e-commerce behaviour, SaaS acquisition, and machine learning churn prediction. Proficient across the full analytics pipeline: SQL auditing, Python data engineering, Power BI dashboard development, and machine learning model deployment. Hands-on experience with SMOTE, GridSearchCV, Logistic Regression, SVM, Random Forest, and XGBoost on real imbalanced datasets. Delivers clear executive-level reporting for non-technical stakeholders. Seeking a Junior Data Analyst role to drive business decisions through data."),
];

// ═══════════════════════════════════════════════════════════════════════════
// CORE SKILLS
// ═══════════════════════════════════════════════════════════════════════════
const SKILLS = [
  SH("Core Technical Skills"),
  SKT([
    ["Languages",   "Python (pandas, numpy, matplotlib, seaborn, scikit-learn)  ·  SQL (MySQL, PostgreSQL, SQLite)"],
    ["BI & Viz",    "Power BI Desktop  ·  DAX measures  ·  Power Query  ·  Star Schema  ·  Data Modelling"],
    ["ML Methods",  "Logistic Regression  ·  Random Forest  ·  SVM  ·  XGBoost  ·  SMOTE  ·  GridSearchCV  ·  Cross-validation"],
    ["Analytics",   "EDA  ·  Feature Engineering  ·  Correlation Analysis  ·  Segmentation  ·  Time-series Analysis"],
    ["Reporting",   "Jupyter Notebook  ·  Executive Word/PDF Reports  ·  Dashboard Storytelling  ·  KPI Design"],
    ["Tools",       "Git  ·  GitHub  ·  VS Code  ·  MySQL Workbench  ·  Jupyter Lab  ·  Excel  ·  Power Query"],
  ]),
];

// ═══════════════════════════════════════════════════════════════════════════
// PROJECTS
// ═══════════════════════════════════════════════════════════════════════════
const PROJECTS = [
  SH("Analytics Portfolio — End-to-End Projects"),

  // ── Project 1: Churn Prediction ────────────────────────────────────────
  RH("Churn Prediction — StreamWorks Media", "Week 3 · Uptrail", "2025", "Remote"),
  B("Stack: Python · scikit-learn · imbalanced-learn · SMOTE · GridSearchCV · pandas · matplotlib · seaborn"),
  BU([RC("▸ "), R("Built a binary churn classification pipeline on 1,500 subscriber records with a 23% churn rate, handling class imbalance using "),
      RB("SMOTE"), R(", undersampling, and class weighting — compared all three strategies to select the optimal approach.")]),
  BU([RC("▸ "), R("Trained and tuned "), RB("4 models"), R(" — Logistic Regression (GridSearchCV, best params C=1, L2), SVM (RBF kernel, AUC=0.60), Random Forest (AUC=0.54), and XGBoost (accuracy 76.4%) — with full "),
      RB("5-fold stratified cross-validation"), R(" on each.")]),
  BU([RC("▸ "), RB("SVM achieved the highest ROC-AUC of 0.60"), R(" and best balanced precision-recall trade-off (macro avg F1=0.57) — selected as the production model for churn identification.")]),
  BU([RC("▸ "), R("Identified top churn drivers via Random Forest feature importance: "), RB("complaints_raised, average_watch_hours, tenure_days"), R(" and mobile app usage — delivered actionable retention recommendations targeting high-risk segments.")]),
  BU([RC("▸ "), R("Performed "), RB("churn segmentation"), R(" by country, subscription type, and tenure band; built time-series analysis of monthly signup trends vs churn rate; generated 5 publication-quality visualisation figures.")]),
  BU([RC("▸ "), R("Completed stretch tasks: SMOTE pipeline, GridSearchCV hyperparameter optimisation, MinMaxScaler revenue normalisation, underperforming product flagging with multi-condition filters.")]),
  sp(50),

  // ── Project 2: TechHub Retail ─────────────────────────────────────────
  RH("Business Intelligence Dashboard — TechHub Retail", "Week 4 · Uptrail", "2025", "Remote"),
  B("Stack: SQL · Python · pandas · Power BI · DAX · Star Schema · Power Query · Microsoft Word"),
  BU([RC("▸ "), R("Integrated "), RB("3 datasets (12,000 sales transactions, 3,500 customers, 320 products)"), R(" into a star schema data model in Power BI with Many-to-One relationships on customer_id and product_id.")]),
  BU([RC("▸ "), R("Engineered "), RB("12 DAX measures"), R(" — Profit Margin %, Customer Lifetime Value, Revenue MoM Growth %, Revenue YTD — covering all executive KPI requirements for the Q2 review.")]),
  BU([RC("▸ "), R("Built a "), RB("6-visual executive dashboard"), R(" — KPI card row, dual-axis revenue vs profit trend with Power BI forecast, UK filled map, treemap with conditional margin colouring, CLV scatter by loyalty tier, supplier bar chart.")]),
  BU([RC("▸ "), R("Identified "), RB("Smartphones at 60.4% margin"), R(" as the top category and flagged "), RB("3 loss-making suppliers"), R(" (FutureTek -61.4%, ByteWare -49.2%) as an immediate commercial risk requiring contract review.")]),
  BU([RC("▸ "), R("Conducted a SQL data quality audit before ingestion — documented orphaned foreign keys, inconsistent delivery status (8 variants), and orders placed before product launch date (41 rows).")]),
  BU([RC("▸ "), R("Delivered an "), RB("8-section professional Word report"), R(" with 4 strategic recommendations backed by expected revenue impact, targeting £8–12% uplift from high-margin category expansion.")]),
  sp(50),

  // ── Project 3: Green Cart ─────────────────────────────────────────────
  RH("Sales & Customer Behaviour Insights — Green Cart Ltd.", "Week 2 · Uptrail", "2025", "Remote"),
  B("Stack: SQL · Python · pandas · scikit-learn · matplotlib · seaborn · Power BI · DAX · Power Query"),
  BU([RC("▸ "), R("Resolved a critical "), RB("521-row database import failure"), R(" that was understating total revenue by 56% (£154K → £240K) — identified through SQL COUNT(*) vs CSV row count comparison before analysis began.")]),
  BU([RC("▸ "), R("Fixed 1,504 null order_dates (50% data loss) caused by "), RB("dd-mm-YYYY date parsing failure"), R(" — applied dayfirst=True to restore the full dataset for all time-based analysis.")]),
  BU([RC("▸ "), R("Engineered "), RB("6 new features"), R(" (revenue, order_week, price_band, days_to_order, email_domain, is_late) and built 5 groupby summary tables across product, region, loyalty, delivery, and payment dimensions.")]),
  BU([RC("▸ "), R("Proved discounts have a "), RB("-0.02 correlation with quantity sold"), R(" — zero volume uplift, pure margin erosion — and recommended full discount strategy restructure saving estimated 3–5% net margin.")]),
  BU([RC("▸ "), R("Built a "), RB("4-page Power BI dashboard"), R(" with 10+ visuals including weekly revenue trend, delivery delay analysis, loyalty tier revenue breakdown, and category-region stacked bar; all Green Cart branded.")]),
  BU([RC("▸ "), R("Delivered an 11-page executive report with churn segmentation, stretch query extraction, MinMaxScaler normalisation, and "), RB("5 underperforming Storage products"), R(" flagged for immediate commercial review.")]),
  new Paragraph({
    spacing:{ before:45, after:45 },
    children:[
      R("  "),
      new ExternalHyperlink({
        link:"https://github.com/Augustine-cudjoe/customer-signup-analysis",
        children:[new TextRun({ text:"🔗 github.com/Augustine-cudjoe/customer-signup-analysis",
                   font:"Calibri", size:19, color:BRAND, underline:{} })]
      })
    ]
  }),
  sp(50),

  // ── Project 4: RapidScale ─────────────────────────────────────────────
  RH("Customer Sign-Up Behaviour & Data Quality Audit — RapidScale", "Week 1 · Uptrail", "2025", "Remote"),
  B("Stack: SQL · Python · pandas · matplotlib · Power BI"),
  BU([RC("▸ "), R("Conducted a "), RB("10-category SQL data quality audit"), R(" — identified 8 delivery_status variants, 6 loyalty_tier variants, non-numeric quantity values ('three'), orphaned foreign keys, and 41 orders placed before product launch date.")]),
  BU([RC("▸ "), R("Cleaned 3,000 sign-up records across 8 columns — standardised inconsistent casing, mapped invalid values, fixed date parsing (dayfirst=True), deduped on customer_id, and filled 32 missing emails.")]),
  BU([RC("▸ "), R("Built an interactive "), RB("5-KPI Power BI dashboard"), R(" — weekly signup trend, acquisition source bar, plan by age group stacked bar, gender donut, and customer signup vs purchasing activity line chart.")]),
  BU([RC("▸ "), R("Answered 5 business questions — YouTube as top acquisition channel, 43.37% opt-in rate, age vs marketing opt-in correlation — and completed the stretch task joining support_tickets to identify "), RB("70 customers contacting support within 14 days"), R(" of signup.")]),
  new Paragraph({
    spacing:{ before:45, after:45 },
    children:[
      R("  "),
      new ExternalHyperlink({
        link:"https://github.com/Augustine-cudjoe/customer-signup-analysis",
        children:[new TextRun({ text:"🔗 github.com/Augustine-cudjoe/customer-signup-analysis",
                   font:"Calibri", size:19, color:BRAND, underline:{} })]
      })
    ]
  }),
];

// ═══════════════════════════════════════════════════════════════════════════
// EDUCATION & TRAINING
// ═══════════════════════════════════════════════════════════════════════════
const EDUCATION = [
  SH("Education & Training"),
  RH("Data Analytics Programme", "Uptrail", "2025 — Present", "Remote"),
  BU([R("Completed 4 end-to-end production-grade projects covering SQL, Python, machine learning, Power BI, and executive business reporting across retail BI, e-commerce, SaaS, and ML domains.")]),
  BU([R("Skills developed: star schema modelling, DAX, SMOTE, GridSearchCV, Random Forest, SVM, XGBoost, churn prediction, feature engineering, dashboard design, and stakeholder reporting.")]),
  sp(70),
  new Paragraph({
    spacing:{ before:120, after:15 },
    children:[
      new TextRun({ text:"[Your Degree / Qualification]", font:"Calibri", size:21, bold:true, color:NAVY }),
      new TextRun({ text:"   [University / Institution]", font:"Calibri", size:20, color:BRAND }),
    ]
  }),
  B("[Replace with your actual degree, institution, and graduation year]", { color:MUTED, italics:true }),
];

// ═══════════════════════════════════════════════════════════════════════════
// KEY ACHIEVEMENTS — the section that makes this CV stand out
// ═══════════════════════════════════════════════════════════════════════════
const ACHIEVEMENTS = [
  SH("Key Quantified Achievements"),
  new Table({
    width:{ size:9360, type:WidthType.DXA },
    columnWidths:[4680,4680],
    borders:{ top:noB(),bottom:noB(),left:noB(),right:noB(),insideH:noB(),insideV:noB() },
    rows:[
      new TableRow({ children:[
        new TableCell({ borders:noBs(), margins:{ right:200 }, children:[
          BU([RC("▸ "), RB("£86K revenue gap"), R(" identified — resolved 521-row import failure restoring 56% more revenue to TechHub/GreenCart analysis")]),
          BU([RC("▸ "), RB("SVM ROC-AUC 0.60"), R(" — best churn detection model across 4 ML algorithms on imbalanced StreamWorks dataset")]),
          BU([RC("▸ "), RB("12 DAX measures"), R(" built for TechHub retail BI dashboard — Profit Margin %, CLV, MoM Growth, YTD")]),
        ]}),
        new TableCell({ borders:noBs(), margins:{ left:200 }, children:[
          BU([RC("▸ "), RB("-0.02 discount correlation"), R(" proved Green Cart discounts drive zero volume — recommended strategy restructure saving 3–5% margin")]),
          BU([RC("▸ "), RB("70 early support contacts"), R(" identified within 14 days of signup via SQL join on RapidScale support tickets dataset")]),
          BU([RC("▸ "), RB("4 complete project reports"), R(" delivered to executive standard — avg 10 pages with charts, recommendations, and data risk sections")]),
        ]}),
      ]})
    ]
  }),
];

// ═══════════════════════════════════════════════════════════════════════════
// FOOTER CTA
// ═══════════════════════════════════════════════════════════════════════════
const FOOTER_CTA = [
  sp(80),
  new Paragraph({
    alignment:AlignmentType.CENTER,
    spacing:{ before:80, after:50 },
    border:{ top:{ style:BorderStyle.SINGLE, size:4, color:ACCENT, space:5 } },
    children:[new TextRun({ text:"Full project code, notebooks, and dashboards available at:", font:"Calibri", size:19, color:MUTED })]
  }),
  new Paragraph({
    alignment:AlignmentType.CENTER,
    spacing:{ before:0, after:60 },
    children:[
      new ExternalHyperlink({
        link:"https://github.com/Augustine-cudjoe",
        children:[new TextRun({ text:"github.com/Augustine-cudjoe", font:"Calibri", size:20, color:BRAND, bold:true, underline:{} })]
      }),
      new TextRun({ text:"   ·   ", font:"Calibri", size:20, color:MUTED }),
      new ExternalHyperlink({
        link:"https://linkedin.com/in/augustine-cudjoe",
        children:[new TextRun({ text:"linkedin.com/in/augustine-cudjoe", font:"Calibri", size:20, color:BRAND, bold:true, underline:{} })]
      }),
    ]
  }),
];

// ═══════════════════════════════════════════════════════════════════════════
// ASSEMBLE
// ═══════════════════════════════════════════════════════════════════════════
const allChildren = [
  ...HEADER,
  sp(100),
  ...SUMMARY,
  ...SKILLS,
  ...ACHIEVEMENTS,
  ...PROJECTS,
  ...EDUCATION,
  ...FOOTER_CTA,
];

const doc = new Document({
  numbering:{ config:[{
    reference:"cv",
    levels:[{ level:0, format:LevelFormat.BULLET, text:"",
      alignment:AlignmentType.LEFT,
      style:{ paragraph:{ indent:{ left:440, hanging:260 }, spacing:{ before:45, after:45 } } }
    }]
  }]},
  styles:{ default:{ document:{ run:{ font:"Calibri", size:20 } } } },
  sections:[{
    properties:{
      page:{
        size:{ width:12240, height:15840 },
        margin:{ top:680, right:1080, bottom:840, left:1080 }
      }
    },
    headers:{
      default: new Header({ children:[
        new Paragraph({
          border:{ bottom:{ style:BorderStyle.SINGLE, size:3, color:BRAND, space:4 } },
          tabStops:[{ type:TabStopType.RIGHT, position:TabStopPosition.MAX }],
          children:[
            new TextRun({ text:"Augustine Cudjoe  ·  Junior Data Analyst", font:"Calibri", size:17, color:MUTED }),
            new TextRun({ text:"\t", font:"Calibri", size:17 }),
            new TextRun({ text:"github.com/Augustine-cudjoe", font:"Calibri", size:17, color:MUTED }),
          ]
        })
      ]})
    },
    children: allChildren
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/home/claude/Augustine_Cudjoe_CV_Final.docx", buf);
  console.log("Done — " + buf.length + " bytes");
});