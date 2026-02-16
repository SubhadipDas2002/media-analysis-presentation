// Slides Data
const slidesData = [
  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
background-color: #f5f7fa;
font-family: 'Montserrat', sans-serif;
}
.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;

background-color: #ffffff;
}
.hero-section {
flex: 1;
display: flex;
flex-direction: column;
justify-content: center;
padding-left: 80px;
padding-right: 80px;
z-index: 10;
}
.accent-bar {
width: 100px;
height: 8px;
background-color: #008080; /* Teal */
margin-bottom: 32px;
}
.main-title {
font-family: 'Playfair Display', serif;
font-size: 64px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin-bottom: 24px;
font-weight: 700;
}
.subtitle {
font-size: 28px;
color: #556070;

margin-bottom: 60px;
font-weight: 300;
max-width: 80%;
}
.meta-info {
display: flex;
justify-content: space-between;
align-items: flex-end;
border-top: 1px solid #d1d5db;
padding-top: 30px;
}
.presenter-info p {
margin: 4px 0;
color: #334155;
font-size: 18px;
}
.presenter-name {
font-weight: 700;
color: #0a1f44;
font-size: 20px;
}
.institution {
font-weight: 600;
color: #008080; /* Teal */
}
.date-info {
font-size: 18px;
color: #64748b;

text-align: right;
}
.bg-pattern {
position: absolute;
top: 0;
right: 0;
width: 40%;
height: 100%;
background-color: #0a1f44;
clip-path: polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%);
z-index: 1;
}
.geometric-accent {
position: absolute;
top: 0;
right: 0;
width: 40%;
height: 100%;
background-image:
url("https://page.gensparksite.com/slides_images/5b11ccd73cd465e0281955453e847c94.w
ebp");
background-size: cover;
background-position: center;
opacity: 0.15;
clip-path: polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%);
z-index: 2;
}
.logo-placeholder {
position: absolute;

top: 40px;
right: 40px;
z-index: 20;
color: white;
font-size: 24px;
font-weight: bold;
display: flex;
align-items: center;
gap: 10px;
}
.logo-icon {
font-size: 32px;
}

    </style>
    <div class="slide-container">
<!-- Background Elements -->
<div class="bg-pattern"></div>
<div class="geometric-accent"></div>
<!-- Logo Area -->
<div class="logo-placeholder">
<i class="fas fa-chart-pie logo-icon"></i>
<span>MSE</span>
</div>
<!-- Main Content -->
<div class="hero-section">
<div class="accent-bar"></div>

<h1 class="main-title">
Media Business Models<br/>&amp; Acquisitions Analysis
</h1>
<p class="subtitle">
Decoding the high-stakes game of content<br/>and consolidation in the streaming
era
</p>
<div class="meta-info">
<div class="presenter-info">
<p class="presenter-name">Presented by Subhadip Das</p>
<p class="institution">Madras School of Economics</p>
</div>
<div class="date-info">
<p><i class="far fa-calendar-alt me-2"></i> 16th February, 2026</p>
</div>
</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
position: relative;
background-color: #ffffff;
}

.left-panel {
flex: 0 0 55%;
padding: 80px;
display: flex;
flex-direction: column;

justify-content: center;
z-index: 10;
}

.right-panel {
flex: 0 0 45%;
position: relative;
background-color: #0a1f44;
clip-path: polygon(15% 0, 100% 0, 100% 100%, 0% 100%);
display: flex;
align-items: center;
justify-content: center;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 20px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;

height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 56px;
line-height: 1.1;
color: #0a1f44;
margin-bottom: 30px;
}

.content-box {
margin-top: 20px;
}

.bullet-point {
display: flex;
align-items: flex-start;
margin-bottom: 24px;
gap: 16px;
}

.bullet-icon {
width: 32px;
height: 32px;
background-color: #e6f2f2;
border-radius: 50%;

display: flex;
align-items: center;
justify-content: center;
color: #008080;
flex-shrink: 0;
font-size: 14px;
}

.bullet-text {
color: #475569;
font-size: 18px;
line-height: 1.5;
margin: 0;
}

.bullet-text strong {
color: #0a1f44;
font-weight: 600;
}

.image-overlay {
position: absolute;
top: 0;
left: 0;
width: 100%;
height: 100%;
background-image:
url("https://page.gensparksite.com/slides_images/8e5780c5086b2023cfd0bd732586925a.w
ebp");

background-size: cover;
background-position: center;
opacity: 0.2;
}

.stat-card {
background: rgba(255, 255, 255, 0.1);
backdrop-filter: blur(10px);
padding: 30px;
border-left: 4px solid #008080;
color: white;
width: 70%;
position: relative;
z-index: 20;
}

.stat-year {
font-size: 14px;
letter-spacing: 1px;
opacity: 0.8;
margin-bottom: 8px;
display: block;
}

.stat-value {
font-family: 'Playfair Display', serif;
font-size: 36px;
margin-bottom: 12px;

display: block;
}

.stat-desc {
font-size: 16px;
line-height: 1.4;
opacity: 0.9;
margin: 0;
}

.page-number {
position: absolute;
bottom: 40px;
left: 80px;
font-size: 14px;
color: #94a3b8;
font-family: 'Montserrat', sans-serif;
}


    </style>
    <div class="slide-container">
<div class="left-panel">
<div class="section-label">
<span class="section-line"></span>
<span>Introduction</span>
</div>

<h1 class="main-heading">
The Great Consolidation (2026)
</h1>
<div class="content-box">
<div class="bullet-point">
<div class="bullet-icon"><i class="fas fa-chart-line"></i></div>
<p class="bullet-text">
<strong>Shift from Fragmented Growth:</strong> The industry moves away from "growth at
all costs" toward disciplined capital allocation and sustainable margins.
</p>
</div>
<div class="bullet-point">
<div class="bullet-icon"><i class="fas fa-chess-rook"></i></div>
<p class="bullet-text">
<strong>Oligopolistic Maturity:</strong> Market power concentrates among players with
scale, capital efficiency, and leverageable IP assets.
</p>
</div>
<div class="bullet-point">
<div class="bullet-icon"><i class="fas fa-search-dollar"></i></div>
<p class="bullet-text">
<strong>Key Analysis Focus:</strong> Examining distinct models of Netflix, Amazon Prime
Video, Sun TV, and the high-stakes battle for Warner Bros. Discovery.
</p>
</div>
</div>
<div class="page-number">02</div>
</div>
<div class="right-panel">

<div class="image-overlay"></div>
<div class="stat-card">
<span class="stat-year">THE NEW REALITY</span>
<span class="stat-value">Capital Efficiency</span>
<p class="stat-desc">
In 2026, the market rewards Free Cash Flow (FCF) over mere subscriber count,
forcing consolidation of distressed assets.
</p>
</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;

padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 50px 80px 20px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */

margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 42px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

.sub-heading {
font-size: 18px;
color: #64748b;
margin-top: 10px;
font-weight: 400;
}

/* Timeline Container */
.timeline-wrapper {
flex: 1;
display: flex;
align-items: center;
justify-content: center;
padding: 0 60px;
position: relative;
}

/* Connecting Line */
.timeline-line {
position: absolute;
top: 45%;
left: 100px;
right: 100px;
height: 4px;
background-color: #e2e8f0;
z-index: 1;
}

.timeline-progress {
position: absolute;
top: 45%;
left: 100px;
width: 85%;
height: 4px;
background-color: #e2e8f0; /* Base line color */

z-index: 1;
}

/* Phase Cards Container */
.phases-container {
display: flex;
justify-content: space-between;
width: 100%;
z-index: 5;
margin-top: -20px;
}

/* Individual Phase Card */
.phase-card {
width: 300px;
background: white;
border-radius: 12px;
box-shadow: 0 10px 25px rgba(0,0,0,0.05);
padding: 24px;
position: relative;
border-top: 6px solid;
transition: transform 0.3s ease;
}

.phase-1 { border-color: #94a3b8; } /* Gray/Silver for early phase */
.phase-2 { border-color: #008080; } /* Teal for growth phase */
.phase-3 { border-color: #0a1f44; } /* Navy for maturity phase */

/* Timeline Node */
.timeline-node {
width: 40px;
height: 40px;
border-radius: 50%;
background: white;
border: 4px solid;
position: absolute;
top: -60px; /* Position above card on the line */
left: 50%;
transform: translateX(-50%);
display: flex;
align-items: center;
justify-content: center;
font-weight: 700;
color: #475569;
z-index: 10;
}

.node-1 { border-color: #94a3b8; color: #64748b; }
.node-2 { border-color: #008080; color: #008080; }
.node-3 { border-color: #0a1f44; color: #0a1f44; background: #0a1f44; color: white; }

/* Connector from Node to Card */
.connector {
position: absolute;
top: -24px;
left: 50%;

transform: translateX(-50%);
width: 2px;
height: 24px;
background-color: #e2e8f0;
}

/* Card Content */
.phase-years {
font-size: 14px;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 1px;
margin-bottom: 8px;
display: block;
}

.color-1 { color: #64748b; }
.color-2 { color: #008080; }
.color-3 { color: #0a1f44; }

.phase-title {
font-family: 'Playfair Display', serif;
font-size: 24px;
font-weight: 700;
margin-bottom: 12px;
color: #1e293b;
line-height: 1.2;
}

.phase-desc {
font-size: 14px;
color: #475569;
line-height: 1.6;
margin-bottom: 16px;
}

.key-metrics {
background-color: #f8fafc;
padding: 12px;
border-radius: 8px;
margin-top: auto;
}

.metric-item {
display: flex;
align-items: center;
gap: 8px;
margin-bottom: 6px;
font-size: 13px;
color: #334155;
}

.metric-item:last-child {
margin-bottom: 0;
}

.metric-icon {
font-size: 12px;
width: 20px;
text-align: center;
}

.icon-1 { color: #94a3b8; }
.icon-2 { color: #008080; }
.icon-3 { color: #0a1f44; }

/* Footer */
.footer {
padding: 20px 80px 40px;
display: flex;
justify-content: space-between;
align-items: flex-end;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #cbd5e1;
font-style: italic;

}

/* Decorative Background */
.bg-shape {
position: absolute;
bottom: 0;
right: 0;
width: 300px;
height: 300px;
background-color: #f0fdfa; /* Very light teal */
border-radius: 100% 0 0 0;
z-index: 0;
}

    </style>
    <div class="slide-container">
<!-- Background Decoration -->
<div class="bg-shape"></div>
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Background</span>
</div>
<h1 class="main-heading">Netflix Strategic Evolution</h1>
<p class="sub-heading">From aggregator to global studio: The three distinct eras of
growth</p>

</div>
<!-- Timeline Section -->
<div class="timeline-wrapper">
<!-- Connecting horizontal line -->
<div class="timeline-line"></div>
<div class="phases-container">
<!-- Phase 1 -->
<div class="phase-card phase-1">
<div class="timeline-node node-1">01</div>
<div class="connector"></div>
<span class="phase-years color-1">1997 – 2012</span>
<h3 class="phase-title">Distribution:<br/>The "Aggregator"</h3>
<p class="phase-desc">
Licensing third-party content to build a massive catalog. Operated with low
margins and minimal control over intellectual property.
</p>
<div class="key-metrics">
<div class="metric-item">
<i class="fas fa-hand-holding-dollar metric-icon icon-1"></i>
<span>Low Margin Model</span>
</div>
<div class="metric-item">
<i class="fas fa-link metric-icon icon-1"></i>
<span>Licensed Library</span>
</div>
</div>
</div>
<!-- Phase 2 -->

<div class="phase-card phase-2">
<div class="timeline-node node-2">02</div>
<div class="connector"></div>
<span class="phase-years color-2">2013 – 2022</span>
<h3 class="phase-title">Originals Pivot:<br/>Asset Building</h3>
<p class="phase-desc">
Shift to owned content ("House of Cards"). High cash burn strategy to build a
proprietary asset library. Goal was pure subscriber growth.
</p>
<div class="key-metrics">
<div class="metric-item">
<i class="fas fa-fire metric-icon icon-2"></i>
<span>High Cash Burn</span>
</div>
<div class="metric-item">
<i class="fas fa-chart-line metric-icon icon-2"></i>
<span>Growth Focus</span>
</div>
</div>
</div>
<!-- Phase 3 -->
<div class="phase-card phase-3">
<div class="timeline-node node-3">03</div>
<div class="connector"></div>
<span class="phase-years color-3">2023 – Current</span>
<h3 class="phase-title">Profit Engine:<br/>Rationalization</h3>
<p class="phase-desc">
Focus on Free Cash Flow. Introduction of ad-tiers, password crackdowns, and
disciplined spend. Goal shifts from growth to margin.

</p>
<div class="key-metrics">
<div class="metric-item">
<i class="fas fa-piggy-bank metric-icon icon-3"></i>
<span>FCF &amp; Margin Focus</span>
</div>
<div class="metric-item">
<i class="fas fa-shield-alt metric-icon icon-3"></i>
<span>Monetization Control</span>
</div>
</div>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">03</div>
<div class="source-text">Source: Company Filings, Historical Strategy Analysis</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 10px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;

color: #0a1f44; /* Navy Blue */
margin: 0;
}

/* Main Content Layout */
.content-wrapper {
display: flex;
flex: 1;
padding: 20px 80px 40px;
gap: 40px;
}

/* Left Panel: Operating Leverage */
.left-panel {
flex: 0 0 55%;
display: flex;
flex-direction: column;
gap: 20px;
}

.concept-card {
background-color: white;
border-radius: 12px;
padding: 24px;
box-shadow: 0 4px 15px rgba(0,0,0,0.05);
border-left: 5px solid #008080;
position: relative;
overflow: hidden;

}

.card-bg-icon {
position: absolute;
right: -20px;
bottom: -20px;
font-size: 120px;
color: #f1f5f9;
z-index: 0;
}

.card-content {
position: relative;
z-index: 1;
}

.card-title {
font-family: 'Playfair Display', serif;
font-size: 22px;
color: #0a1f44;
margin-bottom: 12px;
display: flex;
align-items: center;
gap: 10px;
}

.highlight-box {
background-color: #e6f2f2;

padding: 12px 16px;
border-radius: 8px;
margin: 12px 0;
}

.highlight-text {
color: #006666;
font-weight: 600;
font-size: 14px;
}

.body-text {
color: #475569;
font-size: 14px;
line-height: 1.6;
}

/* Diagram for Leverage */
.leverage-diagram {
display: flex;
align-items: center;
background: #f8fafc;
border-radius: 12px;
padding: 20px;
margin-top: 10px;
justify-content: space-between;
}

.diagram-step {
text-align: center;
width: 30%;
}

.step-icon {
width: 50px;
height: 50px;
background: white;
border: 2px solid #cbd5e1;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
margin: 0 auto 10px;
color: #64748b;
font-size: 20px;
}

.step-icon.active {
border-color: #008080;
color: #008080;
background: #f0fdfa;
}

.step-icon.profit {
border-color: #0a1f44;
color: white;

background: #0a1f44;
}

.step-label {
font-size: 12px;
font-weight: 700;
color: #334155;
display: block;
}

.step-desc {
font-size: 11px;
color: #64748b;
margin-top: 4px;
display: block;
}

.diagram-arrow {
color: #cbd5e1;
font-size: 18px;
}

/* Right Panel: Revenue Mix */
.right-panel {
flex: 1;
background-color: #0a1f44;
border-radius: 16px;
padding: 30px;

color: white;
display: flex;
flex-direction: column;
}

.panel-title {
font-family: 'Playfair Display', serif;
font-size: 24px;
margin-bottom: 20px;
border-bottom: 1px solid rgba(255,255,255,0.2);
padding-bottom: 15px;
}

.chart-container {
flex: 1;
position: relative;
max-height: 220px;
width: 100%;
display: flex;
justify-content: center;
margin-bottom: 20px;
}

.revenue-list {
display: flex;
flex-direction: column;
gap: 15px;
}

.revenue-item {
display: flex;
justify-content: space-between;
align-items: flex-start;
padding-bottom: 10px;
border-bottom: 1px solid rgba(255,255,255,0.1);
}

.rev-label-group {
display: flex;
align-items: center;
gap: 10px;
}

.color-dot {
width: 12px;
height: 12px;
border-radius: 50%;
}

.rev-name {
font-weight: 600;
font-size: 15px;
display: block;
}

.rev-desc {

font-size: 12px;
opacity: 0.7;
display: block;
margin-top: 2px;
}

.rev-value {
text-align: right;
}

.rev-amount {
font-weight: 700;
font-size: 16px;
display: block;
}

.rev-share {
font-size: 12px;
opacity: 0.7;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Operating Model</span>
</div>
<h1 class="main-heading">The "Fixed-Cost" Operating Model</h1>
</div>
<div class="content-wrapper">
<!-- Left Panel -->
<div class="left-panel">

<div class="concept-card">
<i class="fas fa-film card-bg-icon"></i>
<div class="card-content">
<h3 class="card-title"><i class="fas fa-balance-scale"></i> Operating Leverage</h3>
<p class="body-text">
Netflix pays a fixed cost to produce a show regardless of total viewership. This
creates massive operating leverage as the subscriber base scales.
</p>
<div class="highlight-box">
<p class="highlight-text">
<i class="fas fa-example mr-2"></i>Example: Stranger Things (S5)
</p>
<p class="body-text" style="font-size: 13px; margin-top: 4px;">
Costs ~$50M-60M per episode whether 1 million or 100 million people watch
it.
</p>
</div>
<!-- Process Diagram -->
<div class="leverage-diagram">
<div class="diagram-step">
<div class="step-icon active">
<i class="fas fa-money-bill-wave"></i>
</div>
<span class="step-label">Fixed Cost</span>
<span class="step-desc">Upfront Content Spend</span>
</div>
<div class="diagram-arrow"><i class="fas fa-chevron-right"></i></div>
<div class="diagram-step">
<div class="step-icon">

<i class="fas fa-users"></i>
</div>
<span class="step-label">Scale Base</span>
<span class="step-desc">Subscribers Grow</span>
</div>
<div class="diagram-arrow"><i class="fas fa-chevron-right"></i></div>
<div class="diagram-step">
<div class="step-icon profit">
<i class="fas fa-chart-line"></i>
</div>
<span class="step-label">Pure Profit</span>
<span class="step-desc">Zero Marginal Cost</span>
</div>
</div>
</div>
</div>
<div class="concept-card" style="border-left-color: #0a1f44;">
<div class="card-content">
<h3 class="card-title" style="font-size: 18px;"><i class="fas fa-tshirt"></i> Consumer
Products (Strategic)</h3>
<p class="body-text">
Currently a small revenue slice, but acts as a critical "retention tool" to deepen
engagement with top franchises (e.g., Squid Game merch, Live Experiences).
</p>
</div>
</div>
</div>
<!-- Right Panel -->
<div class="right-panel">

<h3 class="panel-title">The Revenue Mix (2025)</h3>
<div class="chart-container">
<canvas id="revenueChart"></canvas>
</div>
<div class="revenue-list">
<div class="revenue-item">
<div class="rev-label-group">
<div class="color-dot" style="background-color: #00d2d3;"></div>
<div>
<span class="rev-name">Subscription</span>
<span class="rev-desc">Recurring, predictable cash flow</span>
</div>
</div>
<div class="rev-value">
<span class="rev-amount">$45B+</span>
<span class="rev-share">~96%</span>
</div>
</div>
<div class="revenue-item">
<div class="rev-label-group">
<div class="color-dot" style="background-color: #ff9f43;"></div>
<div>
<span class="rev-name">Advertising</span>
<span class="rev-desc">Growth vector; monetizes price-sensitive</span>
</div>
</div>
<div class="rev-value">
<span class="rev-amount">~$1.5B</span>

<span class="rev-share">~3%</span>
</div>
</div>
<div class="revenue-item" style="border-bottom: none;">
<div class="rev-label-group">
<div class="color-dot" style="background-color: #a29bfe;"></div>
<div>
<span class="rev-name">Other</span>
<span class="rev-desc">DVD (Legacy) &amp; Consumer Products</span>
</div>
</div>
<div class="rev-value">
<span class="rev-amount">&lt; $1B</span>
<span class="rev-share">~1%</span>
</div>
</div>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">04</div>
<div class="source-text">Source: Netflix Financial Reports (2025 Estimates)</div>
</div>
</div>
<script>
// Chart.js Configuration
const ctx = document.getElementById('revenueChart').getContext('2d');

const revenueChart = new Chart(ctx, {
type: 'doughnut',
data: {
labels: ['Subscription', 'Advertising', 'Other'],
datasets: [{
data: [96, 3, 1],
backgroundColor: [
'#00d2d3', // Cyan/Teal
'#ff9f43', // Orange
'#a29bfe' // Lavender
],
borderWidth: 0,
hoverOffset: 4
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
cutout: '70%',
plugins: {
legend: {
display: false
},
tooltip: {
callbacks: {
label: function(context) {
return context.label + ': ' + context.raw + '%';
}

}
}
}
}
});
</script>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;

font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 20px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;

gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

.content-wrapper {
flex: 1;
display: flex;
padding: 20px 80px 40px;
gap: 40px;
}

/* Left Column: Balance Sheet Table */
.table-column {
flex: 0 0 60%;
display: flex;

flex-direction: column;
background: white;
border-radius: 12px;
box-shadow: 0 4px 20px rgba(0,0,0,0.05);
padding: 24px;
border-top: 5px solid #0a1f44;
}

.table-header {
display: flex;
justify-content: space-between;
align-items: center;
padding-bottom: 16px;
border-bottom: 2px solid #e2e8f0;
margin-bottom: 16px;
}

.table-title {
font-family: 'Playfair Display', serif;
font-size: 20px;
color: #0a1f44;
display: flex;
align-items: center;
gap: 10px;
}

.data-row {
display: flex;

justify-content: space-between;
align-items: center;
padding: 12px 16px;
border-bottom: 1px solid #f1f5f9;
transition: background-color 0.2s;
}

.data-row:last-child {
border-bottom: none;
}

.data-row:hover {
background-color: #f8fafc;
}

.data-row.highlight {
background-color: #f0fdfa;
border-radius: 6px;
margin-bottom: 4px;
border-bottom: none;
}

.row-label {
font-size: 15px;
color: #334155;
font-weight: 500;
}

.row-value {
font-size: 16px;
font-weight: 700;
color: #0a1f44;
}

.row-value.positive {
color: #059669; /* Green */
}

.row-value.negative {
color: #ef4444; /* Red */
}

.sub-text {
font-size: 12px;
color: #64748b;
margin-left: 8px;
font-weight: 400;
}

/* Right Column: Key Highlights */
.highlights-column {
flex: 1;
display: flex;
flex-direction: column;
gap: 20px;
}

.highlight-card {
background-color: #f8fafc;
border-radius: 12px;
padding: 24px;
border-left: 4px solid #008080;
position: relative;
}

.card-icon {
width: 40px;
height: 40px;
background-color: white;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
color: #008080;
font-size: 18px;
box-shadow: 0 2px 10px rgba(0,0,0,0.05);
margin-bottom: 12px;
}

.card-title {
font-family: 'Playfair Display', serif;
font-size: 18px;
color: #0a1f44;
margin-bottom: 8px;

}

.card-text {
font-size: 14px;
color: #475569;
line-height: 1.6;
}

.debt-metric {
display: flex;
align-items: center;
justify-content: space-between;
margin-top: 15px;
padding-top: 15px;
border-top: 1px solid #e2e8f0;
}

.metric-label {
font-size: 12px;
color: #64748b;
text-transform: uppercase;
letter-spacing: 0.5px;
}

.metric-val {
font-size: 20px;
font-weight: 700;
color: #0a1f44;

}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}

/* Badge */
.status-badge {
background-color: #dcfce7;
color: #166534;
padding: 4px 8px;
border-radius: 4px;

font-size: 11px;
font-weight: 600;
text-transform: uppercase;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Financial Snapshot</span>
</div>
<h1 class="main-heading">Netflix Consolidated Balance Sheet (2025)</h1>
</div>
<div class="content-wrapper">
<!-- Table Column -->
<div class="table-column">
<div class="table-header">
<div class="table-title">
<i class="fas fa-file-invoice-dollar"></i>
<span>Key Financial Position</span>
</div>
<span class="status-badge">Audited 2025</span>
</div>
<!-- Assets Section -->

<div class="data-row" style="background-color: #f1f5f9; padding: 8px 16px;">
<span class="row-label" style="font-weight: 700; color: #0a1f44;">ASSETS</span>
</div>
<div class="data-row">
<span class="row-label">Cash &amp; Cash Equivalents</span>
<span class="row-value">$8.9 Billion</span>
</div>
<div class="data-row highlight">
<span class="row-label">Content Assets (Net) <span class="sub-text">(Library
Value)</span></span>
<span class="row-value">$32.4 Billion</span>
</div>
<div class="data-row">
<span class="row-label">Total Assets</span>
<span class="row-value">$54.2 Billion</span>
</div>
<!-- Liabilities Section -->
<div class="data-row" style="background-color: #f1f5f9; padding: 8px 16px; margin-top:
10px;">
<span class="row-label" style="font-weight: 700; color: #0a1f44;">LIABILITIES &amp;
EQUITY</span>
</div>
<div class="data-row">
<span class="row-label">Long-Term Debt</span>
<span class="row-value">$12.5 Billion</span>
</div>
<div class="data-row highlight">
<span class="row-label">Net Debt <span class="sub-text">(Debt - Cash)</span></span>
<span class="row-value">$3.6 Billion</span>

</div>
<div class="data-row">
<span class="row-label">Shareholder Equity</span>
<span class="row-value">$24.8 Billion</span>
</div>
</div>
<!-- Highlights Column -->
<div class="highlights-column">
<!-- Highlight 1 -->
<div class="highlight-card">
<div class="card-icon">
<i class="fas fa-shield-alt"></i>
</div>
<h3 class="card-title">Balance Sheet Fortification</h3>
<p class="card-text">
Netflix has moved from a "junk bond" issuer to Investment Grade status. The
content library is now largely self-funded rather than debt-financed.
</p>
</div>
<!-- Highlight 2 -->
<div class="highlight-card" style="border-left-color: #0a1f44;">
<div class="card-icon" style="color: #0a1f44;">
<i class="fas fa-hand-holding-usd"></i>
</div>
<h3 class="card-title">De-Leveraging Strategy</h3>
<p class="card-text">
Repaid $1.8 Billion in bonds during 2025 with zero new debt issuance. Cash
reserves provide a massive buffer against market volatility.
</p>

<div class="debt-metric">
<span class="metric-label">Leverage Ratio</span>
<span class="metric-val">0.8x <span style="font-size: 14px; font-weight: 400; color:
#64748b;">(Net Debt / EBITDA)</span></span>
</div>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">05</div>
<div class="source-text">Source: Netflix Annual Report 2025, Consolidated Balance Sheet
Data</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 20px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

/* Dashboard Grid Layout */

.dashboard-grid {
flex: 1;
display: grid;
grid-template-columns: repeat(3, 1fr);
grid-template-rows: auto 1fr;
gap: 24px;
padding: 20px 80px 40px;
}

/* Top Row Cards - Primary Metrics */
.metric-card {
background-color: white;
border-radius: 12px;
padding: 24px;
box-shadow: 0 4px 15px rgba(0,0,0,0.05);
display: flex;
flex-direction: column;
position: relative;
overflow: hidden;
border-top: 4px solid #008080;
height: 160px;
}

.card-bg-icon {
position: absolute;
right: -10px;
bottom: -10px;
font-size: 80px;

color: #f8fafc;
z-index: 0;
opacity: 0.8;
}

.metric-content {
z-index: 1;
display: flex;
flex-direction: column;
height: 100%;
}

.metric-label {
font-size: 14px;
color: #64748b;
text-transform: uppercase;
letter-spacing: 0.5px;
margin-bottom: 12px;
font-weight: 600;
}

.metric-value {
font-family: 'Playfair Display', serif;
font-size: 42px;
font-weight: 700;
color: #0a1f44;
margin-bottom: 4px;
}

.metric-sub {
font-size: 13px;
color: #10b981; /* Green for positive growth */
display: flex;
align-items: center;
gap: 4px;
font-weight: 500;
}

/* Bottom Row - Detailed Analysis */
.large-card {
grid-column: span 2;
background-color: white;
border-radius: 16px;
padding: 24px;
box-shadow: 0 4px 20px rgba(0,0,0,0.05);
display: flex;
flex-direction: column;
}

.highlight-card {
background-color: #0a1f44;
border-radius: 16px;
padding: 30px;
color: white;
display: flex;
flex-direction: column;

justify-content: center;
position: relative;
overflow: hidden;
}

.highlight-pattern {
position: absolute;
top: 0;
right: 0;
width: 100%;
height: 100%;
background-image: radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent
1px);
background-size: 20px 20px;
opacity: 0.3;
}

.inflection-title {
font-family: 'Playfair Display', serif;
font-size: 24px;
margin-bottom: 20px;
color: #00d2d3;
}

.inflection-stat {
font-size: 56px;
font-weight: 700;
line-height: 1;

margin-bottom: 10px;
display: block;
}

.inflection-desc {
font-size: 16px;
opacity: 0.9;
line-height: 1.5;
margin-top: 10px;
}

/* Chart Styles */
.chart-container {
flex: 1;
position: relative;
width: 100%;
height: 100%;
}

.chart-header {
display: flex;
justify-content: space-between;
align-items: center;
margin-bottom: 15px;
}

.chart-title {
font-size: 18px;

font-weight: 600;
color: #334155;
}

.legend-container {
display: flex;
gap: 15px;
}

.legend-item {
display: flex;
align-items: center;
gap: 6px;
font-size: 12px;
color: #64748b;
}

.legend-dot {
width: 10px;
height: 10px;
border-radius: 2px;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;

align-items: flex-end;
margin-top: auto;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}

/* Custom emphasis class */
.text-accent { color: #008080; }
.bg-accent { background-color: #008080; }
.text-navy { color: #0a1f44; }


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">

<span class="section-line"></span>
<span>2025 Financial Snapshot</span>
</div>
<h1 class="main-heading">The Cash Flow Inflection</h1>
</div>
<!-- Dashboard Grid -->
<div class="dashboard-grid">
<!-- Metric 1: Revenue -->
<div class="metric-card">
<i class="fas fa-coins card-bg-icon"></i>
<div class="metric-content">
<span class="metric-label">Annual Revenue (2025)</span>
<span class="metric-value">$45.2B</span>
<div class="metric-sub">
<i class="fas fa-arrow-up"></i>
<span>Massive Scale achieved</span>
</div>
</div>
</div>
<!-- Metric 2: Operating Profit -->
<div class="metric-card" style="border-top-color: #0a1f44;">
<i class="fas fa-chart-line card-bg-icon"></i>
<div class="metric-content">
<span class="metric-label">Operating Profit</span>
<span class="metric-value">$13.3B</span>
<div class="metric-sub">
<i class="fas fa-check-circle"></i>
<span>Record profitability</span>

</div>
</div>
</div>
<!-- Metric 3: Margin -->
<div class="metric-card" style="border-top-color: #00d2d3;">
<i class="fas fa-percentage card-bg-icon"></i>
<div class="metric-content">
<span class="metric-label">Operating Margin</span>
<span class="metric-value">29.5%</span>
<div class="metric-sub">
<i class="fas fa-arrow-up"></i>
<span>Industry leading efficiency</span>
</div>
</div>
</div>
<!-- Detailed Chart Card -->
<div class="large-card">
<div class="chart-header">
<h3 class="chart-title">Revenue vs. Content Spend Gap</h3>
<div class="legend-container">
<div class="legend-item">
<div class="legend-dot" style="background-color: #0a1f44;"></div>
<span>Revenue</span>
</div>
<div class="legend-item">
<div class="legend-dot" style="background-color: #cbd5e1;"></div>
<span>Content Spend</span>
</div>

</div>
</div>
<div class="chart-container">
<canvas id="cashFlowChart"></canvas>
</div>
</div>
<!-- Highlight Card -->
<div class="highlight-card">
<div class="highlight-pattern"></div>
<div style="position: relative; z-index: 2;">
<h3 class="inflection-title">The "Inflection Point"</h3>
<span class="inflection-stat">~$10.1B</span>
<p style="font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;
margin-bottom: 12px; color: #00d2d3;">Operating Cash Flow</p>
<p class="inflection-desc">
Revenue ($45B) now significantly exceeds Cash Spend ($17B), generating massive
positive cash flow to self-fund growth.
</p>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">06</div>
<div class="source-text">Source: Netflix Investor Relations, 2025 Annual Financial
Statements</div>
</div>
</div>
<script>

// Chart.js Configuration
const ctx = document.getElementById('cashFlowChart').getContext('2d');
const cashFlowChart = new Chart(ctx, {
type: 'bar',
data: {
labels: ['2021', '2022', '2023', '2024', '2025'],
datasets: [
{
label: 'Revenue',
data: [29.7, 31.6, 33.7, 39.8, 45.2],
backgroundColor: '#0a1f44',
borderRadius: 4,
barPercentage: 0.6,
order: 2
},
{
label: 'Cash Content Spend',
data: [17.5, 16.8, 12.6, 16.5, 17.0],
backgroundColor: '#cbd5e1',
borderRadius: 4,
barPercentage: 0.6,
order: 1
}
]
},
options: {
responsive: true,
maintainAspectRatio: false,

plugins: {
legend: {
display: false
},
tooltip: {
mode: 'index',
intersect: false,
backgroundColor: 'rgba(255, 255, 255, 0.9)',
titleColor: '#0a1f44',
bodyColor: '#475569',
borderColor: '#e2e8f0',
borderWidth: 1,
padding: 10,
callbacks: {
label: function(context) {
return context.dataset.label + ': $' + context.raw + 'B';
}
}
}
},
scales: {
y: {
beginAtZero: true,
grid: {
color: '#f1f5f9',
drawBorder: false
},
ticks: {

callback: function(value) {
return '$' + value + 'B';
},
font: {
family: "'Montserrat', sans-serif",
size: 10
},
color: '#94a3b8'
},
max: 50
},
x: {
grid: {
display: false
},
ticks: {
font: {
family: "'Montserrat', sans-serif",
size: 11
},
color: '#64748b'
}
}
}
}
});
</script>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;

display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 10px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;

}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

/* Main Content Layout */
.content-wrapper {
display: flex;
flex: 1;
padding: 20px 80px 40px;
gap: 40px;
}

/* Left Panel */
.left-panel {
flex: 0 0 55%;
display: flex;
flex-direction: column;
gap: 20px;
}

.concept-card {
background-color: white;

border-radius: 12px;
padding: 24px;
box-shadow: 0 4px 15px rgba(0,0,0,0.05);
border-left: 5px solid #008080;
position: relative;
overflow: hidden;
}

.card-bg-icon {
position: absolute;
right: -20px;
bottom: -20px;
font-size: 120px;
color: #f1f5f9;
z-index: 0;
}

.card-content {
position: relative;
z-index: 1;
}

.card-title {
font-family: 'Playfair Display', serif;
font-size: 22px;
color: #0a1f44;
margin-bottom: 12px;
display: flex;

align-items: center;
gap: 10px;
}

.highlight-box {
background-color: #e6f2f2;
padding: 12px 16px;
border-radius: 8px;
margin: 12px 0;
}

.highlight-text {
color: #006666;
font-weight: 600;
font-size: 14px;
}

.body-text {
color: #475569;
font-size: 14px;
line-height: 1.6;
}

/* Diagram for Leverage */
.leverage-diagram {
display: flex;
align-items: center;
background: #f8fafc;

border-radius: 12px;
padding: 20px;
margin-top: 10px;
justify-content: space-between;
}

.diagram-step {
text-align: center;
width: 30%;
}

.step-icon {
width: 50px;
height: 50px;
background: white;
border: 2px solid #cbd5e1;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
margin: 0 auto 10px;
color: #64748b;
font-size: 20px;
}

.step-icon.active {
border-color: #008080;
color: #008080;

background: #f0fdfa;
}

.step-icon.profit {
border-color: #0a1f44;
color: white;
background: #0a1f44;
}

.step-label {
font-size: 12px;
font-weight: 700;
color: #334155;
display: block;
}

.step-desc {
font-size: 11px;
color: #64748b;
margin-top: 4px;
display: block;
}

.diagram-arrow {
color: #cbd5e1;
font-size: 18px;
}

/* Right Panel */
.right-panel {
flex: 1;
background-color: #0a1f44;
border-radius: 16px;
padding: 30px;
color: white;
display: flex;
flex-direction: column;
}

.panel-title {
font-family: 'Playfair Display', serif;
font-size: 24px;
margin-bottom: 20px;
border-bottom: 1px solid rgba(255,255,255,0.2);
padding-bottom: 15px;
}

.chart-container {
flex: 1;
position: relative;
max-height: 220px;
width: 100%;
display: flex;
justify-content: center;
margin-bottom: 20px;
}

.revenue-list {
display: flex;
flex-direction: column;
gap: 15px;
}

.revenue-item {
display: flex;
justify-content: space-between;
align-items: flex-start;
padding-bottom: 10px;
border-bottom: 1px solid rgba(255,255,255,0.1);
}

.rev-label-group {
display: flex;
align-items: center;
gap: 10px;
}

.color-dot {
width: 12px;
height: 12px;
border-radius: 50%;
}

.rev-name {

font-weight: 600;
font-size: 15px;
display: block;
}

.rev-desc {
font-size: 12px;
opacity: 0.7;
display: block;
margin-top: 2px;
}

.rev-value {
text-align: right;
}

.rev-amount {
font-weight: 700;
font-size: 16px;
display: block;
}

.rev-share {
font-size: 12px;
opacity: 0.7;
}

/* Footer */

.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Capital Strategy</span>

</div>
<h1 class="main-heading">From "Debt-Fueled" to "Self-Funding"</h1>
</div>
<div class="content-wrapper">
<!-- Left Panel -->
<div class="left-panel">
<div class="concept-card">
<i class="fas fa-coins card-bg-icon"></i>
<div class="card-content">
<h3 class="card-title"><i class="fas fa-piggy-bank"></i> The Self-Funding Pivot</h3>
<p class="body-text">
Unlike the "House of Cards" era where Netflix borrowed billions to film, current
operations have reached a scale where subscriptions fully fund new shows.
</p>
<div class="highlight-box">
<p class="highlight-text">
<i class="fas fa-check-circle mr-2"></i>No New Debt in 2025
</p>
<p class="body-text" style="font-size: 13px; margin-top: 4px;">
Raised $0 in new debt while actively repaying $1.8 Billion in existing
obligations.
</p>
</div>
<!-- Process Diagram -->
<div class="leverage-diagram">
<div class="diagram-step">
<div class="step-icon">
<i class="fas fa-hand-holding-dollar"></i>
</div>

<span class="step-label">Debt Era</span>
<span class="step-desc">Borrow to Grow</span>
</div>
<div class="diagram-arrow"><i class="fas fa-chevron-right"></i></div>
<div class="diagram-step">
<div class="step-icon active">
<i class="fas fa-balance-scale"></i>
</div>
<span class="step-label">Inflection</span>
<span class="step-desc">Cash Flow Positive</span>
</div>
<div class="diagram-arrow"><i class="fas fa-chevron-right"></i></div>
<div class="diagram-step">
<div class="step-icon profit">
<i class="fas fa-sack-dollar"></i>
</div>
<span class="step-label">Cash Machine</span>
<span class="step-desc">Self-Funding</span>
</div>
</div>
</div>
</div>
<div class="concept-card" style="border-left-color: #0a1f44;">
<div class="card-content">
<h3 class="card-title" style="font-size: 18px;"><i class="fas fa-chart-pie"></i> Shareholder
Returns</h3>
<p class="body-text">
The focus has shifted from survival to capital return. With content costs
covered, excess cash is now directed toward massive share buybacks (~$9.1B).

</p>
</div>
</div>
</div>
<!-- Right Panel -->
<div class="right-panel">
<h3 class="panel-title">2025 Cash Allocation</h3>
<div class="chart-container">
<canvas id="allocationChart"></canvas>
</div>
<div class="revenue-list">
<div class="revenue-item">
<div class="rev-label-group">
<div class="color-dot" style="background-color: #00d2d3;"></div>
<div>
<span class="rev-name">Share Buybacks</span>
<span class="rev-desc">Returning value to shareholders</span>
</div>
</div>
<div class="rev-value">
<span class="rev-amount">~$9.1B</span>
</div>
</div>
<div class="revenue-item">
<div class="rev-label-group">
<div class="color-dot" style="background-color: #ff9f43;"></div>
<div>
<span class="rev-name">Debt Repayment</span>

<span class="rev-desc">Deleveraging balance sheet</span>
</div>
</div>
<div class="rev-value">
<span class="rev-amount">$1.8B</span>
</div>
</div>
<div class="revenue-item" style="border-bottom: none;">
<div class="rev-label-group">
<div class="color-dot" style="background-color: #a29bfe;"></div>
<div>
<span class="rev-name">New Debt</span>
<span class="rev-desc">Raised in 2025</span>
</div>
</div>
<div class="rev-value">
<span class="rev-amount">$0</span>
</div>
</div>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">07</div>
<div class="source-text">Source: Netflix Financial Reports (2025)</div>
</div>
</div>

<script>
// Chart.js Configuration
const ctx = document.getElementById('allocationChart').getContext('2d');
const allocationChart = new Chart(ctx, {
type: 'doughnut',
data: {
labels: ['Share Buybacks', 'Debt Repayment'],
datasets: [{
data: [9.1, 1.8],
backgroundColor: [
'#00d2d3', // Cyan/Teal
'#ff9f43' // Orange
],
borderWidth: 0,
hoverOffset: 4
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
cutout: '70%',
plugins: {
legend: {
display: false
},
tooltip: {
callbacks: {
label: function(context) {

return context.label + ': $' + context.raw + 'B';
}
}
}
}
}
});
</script>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;

overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 20px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;

align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

.content-wrapper {
flex: 1;
display: flex;
padding: 20px 80px 40px;
gap: 40px;
}

/* Left Column: Metrics Table */
.table-column {
flex: 0 0 62%;

display: flex;
flex-direction: column;
background: white;
border-radius: 12px;
box-shadow: 0 4px 20px rgba(0,0,0,0.05);
padding: 24px;
border-top: 5px solid #0a1f44;
}

.table-header {
display: flex;
justify-content: space-between;
align-items: center;
padding-bottom: 16px;
border-bottom: 2px solid #e2e8f0;
margin-bottom: 8px;
}

.table-title {
font-family: 'Playfair Display', serif;
font-size: 20px;
color: #0a1f44;
display: flex;
align-items: center;
gap: 10px;
}

.data-row {

display: flex;
flex-direction: column; /* Changed for text content */
padding: 16px 16px;
border-bottom: 1px solid #f1f5f9;
transition: background-color 0.2s;
}

.data-row:last-child {
border-bottom: none;
}

.data-row:hover {
background-color: #f8fafc;
}

.data-row.highlight {
background-color: #f0fdfa;
border-radius: 6px;
margin-bottom: 4px;
border-bottom: none;
}

.row-header {
display: flex;
justify-content: space-between;
align-items: center;
margin-bottom: 6px;
}

.row-label {
font-size: 16px;
color: #0a1f44;
font-weight: 700;
display: flex;
align-items: center;
gap: 8px;
}

.row-formula {
font-size: 13px;
font-family: 'Courier New', monospace;
background-color: #e2e8f0;
padding: 2px 8px;
border-radius: 4px;
color: #475569;
font-weight: 600;
}

.row-definition {
font-size: 14px;
color: #475569;
line-height: 1.4;
padding-left: 24px; /* Align with text start */
}

.metric-icon {

color: #008080;
width: 16px;
text-align: center;
}

/* Right Column: Key Highlights */
.highlights-column {
flex: 1;
display: flex;
flex-direction: column;
gap: 20px;
}

.highlight-card {
background-color: #f8fafc;
border-radius: 12px;
padding: 24px;
border-left: 4px solid #008080;
position: relative;
}

.card-icon {
width: 40px;
height: 40px;
background-color: white;
border-radius: 50%;
display: flex;
align-items: center;

justify-content: center;
color: #008080;
font-size: 18px;
box-shadow: 0 2px 10px rgba(0,0,0,0.05);
margin-bottom: 12px;
}

.card-title {
font-family: 'Playfair Display', serif;
font-size: 18px;
color: #0a1f44;
margin-bottom: 8px;
}

.card-text {
font-size: 14px;
color: #475569;
line-height: 1.6;
}

.equation-box {
margin-top: 15px;
padding: 12px;
background-color: #fff;
border: 1px dashed #cbd5e1;
border-radius: 6px;
text-align: center;
}

.equation-text {
font-size: 14px;
font-weight: 600;
color: #0a1f44;
}

.equation-sub {
font-size: 11px;
color: #64748b;
margin-top: 4px;
display: block;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}

/* Badge */
.status-badge {
background-color: #dbeafe;
color: #1e40af;
padding: 4px 8px;
border-radius: 4px;
font-size: 11px;
font-weight: 600;
text-transform: uppercase;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Streaming Economics</span>
</div>
<h1 class="main-heading">The Financial Language of Streaming</h1>

</div>
<div class="content-wrapper">
<!-- Table Column -->
<div class="table-column">
<div class="table-header">
<div class="table-title">
<i class="fas fa-calculator"></i>
<span>Key Performance Indicators</span>
</div>
<span class="status-badge">Core Metrics</span>
</div>
<!-- Metric 1: ARM -->
<div class="data-row">
<div class="row-header">
<span class="row-label"><i class="fas fa-users-viewfinder metric-icon"></i> ARM (Average
Revenue per Membership)</span>
<span class="row-formula">Revenue / Paid Members</span>
</div>
<p class="row-definition">
The total streaming revenue generated divided by the average number of paid
memberships. This measures monetization efficiency per user.
</p>
</div>
<!-- Metric 2: Churn Rate -->
<div class="data-row highlight">
<div class="row-header">
<span class="row-label"><i class="fas fa-door-open metric-icon"></i> Churn Rate</span>
<span class="row-formula">% Cancels / Month</span>
</div>

<p class="row-definition">
The percentage of subscribers who cancel their subscription within a given
period. Low churn indicates high product stickiness and content quality.
</p>
</div>
<!-- Metric 3: CLV -->
<div class="data-row">
<div class="row-header">
<span class="row-label"><i class="fas fa-infinity metric-icon"></i> CLV (Customer Lifetime
Value)</span>
<span class="row-formula">(Margin × Tenure) - Costs</span>
</div>
<p class="row-definition">
The total net profit attributed to the entire future relationship with a customer. It
represents the upper limit of what should be spent to acquire a user.
</p>
</div>
<!-- Metric 4: SAC -->
<div class="data-row">
<div class="row-header">
<span class="row-label"><i class="fas fa-magnet metric-icon"></i> SAC (Subscriber
Acquisition Cost)</span>
<span class="row-formula">Marketing Spend / New Adds</span>
</div>
<p class="row-definition">
The aggregate cost to acquire a single new subscriber. This includes marketing,
advertising, and promotional spending divided by gross additions.
</p>
</div>

</div>
<!-- Highlights Column -->
<div class="highlights-column">
<!-- Highlight 1 -->
<div class="highlight-card">
<div class="card-icon">
<i class="fas fa-balance-scale"></i>
</div>
<h3 class="card-title">The Golden Ratio</h3>
<p class="card-text">
The health of a streaming business is fundamentally determined by the
relationship between Lifetime Value and Acquisition Cost.
</p>
<div class="equation-box">
<span class="equation-text">LTV : SAC &gt; 3:1</span>
<span class="equation-sub">Target Ratio for Healthy Growth</span>
</div>
</div>
<!-- Highlight 2 -->
<div class="highlight-card" style="border-left-color: #0a1f44;">
<div class="card-icon" style="color: #0a1f44;">
<i class="fas fa-chart-line"></i>
</div>
<h3 class="card-title">Strategic Implications</h3>
<p class="card-text">
Netflix optimizes for <strong>ARM</strong> through pricing power and adtiers, while Amazon uses Video to boost <strong>Ecosystem CLV</strong>, making their SAC
tolerance much higher.
</p>

</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">08</div>
<div class="source-text">Source: Industry Analysis, Company Filings</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;

width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 10px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #FF9900; /* Amazon Orange */
margin-bottom: 10px;

text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #FF9900;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

/* Main Content Layout */
.content-wrapper {
display: flex;
flex: 1;
padding: 20px 80px 40px;
gap: 40px;
}

/* Left Panel */
.left-panel {
flex: 0 0 55%;
display: flex;
flex-direction: column;
gap: 20px;
}

.concept-card {
background-color: white;
border-radius: 12px;
padding: 24px;
box-shadow: 0 4px 15px rgba(0,0,0,0.05);
border-left: 5px solid #FF9900;
position: relative;
overflow: hidden;
}

.card-bg-icon {
position: absolute;
right: -20px;
bottom: -20px;
font-size: 120px;
color: #f1f5f9;
z-index: 0;
}

.card-content {

position: relative;
z-index: 1;
}

.card-title {
font-family: 'Playfair Display', serif;
font-size: 22px;
color: #0a1f44;
margin-bottom: 12px;
display: flex;
align-items: center;
gap: 10px;
}

.highlight-box {
background-color: #fff8e1;
padding: 12px 16px;
border-radius: 8px;
margin: 12px 0;
border-left: 3px solid #FF9900;
}

.highlight-text {
color: #d35400;
font-weight: 600;
font-size: 14px;
}

.body-text {
color: #475569;
font-size: 14px;
line-height: 1.6;
}

/* Diagram for Flywheel */
.flywheel-diagram {
display: flex;
align-items: center;
background: #f8fafc;
border-radius: 12px;
padding: 20px;
margin-top: 10px;
justify-content: space-between;
}

.diagram-step {
text-align: center;
width: 30%;
position: relative;
}

.step-icon {
width: 50px;
height: 50px;
background: white;
border: 2px solid #cbd5e1;

border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
margin: 0 auto 10px;
color: #64748b;
font-size: 20px;
transition: all 0.3s;
}

.step-icon.active {
border-color: #FF9900;
color: #FF9900;
background: #fffdf5;
}

.step-icon.profit {
border-color: #0a1f44;
color: white;
background: #0a1f44;
}

.step-label {
font-size: 12px;
font-weight: 700;
color: #334155;
display: block;
}

.step-desc {
font-size: 11px;
color: #64748b;
margin-top: 4px;
display: block;
}

.diagram-arrow {
color: #cbd5e1;
font-size: 18px;
}

/* Right Panel: Financials */
.right-panel {
flex: 1;
background-color: #0a1f44;
border-radius: 16px;
padding: 30px;
color: white;
display: flex;
flex-direction: column;
}

.panel-title {
font-family: 'Playfair Display', serif;
font-size: 24px;
margin-bottom: 20px;

border-bottom: 1px solid rgba(255,255,255,0.2);
padding-bottom: 15px;
}

.chart-container {
flex: 1;
position: relative;
max-height: 220px;
width: 100%;
display: flex;
justify-content: center;
margin-bottom: 20px;
}

.financial-list {
display: flex;
flex-direction: column;
gap: 15px;
}

.financial-item {
display: flex;
justify-content: space-between;
align-items: flex-start;
padding-bottom: 10px;
border-bottom: 1px solid rgba(255,255,255,0.1);
}

.fin-label-group {
display: flex;
align-items: center;
gap: 10px;
}

.color-dot {
width: 12px;
height: 12px;
border-radius: 50%;
}

.fin-name {
font-weight: 600;
font-size: 15px;
display: block;
}

.fin-desc {
font-size: 12px;
opacity: 0.7;
display: block;
margin-top: 2px;
}

.fin-value {
text-align: right;
}

.fin-amount {
font-weight: 700;
font-size: 16px;
display: block;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Aggregator Model</span>
</div>
<h1 class="main-heading">Amazon Prime: The Business Model</h1>
</div>
<div class="content-wrapper">
<!-- Left Panel -->
<div class="left-panel">
<div class="concept-card">
<i class="fas fa-cubes card-bg-icon"></i>
<div class="card-content">
<h3 class="card-title"><i class="fas fa-chess-rook"></i> The Strategy: "The Bundle as a
Moat"</h3>
<p class="body-text">
Unlike Netflix, Prime Video is <strong>NOT</strong> a standalone profit center.
Its primary purpose is to serve as a high-value retention tool that strengthens the overall
Prime membership ecosystem.
</p>
<div class="highlight-box">
<p class="highlight-text">
<i class="fas fa-lightbulb mr-2"></i>Key Insight
</p>
<p class="body-text" style="font-size: 13px; margin-top: 4px; color: #5d4037;">

"Video is a sunk cost used to reduce churn for the high-margin shipping and
retail business."
</p>
</div>
<!-- Process Diagram -->
<div class="flywheel-diagram">
<div class="diagram-step">
<div class="step-icon active">
<i class="fas fa-play"></i>
</div>
<span class="step-label">Video Content</span>
<span class="step-desc">Loss Leader</span>
</div>
<div class="diagram-arrow"><i class="fas fa-chevron-right"></i></div>
<div class="diagram-step">
<div class="step-icon profit">
<i class="fas fa-user-check"></i>
</div>
<span class="step-label">Retention</span>
<span class="step-desc">Renew Prime</span>
</div>
<div class="diagram-arrow"><i class="fas fa-chevron-right"></i></div>
<div class="diagram-step">
<div class="step-icon">
<i class="fas fa-shopping-cart"></i>
</div>
<span class="step-label">Ecosystem Spend</span>
<span class="step-desc">Retail &amp; AWS</span>

</div>
</div>
</div>
</div>
<div class="concept-card" style="border-left-color: #0a1f44;">
<div class="card-content">
<h3 class="card-title" style="font-size: 18px;"><i class="fas fa-bullseye"></i> Goal: Ecosystem
CLV</h3>
<p class="body-text">
Success isn't measured by box office hits, but by the <strong>Customer
Lifetime Value (CLV)</strong> of a Prime member who shops more because they stay for the
video.
</p>
</div>
</div>
</div>
<!-- Right Panel -->
<div class="right-panel">
<h3 class="panel-title">The Financial Equation (2024)</h3>
<div class="chart-container">
<canvas id="financialChart"></canvas>
</div>
<div class="financial-list">
<div class="financial-item">
<div class="fin-label-group">
<div class="color-dot" style="background-color: #FF9900;"></div>
<div>
<span class="fin-name">Revenue Bucket</span>
<span class="fin-desc">Global Subscription Services</span>

</div>
</div>
<div class="fin-value">
<span class="fin-amount">~$44.4 Billion</span>
</div>
</div>
<div class="financial-item" style="border-bottom: none;">
<div class="fin-label-group">
<div class="color-dot" style="background-color: #00d2d3;"></div>
<div>
<span class="fin-name">Cost Bucket</span>
<span class="fin-desc">Video &amp; Music Content Spend</span>
</div>
</div>
<div class="fin-value">
<span class="fin-amount">~$20.4 Billion</span>
</div>
</div>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">09</div>
<div class="source-text">Source: Amazon Financial Reports (2024 Estimates)</div>
</div>
</div>
<script>

// Chart.js Configuration
const ctx = document.getElementById('financialChart').getContext('2d');
const financialChart = new Chart(ctx, {
type: 'bar',
data: {
labels: ['Revenue (Subs)', 'Content Cost'],
datasets: [{
label: 'Billions ($)',
data: [44.4, 20.4],
backgroundColor: [
'#FF9900', // Amazon Orange
'#00d2d3' // Teal
],
borderRadius: 8,
barPercentage: 0.6
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
plugins: {
legend: {
display: false
},
tooltip: {
callbacks: {
label: function(context) {
return '$' + context.raw + ' Billion';

}
}
}
},
scales: {
y: {
beginAtZero: true,
grid: {
color: 'rgba(255, 255, 255, 0.1)'
},
ticks: {
color: 'rgba(255, 255, 255, 0.7)',
callback: function(value) {
return '$' + value + 'B';
}
}
},
x: {
grid: {
display: false
},
ticks: {
color: 'white',
font: {
family: 'Montserrat',
weight: '600'
}
}

}
}
}
});
</script>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;

}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 20px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

/* Comparison Container */
.comparison-wrapper {
flex: 1;
padding: 10px 80px 40px;
display: flex;
flex-direction: column;
}

.headers-row {
display: flex;
margin-bottom: 15px;
}

.header-card {
flex: 1;
padding: 20px;
border-radius: 12px 12px 0 0;
display: flex;
align-items: center;
justify-content: center;
gap: 15px;
color: white;
box-shadow: 0 4px 6px rgba(0,0,0,0.1);
position: relative;
}

.netflix-header {
background-color: #0a1f44; /* Navy */
margin-right: 2px; /* Slight gap for visual separation */
border-bottom: 4px solid #e50914; /* Brand accent hint */
}

.amazon-header {
background-color: #008080; /* Teal */
margin-left: 2px;
border-bottom: 4px solid #ff9900; /* Brand accent hint */
}

.header-icon {
font-size: 24px;
}

.header-text {
text-align: left;
}

.company-name {
font-family: 'Playfair Display', serif;
font-size: 22px;
display: block;
}

.company-type {
font-size: 12px;
text-transform: uppercase;
letter-spacing: 1px;
opacity: 0.8;
display: block;
}

/* Comparison Table Grid */
.comparison-table {
display: flex;
flex-direction: column;
gap: 8px;
}

.comparison-row {
display: flex;

align-items: stretch;
background-color: white;
border-radius: 8px;
overflow: hidden;
box-shadow: 0 2px 5px rgba(0,0,0,0.03);
min-height: 65px;
border: 1px solid #f1f5f9;
}

.comparison-row:hover {
transform: translateY(-1px);
box-shadow: 0 4px 10px rgba(0,0,0,0.05);
border-color: #e2e8f0;
transition: all 0.2s ease;
}

.col-left, .col-right {
flex: 1;
padding: 15px 25px;
display: flex;
align-items: center;
font-size: 14px;
color: #334155;
line-height: 1.4;
}

.col-left {
justify-content: flex-end;

text-align: right;
border-right: 1px solid #f1f5f9;
}

.col-right {
justify-content: flex-start;
text-align: left;
border-left: 1px solid #f1f5f9;
}

.col-center {
flex: 0 0 160px;
background-color: #f8fafc;
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;
padding: 10px;
color: #64748b;
}

.dimension-icon {
font-size: 16px;
margin-bottom: 4px;
color: #0a1f44;
}

.dimension-label {

font-size: 11px;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 0.5px;
text-align: center;
}

/* Specific Highlight Styles */
.highlight-text {
font-weight: 600;
color: #0a1f44;
}

.sub-text {
display: block;
font-size: 12px;
color: #64748b;
margin-top: 2px;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
margin-top: auto;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Strategic Divergence</span>
</div>
<h1 class="main-heading">Pure-Play vs. Ecosystem Models</h1>
</div>
<!-- Comparison Wrapper -->
<div class="comparison-wrapper">
<!-- Headers -->

<div class="headers-row">
<!-- Left Header -->
<div class="header-card netflix-header">
<i class="fas fa-play-circle header-icon"></i>
<div class="header-text">
<span class="company-name">Netflix</span>
<span class="company-type">The Specialist</span>
</div>
</div>
<!-- Spacer for Center Column -->
<div style="flex: 0 0 160px;"></div>
<!-- Right Header -->
<div class="header-card amazon-header">
<i class="fas fa-box-open header-icon"></i>
<div class="header-text">
<span class="company-name">Amazon Prime</span>
<span class="company-type">The Aggregator</span>
</div>
</div>
</div>
<!-- Table Rows -->
<div class="comparison-table">
<!-- Row 1: Primary Goal -->
<div class="comparison-row">
<div class="col-left">
<div>
<span class="highlight-text">Engagement Focus</span>
<span class="sub-text">Maximize time spent watching</span>

</div>
</div>
<div class="col-center">
<i class="fas fa-bullseye dimension-icon"></i>
<span class="dimension-label">Primary Goal</span>
</div>
<div class="col-right">
<div>
<span class="highlight-text">Retention Focus</span>
<span class="sub-text">Renewing the Prime Bundle</span>
</div>
</div>
</div>
<!-- Row 2: Revenue Source -->
<div class="comparison-row">
<div class="col-left">
<div>
<span class="highlight-text">100% Streaming</span>
<span class="sub-text">Subscriptions + Advertising</span>
</div>
</div>
<div class="col-center">
<i class="fas fa-wallet dimension-icon"></i>
<span class="dimension-label">Revenue Source</span>
</div>
<div class="col-right">
<div>
<span class="highlight-text">Diversified Mix</span>

<span class="sub-text">Retail, Cloud (AWS), Ads</span>
</div>
</div>
</div>
<!-- Row 3: Content Strategy -->
<div class="comparison-row">
<div class="col-left">
<div>
<span class="highlight-text">"Must-Watch Hits"</span>
<span class="sub-text">Drivers of new sign-ups</span>
</div>
</div>
<div class="col-center">
<i class="fas fa-film dimension-icon"></i>
<span class="dimension-label">Content Strategy</span>
</div>
<div class="col-right">
<div>
<span class="highlight-text">"Good Enough"</span>
<span class="sub-text">Increases perceived bundle value</span>
</div>
</div>
</div>
<!-- Row 4: Pricing Power -->
<div class="comparison-row">
<div class="col-left">
<div>
<span class="highlight-text" style="color: #059669;">High Power</span>

<span class="sub-text">Can raise prices independently</span>
</div>
</div>
<div class="col-center">
<i class="fas fa-tag dimension-icon"></i>
<span class="dimension-label">Pricing Power</span>
</div>
<div class="col-right">
<div>
<span class="highlight-text" style="color: #d97706;">Low Power</span>
<span class="sub-text">Bundled price hard to change</span>
</div>
</div>
</div>
<!-- Row 5: Churn Risk -->
<div class="comparison-row">
<div class="col-left">
<div>
<span class="highlight-text" style="color: #dc2626;">High Sensitivity</span>
<span class="sub-text">Users leave if content quality drops</span>
</div>
</div>
<div class="col-center">
<i class="fas fa-user-minus dimension-icon"></i>
<span class="dimension-label">Churn Risk</span>
</div>
<div class="col-right">
<div>

<span class="highlight-text" style="color: #059669;">Low Sensitivity</span>
<span class="sub-text">Sticky due to Shipping/AWS benefits</span>
</div>
</div>
</div>
<!-- Row 6: Valuation Metric -->
<div class="comparison-row">
<div class="col-left">
<div>
<span class="highlight-text">Operating Margin / FCF</span>
<span class="sub-text">Pure media economics</span>
</div>
</div>
<div class="col-center">
<i class="fas fa-chart-pie dimension-icon"></i>
<span class="dimension-label">Valuation Metric</span>
</div>
<div class="col-right">
<div>
<span class="highlight-text">Ecosystem CLV</span>
<span class="sub-text">Total spend across Amazon</span>
</div>
</div>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">

<div class="page-number">10</div>
<div class="source-text">Source: Comparative Strategy Analysis, 2026 Industry Report</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;

}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 10px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #d35400; /* Burnt Orange for Sun TV */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #d35400;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

/* Main Content Layout */
.content-wrapper {
display: flex;
flex: 1;
padding: 20px 80px 40px;
gap: 40px;
}

/* Left Panel: Strategy & Model */
.left-panel {
flex: 0 0 55%;
display: flex;
flex-direction: column;

gap: 20px;
}

.concept-card {
background-color: white;
border-radius: 12px;
padding: 24px;
box-shadow: 0 4px 15px rgba(0,0,0,0.05);
border-left: 5px solid #d35400;
position: relative;
overflow: hidden;
}

.card-bg-icon {
position: absolute;
right: -20px;
bottom: -20px;
font-size: 120px;
color: #fcece4;
z-index: 0;
opacity: 0.5;
}

.card-content {
position: relative;
z-index: 1;
}

.card-title {
font-family: 'Playfair Display', serif;
font-size: 22px;
color: #0a1f44;
margin-bottom: 12px;
display: flex;
align-items: center;
gap: 10px;
}

.highlight-box {
background-color: #fff5f0;
padding: 12px 16px;
border-radius: 8px;
margin: 12px 0;
border-left: 3px solid #d35400;
}

.highlight-text {
color: #a04000;
font-weight: 600;
font-size: 14px;
}

.body-text {
color: #475569;
font-size: 14px;
line-height: 1.6;

}

/* Strategy Comparison Diagram */
.strategy-diagram {
display: flex;
gap: 15px;
margin-top: 15px;
}

.strategy-box {
flex: 1;
background: #f8fafc;
border-radius: 8px;
padding: 15px;
text-align: center;
border: 1px solid #e2e8f0;
}

.strategy-box.sun {
background: #fff5f0;
border-color: #ffd8c2;
}

.s-icon {
font-size: 24px;
margin-bottom: 8px;
color: #64748b;
}

.strategy-box.sun .s-icon {
color: #d35400;
}

.s-title {
font-weight: 700;
font-size: 13px;
display: block;
margin-bottom: 4px;
color: #334155;
}

.s-desc {
font-size: 11px;
color: #64748b;
line-height: 1.4;
display: block;
}

/* Right Panel: Financials */
.right-panel {
flex: 1;
background-color: #0a1f44;
border-radius: 16px;
padding: 30px;
color: white;
display: flex;

flex-direction: column;
position: relative;
overflow: hidden;
}

/* Background pattern for right panel */
.bg-pattern {
position: absolute;
top: 0;
right: 0;
width: 100%;
height: 100%;
background-image: radial-gradient(#ffffff 1px, transparent 1px);
background-size: 20px 20px;
opacity: 0.05;
z-index: 0;
}

.panel-content {
position: relative;
z-index: 1;
}

.panel-title {
font-family: 'Playfair Display', serif;
font-size: 24px;
margin-bottom: 25px;
border-bottom: 1px solid rgba(255,255,255,0.2);

padding-bottom: 15px;
}

.financial-grid {
display: grid;
grid-template-columns: 1fr;
gap: 20px;
}

.stat-item {
background: rgba(255,255,255,0.1);
border-radius: 10px;
padding: 15px;
border-left: 4px solid #f39c12; /* Gold/Yellow for sun theme */
}

.stat-label {
font-size: 13px;
text-transform: uppercase;
letter-spacing: 1px;
opacity: 0.8;
margin-bottom: 5px;
display: block;
}

.stat-value {
font-size: 28px;
font-weight: 700;

display: block;
color: #ffffff;
}

.stat-sub {
font-size: 12px;
color: #f39c12;
margin-top: 5px;
display: block;
font-weight: 500;
}

.cash-reserve-box {
margin-top: 25px;
background: rgba(243, 156, 18, 0.2);
border: 1px solid rgba(243, 156, 18, 0.5);
border-radius: 10px;
padding: 20px;
text-align: center;
}

.cr-icon {
font-size: 24px;
color: #f39c12;
margin-bottom: 10px;
}

.cr-value {

font-size: 32px;
font-weight: 700;
color: #fff;
display: block;
}

.cr-label {
font-size: 14px;
opacity: 0.9;
display: block;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;

color: #94a3b8;
font-style: italic;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Traditional Fortress Model</span>
</div>
<h1 class="main-heading">Sun TV Network: The Regional Fortress</h1>
</div>
<div class="content-wrapper">
<!-- Left Panel -->
<div class="left-panel">
<div class="concept-card">
<i class="fas fa-chess-rook card-bg-icon"></i>
<div class="card-content">
<h3 class="card-title"><i class="fas fa-shield-alt" style="color: #d35400;"></i> The "Fortress"
Strategy</h3>
<p class="body-text">
Unlike global streamers burning cash on new hits, Sun TV relies on a massive
library of regional content that commands a loyal, sticky audience. They don't compete on
"New Global Hits"; they compete on "Habitual Regional Viewing".
</p>

<div class="highlight-box">
<p class="highlight-text">
<i class="fas fa-film mr-2"></i>Content Advantage: Zero Marginal Cost
</p>
<p class="body-text" style="font-size: 13px; margin-top: 4px;">
Sun TV owns perpetual rights to 10,000+ South Indian movies. Re-running
classics like "Baasha" or "Muthu" captures huge viewership share at effectively zero cost.
</p>
</div>
<!-- Strategy Comparison -->
<div class="strategy-diagram">
<div class="strategy-box">
<i class="fas fa-globe-americas s-icon"></i>
<span class="s-title">Global Streamers</span>
<span class="s-desc">High Cash Burn<br/>New Hits Driven<br/>Variable Loyalty</span>
</div>
<div class="strategy-box sun">
<i class="fas fa-home s-icon"></i>
<span class="s-title">Sun TV Network</span>
<span class="s-desc">Low Cost / High Margin<br/>Habit Driven<br/>Regional
Monopoly</span>
</div>
</div>
</div>
</div>
<div class="concept-card" style="border-left-color: #0a1f44; padding: 20px;">
<div class="card-content">
<h3 class="card-title" style="font-size: 18px;"><i class="fas fa-balance-scale-right"></i>
Financial Health</h3>

<p class="body-text">
While global players struggle with debt, Sun TV operates with <strong>Zero
Debt</strong> and massive cash reserves, insulating it from interest rate shocks.
</p>
</div>
</div>
</div>
<!-- Right Panel -->
<div class="right-panel">
<div class="bg-pattern"></div>
<div class="panel-content">
<h3 class="panel-title">Financial Powerhouse (Q3 FY25)</h3>
<div class="financial-grid">
<div class="stat-item">
<span class="stat-label">Quarterly Revenue</span>
<span class="stat-value">₹827.87 Cr</span>
<span class="stat-sub"><i class="fas fa-arrow-up"></i> 4.32% Growth</span>
</div>
<div class="stat-item">
<span class="stat-label">EBITDA</span>
<span class="stat-value">₹409.79 Cr</span>
<span class="stat-sub">~49.5% Margin (Industry Leading)</span>
</div>
<div class="stat-item">
<span class="stat-label">Profit After Tax (PAT)</span>
<span class="stat-value">₹316.44 Cr</span>
<span class="stat-sub">Consistent Profitability</span>
</div>

</div>
<div class="cash-reserve-box">
<i class="fas fa-piggy-bank cr-icon"></i>
<span class="cr-value">~₹5,000 Cr+</span>
<span class="cr-label">Cash Reserves (Zero Debt)</span>
</div>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">11</div>
<div class="source-text">Source: Sun TV Financial Reports (Q3 FY25), Investor
Presentations</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 20px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

.content-wrapper {
flex: 1;

display: flex;
padding: 20px 80px 40px;
gap: 40px;
}

/* Left Column: Revenue Table */
.table-column {
flex: 0 0 60%;
display: flex;
flex-direction: column;
background: white;
border-radius: 12px;
box-shadow: 0 4px 20px rgba(0,0,0,0.05);
padding: 24px;
border-top: 5px solid #0a1f44;
}

.table-header {
display: flex;
justify-content: space-between;
align-items: center;
padding-bottom: 16px;
border-bottom: 2px solid #e2e8f0;
margin-bottom: 16px;
}

.table-title {
font-family: 'Playfair Display', serif;

font-size: 20px;
color: #0a1f44;
display: flex;
align-items: center;
gap: 10px;
}

.data-row {
display: flex;
justify-content: space-between;
align-items: center;
padding: 12px 16px;
border-bottom: 1px solid #f1f5f9;
transition: background-color 0.2s;
}

.data-row:last-child {
border-bottom: none;
}

.data-row:hover {
background-color: #f8fafc;
}

.data-row.highlight {
background-color: #f0fdfa;
border-radius: 6px;
margin-bottom: 4px;

border-bottom: none;
}

.row-label {
font-size: 15px;
color: #334155;
font-weight: 500;
display: flex;
align-items: center;
gap: 10px;
}

.row-icon {
color: #008080;
width: 20px;
text-align: center;
}

.row-value {
font-size: 16px;
font-weight: 700;
color: #0a1f44;
}

.sub-text {
font-size: 12px;
color: #64748b;
margin-left: 8px;

font-weight: 400;
}

/* Right Column: Key Highlights */
.highlights-column {
flex: 1;
display: flex;
flex-direction: column;
gap: 20px;
}

.highlight-card {
background-color: #f8fafc;
border-radius: 12px;
padding: 24px;
border-left: 4px solid #008080;
position: relative;
}

.card-icon {
width: 40px;
height: 40px;
background-color: white;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
color: #008080;

font-size: 18px;
box-shadow: 0 2px 10px rgba(0,0,0,0.05);
margin-bottom: 12px;
}

.card-title {
font-family: 'Playfair Display', serif;
font-size: 18px;
color: #0a1f44;
margin-bottom: 8px;
}

.card-text {
font-size: 14px;
color: #475569;
line-height: 1.6;
}

.margin-metric {
display: flex;
align-items: center;
justify-content: space-between;
margin-top: 15px;
padding-top: 15px;
border-top: 1px solid #e2e8f0;
}

.metric-label {

font-size: 12px;
color: #64748b;
text-transform: uppercase;
letter-spacing: 0.5px;
}

.metric-val {
font-size: 20px;
font-weight: 700;
color: #0a1f44;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;

color: #94a3b8;
font-style: italic;
}

/* Badge */
.status-badge {
background-color: #dcfce7;
color: #166534;
padding: 4px 8px;
border-radius: 4px;
font-size: 11px;
font-weight: 600;
text-transform: uppercase;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Revenue Composition</span>
</div>
<h1 class="main-heading">Sun TV: The Four Pillars of Revenue</h1>
</div>
<div class="content-wrapper">

<!-- Table Column -->
<div class="table-column">
<div class="table-header">
<div class="table-title">
<i class="fas fa-layer-group"></i>
<span>Core &amp; Growth Segments</span>
</div>
<span class="status-badge">FY25 Performance</span>
</div>
<!-- Core Media Section -->
<div class="data-row" style="background-color: #f1f5f9; padding: 8px 16px;">
<span class="row-label" style="font-weight: 700; color: #0a1f44;">TRADITIONAL
MEDIA</span>
</div>
<div class="data-row">
<span class="row-label"><i class="fas fa-bullhorn row-icon"></i>Advertising <span
class="sub-text">(Volatile but High Margin)</span></span>
<span class="row-value">₹291 Cr <span class="sub-text" style="font-weight:400; marginleft:0;">(Q3 '25)</span></span>
</div>
<div class="data-row">
<span class="row-label"><i class="fas fa-satellite-dish row-icon"></i>Subscription <span
class="sub-text">(Cable / DTH)</span></span>
<span class="row-value">+8.8% <span class="sub-text" style="font-weight:400; marginleft:0;">(Domestic Growth)</span></span>
</div>
<!-- Growth Engines Section -->
<div class="data-row" style="background-color: #f1f5f9; padding: 8px 16px; margin-top:
10px;">

<span class="row-label" style="font-weight: 700; color: #0a1f44;">GROWTH
ENGINES</span>
</div>
<div class="data-row highlight">
<span class="row-label"><i class="fas fa-cricket row-icon"></i>Sports Franchise <span
class="sub-text">(IPL &amp; Global T20)</span></span>
<span class="row-value">₹582 Cr <span class="sub-text" style="font-weight:400; marginleft:0;">(9 Months)</span></span>
</div>
<div class="data-row highlight">
<span class="row-label"><i class="fas fa-film row-icon"></i>Movie Production <span
class="sub-text">(Rights &amp; Box Office)</span></span>
<span class="row-value">10,000+ <span class="sub-text" style="font-weight:400; marginleft:0;">Titles</span></span>
</div>
</div>
<!-- Highlights Column -->
<div class="highlights-column">
<!-- Highlight 1 -->
<div class="highlight-card">
<div class="card-icon">
<i class="fas fa-infinity"></i>
</div>
<h3 class="card-title">The "Zero Cost" Advantage</h3>
<p class="card-text">
Sun TV owns perpetual rights to over 10,000 South Indian movies. Re-running
classics like "Baasha" generates ~20% viewership share at effectively zero marginal cost.
</p>
</div>
<!-- Highlight 2 -->

<div class="highlight-card" style="border-left-color: #0a1f44;">
<div class="card-icon" style="color: #0a1f44;">
<i class="fas fa-trophy"></i>
</div>
<h3 class="card-title">Vertical Integration</h3>
<p class="card-text">
Unlike pure streamers, Sun TV produces hits (e.g., Jailer), captures Box Office
profit, then retains TV rights for its channels, creating a complete value chain.
</p>
<div class="margin-metric">
<span class="metric-label">EBITDA Margin</span>
<span class="metric-val">~49.5% <span style="font-size: 14px; font-weight: 400; color:
#64748b;">(Industry Leading)</span></span>
</div>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">12</div>
<div class="source-text">Source: Sun TV Network Financials Q3 FY25, Corporate
Filings</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
position: relative;
background-color: #ffffff;
}

.left-panel {
flex: 0 0 55%;
padding: 80px;
display: flex;
flex-direction: column;
justify-content: center;
z-index: 10;
}

.right-panel {
flex: 0 0 45%;
position: relative;
background-color: #0a1f44;
clip-path: polygon(15% 0, 100% 0, 100% 100%, 0% 100%);
display: flex;
align-items: center;
justify-content: center;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 20px;
text-transform: uppercase;
display: flex;
align-items: center;

gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 56px;
line-height: 1.1;
color: #0a1f44;
margin-bottom: 30px;
}

.content-box {
margin-top: 20px;
}

.bullet-point {
display: flex;
align-items: flex-start;
margin-bottom: 24px;
gap: 16px;
}

.bullet-icon {
width: 32px;
height: 32px;
background-color: #e6f2f2;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
color: #008080;
flex-shrink: 0;
font-size: 14px;
}

.bullet-text {
color: #475569;
font-size: 18px;
line-height: 1.5;
margin: 0;
}

.bullet-text strong {
color: #0a1f44;
font-weight: 600;
}

.image-overlay {
position: absolute;
top: 0;

left: 0;
width: 100%;
height: 100%;
/* Using a finance/investment themed image */
background-image: url("https://www.genspark.ai/image_placeholder.png");
background-size: cover;
background-position: center;
opacity: 0.2;
}

.stat-card {
background: rgba(255, 255, 255, 0.1);
backdrop-filter: blur(10px);
padding: 30px;
border-left: 4px solid #008080;
color: white;
width: 70%;
position: relative;
z-index: 20;
}

.stat-year {
font-size: 14px;
letter-spacing: 1px;
opacity: 0.8;
margin-bottom: 8px;
display: block;
}

.stat-value {
font-family: 'Playfair Display', serif;
font-size: 36px;
margin-bottom: 12px;
display: block;
}

.stat-desc {
font-size: 16px;
line-height: 1.4;
opacity: 0.9;
margin: 0;
}

.page-number {
position: absolute;
bottom: 40px;
left: 80px;
font-size: 14px;
color: #94a3b8;
font-family: 'Montserrat', sans-serif;
}


    </style>
    <div class="slide-container">

<div class="left-panel">
<div class="section-label">
<span class="section-line"></span>
<span>Market Shift</span>
</div>
<h1 class="main-heading">
From "Growth At All Costs" to ROIC
</h1>
<div class="content-box">
<div class="bullet-point">
<div class="bullet-icon"><i class="fas fa-history"></i></div>
<p class="bullet-text">
<strong>ZIRP Era (2019–2022):</strong> Near-zero interest rates fueled debt-financed
content wars where companies chased subscriber growth regardless of cost.
</p>
</div>
<div class="bullet-point">
<div class="bullet-icon"><i class="fas fa-bolt"></i></div>
<p class="bullet-text">
<strong>2026 Reality Check:</strong> Higher rates created a cost of capital shock. Investors
now demand Free Cash Flow (FCF) over mere growth metrics.
</p>
</div>
<div class="bullet-point">
<div class="bullet-icon"><i class="fas fa-balance-scale"></i></div>
<p class="bullet-text">
<strong>Consolidation Thesis:</strong> Survival is about "Amortization Arbitrage"—
lowering cost-per-user by spreading fixed content costs over a larger base.
</p>

</div>
</div>
<div class="page-number">13</div>
</div>
<div class="right-panel">
<div class="image-overlay"></div>
<div class="stat-card">
<span class="stat-year">THE NEW METRIC</span>
<span class="stat-value">Return on Invested Capital</span>
<p class="stat-desc">
The market is penalizing distressed conglomerates with high leverage, favoring
players who can self-fund content through operational cash flow.
</p>
</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 20px;
z-index: 10;

}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

/* Case Study Flow Layout */
.content-wrapper {
flex: 1;
display: flex;
flex-direction: column;
padding: 20px 80px 40px;
gap: 24px;
}

.flow-container {
display: flex;
justify-content: space-between;
align-items: stretch;
gap: 20px;
flex: 1;
}

/* Individual Stage Cards */
.stage-card {
flex: 1;
background-color: white;
border-radius: 12px;
box-shadow: 0 4px 15px rgba(0,0,0,0.05);
display: flex;
flex-direction: column;
position: relative;
overflow: hidden;
border-top: 6px solid;

transition: transform 0.2s;
}

.stage-card:hover {
transform: translateY(-2px);
box-shadow: 0 8px 25px rgba(0,0,0,0.08);
}

.card-header {
padding: 24px 24px 10px;
}

.stage-label {
font-size: 12px;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 1px;
margin-bottom: 8px;
display: block;
}

.stage-title {
font-family: 'Playfair Display', serif;
font-size: 22px;
color: #0a1f44;
line-height: 1.2;
margin-bottom: 5px;
}

.card-body {
padding: 10px 24px 24px;
flex: 1;
display: flex;
flex-direction: column;
gap: 15px;
}

.icon-container {
width: 50px;
height: 50px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size: 20px;
margin-bottom: 5px;
}

.bullet-point {
display: flex;
align-items: flex-start;
gap: 10px;
font-size: 14px;
color: #475569;
line-height: 1.5;
}

.bullet-icon {
margin-top: 5px;
font-size: 6px;
color: #cbd5e1;
}

/* Specific Card Styles */
.card-problem {
border-color: #ef4444; /* Red */
}
.card-problem .stage-label { color: #ef4444; }
.card-problem .icon-container { background-color: #fef2f2; color: #ef4444; }

.card-constraint {
border-color: #64748b; /* Slate */
}
.card-constraint .stage-label { color: #64748b; }
.card-constraint .icon-container { background-color: #f8fafc; color: #64748b; }

.card-solution {
border-color: #008080; /* Teal */
}
.card-solution .stage-label { color: #008080; }
.card-solution .icon-container { background-color: #f0fdfa; color: #008080; }

/* Arrows between cards */
.arrow-container {

display: flex;
align-items: center;
justify-content: center;
width: 20px;
color: #cbd5e1;
font-size: 24px;
}

/* Summary Box at Bottom */
.summary-box {
background-color: #0a1f44;
border-radius: 12px;
padding: 20px 30px;
color: white;
display: flex;
align-items: center;
gap: 30px;
margin-top: 10px;
}

.summary-label {
font-family: 'Playfair Display', serif;
font-size: 18px;
font-weight: 700;
white-space: nowrap;
color: #00d2d3;
border-right: 1px solid rgba(255,255,255,0.2);
padding-right: 30px;

}

.summary-text {
font-size: 14px;
line-height: 1.5;
opacity: 0.9;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
margin-top: auto;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>M&amp;A Case Study</span>
</div>
<h1 class="main-heading">Paramount's Merger with Skydance</h1>
</div>
<div class="content-wrapper">
<!-- Flow Cards -->
<div class="flow-container">
<!-- Card 1: The Problem -->
<div class="stage-card card-problem">
<div class="card-header">
<div class="icon-container">
<i class="fas fa-chart-line-down"></i>
</div>
<span class="stage-label">01. The Problem</span>
<h3 class="stage-title">Secular Decline &amp; The Growth Trap</h3>
</div>
<div class="card-body">
<div class="bullet-point">
<i class="fas fa-circle bullet-icon"></i>

<p><strong>Core Business Erosion:</strong> Paramount faced a structural decline in Linear
TV Media revenue (-6%), its primary cash cow.</p>
</div>
<div class="bullet-point">
<i class="fas fa-circle bullet-icon"></i>
<p><strong>Funding Gap:</strong> Desperately needed capital to fund the transition to
streaming, but core profits were shrinking.</p>
</div>
</div>
</div>
<!-- Arrow -->
<div class="arrow-container">
<i class="fas fa-chevron-right"></i>
</div>
<!-- Card 2: The Constraint -->
<div class="stage-card card-constraint">
<div class="card-header">
<div class="icon-container">
<i class="fas fa-anchor"></i>
</div>
<span class="stage-label">02. The Constraint</span>
<h3 class="stage-title">Debt Overhang &amp; Agency Costs</h3>
</div>
<div class="card-body">
<div class="bullet-point">
<i class="fas fa-circle bullet-icon"></i>
<p><strong>Financial Distress Costs:</strong> High debt levels meant cash flows were
earmarked for interest payments, not content investment.</p>
</div>

<div class="bullet-point">
<i class="fas fa-circle bullet-icon"></i>
<p><strong>Management Paralysis:</strong> "Agency Cost" prevented risky but necessary
growth bets because failure would trigger default.</p>
</div>
</div>
</div>
<!-- Arrow -->
<div class="arrow-container">
<i class="fas fa-chevron-right"></i>
</div>
<!-- Card 3: The Solution -->
<div class="stage-card card-solution">
<div class="card-header">
<div class="icon-container">
<i class="fas fa-hand-holding-medical"></i>
</div>
<span class="stage-label">03. The Solution</span>
<h3 class="stage-title">Equity Injection &amp; Re-Equitization</h3>
</div>
<div class="card-body">
<div class="bullet-point">
<i class="fas fa-circle bullet-icon"></i>
<p><strong>The Skydance Fix:</strong> David Ellison injects fresh equity to pay down debt,
effectively "re-equitizing" the balance sheet.</p>
</div>
<div class="bullet-point">
<i class="fas fa-circle bullet-icon"></i>

<p><strong>Restoring Credit:</strong> The move restores Investment Grade status,
lowering the cost of capital for future growth.</p>
</div>
</div>
</div>
</div>
<!-- Summary Footer -->
<div class="summary-box">
<div class="summary-label">Deal Logic</div>
<p class="summary-text">
The merger wasn't just about content scale; it was a financial engineering
necessity. The "Financial Distress Costs" of the debt outweighed the tax benefits, forcing a
sale to a partner capable of injecting pure equity.
</p>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">14</div>
<div class="source-text">Source: Merger Proxy Statement 2025, Financial Analysis</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */

.header {
padding: 40px 80px 20px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */

margin: 0;
}

.content-wrapper {
flex: 1;
display: flex;
padding: 20px 80px 40px;
gap: 40px;
}

/* Left Column: Balance Sheet Table */
.table-column {
flex: 0 0 60%;
display: flex;
flex-direction: column;
background: white;
border-radius: 12px;
box-shadow: 0 4px 20px rgba(0,0,0,0.05);
padding: 24px;
border-top: 5px solid #0a1f44;
}

.table-header {
display: flex;
justify-content: space-between;
align-items: center;
padding-bottom: 16px;
border-bottom: 2px solid #e2e8f0;

margin-bottom: 16px;
}

.table-title {
font-family: 'Playfair Display', serif;
font-size: 20px;
color: #0a1f44;
display: flex;
align-items: center;
gap: 10px;
}

.data-row {
display: flex;
justify-content: space-between;
align-items: center;
padding: 10px 16px;
border-bottom: 1px solid #f1f5f9;
transition: background-color 0.2s;
}

.data-row:last-child {
border-bottom: none;
}

.data-row:hover {
background-color: #f8fafc;
}

.data-row.highlight {
background-color: #fff1f2; /* Light red for liabilities warning */
border-radius: 6px;
margin-bottom: 4px;
border-bottom: none;
}

.data-row.highlight-green {
background-color: #f0fdfa; /* Light teal for assets */
border-radius: 6px;
margin-bottom: 4px;
border-bottom: none;
}

.row-label {
font-size: 15px;
color: #334155;
font-weight: 500;
}

.row-value {
font-size: 16px;
font-weight: 700;
color: #0a1f44;
}

.row-value.positive {

color: #059669; /* Green */
}

.row-value.negative {
color: #ef4444; /* Red */
}

.sub-text {
font-size: 12px;
color: #64748b;
margin-left: 8px;
font-weight: 400;
}

.section-header-row {
background-color: #f1f5f9;
padding: 8px 16px;
margin-top: 8px;
margin-bottom: 4px;
border-radius: 4px;
}

.section-header-text {
font-weight: 700;
color: #0a1f44;
font-size: 12px;
letter-spacing: 0.5px;
}

/* Right Column: Key Highlights */
.highlights-column {
flex: 1;
display: flex;
flex-direction: column;
gap: 20px;
}

.highlight-card {
background-color: #f8fafc;
border-radius: 12px;
padding: 24px;
border-left: 4px solid #008080;
position: relative;
flex: 1;
display: flex;
flex-direction: column;
}

.card-icon {
width: 40px;
height: 40px;
background-color: white;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;

color: #008080;
font-size: 18px;
box-shadow: 0 2px 10px rgba(0,0,0,0.05);
margin-bottom: 12px;
}

.card-title {
font-family: 'Playfair Display', serif;
font-size: 18px;
color: #0a1f44;
margin-bottom: 8px;
margin-top: 0;
}

.card-text {
font-size: 14px;
color: #475569;
line-height: 1.6;
margin: 0;
}

.valuation-metric {
display: flex;
align-items: center;
justify-content: space-between;
margin-top: auto;
padding-top: 15px;
border-top: 1px solid #e2e8f0;

}

.metric-label {
font-size: 12px;
color: #64748b;
text-transform: uppercase;
letter-spacing: 0.5px;
}

.metric-val {
font-size: 20px;
font-weight: 700;
color: #059669; /* Green for opportunity */
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}

/* Badge */
.status-badge {
background-color: #fee2e2; /* Light red */
color: #b91c1c; /* Dark red */
padding: 4px 8px;
border-radius: 4px;
font-size: 11px;
font-weight: 600;
text-transform: uppercase;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Target Analysis</span>
</div>

<h1 class="main-heading">Deconstructing Warner Bros. Discovery</h1>
</div>
<div class="content-wrapper">
<!-- Table Column -->
<div class="table-column">
<div class="table-header">
<div class="table-title">
<i class="fas fa-balance-scale"></i>
<span>Balance Sheet Anatomy</span>
</div>
<span class="status-badge">Distressed Profile</span>
</div>
<!-- Assets Section -->
<div class="section-header-row">
<span class="section-header-text">THE ASSETS (CROWN JEWELS)</span>
</div>
<div class="data-row highlight-green">
<span class="row-label">Premium IP Library <span class="sub-text">(DC, HBO,
Friends)</span></span>
<span class="row-value">High ROIC</span>
</div>
<div class="data-row">
<span class="row-label">Content Quality</span>
<span class="row-value">World-Class</span>
</div>
<!-- Liabilities Section -->
<div class="section-header-row">
<span class="section-header-text">THE LIABILITIES (DEBT OVERHANG)</span>

</div>
<div class="data-row highlight">
<span class="row-label">Gross Debt Load</span>
<span class="row-value negative">$34.5 Billion</span>
</div>
<div class="data-row">
<span class="row-label">Quarterly Interest Expense <span class="sub-text">(Q3
'25)</span></span>
<span class="row-value negative">~$570 Million</span>
</div>
<!-- Valuation Section -->
<div class="section-header-row">
<span class="section-header-text">VALUATION DISCONNECT</span>
</div>
<div class="data-row">
<span class="row-label">WBD Valuation <span class="sub-text">(Distressed
Multiple)</span></span>
<span class="row-value">~6.5x EV/EBITDA</span>
</div>
<div class="data-row">
<span class="row-label">Netflix Valuation <span class="sub-text">(Growth
Multiple)</span></span>
<span class="row-value positive">~18.0x EV/EBITDA</span>
</div>
</div>
<!-- Highlights Column -->
<div class="highlights-column">
<!-- Highlight 1 -->
<div class="highlight-card" style="border-left-color: #ef4444;">

<div class="card-icon" style="color: #ef4444;">
<i class="fas fa-money-bill-wave"></i>
</div>
<h3 class="card-title">Cash Flow Drain</h3>
<p class="card-text">
The $570M quarterly interest payment acts as a "tax" on creativity. It prevents
WBD from outbidding rivals like Netflix for new hits, creating a vicious cycle of
underinvestment.
</p>
</div>
<!-- Highlight 2 -->
<div class="highlight-card" style="border-left-color: #008080;">
<div class="card-icon" style="color: #008080;">
<i class="fas fa-unlock-alt"></i>
</div>
<h3 class="card-title">Valuation Opportunity</h3>
<p class="card-text">
An acquirer can unlock massive value simply by refinancing or stripping away
the debt. Moving WBD's assets from a distressed balance sheet to a healthy one triggers a
re-rating.
</p>
<div class="valuation-metric">
<span class="metric-label">Arbitrage Potential</span>
<span class="metric-val">~2.7x <span style="font-size: 14px; font-weight: 400; color:
#64748b;">(Multiple Expansion)</span></span>
</div>
</div>
</div>
</div>

<!-- Footer -->
<div class="footer">
<div class="page-number">15</div>
<div class="source-text">Source: Market Data Analysis 2025, WBD Financial Filings</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;

background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 20px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;

}

.section-line {
width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

/* Comparison Layout */
.content-wrapper {
flex: 1;
display: flex;
flex-direction: column;
padding: 20px 80px 40px;
gap: 24px;
}

.comparison-container {
display: flex;
justify-content: space-between;

align-items: stretch;
gap: 40px;
flex: 1;
}

/* Bidder Cards */
.bidder-card {
flex: 1;
background-color: white;
border-radius: 12px;
box-shadow: 0 4px 15px rgba(0,0,0,0.05);
display: flex;
flex-direction: column;
position: relative;
overflow: hidden;
border-top: 6px solid;
transition: transform 0.2s;
}

.bidder-card:hover {
transform: translateY(-2px);
box-shadow: 0 12px 30px rgba(0,0,0,0.08);
}

.card-header {
padding: 24px 30px 15px;
border-bottom: 1px solid #f1f5f9;
}

.bidder-label {
font-size: 13px;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 1px;
margin-bottom: 8px;
display: flex;
align-items: center;
gap: 8px;
}

.bidder-name {
font-family: 'Playfair Display', serif;
font-size: 28px;
color: #0a1f44;
line-height: 1.2;
margin-bottom: 5px;
}

.strategy-badge {
display: inline-block;
padding: 4px 12px;
border-radius: 20px;
font-size: 12px;
font-weight: 600;
text-transform: uppercase;
margin-top: 5px;

}

.card-body {
padding: 24px 30px;
flex: 1;
display: flex;
flex-direction: column;
gap: 20px;
}

/* Price Tag */
.price-section {
background-color: #f8fafc;
padding: 15px;
border-radius: 8px;
display: flex;
flex-direction: column;
gap: 5px;
}

.price-label {
font-size: 11px;
color: #64748b;
text-transform: uppercase;
font-weight: 600;
}

.price-value {

font-size: 24px;
font-weight: 700;
color: #0a1f44;
}

.price-sub {
font-size: 12px;
color: #64748b;
}

/* List Items */
.feature-list {
display: flex;
flex-direction: column;
gap: 15px;
}

.bullet-point {
display: flex;
align-items: flex-start;
gap: 12px;
font-size: 14px;
color: #334155;
line-height: 1.5;
}

.bullet-icon {
margin-top: 5px;

font-size: 14px;
width: 20px;
text-align: center;
}

/* Specific Styles */
.card-netflix {
border-color: #008080; /* Teal */
}
.card-netflix .bidder-label { color: #008080; }
.card-netflix .strategy-badge { background-color: #f0fdfa; color: #008080; }
.card-netflix .bullet-icon { color: #008080; }

.card-paramount {
border-color: #ef4444; /* Red */
}
.card-paramount .bidder-label { color: #ef4444; }
.card-paramount .strategy-badge { background-color: #fef2f2; color: #ef4444; }
.card-paramount .bullet-icon { color: #ef4444; }

/* Comparison VS Badge */
.vs-badge {
position: absolute;
left: 50%;
top: 45%;
transform: translate(-50%, -50%);
width: 50px;
height: 50px;

background-color: #0a1f44;
color: white;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-family: 'Playfair Display', serif;
font-weight: 700;
font-style: italic;
font-size: 18px;
z-index: 20;
border: 4px solid #ffffff;
box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

/* Summary Box */
.summary-box {
background-color: #0a1f44;
border-radius: 12px;
padding: 20px 30px;
color: white;
display: flex;
align-items: center;
gap: 30px;
margin-top: auto;
}

.summary-label {

font-family: 'Playfair Display', serif;
font-size: 18px;
font-weight: 700;
white-space: nowrap;
color: #00d2d3;
border-right: 1px solid rgba(255,255,255,0.2);
padding-right: 30px;
}

.summary-text {
font-size: 14px;
line-height: 1.5;
opacity: 0.9;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
margin-top: 20px;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;

}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>The Battle for Control</span>
</div>
<h1 class="main-heading">Strategic Asset Split vs. Hostile LBO</h1>
</div>
<div class="content-wrapper">
<!-- VS Badge Positioned Absolutely relative to wrapper/container logic is tricky with flex,
so we'll position it within the flow container via negative margins or absolute -->
<div style="position: relative; width: 100%; height: 100%;">
<div class="comparison-container">
<!-- Card 1: Netflix -->
<div class="bidder-card card-netflix">
<div class="card-header">

<div class="bidder-label">
<i class="fas fa-crown"></i> Bidder A
</div>
<h3 class="bidder-name">Netflix</h3>
<span class="strategy-badge">Strategic Asset Split</span>
</div>
<div class="card-body">
<div class="price-section">
<span class="price-label">The Offer</span>
<div class="price-value">~$30.75 <span style="font-size: 16px; font-weight: 500;">/
share</span></div>
<span class="price-sub">$27.75 Cash + ~$3.00 Stub Value (Est.)</span>
</div>
<div class="feature-list">
<div class="bullet-point">
<i class="fas fa-layer-group bullet-icon"></i>
<div>
<p><strong>Structure:</strong> Buys the "Crown Jewels" (HBO/Studios); spins off linear TV
networks into "Discovery Global".</p>
</div>
</div>
<div class="bullet-point">
<i class="fas fa-cogs bullet-icon"></i>
<div>
<p><strong>Synergies:</strong> Operational Efficiency. Eliminating redundant tech stacks
&amp; marketing (Est. $2-3B savings).</p>
</div>
</div>
<div class="bullet-point">

<i class="fas fa-check-circle bullet-icon"></i>
<div>
<p><strong>Rationale:</strong> Solves the asset mix problem by separating growth
(streaming) from decline (linear).</p>
</div>
</div>
</div>
</div>
</div>
<!-- VS Badge in middle -->
<div class="vs-badge">VS</div>
<!-- Card 2: Paramount Skydance -->
<div class="bidder-card card-paramount">
<div class="card-header">
<div class="bidder-label">
<i class="fas fa-exclamation-triangle"></i> Bidder B
</div>
<h3 class="bidder-name">Paramount Skydance</h3>
<span class="strategy-badge">Leveraged Buyout (LBO)</span>
</div>
<div class="card-body">
<div class="price-section">
<span class="price-label">The Offer</span>
<div class="price-value">$30.00 <span style="font-size: 16px; font-weight: 500;">/
share</span></div>
<span class="price-sub">All Cash Offer</span>
</div>
<div class="feature-list">
<div class="bullet-point">

<i class="fas fa-building bullet-icon"></i>
<div>
<p><strong>Structure:</strong> Acquires the entire company (WholeCo), keeping assets
together.</p>
</div>
</div>
<div class="bullet-point">
<i class="fas fa-money-bill-wave bullet-icon"></i>
<div>
<p><strong>Financing:</strong> $54 Billion in new debt + $40B Equity Backstop.</p>
</div>
</div>
<div class="bullet-point">
<i class="fas fa-skull-crossbones bullet-icon"></i>
<div>
<p><strong>The Risk:</strong> Creates a "Mega-Debtor" with extreme leverage risk,
potentially limiting content spend.</p>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<!-- Summary Footer -->
<div class="summary-box">
<div class="summary-label">Strategic Verdict</div>
<p class="summary-text">

Netflix’s bid offers a superior risk-adjusted outcome by using operational
synergies rather than financial leverage. The Paramount LBO risks replacing WBD's current
debt overhang with an even larger one.
</p>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">16</div>
<div class="source-text">Source: Media Business Models &amp; Acquisitions Analysis
(2026)</div>
</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    

body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 20px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;

letter-spacing: 2px;
color: #dc2626; /* Red for Risk Section */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {
width: 40px;
height: 2px;
background-color: #dc2626;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

/* Main Content Layout */
.content-wrapper {
flex: 1;
display: flex;
padding: 20px 80px 40px;

gap: 40px;
}

/* Left Column: The Death Spiral (Pyramid) */
.spiral-column {
flex: 0 0 60%;
display: flex;
flex-direction: column;
justify-content: center;
}

.risk-card {
background: white;
border-radius: 12px;
padding: 20px 24px;
position: relative;
box-shadow: 0 4px 15px rgba(0,0,0,0.05);
display: flex;
align-items: flex-start;
gap: 20px;
transition: transform 0.2s;
border-left: 6px solid;
z-index: 2;
}

.risk-card:hover {
transform: translateX(5px);
}

/* Level 1: The Trigger */
.risk-level-1 {
border-left-color: #fca5a5; /* Light Red */
margin-bottom: 20px;
}

/* Level 2: The Stress */
.risk-level-2 {
border-left-color: #ef4444; /* Medium Red */
margin-left: 20px;
margin-bottom: 20px;
}

/* Level 3: The Collapse */
.risk-level-3 {
border-left-color: #991b1b; /* Dark Red */
margin-left: 40px;
}

.risk-icon-box {
width: 44px;
height: 44px;
border-radius: 8px;
display: flex;
align-items: center;
justify-content: center;
font-size: 20px;

flex-shrink: 0;
}

.risk-content {
flex: 1;
}

.risk-title {
font-family: 'Playfair Display', serif;
font-size: 18px;
font-weight: 700;
color: #0a1f44;
margin-bottom: 6px;
}

.risk-desc {
font-size: 13px;
color: #475569;
line-height: 1.5;
}

.metric-badge {
background-color: #fef2f2;
color: #dc2626;
padding: 4px 8px;
border-radius: 4px;
font-size: 11px;
font-weight: 700;

display: inline-block;
margin-bottom: 6px;
text-transform: uppercase;
}

/* Connector Lines */
.connector-line {
position: absolute;
left: 23px; /* Aligns with icon center of level 1 */
top: 40px;
width: 2px;
height: 100%;
background: repeating-linear-gradient(to bottom, #e2e8f0 0, #e2e8f0 5px,
transparent 5px, transparent 10px);
z-index: 1;
}

.arrow-down {
color: #cbd5e1;
font-size: 20px;
position: absolute;
left: 14px;
bottom: -25px;
}

/* Right Column: Netflix Advantage */
.advantage-column {
flex: 1;

display: flex;
flex-direction: column;
}

.advantage-card {
background-color: #0a1f44;
border-radius: 16px;
height: 100%;
padding: 30px;
color: white;
position: relative;
overflow: hidden;
display: flex;
flex-direction: column;
}

.bg-pattern {
position: absolute;
top: 0;
right: 0;
width: 200px;
height: 200px;
background: radial-gradient(circle, rgba(0,210,211,0.1) 0%, transparent 70%);
border-radius: 0 0 0 100%;
}

.adv-header {
display: flex;

align-items: center;
gap: 12px;
margin-bottom: 25px;
border-bottom: 1px solid rgba(255,255,255,0.1);
padding-bottom: 20px;
}

.adv-icon {
font-size: 24px;
color: #00d2d3;
}

.adv-title {
font-family: 'Playfair Display', serif;
font-size: 20px;
font-weight: 700;
}

.concept-box {
background-color: rgba(255,255,255,0.05);
border-radius: 12px;
padding: 20px;
margin-bottom: 20px;
border-left: 4px solid #00d2d3;
}

.concept-title {
font-size: 14px;

font-weight: 700;
color: #00d2d3;
margin-bottom: 8px;
text-transform: uppercase;
}

.concept-desc {
font-size: 13px;
line-height: 1.6;
opacity: 0.9;
}

.stat-grid {
display: grid;
grid-template-columns: 1fr;
gap: 15px;
margin-top: auto;
}

.stat-item {
display: flex;
justify-content: space-between;
align-items: center;
}

.stat-label {
font-size: 13px;
opacity: 0.7;

}

.stat-value {
font-size: 18px;
font-weight: 700;
color: #00d2d3;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
margin-top: auto;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">
<span class="section-line"></span>
<span>Risk Analysis</span>
</div>
<h1 class="main-heading">Why 7.0x Leverage is a "Death Spiral"</h1>
</div>
<div class="content-wrapper">
<!-- Left Column: The Spiral -->
<div class="spiral-column">
<div style="position: relative;">
<!-- Connecting Line Visual -->
<div style="position: absolute; left: 22px; top: 30px; bottom: 30px; width: 2px; border-left:
2px dashed #cbd5e1; z-index: 0;"></div>
<!-- Level 1 -->
<div class="risk-card risk-level-1">
<div class="risk-icon-box" style="background-color: #fef2f2; color: #dc2626;">
<i class="fas fa-layer-group"></i>
</div>
<div class="risk-content">
<span class="metric-badge">Leverage: 7.0x Net Debt/EBITDA</span>
<h3 class="risk-title">The Financial Trap</h3>

<p class="risk-desc">Paramount's LBO bid pushes leverage to unsustainable levels. At this
ratio, interest payments consume the majority of free cash flow, leaving little for
operations.</p>
</div>
</div>
<!-- Level 2 -->
<div class="risk-card risk-level-2">
<div class="risk-icon-box" style="background-color: #fef2f2; color: #b91c1c;">
<i class="fas fa-user-tie"></i>
</div>
<div class="risk-content">
<h3 class="risk-title">Agency Costs &amp; Distress</h3>
<p class="risk-desc">Management effectively works for bondholders, not shareholders. The
"Financial Distress Costs" explode, preventing necessary but risky bets on new content
formats.</p>
</div>
</div>
<!-- Level 3 -->
<div class="risk-card risk-level-3">
<div class="risk-icon-box" style="background-color: #fef2f2; color: #7f1d1d;">
<i class="fas fa-skull-crossbones"></i>
</div>
<div class="risk-content">
<h3 class="risk-title">The Operational Death Spiral</h3>
<p class="risk-desc">To service $54B debt, content spend is cut → Quality drops →
Subscribers churn → Earnings fall → Leverage ratio spikes even higher. A self-reinforcing loop
of decline.</p>
</div>
</div>
</div>

</div>
<!-- Right Column: Netflix Advantage -->
<div class="advantage-column">
<div class="advantage-card">
<div class="bg-pattern"></div>
<div class="adv-header">
<i class="fas fa-shield-alt adv-icon"></i>
<h3 class="adv-title">Netflix's Advantage</h3>
</div>
<div class="concept-box">
<div class="concept-title">Strategy: Amortization Arbitrage</div>
<p class="concept-desc">
Netflix wins by spreading fixed content costs over a massive subscriber base,
drastically reducing the cost-per-viewer compared to a leveraged competitor.
</p>
</div>
<div style="flex: 1; display: flex; align-items: center; justify-content: center; margin: 20px
0;">
<canvas id="subsChart"></canvas>
</div>
<div class="stat-grid">
<div class="stat-item">
<span class="stat-label">Netflix Subscribers</span>
<span class="stat-value">300M+</span>
</div>
<div class="stat-item">
<span class="stat-label">Paramount Subscribers</span>
<span class="stat-value">~70M</span>
</div>

<div class="stat-item" style="border-top: 1px solid rgba(255,255,255,0.1); padding-top:
10px; margin-top: 5px;">
<span class="stat-label">Cost Efficiency</span>
<span class="stat-value text-accent" style="color: #00d2d3;">4x Superior</span>
</div>
</div>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">17</div>
<div class="source-text">Source: Trade-Off Theory of Capital Structure, 2026 Analysis</div>
</div>
</div>
<script>
// Simple visualization for the subs comparison
const ctx = document.getElementById('subsChart').getContext('2d');
const subsChart = new Chart(ctx, {
type: 'bar',
data: {
labels: ['Netflix', 'Paramount'],
datasets: [{
label: 'Subscribers (Millions)',
data: [300, 71],
backgroundColor: [
'#00d2d3', // Netflix Teal
'#ef4444' // Paramount Red (Risk)

],
borderRadius: 4,
barPercentage: 0.6
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
plugins: {
legend: { display: false },
tooltip: { enabled: false } // Simple visual only
},
scales: {
y: {
display: false,
beginAtZero: true
},
x: {
ticks: {
color: '#ffffff',
font: { family: "'Montserrat', sans-serif" }
},
grid: { display: false }
}
},
animation: {
duration: 0
}

}
});
</script>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;
display: flex;
flex-direction: column;
position: relative;
background-color: #ffffff;
}

/* Header Section */
.header {
padding: 40px 80px 10px;
z-index: 10;
}

.section-label {
font-size: 14px;
font-weight: 700;
letter-spacing: 2px;
color: #008080; /* Teal */
margin-bottom: 10px;
text-transform: uppercase;
display: flex;
align-items: center;
gap: 10px;
}

.section-line {

width: 40px;
height: 2px;
background-color: #008080;
}

.main-heading {
font-family: 'Playfair Display', serif;
font-size: 40px;
line-height: 1.1;
color: #0a1f44; /* Navy Blue */
margin: 0;
}

/* Main Content Layout */
.content-wrapper {
display: flex;
flex: 1;
padding: 20px 80px 40px;
gap: 40px;
}

/* Left Panel: Why Netflix Wins */
.left-panel {
flex: 0 0 55%;
display: flex;
flex-direction: column;
gap: 20px;
}

.concept-card {
background-color: white;
border-radius: 12px;
padding: 24px;
box-shadow: 0 4px 15px rgba(0,0,0,0.05);
border-left: 5px solid #008080;
position: relative;
overflow: hidden;
flex: 1;
}

.card-bg-icon {
position: absolute;
right: -20px;
bottom: -20px;
font-size: 120px;
color: #f1f5f9;
z-index: 0;
}

.card-content {
position: relative;
z-index: 1;
}

.card-title {
font-family: 'Playfair Display', serif;

font-size: 22px;
color: #0a1f44;
margin-bottom: 12px;
display: flex;
align-items: center;
gap: 10px;
}

.highlight-box {
background-color: #e6f2f2;
padding: 12px 16px;
border-radius: 8px;
margin: 12px 0;
}

.highlight-box.blue {
background-color: #eef2ff;
}

.highlight-text {
color: #006666;
font-weight: 600;
font-size: 14px;
}

.highlight-text.blue {
color: #1e3a8a;
}

.body-text {
color: #475569;
font-size: 14px;
line-height: 1.6;
margin: 0;
}

.feature-list {
list-style: none;
padding: 0;
margin: 10px 0 0;
}

.feature-item {
display: flex;
align-items: flex-start;
gap: 10px;
margin-bottom: 8px;
font-size: 13px;
color: #475569;
}

.feature-icon {
color: #008080;
margin-top: 4px;
}

/* Unit Economics Comparison */
.economics-comparison {
display: flex;
align-items: center;
background: #f8fafc;
border-radius: 12px;
padding: 20px;
margin-top: 15px;
justify-content: space-between;
}

.eco-step {
text-align: center;
width: 45%;
padding: 10px;
border-radius: 8px;
}

.eco-step.netflix {
background-color: #f0fdfa;
border: 1px solid #ccfbf1;
}

.eco-step.paramount {
background-color: #fff1f2;
border: 1px solid #ffe4e6;
opacity: 0.7;
}

.eco-val {
font-size: 24px;
font-weight: 700;
color: #0f766e;
display: block;
}

.eco-step.paramount .eco-val {
color: #be123c;
font-size: 16px;
}

.eco-label {
font-size: 12px;
font-weight: 600;
color: #334155;
display: block;
}

.eco-desc {
font-size: 11px;
color: #64748b;
margin-top: 4px;
display: block;
}

.vs-circle {

width: 30px;
height: 30px;
background-color: #0a1f44;
color: white;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size: 12px;
font-weight: bold;
z-index: 2;
}

/* Right Panel: The Final Landscape */
.right-panel {
flex: 1;
background-color: #0a1f44;
border-radius: 16px;
padding: 30px;
color: white;
display: flex;
flex-direction: column;
position: relative;
overflow: hidden;
}

.panel-bg-pattern {
position: absolute;

top: 0;
left: 0;
width: 100%;
height: 100%;
opacity: 0.05;
background-image: radial-gradient(#ffffff 1px, transparent 1px);
background-size: 20px 20px;
}

.panel-title {
font-family: 'Playfair Display', serif;
font-size: 24px;
margin-bottom: 25px;
border-bottom: 1px solid rgba(255,255,255,0.2);
padding-bottom: 15px;
position: relative;
z-index: 1;
}

.landscape-list {
display: flex;
flex-direction: column;
gap: 20px;
position: relative;
z-index: 1;
}

.landscape-item {

display: flex;
align-items: center;
background-color: rgba(255, 255, 255, 0.05);
border-radius: 10px;
padding: 15px;
border: 1px solid rgba(255, 255, 255, 0.1);
}

.landscape-icon {
width: 40px;
height: 40px;
border-radius: 8px;
display: flex;
align-items: center;
justify-content: center;
font-size: 18px;
margin-right: 15px;
flex-shrink: 0;
}

.landscape-content {
flex: 1;
}

.landscape-name {
font-weight: 700;
font-size: 16px;
display: block;

color: #ffffff;
}

.landscape-role {
font-size: 12px;
opacity: 0.7;
display: block;
margin-top: 2px;
color: #cbd5e1;
}

.closing-box {
margin-top: auto;
background-color: rgba(0, 128, 128, 0.2);
border-radius: 10px;
padding: 15px;
border: 1px solid rgba(0, 128, 128, 0.5);
position: relative;
z-index: 1;
}

.closing-text {
font-size: 13px;
font-style: italic;
color: #ccfbf1;
text-align: center;
line-height: 1.5;
}

/* Footer */
.footer {
padding: 0 80px 30px;
display: flex;
justify-content: space-between;
align-items: flex-end;
}

.page-number {
font-size: 14px;
color: #94a3b8;
font-weight: 500;
}

.source-text {
font-size: 12px;
color: #94a3b8;
font-style: italic;
}


    </style>
    <div class="slide-container">
<!-- Header -->
<div class="header">
<div class="section-label">

<span class="section-line"></span>
<span>Strategic Synergy Wins</span>
</div>
<h1 class="main-heading">Why Netflix Wins &amp; The End-State</h1>
</div>
<div class="content-wrapper">
<!-- Left Panel -->
<div class="left-panel">
<div class="concept-card">
<i class="fas fa-trophy card-bg-icon"></i>
<div class="card-content">
<h3 class="card-title"><i class="fas fa-chart-pie"></i> Unit Economics Advantage</h3>
<p class="body-text">
"Amortization Arbitrage" allows Netflix to spread WBD's fixed content costs
over its massive subscriber base, drastically improving profitability per title.
</p>
<!-- Visual Comparison -->
<div class="economics-comparison">
<div class="eco-step netflix">
<span class="eco-val">4x</span>
<span class="eco-label">More Profitable</span>
<span class="eco-desc">On Netflix Platform</span>
</div>
<div class="vs-circle">VS</div>
<div class="eco-step paramount">
<span class="eco-val">1x</span>
<span class="eco-label">Baseline Profit</span>
<span class="eco-desc">On Paramount/WBD</span>

</div>
</div>
</div>
</div>
<div class="concept-card" style="border-left-color: #0a1f44; margin-top: 0;">
<div class="card-content">
<h3 class="card-title" style="font-size: 18px;"><i class="fas fa-university"></i> Capital
Structure Strength</h3>
<div class="highlight-box blue">
<p class="highlight-text blue">
<i class="fas fa-check-circle mr-2"></i>All-Cash, Operations-Funded Deal
</p>
</div>
<ul class="feature-list">
<li class="feature-item">
<i class="fas fa-shield-alt feature-icon"></i>
<span>Avoids the "Debt Overhang" that crippled WBD originally</span>
</li>
<li class="feature-item">
<i class="fas fa-signal feature-icon"></i>
<span>Signals financial strength to market vs. leveraged alternatives</span>
</li>
<li class="feature-item">
<i class="fas fa-lock feature-icon"></i>
<span>Preserves investment-grade rating and balance sheet flexibility</span>
</li>
</ul>
</div>

</div>
</div>
<!-- Right Panel -->
<div class="right-panel">
<div class="panel-bg-pattern"></div>
<h3 class="panel-title">The Final Oligopoly Landscape</h3>
<div class="landscape-list">
<div class="landscape-item">
<div class="landscape-icon" style="background-color: #E50914; color: white;">
<i class="fas fa-crown"></i>
</div>
<div class="landscape-content">
<span class="landscape-name">Netflix + WBD</span>
<span class="landscape-role">The Premium Giant (Scale + IP)</span>
</div>
</div>
<div class="landscape-item">
<div class="landscape-icon" style="background-color: #00A8E1; color: white;">
<i class="fas fa-shopping-cart"></i>
</div>
<div class="landscape-content">
<span class="landscape-name">Amazon Prime</span>
<span class="landscape-role">The Ecosystem Giant (Retention)</span>
</div>
</div>
<div class="landscape-item">
<div class="landscape-icon" style="background-color: #113CCF; color: white;">
<i class="fas fa-child"></i>

</div>
<div class="landscape-content">
<span class="landscape-name">Disney</span>
<span class="landscape-role">The Family Giant (Franchise)</span>
</div>
</div>
<div class="landscape-item">
<div class="landscape-icon" style="background-color: #F5A623; color: white;">
<i class="fas fa-sun"></i>
</div>
<div class="landscape-content">
<span class="landscape-name">Sun TV</span>
<span class="landscape-role">The Niche Defender (Regional Fortress)</span>
</div>
</div>
</div>
<div class="closing-box">
<p class="closing-text">
"The merger confirms that Streaming is a Fixed-Cost Business. Scale is the only
hedge against the massive cost of content."
</p>
</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="page-number">18</div>
<div class="source-text">Source: Strategic Analysis, Market Data</div>

</div>
</div>
</div>
`,

  `
<div style="width: 1280px; height: 720px; position: relative; overflow: hidden;">
    <style scoped>
    
body {
margin: 0;
padding: 0;
width: 1280px;
height: 720px;
overflow: hidden;
font-family: 'Montserrat', sans-serif;
background-color: #f5f7fa;
}

.slide-container {
width: 1280px;
height: 720px;

display: flex;
flex-direction: column;
position: relative;
background-color: #0a1f44; /* Navy Blue Background */
color: white;
overflow: hidden;
}

/* Background Elements */
.bg-pattern-top {
position: absolute;
top: -100px;
right: -100px;
width: 600px;
height: 600px;
border-radius: 50%;
background-color: rgba(0, 128, 128, 0.05); /* Teal */
z-index: 0;
}

.bg-pattern-bottom {
position: absolute;
bottom: -150px;
left: -150px;
width: 700px;
height: 700px;
border-radius: 50%;
background-color: rgba(255, 255, 255, 0.03);

z-index: 0;
}

.decorative-line {
position: absolute;
top: 0;
left: 80px;
width: 2px;
height: 100%;
background-color: rgba(255, 255, 255, 0.1);
z-index: 1;
}

.decorative-dot {
position: absolute;
top: 150px;
left: 76px;
width: 10px;
height: 10px;
background-color: #00d2d3; /* Teal accent */
border-radius: 50%;
z-index: 2;
}

/* Content Wrapper */
.content-wrapper {
flex: 1;
display: flex;

flex-direction: column;
align-items: center;
justify-content: center;
z-index: 10;
padding: 0 120px;
text-align: center;
}

/* Typography */
.main-heading {
font-family: 'Playfair Display', serif;
font-size: 80px;
font-weight: 700;
margin-bottom: 20px;
background: -webkit-linear-gradient(45deg, #ffffff, #e2e8f0);
-webkit-background-clip: text; /* Gradient text effect using allowed colors */
-webkit-text-fill-color: transparent; /* Fallback to white if clip fails */
color: white; /* Standard color fallback */
line-height: 1.1;
}

.sub-heading {
font-size: 24px;
font-weight: 300;
letter-spacing: 2px;
margin-bottom: 60px;
color: #cbd5e1;
text-transform: uppercase;

}

/* Contact Box */
.contact-box {
background-color: rgba(255, 255, 255, 0.05);
backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;
padding: 40px 60px;
display: flex;
gap: 60px;
margin-bottom: 50px;
box-shadow: 0 10px 30px rgba(0,0,0,0.2);
transition: transform 0.3s ease;
}

.contact-box:hover {
transform: translateY(-5px);
border-color: rgba(0, 210, 211, 0.3);
}

.contact-item {
display: flex;
flex-direction: column;
align-items: center;
gap: 15px;
}

.icon-circle {
width: 60px;
height: 60px;
border-radius: 50%;
background-color: rgba(0, 210, 211, 0.1);
display: flex;
align-items: center;
justify-content: center;
color: #00d2d3;
font-size: 24px;
margin-bottom: 5px;
transition: all 0.3s ease;
}

.contact-item:hover .icon-circle {
background-color: #00d2d3;
color: #0a1f44;
}

.contact-label {
font-size: 12px;
text-transform: uppercase;
letter-spacing: 1px;
color: #94a3b8;
font-weight: 600;
}

.contact-value {

font-size: 18px;
color: white;
font-weight: 500;
}

/* Institution Badge */
.institution-badge {
display: flex;
align-items: center;
gap: 15px;
border-top: 1px solid rgba(255, 255, 255, 0.1);
padding-top: 30px;
}

.badge-logo {
font-size: 32px;
color: #00d2d3;
}

.badge-text {
text-align: left;
}

.badge-name {
display: block;
font-family: 'Playfair Display', serif;
font-size: 20px;
font-weight: 700;

color: white;
}

.badge-sub {
display: block;
font-size: 12px;
color: #94a3b8;
margin-top: 4px;
}

/* Footer */
.footer {
padding: 30px 80px;
display: flex;
justify-content: space-between;
align-items: center;
z-index: 10;
}

.date-text {
font-size: 14px;
color: #64748b;
}

.status-pill {
background-color: rgba(0, 210, 211, 0.1);
color: #00d2d3;
padding: 6px 16px;

border-radius: 20px;
font-size: 12px;
font-weight: 600;
letter-spacing: 0.5px;
border: 1px solid rgba(0, 210, 211, 0.2);
}


*, ::before, ::after{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;-tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--twpan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradientfrom-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--twslashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ringinset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgb(59 130 246 /
0.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;-tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;-tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdropblur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--twbackdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdropsaturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;-tw-contain-style: }::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--twtranslate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--twscale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;-tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--twordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numericfraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ringcolor:rgb(59 130 246 / 0.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;-tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--twcontrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--twdrop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--twbackdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdropopacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-containlayout: ;--tw-contain-paint: ;--tw-contain-style: }/* ! tailwindcss v3.4.17 | MIT License |
https://tailwindcss.com */*,::after,::before{box-sizing:border-box;border-width:0;borderstyle:solid;border-color:#e5e7eb}::after,::before{--tw-content:''}:host,html{line-height:1.5;webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif, system-ui,
sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color

Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlightcolor:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-topwidth:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;textdecoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;fontweight:inherit}a{color:inherit;text-decoration:inherit}b,strong{fontweight:bolder}code,kbd,pre,samp{font-family:ui-monospace, SFMono-Regular, Menlo,
Monaco, Consolas, "Liberation Mono", "Courier New", monospace;font-featuresettings:normal;font-variation-settings:normal;font-size:1em}small{fontsize:80%}sub,sup{font-size:75%;line-height:0;position:relative;verticalalign:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;bordercolor:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{fontfamily:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;fontweight:inherit;line-height:inherit;letterspacing:inherit;color:inherit;margin:0;padding:0}button,select{texttransform:none}button,input:where([type=button]),input:where([type=reset]),input:where([
type=submit]){-webkit-appearance:button;background-color:transparent;backgroundimage:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{boxshadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outerspin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkitappearance:button;font:inherit}summary{display:listitem}blockquote,dd,dl,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset{margin:0;padding
:0}legend{padding:0}menu,ol,ul{liststyle:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,t
extarea::placeholder{opacity:1;color:#9ca3af}[role=button],button{cursor:pointer}:disabled{
cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;verticalalign:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=untilfound])){display:none}
    </style>
    <div class="slide-container">
<!-- Background Elements -->
<div class="bg-pattern-top"></div>
<div class="bg-pattern-bottom"></div>
<div class="decorative-line"></div>
<div class="decorative-dot"></div>
<!-- Main Content -->
<div class="content-wrapper">

<h1 class="main-heading">Thank You</h1>
<p class="sub-heading">Decoding the High-Stakes Game of Content &amp;
Consolidation</p>
<div class="contact-box">
<!-- Presenter Info -->
<div class="contact-item">
<div class="icon-circle">
<i class="fas fa-user-tie"></i>
</div>
<div>
<p class="contact-label">Presented By</p>
<p class="contact-value">Subhadip Das</p>
</div>
</div>
<!-- Contact Info Placeholder -->
<div class="contact-item">

<div>

</div>
</div>
<!-- Q&A Info -->
<div class="contact-item">
<div class="icon-circle">
<i class="fas fa-comments"></i>
</div>
<div>

<p class="contact-label">Q&amp;A Session</p>
<p class="contact-value">Open for Questions</p>
</div>
</div>
</div>
<div class="institution-badge">
<i class="fas fa-university badge-logo"></i>
<div class="badge-text">
<span class="badge-name">Madras School of Economics</span>

</div>
</div>
</div>
<!-- Footer -->
<div class="footer">
<div class="date-text">February 16, 2026</div>
<div class="status-pill">Media &amp; Entertainment Analysis</div>
</div>
</div>
</div>
`,

];
