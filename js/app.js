const totalSlides = 9;
let currentSlide = 1;

const scripts = {
    1: "【封面引言】各位面试官下午好，我是来自新加坡国立大学的营销管培生候选人，温广源。<br><br>今天，我向各位汇报的课题是关于 999 抗病毒口服液在广州市场的推广方案。我为这次汇报定下的核心战略是：《逆势突围：从\"品牌引流\"到\"品类驱动\"》。<br><br>大家都知道，999 是国民大单品，拥有无可比拟的'品牌拉力'。但在我前期的调研中发现，它在当下的线下终端，似乎面临着一种<strong>'渠道推力疲软'的结构性错配</strong>——很多门店仅仅将其视作被动的引流标配，主推意愿并不高。<br><br>为了破解这个局，找到让渠道重新愿意主推的杠杆，我没有采用传统的案头理论分析。结合我目前的客观条件，我抓取了广州 O2O 与全网 B2C 的真实切片数据，进行了一次深度的交叉验证。<br><br>在接下来的 15 分钟里，我将严格遵循右上角的逻辑主线：从数据洞察出发，锁定真实的痛点验证，最终推演出一套重塑渠道利益的策略破局方案。<br><br>那么首先，让我们直接进入广州市场的真实数据大盘。",
    2: "【深圳调研数据】各位面试官，在进入广州主战场之前，我先用深圳作为基准对照组，做了一轮 O2O 终端抽样。<br><br>大家请看这张表：我在南山区万象天地、龙华壹成中心、龙岗南岭村等不同商圈类型下，各抽取了典型药店，记录了 999 的铺货、标价、自然排名以及核心痛点。<br><br>可以看到，深圳整体上 999 均有货，但存在'靠投流维持首位'、大连锁极低价破坏中小药店价格体系、以及竞品紫贴陈列拦截等典型问题。这为后面对比广州的'核心攻坚战'提供了基准参照。",
    3: "【广州调研数据】接下来是广州——本次策略的核心攻坚战市场。<br><br>同样采用 O2O 终端抽样：高德置地代表顶级 CBD，江南西代表高密住宅区，石牌村代表打工人/下沉区。表中记录了各店排名前列品牌、999 与香雪的标价及表现，以及战略洞察与异常备注。<br><br>可以看到，广州终端香雪占据首屏、首推位的现象非常突出，999 常被挤到后排或依赖官方补贴；部分门店甚至倒贴配送费主推香雪。这些一手数据，直接支撑了后面'终端拦截'与'价盘倒挂'的实证分析。",
    4: "【调研大盘呈现】各位面试官好。首先，向大家汇报本次调研的底层数据大盘。<br><br>考虑到我目前身处海外的客观条件，采用了一套'纯线上定量与定性结合'的敏捷采样模型。<br><br>为了模拟最真实的营销硬仗，我将主战场直接锁定在了竞品的大本营——广州市场。如图下方这幅采样分布图所示，我并没有进行盲目的随机抓取，而是通过空间折叠，精准切入了三个具有代表性的商圈：蓝色图钉所在的高德置地，代表了 CBD 顶级的大型连锁业态；绿色图钉所在的江南西，代表了高密度住宅区的社区连锁；而橙色图钉标注的石牌村，则是为了穿透下沉市场的单体店和社区诊所。通过这三个不同生态位的切片，我提取了 9 家典型药店的终端自然排名与定价策略。<br><br>同时，为了避免 O2O 单一视角的偏差，请看右侧上方。我同步调取了天猫头部旗舰店的价格监控数据，并对超过 10,000 条的淘宝买家评价进行了情感语义分析，完成了全网大盘的交叉比对。<br><br>经过 O2O 与 B2C 数据的深度碰撞，我得出了本次调研的两个核心发现，也就是渠道推力与消费者心理出现的'双重偏差'：<br><br>第一，在 B 端，渠道推力严重受阻。数据表明，竞品正利用高毛利空间牢牢占据首屏，999 正面临着极其严重的'终端拦截'挑战。<br><br>第二，在 C 端，出现了价值感知偏差。线上绝对的低价策略，虽然带来了流量，但也意外引发了家庭常备药用户对'效期确定性'的心理缺口。",
    5: "【实证一：线下拦截揭秘】各位面试官，基于前期的空间采样，我们先来看第一组 O2O 终端的实证切片。<br><br>请大家注意看左侧的实测截图。这是在广州典型高密住宅区（江南西）的搜索结果。客观现象是，在搜索'抗病毒口服液'时，自然排名的前三位被竞品香雪全面占据。结合右上方我们抽样的数据盘，广州约有 80% 的药店将首屏首选位给了竞品，而 999 往往被排在极其靠后的位置。<br><br>999 作为国民大单品，品牌拉力毋庸置疑，那为什么药店老板宁愿把它藏起来，也不愿意主动推？<br><br>答案就藏在右侧中部的<strong>'单支比价模型'</strong>里。<br><br>我们拆解了竞品拦截的底层逻辑：竞品非常聪明地采用了 18 支的'大包装'策略，标价 32.8 元。对消费者而言，表面上看似'量大划算'；但如果我们核算单支成本，竞品高达 1.82 元/支，比我们 999（1.39 元/支）足足贵了近 31%。<br><br>这 31% 的单支溢价，就是竞品留给线下门店的<strong>'巨额毛利护城河'</strong>。<br><br>所以，基于以上数据，我得出的商业推论是：在广州终端，999 遭遇的不是品牌信任危机，而是渠道利益分配失衡导致的'推力断层'。门店基于盈利本能，把 999 降级成了引流品，而把主推资源全部倾斜给了高毛利的竞品大包装。",
    6: "【实证二：价盘倒挂与效期焦虑】各位面试官，基于刚才的价格比对，天猫 9.81 元的价格确实对线下门店的利润结构造成了实质性挤压。<br><br>但这并不意味着线下渠道失去了竞争价值。通过进一步拆解消费事实，我们发现线上与线下承接的是两类完全不同的真实需求。<br><br>针对 B2C 电商（如天猫），其核心优势是价格，主要承接消费者的'家庭囤药'场景。但我们在评价中提取的 0.05% 关于日期的负面反馈，客观上反映了线上渠道一个固有的模式局限——效期不透明。在备药场景下，这无法满足部分消费者对药品新鲜度的诉求。<br><br>反观线下实体店与 O2O 渠道，其核心商业价值恰恰在于补足了这部分体验：<br><br>第一，是应对突发急症的'即时履约能力'。在急性感冒场景下，O2O 渠道的 30 分钟送达，完美契合了消费者对用药速度的绝对刚需。在这个特定场景下，时效的优先级远高于价格。<br><br>第二，是进店购买的'所见即所得'。消费者在实体店能够直接确认最新的生产批次，并获得药师的用药建议。这满足了家庭群体对用药安全性和确定性的客观诉求。<br><br>因此，基于以上事实推演：面对线上低价，线下门店的破局路径不在于跟进价格战，而在于重新聚焦并放大其在<strong>'即时履约'与'效期确定性'</strong>上的场景价值。",
    7: "【B端对策：重塑利益】明确了前面的痛点，我们进入策略破局阶段。<br><br>首先是 B 端。面对全网价盘倒挂，单纯向门店压销售指标是无效的。要打破门店'拒推'的僵局，我的核心对策是八个字：重塑利益，立足共赢。<br><br>第一步，全渠道规格隔离。既然线上 12 支装的价格已经透明，我们必须为线下单体店和诊所建立'定价安全区'。我建议主推 10 支或 6 支的急用装。通过规格的物理区隔，直接切断消费者与电商底价的直接比价链条，把定价权和毛利空间还给线下。<br><br>第二步，推行'流量+利润'联合包。我们要转换拜访话术，明确告诉药店老板：999 就是你的'客流基石'。进货 999，必须配合高毛利的维C或布洛芬进行联合陈列。结合药师的轻问诊，我们不和竞品去拼单盒口服液的毛利，我们帮老板算的是<strong>'总客单价的连带利润账'</strong>。只要这笔账算明白了，门店的主推意愿自然就会回归。",
    8: "【C端对策：动销双响炮】搞定了门店进货，接下来看 C 端。如何把货从药店的货架上，真正卖到消费者手里？我设计了'动销双响炮'。<br><br>战术一：O2O 应急引流与数字反拦截。针对突发感冒的'即时性'需求，天猫的次日达是无效的。我们要充分利用 O2O 平台'30分钟履约'的优势。在流感高发季，基于 LBS（位置服务）定向派发 999 专属核销券。它的绝妙之处在于：消费者拿着明确指定 999 品牌的核销单进店，直接从物理上废除了店员推荐竞品的拦截话术，化被动防御为主动引流。<br><br>战术二：'新鲜可见'实体专属营销。面对天猫 9.81 元的底价，线下怎么打？我的答案是：打情绪溢价。我们之前挖掘的 0.05% 差评，暴露了线上囤药的'效期盲盒'痛点。我们要把这个局限，转化为线下实体的绝对优势！我们为合作门店打造'100%最新批次'的陈列专区。我们要明确传递一个心智：线下贵出来的两块钱，买的是看得见的新鲜，是给全家备药的确定性与安全感。我们不打价格战，我们用'确定性的情绪价值'去赢回家庭用户！",
    9: "【总结与实地计划】各位面试官，以上就是我针对 999 抗病毒口服液在广州市场的策略推演。<br><br>但作为一名管培生候选人，我非常清醒地知道，今天展示的这一切，受限于我目前在海外的客观条件，它依然只是一份基于线上数据的'纸上谈兵'。<br><br>在真实的商业世界里，任何脱离了线下门店实际情况的策略，都是极其脆弱的。未来入职后，无论我轮岗到哪个区域，无论我负责的是抗病毒口服液、感冒灵还是全新的品类，这套从<strong>'敏捷洞察'到'策略闭环'</strong>的底层逻辑是通用的。<br><br>面对今天这份不够完美的报告，我最大的底气在于最后这四个字：'躬身入局'。<br><br>我非常喜欢一句话：数据可以发现问题，但只有双脚才能丈量出真相。我非常期待能有机会加入华润三九，带着这份商业推演的初心理论，真正走到线下、走进药店终端，去倾听一线的声音，把纸面的策略，变成货架上实实在在的销量！<br><br>我的汇报到此结束，感谢各位面试官的聆听。欢迎提问。",
};

function updateUI() {
    document.querySelectorAll('.slide').forEach((slide, index) => {
        if (index + 1 === currentSlide) {
            slide.classList.add('active');
            const bars = slide.querySelectorAll('.bar-fill');
            bars.forEach(bar => {
                bar.style.animation = 'none';
                bar.offsetHeight;
                bar.style.animation = null;
            });
        } else {
            slide.classList.remove('active');
        }
    });

    document.getElementById('current-page').textContent = currentSlide;
    document.getElementById('total-pages').textContent = totalSlides;

    document.getElementById('btn-prev').disabled = currentSlide === 1;
    document.getElementById('btn-next').disabled = currentSlide === totalSlides;

    document.getElementById('script-content').innerHTML = scripts[currentSlide] || '';
}

document.getElementById('btn-prev').addEventListener('click', () => {
    if (currentSlide > 1) {
        currentSlide--;
        updateUI();
    }
});

document.getElementById('btn-next').addEventListener('click', () => {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateUI();
    }
});

const notesContainer = document.getElementById('notes-container');
const toggleNotesBtn = document.getElementById('toggle-notes');

toggleNotesBtn.addEventListener('click', () => {
    notesContainer.classList.toggle('open');
    if (notesContainer.classList.contains('open')) {
        toggleNotesBtn.innerHTML = '<i class="fas fa-comment-slash"></i> 隐藏演讲逐字稿';
        toggleNotesBtn.classList.replace('text-sanjiu-green', 'text-gray-500');
    } else {
        toggleNotesBtn.innerHTML = '<i class="fas fa-comment-alt"></i> 显示演讲逐字稿';
        toggleNotesBtn.classList.replace('text-gray-500', 'text-sanjiu-green');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        if (currentSlide < totalSlides) {
            currentSlide++;
            updateUI();
        }
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentSlide > 1) {
            currentSlide--;
            updateUI();
        }
    } else if (e.key === 'Escape') {
        exitFullscreen();
    }
});

/* 全屏模式下左键点击 = 下一页 */
document.addEventListener('click', (e) => {
    if (e.button !== 0) return;
    if (!document.fullscreenElement && !document.webkitFullscreenElement && !document.msFullscreenElement) return;
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateUI();
    }
});

/* 全屏模式下滚轮 = 上滚上一页、下滚下一页 */
document.addEventListener('wheel', (e) => {
    if (!document.fullscreenElement && !document.webkitFullscreenElement && !document.msFullscreenElement) return;
    e.preventDefault();
    if (e.deltaY > 0 && currentSlide < totalSlides) {
        currentSlide++;
        updateUI();
    } else if (e.deltaY < 0 && currentSlide > 1) {
        currentSlide--;
        updateUI();
    }
}, { passive: false });

/* 全屏模式：中间幻灯片框等比例缩放（如 PowerPoint） */
const appBody = document.getElementById('app-body');
const fullscreenBtn = document.getElementById('btn-fullscreen');
const fullscreenIcon = document.getElementById('fullscreen-icon');
const fullscreenLabel = document.getElementById('fullscreen-label');
const pptContainer = document.getElementById('ppt-container');

let savedSlideWidth = 0;
let savedSlideHeight = 0;

function isFullscreen() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
}

function applyFullscreenScale() {
    if (!pptContainer || !pptContainer.classList.contains('ppt-container--scaled')) return;
    const w = savedSlideWidth;
    const h = savedSlideHeight;
    if (!w || !h) return;
    const scale = Math.min(window.innerWidth / w, window.innerHeight / h);
    pptContainer.style.transform = `scale(${scale})`;
}

function enterFullscreen() {
    savedSlideWidth = pptContainer.offsetWidth;
    savedSlideHeight = pptContainer.offsetHeight;
    const el = document.documentElement;
    if (el.requestFullscreen) {
        el.requestFullscreen();
    } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
    } else if (el.msRequestFullscreen) {
        el.msRequestFullscreen();
    }
}

function exitFullscreen() {
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
    }
}

function updateFullscreenUI() {
    if (!pptContainer) return;
    if (isFullscreen()) {
        appBody.classList.add('fullscreen-active');
        fullscreenIcon.className = 'fas fa-compress';
        fullscreenLabel.textContent = '退出全屏';
        var w = savedSlideWidth;
        var h = savedSlideHeight;
        if (!w || !h) {
            w = 1600;
            h = 900;
        }
        pptContainer.classList.add('ppt-container--scaled');
        pptContainer.style.width = w + 'px';
        pptContainer.style.height = h + 'px';
        savedSlideWidth = w;
        savedSlideHeight = h;
        applyFullscreenScale();
        window.addEventListener('resize', applyFullscreenScale);
    } else {
        appBody.classList.remove('fullscreen-active');
        fullscreenIcon.className = 'fas fa-expand';
        fullscreenLabel.textContent = '全屏';
        pptContainer.classList.remove('ppt-container--scaled');
        pptContainer.style.width = '';
        pptContainer.style.height = '';
        pptContainer.style.transform = '';
        window.removeEventListener('resize', applyFullscreenScale);
    }
}

function toggleFullscreen() {
    if (isFullscreen()) {
        exitFullscreen();
    } else {
        enterFullscreen();
    }
}

fullscreenBtn.addEventListener('click', toggleFullscreen);

document.addEventListener('fullscreenchange', updateFullscreenUI);
document.addEventListener('webkitfullscreenchange', updateFullscreenUI);
document.addEventListener('msfullscreenchange', updateFullscreenUI);

updateUI();
