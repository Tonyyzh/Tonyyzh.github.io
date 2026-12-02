export function media(url, label) {
  return `<figure><a href="${url}"><img src="${url}" alt="${label}" loading="lazy"></a><figcaption>${label}</figcaption></figure>`;
}
function video(url,label) {
  const poster=url.slice(0,url.indexOf('/assets/')+7)+'/images/video-covers/'+url.split('/').pop().replace(/\.mp4$/i,'.jpg');
  return `<figure><video poster="${poster}" controls preload="none" aria-label="${label}" src="${url}"></video><figcaption>${label}</figcaption></figure>`;
}
export function gallery({assets,home,t},groups) {
  const names={
    official:t('Official RoboMaster photography','机甲大师官方摄影'),
    portraits:t('Robot portraits','机器人定妆照'),
    venue:t('Teams and the arena','队伍与赛场'),
    pit:t('In the pits','赛场维修区'),
    workshop:t('Workshop and testing','备赛与调试')
  };
  const base=assets+'/images/gallery/2024 UC/';
  const clips={
    '工程示教检录.mp4':t('Engineer demonstration setup test','工程机器人示教检录测试'),
    '工程示教.mp4':t('Engineer demonstration test','工程机器人示教测试'),
    'hero.mp4':t('Hero robot test','英雄机器人测试')
  };
  const sections=Object.entries(groups).map(([key,files])=>{
    const items=files.map((file,i)=>{
      if(file.endsWith('.mp4')) return video(base+file,clips[file]);
      return `<a href="${base+file}"><img loading="lazy" src="${assets}/images/gallery-thumbs/${file}" alt="${names[key]} · ${i+1}"></a>`;
    }).join('');
    return `<section id="${key}"><h2>${names[key]}</h2><div class="season-grid season-${key}">${items}</div></section>`;
  }).join('');
  const links=Object.keys(groups).map(key=>`<a href="#${key}">${names[key]}</a>`).join('');
  return `<article class="detail season-gallery"><a class="back" href="${home}#gallery">RoboMaster</a><small>The Great Lake / 2024</small><h1>${t('RoboMaster gallery','RoboMaster 赛事相册')}</h1><p class="abstract">${t('Team portraits, the preparation space and competition days at the 2024 University Championship.','从中加备赛场地到大学生超级对抗赛现场，记录五大湖联队 2024 赛季。')}</p><img class="fleet-banner" src="${assets}/images/lake-fleet.jpg" alt="The Great Lakes · 2024"><div class="season-links">${links}</div>${sections}</article>`;
}
export function projectMedia(key,{assets,t}) {
  const collections={
    hero:['hero-gen2',['hero.jpg','2024 Hero robot','2024 赛季英雄机器人'],['base frame.jpg','Chassis frame','底盘骨架'],['swerve wheel.jpg','Independent steering module','独立转向舵轮'],['base.jpg','Assembled base','底盘总成']],
    wheelleg:['wheelleg',['wheeleg_ondesk.jpg','Bench prototype','台架样机'],['主板合体.jpg','Assembled boards','电路板总成'],['structure.jpg','Mechanical structure','机械结构'],['power_board.jpg','Power board design','电源板设计'],['主控板.jpg','Control board','主控板'],['电源板.jpg','Power board','电源板'],['轮腿内部照片.jpg','Wheel-leg assembly','轮腿内部'],['sw_force.jpg','Structural analysis','结构分析'],['weight.jpg','Load test','负载测试'],['Award group.jpg','Project team','项目团队']],
    infantry:['infantry',['main.jpg','Robot assembly','机器人总成'],['infantry_swerve_weight.jpg','Weighing the swerve module','舵轮模块称重'],['infantry_sw.jpg','Mechanical CAD','机械设计模型'],['Swerve Standard.png','Swerve chassis design','舵轮底盘设计'],['2022云台.jpg','2022 gimbal','2022 赛季云台'],['gimbal_close_view.jpg','Gimbal assembly','云台总成'],['infantry outdoor.JPG','Field test','场地测试'],['infantry_swerve.jpg','Swerve module','舵轮模块'],['2022舵轮底部.jpg','Chassis underside','底盘底部']]
  };
  if(key==='drone') return aerialNotes(t);

  if(!collections[key]) return '';
  const [dir,...items]=collections[key];
  const movie={hero:'hero2 swerve.mp4',wheelleg:'wheelleg.mp4',infantry:'2022舵轮.mp4'}[key];
  const details=key==='wheelleg'?wheelDetails(assets,t):key==='hero'?heroDetails(assets,t):'';
  const motion=video(assets+'/videos/'+movie,t('Motion test','运动测试'));
  const photos=items.map(([file,en,cn],i)=>{
    const extra=key==='hero'&&i===0?video(assets+'/videos/hero-field-demo.mp4',t('Competition ball test','赛用球测试')):key==='hero'&&i===2?motion:'';
    return media(assets+'/images/'+dir+'/'+file,t(en,cn))+extra;
  }).join('');
  return `${key==='wheelleg'?details.replace('<section><h2>'+t('Checks on the assembled robot','装机验证'),motion+'<section><h2>'+t('Checks on the assembled robot','装机验证')):details}<section><h2>${t('Hardware and testing','结构与测试')}</h2>${key==='infantry'?motion:''}<div class="match-gallery">${photos}</div>${key==='hero'?video(assets+'/videos/field-test.mp4',t('Scoring-end camera','得分端视角')):''}</section>`;

}
export function powerPage({assets,home,t}) {
  const fig=(file,en,cn)=>media(assets+'/images/power/'+file+'.png',t(en,cn));
  return `<article class="detail pll"><a class="back" href="${home}#more">${t('More engineering work','其他工程作品')}</a><small>UCLA · ECE 188 · 2025</small><h1>${t('A 1 V, 100 A power supply','为 1 V 负载提供 100 A 电流')}</h1><dl class="power-specs">${[['12 V → 1 V',t('Conversion','输入 → 输出')],['100 A',t('Rated load','额定负载')],['93.8%',t('Full-load efficiency¹','满载效率¹')],['< 0.7 mV',t('Output ripple','输出纹波')],['14.5 µs',t('10 A step recovery','10 A 阶跃恢复')]].map(([v,k])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><small>${t('¹ PLECS simulation, reported in Table 3. Efficiency target: 95%.','¹ PLECS 仿真，取自报告表 3。设计效率目标为 95%。')}</small><p class="abstract">${t('I designed and simulated a converter that steps 12 V down to 1 V for a processor-class load. The challenge was to keep that one-volt supply steady even when the current demand jumped. This PLECS simulation project earned the highest grade in the class.','我在 PLECS 中设计并仿真了一款降压电源，将 12 V 转为处理器类负载所需的 1 V，可提供 100 A 电流。难点是负载电流突然增加时，仍能把输出稳在 1 V 附近。这个纯仿真项目获得了全班最高分。')}</p><section><h2>${t('Power at the processor socket','为什么处理器旁边需要这一级电源')}</h2><p>${t('A PC or server can distribute power at 12 V while a CPU or GPU core needs a rail near 1 V. A regulator next to the processor makes that conversion. At 1 V, a 100 W load already draws 100 A. Loss in the converter becomes heat on the board, and a sudden change in computing activity can pull the core voltage down before the regulator catches up. Those two constraints motivated the efficiency target and the load-step test.','在 PC 或服务器中，板上可以用 12 V 配电，CPU 或 GPU 核心工作电压却可能只有 1 V 左右，因此需要在处理器附近降压。1 V 下，100 W 负载就需要 100 A 电流。转换损耗会变成板上的热量；当计算负载突然增加，稳压器还必须及时补上电流，避免核心电压下跌。这就是项目同时考察效率和瞬态恢复的原因。')}</p></section><section><h2>${t('Choosing the switches and magnetics','开关管与电感怎么选')}</h2><p>${t('Eight phases share the current and switch 45° apart at 1 MHz per phase, so their ripple currents partially cancel. The high-side switch conducts for only about one twelfth of each cycle. I chose the EPC2204 for low output charge and the EPC2066 for low on-resistance on the longer-conducting low side.','八相并联分担电流，每相以 1 MHz 开关，相邻两相错开 45°，让纹波电流部分抵消。上管每周期只导通约十二分之一，我选用输出电荷较低的 EPC2204 以减小开关损耗。下管导通时间长，选用低导通电阻的 EPC2066。')}</p><p>${t('The model predicted a 17 A peak per phase. A 110 nH TDK inductor rated for 29 A saturation gave each phase current headroom. With 66 µF of output capacitance, simulated steady-state ripple stayed below 0.7 mV.','仿真得到单相峰值电流约 17 A，因此选择饱和电流为 29 A 的 TDK 110 nH 电感。搭配总计 66 µF 的输出电容，仿真稳态纹波低于 0.7 mV。')}</p>${fig('power-stage','Eight-phase converter in PLECS.','PLECS 中的八相降压电路。')}</section><section><h2>${t('Recovery after a 10 A load step','负载突增 10 A 后的恢复过程')}</h2><p>${t('Starting at 100 A, I switched in another 10 A of load. The voltage-mode PID loop brought the output back within 0.5 mV of its target in approximately 14.5 µs.','在原有 100 A 负载上再接入 10 A，观察输出电压跌落后如何恢复。电压模式 PID 环路在约 14.5 µs 内将输出拉回目标值的 ±0.5 mV 范围。')}</p>${fig('load-step','Simulated output voltage during the load step (report Fig. 4).','负载阶跃期间的输出电压仿真波形（报告图 4）。')}</section><section><h2>${t('Where the power goes','损耗花在哪里')}</h2><p>${t('The eight gate drivers together account for an estimated 1.6 W at 1 MHz. The report estimates another 1.43 W in the inductor windings. These losses explain why the design weighs gate charge and winding resistance alongside switch resistance.','在每相 1 MHz 的开关频率下，八相栅极驱动的估算损耗合计约 1.6 W，电感绕组的估算损耗约 1.43 W。因此选型时，除了开关管导通电阻，还要同时权衡栅极电荷和电感直流电阻。')}</p>${fig('efficiency','Simulated efficiency versus load current (report Fig. 5).','效率随负载电流的变化（报告图 5，仿真）。')}</section><a download href="${assets}/reports/ee188-converter.pdf">${t('Download the full simulation report','下载完整仿真报告')} (PDF)</a></article>`;
}
function wheelDetails(assets,t) {
  const fig=(file,en,cn)=>media(assets+'/images/wheelleg/'+file,t(en,cn));
  return `<section><h2>${t('A leg light enough to balance','让腿既轻，又能承受侧向力')}</h2><p>${t('The ECE 445 capstone combined two driven wheels with articulated legs. The wheels keep the body balanced while the five-bar linkages change its height. The prototype carried about 3.5 kg, roughly its own weight.','这台 ECE 445 毕设机器人用两个驱动轮维持平衡，用五连杆腿改变机身高度。样机可承载约 3.5 kg，接近自身重量。')}</p><p>${t('The first aluminum legs flexed under side loads. The revised leg spaced two carbon-fiber skins apart with a low-density printed core. This increased lateral stiffness while bringing the assembly from 402 g to 373 g. The team compared both versions under a modeled 100 N load and revised the bearing supports at the joints.','第一版铝板腿在侧向碰撞时刚度不足。第二版用低密度 3D 打印芯层将两片碳纤维板隔开，增强抗侧向弯曲能力，组件也从 402 g 减至 373 g。团队在 100 N 仿真载荷下比较两版结构，并改进了关节轴承的支撑方式。')}</p>${fig('leg-iterations.jpg','Leg prototypes, bearing support and joint (report Fig. 24).','两版腿部实物、轴承支撑与关节（报告图 24）。')}</section>
  <section><h2>${t('Power distribution and sensing','配电与姿态感知')}</h2><p>${t('A dedicated power board distributes motor power through six XT30 connectors. An FP6151 buck converter supplies 5 V, and an AMS1117 regulator supplies 3.3 V logic. Status LEDs distinguish normal operation from reverse polarity or overvoltage. On the control board, the team placed the BMI088 inertial sensor away from regulator heat and provided a separate USB supply for bench debugging.','独立电源板通过六个 XT30 接口给电机配电。FP6151 降压至 5 V，再由 AMS1117 提供 3.3 V 逻辑电源。指示灯分别显示正常供电、反接和过压状态。主控板上，BMI088 惯性传感器远离稳压器热源，也可以通过 USB 单独给主控供电，方便台架调试。')}</p><div class="pll-pair">${fig('power-schematic.jpg','Power distribution and protection (Fig. 14).','配电与保护电路（图 14）。')}${fig('pcb-layout.jpg','Control board layout (Fig. 15).','主控 PCB 布局（图 15）。')}</div></section>
  <section><h2>${t('Protecting the logic supply','电池接反或电压过高时')}</h2><p>${t('The same battery feeds six motors and low-voltage logic. The power board includes reverse-polarity protection at the input and overvoltage protection for the controller supply. Red fault indicators distinguish these conditions from the green operating light. Voltage test points let the team check each rail before connecting the controller. The two boards can be tested independently, then stacked using their power connectors.','一块电池同时给六个电机和低压逻辑供电。为避免接错电池或异常高压损坏主控，电源板设计了输入反接保护和主控供电过压保护。红灯指示保护状态，绿灯指示正常运行。装机前可以先用测试点检查每路电压，再接入主控板；两块板可分开调试，最后通过电源连接器堆叠安装。')}</p>${fig('board-stack.jpg','Power schematic, PCB layout and the assembled board stack.','从原理图、PCB 布局到两板堆叠的实物。')}</section>
  <section><h2>${t('From raw motion to motor torque','从惯性测量到电机扭矩')}</h2><p>${t('We built the sensing chain directly on our PCB. The STM32F103C8T6 reads the onboard BMI088 accelerometer and gyroscope over interrupt-driven SPI. A Mahony filter combines short-term gyro motion with the gravity direction from the accelerometer to estimate tilt. The team tested the sensor link under impact and monitored the stationary board for drift over 30 minutes.','我们把 STM32F103C8T6 和 BMI088 直接集成在自研 PCB 上，由 STM32 通过中断驱动的 SPI 读取加速度与角速度。Mahony 滤波器用陀螺仪跟踪短时转动，再用加速度计给出的重力方向校正倾角。团队测试了碰撞时的数据通信，并将板卡静置超过 30 分钟检查漂移。')}</p><p>${t('The wheel controller uses linear quadratic regulation (LQR) to balance the body while tracking speed and yaw. For the legs, virtual model control (VMC) treats the body as a mass supported by springs and dampers, then maps the desired supporting force through the linkage to joint torques. In separate Simulink tests, wheel speed reached 0.5 m/s in about 1 s and body height reached 0.2 m in about 0.5 s. The motion video below shows the physical prototype.','轮侧用线性二次型调节器（LQR）在保持机身平衡的同时跟踪速度和转向。腿侧用虚拟模型控制（VMC）把支撑作用建模成弹簧和阻尼，再根据连杆几何将所需支撑力换算成关节扭矩。两项独立的 Simulink 测试中，轮速约 1 秒达到 0.5 m/s，机身高度约 0.5 秒达到 0.2 m。下方运动视频展示实物样机。')}</p></section>
  <section><h2>${t('Checks on the assembled robot','装机验证')}</h2><p>${t('With the supply set to 20 V and then 27 V, the team recorded regulated outputs of 5.06 V and 3.30 V. A motor load drew over 1 A from the 5 V rail. With all six motors receiving commands, a CAN analyzer measured roughly 40% average bus utilization.','团队分别用 20 V 和 27 V 输入测试电源板，两路稳压输出为 5.06 V 和 3.30 V。接入电机作为负载后，5 V 支路输出超过 1 A。六台电机同时接收指令时，CAN 分析仪测得总线平均负载约 40%。')}</p>${fig('weighed-parts.jpg','Prototype components on the scale during mechanical iteration.','结构迭代时对样件逐一称重。')}</section><section><h2>${t('ECE 445 Hall of Fame','ECE 445 毕设名人堂')}</h2><p>${t('On December 7, 2023, Illinois ECE presented Gabriel Gao, Jerry Wang and Zehao Yuan with the Grainger Best Overall Project Award for the Wheel-Legged Balancing Robot.','2023 年 12 月 7 日，Illinois ECE 将 Grainger Best Overall Project Award 授予 Gabriel Gao、Jerry Wang 和 Zehao Yuan，共同表彰三人完成的轮腿平衡机器人。')}</p><div class="pll-pair">${fig('senior-design-talk.jpg','Presenting the senior design project.','团队在毕设展示现场介绍机器人。')}${fig('grainger-certificate.jpg','ECE 445 Hall of Fame award certificate.','ECE 445 Hall of Fame 获奖证书。')}</div><a download href="${assets}/reports/ece445-wheel-leg.pdf">${t('Download the ECE 445 final report','下载 ECE 445 毕设报告')} (PDF)</a><p><a href="${assets}/reports/ece445-presentation.pptx" download>${t('Final presentation','毕设答辩幻灯片')} (PPTX)</a></p></section>`;
}
export function heroViewsGrid(assets,t) {
  const views=[
    ['transparent1.jpg','Side elevation','侧视图'],['transparent2.jpg','Plan view','俯视图'],
    ['transparent3.jpg','Front three-quarter view','前侧视图'],['transparent4.png','Opposite side','另一侧视图'],
    ['transparent5.png','End elevation','端视图'],['transparent6.jpg','Chassis underside','底盘仰视图']
  ].map(([file,en,cn])=>media(assets+'/images/hero-gen2/'+file,t(en,cn))).join('');
  return `<div class="hero-views">${views}</div>`;
}
export function heroComparison(assets,t) {
  const rows = [
    [t('Shot interval','发射间隔'),t('5 s per shot','5 秒／发'),t('0.5 s per shot with continuous ball feed','0.5 秒／发，采用连续供球')],
    [t('Launch adjustment','发射力度调节'),null,t('Fine adjustment of launch force','增加发射力度微调')],
    [t('Main gimbal','主云台'),null,t('Curved yaw axis and pitch-before-yaw layout for higher stiffness and a lower center of gravity','弧形 Yaw 轴，先 Pitch 后 Yaw，提高云台刚度并降低重心')],
    [t('Auxiliary gimbal','副云台'),null,t('Liftable auxiliary gimbal and laser rangefinder for target indication and distance measurement','可升降副云台与激光测距仪，用于目标指示和测距')],
    [t('Drivetrain','底盘'),t('Mecanum wheels','麦克纳姆轮'),t('Independently steered swerve modules','独立转向舵轮')]
  ];
  const photos = [
    [assets+'/images/Hero-gen1/hero1.jpg',t('2023 · First-generation Hero','2023 · 一代英雄')],
    [assets+'/images/hero-gen2/hero.jpg',t('2024 · Second-generation Hero','2024 · 二代英雄')]
  ].map(([url,label]) => media(url,label)).join('');
  const body = rows.map(([feature,first,second]) => `<tr><th scope="row">${feature}</th><td>${first ?? '—'}</td><td>${second}</td></tr>`).join('');
  return `<section class="hero-comparison"><h2>${t('From the 2023 Hero to Gen 2','从 2023 一代到 2024 二代')}</h2>
    <p>${t('The 2024 redesign cut the interval between shots by 90%, from 5 seconds to 0.5 seconds per shot.','2024 年改版把两发之间的间隔从 5 秒缩短到 0.5 秒，减少了 90%。')}</p>
    <div class="hero-generations">${photos}</div>
    <table><thead><tr><th scope="col">${t('System','项目')}</th><th scope="col">2023</th><th scope="col">2024</th></tr></thead><tbody>${body}</tbody></table>
  </section>`;
}
function heroDetails(assets,t) {
  return `<section><h2>${t('Designing around the field','从赛场规则到整机布局')}</h2><p>${t('The 2024 field gave the Hero less space in the supply zone than the previous season. The robot had to fit its starting envelope, move across ramps and carry its equipment on a tall chassis. The team packaged the machine on a 740 × 590 mm base. It started at 550 mm high and extended to 1,180 mm.','2024 赛季缩小了补给区。英雄既要满足初始尺寸限制，又要在展开后保持机动性，并能通过场地斜坡。最终底盘占地 740 × 590 mm，整机初始高度 550 mm，展开后高 1,180 mm。')}</p>${media(assets+'/images/hero-gen2/assembled-report.jpg',t('Assembled robot in the team’s technical report, p. 9.','团队技术报告第 9 页的整机视图。'))}</section>
  <section><h2>${t('Keeping a tall robot stable','高重心底盘的稳定性')}</h2><p>${t('Four independently steered wheels let the robot translate and turn at the same time. Its high center of mass made abrupt direction changes a concern. The controls team limited chassis motion commands, and the mechanical team checked clearance at the front, rear and midpoint of the base. The report records a climb above 25° in testing.','四个独立舵轮允许底盘在平移的同时转向。整机重心较高，急变向容易失稳，因此电控组对底盘运动指令作了限制。机械设计则要兼顾车头、车尾和底盘中部的通过性。报告记录的实测爬坡角度超过 25°。')}</p><p>${t('The July 1 V2.3 milestone brought the complete assembly together with the final chassis for integration testing. The photos and driving video below show the frame, a steering module and the assembled base at different stages.','7 月 1 日的 V2.3 版本进入整机装配测试，与最终版底盘联调。下面的实物照片和行驶视频分别记录了骨架、单个舵轮模块与底盘总成。')}</p></section>`;
}

function aerialNotes(t) {
  return `<section class="split"><h2>${t('Designing for transport','从运输条件确定整机布局')}</h2><div><p>${t('Folding arms would solve the storage problem but add a deployment step at each move. The team chose a fixed frame measuring 869.1 × 869.1 × 745 mm. That left room inside the inspection envelope and made the assembled aircraft easier to handle between the workshop and the venue.','折叠机臂可以缩小收纳体积，但每次转场都需要重新展开。团队选择固定机架，整机外廓为 869.1 × 869.1 × 745 mm，在检录空间内留有余量，也方便从工位直接搬到场馆。')}</p></div></section>
  <section class="split"><h2>${t('What gets replaced after a hard landing','硬着陆之后，哪些部件需要更换')}</h2><div><p>${t('The report groups parts by the consequences of failure. The main frame and arm roots are permanent load-bearing members. Landing gear and propeller guards are replaceable assemblies with their own removal paths. Smaller perimeter connectors are sacrificial parts. This gives a technician a defined repair unit and helps preserve the expensive central frame.','报告按损坏后的后果划分零件。主机架与机臂根部长期承力，装好后原则上不拆；起落架和桨叶保护有各自的拆卸路径，可以按模块更换；外框的小连接件则作为易损件。这样落地后可以先判断要换哪一级，不必为一处外框损伤拆开整个机体。')}</p></div></section>
  <section class="split"><h2>${t('Reading the propulsion data','怎样理解动力对比数据')}</h2><div><p>${t('The team compared motor and propeller combinations using lift and electrical input power. The workbook keeps the paired measurements so readers can compare the power needed at the same lift. The structural report also separates the bare aircraft from its inspection configuration: the battery accounts for the difference between those two weigh-ins.','团队把不同电机与桨叶组合的升力和输入功率并列记录。比较时应先对齐升力，再看各组合消耗多少电功率。报告也区分了空机称重和带电池检录称重，两种状态的数据可以分别核对。')}</p></div></section>`;
}
