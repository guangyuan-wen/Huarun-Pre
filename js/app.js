const totalSlides = 7;
let currentSlide = 1;

const scripts = {
    1: "【封面引言】各位面试官好。针对本次考核，我没有仅仅停留在大脑的构思，而是基于真实的数字化手段，完成了一次‘从数据洞察、到痛点验证、再到策略破局’的商业推演。我的课题是《999抗病毒口服液 广州市场数据化推广方案》。",
    2: "【调研大盘呈现】关于调研大盘，由于目前身处海外，我采用了‘敏捷数字化采样’模型。<br><br>如图左侧所示，我建立了空间多维采样体系。通过对广州 CBD（高德置地）、成熟住宅区（江南西）、以及高密度城中村（石牌村）的 9 家典型终端进行数据抓取，我成功穿透了大型连锁、社区诊所及卫生室的真实生存现状。<br><br>结合右侧对 B2C 平台万条真实评价的语义分析，我提炼出了两个核心的市场机会点：<br><br>渠道端（B端）：999 品牌拉力极强，但受限于价盘冲突，终端的推力出现了阶段性错配，急需利润重构。<br><br>消费者端（C端）：线上低价不仅带来了销量，也暴露了用户在‘家庭常备’场景下对新鲜效期的核心焦虑。<br><br>这两个发现，正是我接下来制定推广方案的逻辑起点。",
    3: "【实证一：线下拦截揭秘】空口无凭，请看我在广州捕捉到的真实截图实证。<br><br>这是江南西住宅区的大型连锁搜索结果。如图表所示，基于我的抽样，高达 80% 的药店首页推荐位全被香雪霸占，而 999 被彻底折叠。商业推论很清晰：门店主动放弃了主推 999。这不是品牌不行，而是渠道推力出现了根本性断裂。",
    4: "【实证二：价盘倒挂与效期焦虑】为什么门店拒推？这张图揭示了真相。<br><br>左上角天猫百亿补贴将 12 支装底价打穿至 9.81 元，这甚至低于线下拿货价！老板卖一盒亏一盒。但同时，左下图淘宝中挖掘出的这 0.05% 的‘临期差评’，却成为了我们反击的抓手——线上低价的代价是清库存，这精准击穿了家庭囤药群体最在乎的‘效期安全感’！",
    5: "【B端对策：重塑利益】基于上述实证，单纯向门店施压是无效的。我们必须帮老板‘算好账’：<br><br>方案一：实施全渠道规格隔离。针对线下单体店/诊所，特供 10支装或 6支装。切断与网店12支装的直接比价，用异形规格保护线下定价权。<br>方案二：推行‘流量+利润’联合包。明确告诉老板999是‘引流品’，必须搭配高毛利的维C或退烧药捆绑陈列。赚了流量，更要赚连带利润。",
    6: "【C端对策：动销双响炮】货铺好了，如何击破终端导购拦截？<br><br>战术一：O2O 定点引流。在流感季联合外卖平台，定向派发‘999专属核销券’。消费者凭券指名购买，直接废掉导购的替换话术。<br>战术二：开展‘新鲜看得见’线下专场。把网店的劣势‘效期盲盒’转化为实体的绝对优势。提供‘100%最新批次’陈列。告诉家庭用户：线下贵两块钱，买的是给全家备药的‘安全感与确定性’！",
    7: "【总结与实地计划】以上方案是基于线上真实数据的推演。但纸上得来终觉浅。<br><br>如果我有幸入职，我前两周的行动计划，就是带着这份带有真实截图的诊断书，去广州的城中村诊所、去CBD连锁店进行真实的线下拜访。去核实进货底价，去观察真实的排面，用泥腿子的实地数据随时校准今天的策略。<br>数据发现问题，双脚丈量真相。谢谢各位面试官的聆听！"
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
