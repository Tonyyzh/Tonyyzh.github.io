import {carousel,droneViews,heroViews,swerveViews} from './carousel.mjs';
import {stackAndContact} from './stack.mjs';
import {gallery, heroViewsGrid, heroComparison, projectMedia, powerPage} from './archive.mjs';
import { pllArticle } from './pll.mjs';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const cssVersion = createHash('sha256').update(fs.readFileSync(path.join(root, 'assets/css/style.css'))).digest('hex').slice(0, 12);
const projects = [
  ['drone', 'drone', '2026', 'great-lakes-2026.png'],
  ['wheelleg', 'wheelleg', 'UIUC ECE', 'wheelleg.jpg'],
  ['hero', 'project1', '2024', 'hero-preview.jpg'],
  ['infantry', 'swerve', '2022', 'standard2022wide.jpg'],
  ['project2', 'project2', '2025–2026', null],
  ['project3', 'project3', 'UCLA', 'pll/wire-bonds.jpg'],
  ['power','power','UCLA','power/power-stage.png']
];
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const email = 'zehaoyuan2002@gmail.com';

for (const lang of ['en','zh']) {
  const zh = lang === 'zh';
  const t = (en,cn) => zh ? cn : en;
  const data = JSON.parse(fs.readFileSync(path.join(root,'lang',lang+'.json'),'utf8').replace(/^\uFEFF/,''));
  const base = zh ? 'zh/' : '';
  const title = 'Tony Yuan';
  const work = t('Selected work','精选项目');
  const career = t('Experience','经历');
  const focus = t('Engineering focus','工程方向');
  const contact = t('Contact','联系');
  const intro = t('Rethink the mechanism. Refine every detail.','换个思路，磨透细节。');
  data.projects.drone.title = t('High Lift-Density Aerial Robot','高升力密度空中机器人');
  data.power = {title:t('Eight-phase GaN buck converter','八相 GaN 降压电源')};
  data.project3.title = t('10 GHz CMOS Phase-Locked Loop','10 GHz CMOS 锁相环');
  data.project2.title = t('Matrix Robotics · Robotics Hardware Internship','Matrix Robotics · 机器人硬件实习');
  const record = key => data.projects[key] || data[key];
  const captions = {
    drone:t('Airframe design','飞行器结构设计'), wheelleg:t('Balance & embedded control','平衡与嵌入式控制'),
    hero:t('Mechanical integration','机械系统集成'), infantry:t('Swerve drivetrain','舵轮底盘'),
    power:t('Power electronics','电力电子'), project2:t('Robotics hardware','机器人硬件'), project3:t('Analog electronics','模拟电子')
  };
  const summary = key => ({
    power:t('A 12 V to 1 V, 100 A supply with 93.8% reported full-load efficiency in PLECS. The simulated feedback loop recovered from a 10 A load step in 14.5 µs.','12 V 转 1 V、100 A 降压电源，报告记录的满载仿真效率为 93.8%。负载突增 10 A 后，仿真输出约 14.5 µs 恢复。'),
    project3:t('A three-term UCLA project with Professor Behzad Razavi. Our team designed a clock chip, sent it for fabrication and measured it locking at 9.99 GHz.','在 UCLA 的 Razavi 教授带领下，历时三个学期完成时钟芯片设计、流片和测试，实测锁定频率达 9.99 GHz。'),
    drone:t('For RoboMaster 2026, our team explored an alternative to the 30-inch propellers common in recent seasons. We prioritized lift per unit area over peak hover efficiency. That let us use smaller propellers and a lighter frame while retaining power in reserve. The aircraft fits the season’s stowed dimensions without folding.','今年我们尝试了一条和近几年主流 30 寸大桨无人机不同的设计路线。我们把升力密度放在极限力效之前，用更小的桨叶换取更紧凑的整机、更轻的机架，同时保留动力冗余。最终整机可以在无需折叠的情况下满足 2026 赛季的收纳尺寸要求。'),
    hero:t('Starting in the 2023 RoboMaster season, the Hero could score on the opposing outpost and base from long range. The design brief called for sending golf-ball-like competition balls from near our base or elevated ground to roughly 10 × 10 cm scoring plates 20–25 m away. In-game balls were expensive, so the 2024 redesign had to improve shot cadence while making each attempt count.','从 RoboMaster 2023 赛季起，英雄机器人承担远距离攻击对方前哨站和基地的得分任务。设计目标是从己方基地或高地附近，将类似高尔夫球的赛用弹丸送到 20–25 米外、约 10 × 10 厘米的目标装甲板。赛内弹丸价格高，2024 年二代设计既要缩短两发之间的间隔，也要尽量提高每一发的得分机会。'),
    infantry:t('A carbon-fiber swerve chassis with in-wheel drive and independent steering.','采用碳纤维结构、轮毂驱动与独立转向的舵轮底盘。'),
    wheelleg:t('A two-wheeled robot that balances on articulated legs using a controller and inertial sensing board designed by our team. It won the Grainger Best Overall Project Award, UIUC ECE 445’s top project honor, with a $1,200 team prize.','一台依靠自研主控板与惯性感知链路保持平衡的双轮腿机器人。项目获 UIUC ECE 445 最高项目奖 Grainger Best Overall Project Award，团队奖金为 1,200 美元。')
  }[key] || record(key).desc.split('<br>')[0]);
  const notes = {
    drone:[t('Design approach','设计取舍'), t('The structural design report follows a change in layout: instead of building around a conventional center plate, the design treats the frame, onboard equipment and propeller guards as one packaging problem. Each decision about space also affects weight and the room available to neighboring components.','报告记录了整机布局的一次改变：采用无中心板机架，把机架、机载设备和桨叶保护放在同一个布局问题里考虑。每一次空间调整，都牵动结构重量和相邻部件的安装余量。')],
    wheelleg:[t('Control and power','控制与供电'),t('The platform carries over 3 kg and combines an STM32F1 controller, a BMI088 inertial sensor and a protected DC–DC supply. Its custom electronics pair a power distribution board with a separate controller board.','平台可承载超过 3 kg，采用 STM32F1 控制器、BMI088 惯性传感器及带电路保护的 DC–DC 电源，两块自研电路板分别负责配电和实时控制。')],
    infantry:[t('Mobility','底盘性能'),t('The carbon-fiber platform weighs 17 kg including the battery and referee system. Its suspension and swerve modules allow it to climb a 35° incline.','整机含电池与裁判系统重 17 kg，使用舵下悬挂和轮毂行星减速机构，可通过 35° 斜坡。')],
    hero:[t('My contribution','我的工作'), t('I led the mechanical redesign of our 2023 catapult Hero for the 2024 season, from subsystem layout and detail design through assembly and testing. I worked on the continuous ball feed, fine adjustment, the curved yaw structure and pitch-first gimbal layout. I also integrated the liftable auxiliary gimbal, laser rangefinder and new swerve chassis into the complete robot.','我以 2023 年弹射英雄为基础，主导了 2024 年二代英雄的整机机械改版，从子系统布局和零件设计做到装配与测试。我负责连续供球、发射力度微调、弧形 Yaw 轴和先 Pitch 后 Yaw 的云台布局，并完成升降副云台、激光测距仪与舵轮底盘的整机集成。')],
    project2:[t('Design and iteration','设计与迭代'),data.project2.desc.split('<br><br>')[1]],
    project3:[t('Engineering process','工程流程'),data.project3.desc.split('<br><br>')[1]]
  };
  function makePage(file, pageTitle, description, render) {
    const target = base+file;
    const rel = dest => path.posix.relative(path.posix.dirname(target),dest);
    const home = rel(base+'index.html');
    const assets = rel('assets');
    const alternate = rel((zh?'':'zh/')+file);
    const header = '<header><a class="brand" href="'+home+'"><b>TY</b> Tony Yuan</a><nav aria-label="'+t('Navigation','导航')+'">'+[[work,'projects'],[career,'timeline'],[t('Gallery','相册'),'gallery'],[contact,'contact']].map(([label,id])=>'<a href="'+home+'#'+id+'">'+label+'</a>').join('')+'<a class="lang" lang="'+(zh?'en':'zh-CN')+'" href="'+alternate+'">'+t('中文','EN')+'</a><button type="button" class="theme-switch" aria-label="'+t('Dark mode','夜间模式')+'" title="'+t('Switch theme','切换主题')+'">☾</button></nav></header>';
    const sliderScript=file==='index.html'||file==='pages/projects/drone.html'?'<script defer src="'+assets+'/js/carousel.js"></script>':'';
    const motion = file === 'index.html' ? '<script defer src="'+assets+'/js/reveal.js"></script>' : '';
    const html = '<!doctype html><html lang="'+(zh?'zh-CN':'en')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+escape(pageTitle)+'</title><meta name="description" content="'+escape(description)+'"><script src="'+assets+'/js/theme.js"></script><link rel="stylesheet" href="'+assets+'/css/style.css?v='+cssVersion+'">'+motion+sliderScript+'</head><body><a class="skip" href="#main">'+t('Skip to content','跳至正文')+'</a>'+header+'<main id="main">'+render({rel,assets,home})+'</main><footer><span>© 2026 Tony Yuan</span><a href="#main">'+t('Back to top','回到顶部')+'</a></footer></body></html>';
    fs.mkdirSync(path.dirname(path.join(root,target)),{recursive:true});
    fs.writeFileSync(path.join(root,target),html.replaceAll('><','>\n<'));
  }
  const projectPath = slug => base+'pages/projects/'+slug+'.html';
  const seasons = [
    ['2025–2026','great-lakes-aerial','The Great Lake',t('Team advisor','战队指导'),t('I designed the drone.','我负责无人机设计。'),'drone'],
    ['2025','ucla','UCLA',t('MS in Electrical and Computer Engineering','电气与计算机工程硕士'),t('Began graduate study in electrical and computer engineering, focusing on analog ICs and power conversion.','2025 年进入 UCLA 攻读硕士，关注模拟集成电路与电源转换。'),null],
    ['2024','great-lakes','The Great Lake',t('Alliance captain','联队队长'),t('Captained The Great Lake during the 2024 Hero Robot season.','担任五大湖联队队长。英雄机器人是这一赛季的代表作品。'),'project1'],
    ['2023','irm-international','UIUC iRM',t('Team captain','队长'),t('Led Illini RM at the RoboMaster international competition after a season as mechanical lead.','在上一赛季担任机械组负责人后，以队长身份带领 iRM 参加 RoboMaster 国际赛区比赛。'),null],
    ['2022','irm-north-america','UIUC iRM',t('Mechanical lead','机械组负责人'),t('Led the mechanical team for the North American University League season. The team fielded a dual-barrel infantry robot with a swerve drivetrain.','担任 iRM 机械组负责人，参加 RoboMaster 北美高校联盟赛（UL）。当年的代表作品是舵轮双枪步兵机器人。'),'swerve'],
    ['2021','zjui','ZJUI',t('Aerial robot lead','无人机负责人'),t('Led aerial robot development for the ZJUI RoboMaster team.','在 ZJUI 的 RoboMaster 队伍负责无人机。'),null],
    ['2019','queens',t('Queen’s University','Queen’s University（女王大学）'),t('Sentry and aerial robots','哨兵与无人机'),t('Entered the RoboMaster international competition with Queen’s University, taking responsibility for the Sentry and aerial robots.','代表女王大学首次参加 RoboMaster，参加国际赛区比赛，负责哨兵与无人机。'),null]
  ];
  const seasonPage = slug => 'pages/experience/'+slug+'.html';
  for (const [year,slug,team,role,description,project] of seasons) {
    makePage(seasonPage(slug),year+' · '+team+' | '+title,description,({rel,home,assets})=>{
      const entry = projects.find(([,id])=>id===project);
      const photos = slug === 'irm-international' ? [
        ['team','Illini RM with the team banner.','队员与 Illini RM 队旗合影。'],
        ['pit','Checking a robot at field level.','队员在场边检查机器人。'],
        ['field','The team gathers around robot No. 1.','队员围在 1 号机器人旁。'],
        ['operators','The operator lineup for Illini RM and HKUST ENTERPRIZE.','伊利诺伊香槟与香港科技大学 ENTERPRIZE 的操作手阵容。'],
        ['broadcast','Illini RM robots during an official technical pause.','官方技术暂停期间，场上的 Illini RM 机器人。'],
        ['fleet','The team and its robots at the venue.','队员和参赛机器人在场馆合影。']
      ] : [];
      const moments = photos.map(([file,en,cn],index)=>{
        const url = assets+'/images/irm-2023/'+file+'.jpg';
        return `<figure><a href="${url}"><img loading="${index ? 'lazy' : 'eager'}" src="${url}" alt="${escape(t(en,cn))}"></a><figcaption>${escape(t(en,cn))}</figcaption></figure>`;
      }).join('');
      const gallery = entry ? `<a class="season-photo" href="${rel(projectPath(project))}"><img src="${assets}/images/${entry[3]}" alt="${record(entry[0]).title}"><span>${record(entry[0]).title}</span></a>` : '';
      return `<article class="detail season"><a class="back" href="${home}#timeline">${career}</a><small>${year} / ${role}</small><h1>${team}</h1><p class="abstract">${description}</p>${gallery}${moments ? `<div class="match-gallery">${moments}</div>` : ""}</article>`;
    });
  }
  makePage('index.html',title+' | '+t('Robotics Hardware','机器人硬件'),intro,({assets,rel})=>{
    const cards = projects.filter(([key]) => !['hero','drone','project2'].includes(key)).map(([key,slug,date,img])=>`<article class="work-card">${key==='infantry'?carousel(swerveViews,assets,record(key).title,t,rel(projectPath(slug))):''}<a class="card" href="${rel(projectPath(slug))}">${img&&key!=='infantry'? `<span class="thumb-frame"><img class="thumb" loading="lazy" src="${assets}/images/${img}" alt=""></span>`:''}<small>${captions[key]} <span> / </span> ${date}</small><h3>${record(key).title}</h3><p>${summary(key)}</p></a></article>`).join('');
    const matrix = {date:'2025–2026',title:'Matrix Robotics',slug:'matrix',role:t('Robotics hardware intern','机器人硬件实习'),desc:summary('project2'),href:rel(projectPath('project2'))};
    const roles = [
      {date:t('May 2026–present','2026.05 至今'),title:'Meta MSL ESI',desc:t('Robotics hardware.','机器人硬件。')},
      {date:t('Dec 2025–May 2026','2025.12–2026.05'),title:'ARI',desc:t('Joined ARI in December 2025 and moved to Meta following the acquisition in May 2026.','2025 年 12 月加入 ARI，2026 年 5 月随收购加入 Meta。')}
    ];
    function feature(key, slug, year, image, name, body) {
      return `<article class="feature feature-${key}">${carousel(key==='hero'?heroViews:droneViews,assets,name,t,rel(projectPath(slug)))}<div class="feature-copy"><small>RoboMaster / ${year}</small><h3>${name}</h3><p>${body}</p><a href="${rel(projectPath(slug))}">${t('Explore the project','查看项目')}</a></div></article>`;
    }
    const features = feature('drone','drone','2026','great-lakes-2026.png',record('drone').title,t('Our 2026 quadrotor uses higher lift density to keep the airframe small and light, retain power in reserve and meet inspection dimensions without folding.','五大湖联队 2026 赛季四旋翼，以更高的升力密度换取更小的整机尺寸、更轻的机架和动力冗余，无需折叠即可通过尺寸检录。'))
      + feature('hero','project1','2024','hero-preview.jpg',t('The Hero Robot','英雄机器人'),t('The Great Lake’s 2024 Hero paired a swerve chassis with a competition ball-launch mechanism. My work covered mechanical subsystems, packaging and assembly access.','比赛间隙留给维修的时间很短。我参与设计机械子系统、梳理线束布局与装配顺序，让队友在赛场上能更方便地接触和维护部件。'));
    const milestones = seasons.map(([date,slug,title,role,desc])=>({date, slug, title, role, desc, href:rel(base+seasonPage(slug))}));
    const history = [roles[0], milestones[0], roles[1], matrix, ...milestones.slice(1),data.timeline.event5];
    const events = history.map(e=>{
      const heading = e.href ? `<a href="${e.href}">${e.title} · ${e.role}</a>` : e.title;
      const marks = {
        'Meta MSL ESI':['meta.svg'], 'great-lakes-aerial':['lake.jpg'], 'great-lakes':['lake.jpg','irm-gear.jpg'],
        'irm-international':['irm-gear.jpg'], 'irm-north-america':['irm-wordmark.jpg'],
        ucla:['ucla-seal.png'], queens:['queens.png'], zjui:['zjui.png']
      };
      const files = marks[e.slug || e.title] || (e.title === 'ARI' || e.slug === 'matrix' ? [] : ['first-symbol.svg']);
      const logos = files.map(file=>`<img src="${assets}/logos/${file}" alt="" loading="lazy">`).join('');
      return `<li><span class="org-mark" aria-hidden="true">${logos || (e.slug === 'matrix' ? 'MR' : 'ARI')}</span><time>${e.date}</time><div><h3>${heading}</h3><p>${e.desc}</p></div></li>`;
    }).join('');
    return `<section class="cover"><img class="cover-photo" src="${assets}/images/hero-preview.jpg" alt="" fetchpriority="high"><div class="cover-text"><small>Meta MSL ESI / ${t("Robotics hardware","机器人硬件")}</small><h1>Tony Yuan</h1><h2>${intro}</h2><a href="#projects">${t("Explore RoboMaster work","浏览 RoboMaster 作品")}</a></div></section><section id="projects"><h2>${t("RoboMaster","RoboMaster 竞赛作品")}</h2>${features}</section><section id="more"><h2>${t("More engineering work","其他工程作品")}</h2><div class="grid">${cards}</div></section><section id="gallery"><h2>${t('Gallery','相册')}</h2><a class="archive-banner" href="${rel(projectPath('gallery'))}"><img loading="lazy" src="${assets}/images/lake-fleet.jpg" alt=""><span>${t('The Great Lake · 2024 season photos','五大湖联队 · 2024 赛季影像')} →</span></a></section><section id="timeline" class="split"><h2>${career}</h2><ul>${events}</ul></section>${stackAndContact(t,assets,email)}`;
  });
  const galleryFiles=JSON.parse(fs.readFileSync(path.join(root,'scripts/gallery.json'),'utf8'));
  makePage('pages/projects/gallery.html',t('Season gallery','赛季相册'),t('RoboMaster 2024 photos','RoboMaster 2024 赛季影像'),ctx=>gallery({...ctx,t},galleryFiles));
  for(const [key,slug,date,img] of projects){
    const item=record(key);
    if(key==='power'){
      makePage('pages/projects/power.html',item.title+' | '+title,summary(key),ctx=>powerPage({...ctx,t}));
      continue;
    }
    if (key === 'project3') {
      makePage('pages/projects/project3.html',item.title+' | '+title,summary(key),ctx=>pllArticle({...ctx,t}));
      continue;
    }
    makePage('pages/projects/'+slug+'.html',item.title+' | '+title,summary(key),({assets,home})=>`<article class="detail detail-${key}"><a class="back" href="${home}#${key==="project2"?"timeline":"projects"}">${key==="project2"?career:work}</a><small>${date} <span> / </span> ${captions[key]}</small><h1>${item.title}</h1><p class="abstract">${summary(key)}</p>${key==="drone"?`<dl class="power-specs">${[[t('Wheelbase','轴距'),'600 mm'],[t('Overall dimensions','外形尺寸'),'869.1 × 869.1 × 745 mm'],[t('Bare airframe','空机重量'),'4.82 kg'],[t('With battery at inspection','带电池检录重量'),'8.34 kg'],[t('Takeoff mass with competition payload','赛用载荷起飞重量'),'10.8 kg']].map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl><p>${t('The bare mass excludes the battery and competition payload. The reported configuration excludes vision, navigation, referee laser detection and UWB modules. The team also omitted the light strip due to the project schedule.','空机重量不含电池和赛用弹丸。以上尺寸和重量对应的配置未计入视觉、导航、裁判系统激光检测及 UWB 模块；受进度影响，实机也未安装灯带。')}</p>`:""}${key==='hero'?heroViewsGrid(assets,t)+heroComparison(assets,t):key==='drone'?carousel(droneViews,assets,item.title,t):img?`<figure><img src="${assets}/images/${img}" alt="${item.title}"></figure>`:''}<section class="split"><h2>${notes[key][0]}</h2><p>${notes[key][1]}</p></section>${projectMedia(key,{assets,t})}${key === "drone" ? `<section class="split"><h2>${t("Team credits","团队分工")}</h2><div><p>${t("Mechanical structure design","机械结构设计")} · Tony Yuan</p><p>${t("Assembly and flight tuning","整机组装与飞行调试")} · 黄镇东</p><p>${t("Gimbal design and testing","云台设计与测试")} · 陈宝泽</p><p>${t("I developed the mechanical design overseas while teammates in China assembled the aircraft and verified it in flight. This was the first season The Great Lake fielded its full lineup, with support from its member schools and the North American RoboMaster community.","我在海外完成整机机械设计，国内队友负责装配与试飞。感谢五大湖各成员学校以及 RM 北美赛区的支持，让我们第一次以完整阵容参赛。")}</p><a href="${assets}/reports/aerial-project-note.pdf" download>${t("Download the project summary (PDF, English)","下载项目摘要（英文 PDF）")}</a><p><a href="${assets}/reports/motor-efficiency.xlsx" download>${t("Motor and propeller comparison data (XLSX)","下载电机与桨叶力效对比原始表（XLSX）")}</a></p><p>RoboMaster · 1938251</p><small>${t("Structural design report · Preview 1.1 · July 2026","结构设计开源报告 · 预览版 1.1 · 2026 年 7 月")}</small></div></section>` : ""}</article>`);
  }
  for(const [legacy,slug] of [['hero-gen2','project1'],['infantry','swerve']]){
    const dest=path.join(root,base,'pages/projects');
    fs.copyFileSync(path.join(dest,slug+'.html'),path.join(dest,legacy+'.html'));
  }}

