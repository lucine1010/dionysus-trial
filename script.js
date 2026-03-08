/**
 * Project 2: Dionysus - The Dream Trial
 * Global State & Navigation Logic
 */

let grapes = 0;

// 1. 初始化：检测 URL 参数或开启新手引导
window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // 隐藏所有页面作为初始状态
    hideAllPages();

    if (urlParams.get('quest') === '2') {
        // 扫码模式：进入 Apollo 阻拦界面
        enterQuest2();
    } else {
        // 默认模式：进入 Campus 并开启 Satyr
        navigateTo('campus');
        autoGreeting();
    }
};

// --- 通用导航功能 ---

function navigateTo(pageId) {
    hideAllPages();
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('active');
        console.log(`Mapsd to: ${pageId}`);
    }
}

function hideAllPages() {
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => {
        p.classList.add('hidden');
        p.classList.remove('active');
    });
}

// --- QUEST 1: SATYR CHATBOT 逻辑 ---

function toggleChat() {
    document.getElementById('chatbot-window').classList.toggle('hidden');
}

function autoGreeting() {
    // 确保窗口显示并让 Satyr 先说话
    document.getElementById('chatbot-window').classList.remove('hidden');
    appendBotMessage("Hey Dion! Welcome to the party. The campus looks dreamy tonight, doesn't it? You're here to join us, right?");
}

function sendMessage() {
    const input = document.getElementById('user-input');
    const text = input.value.toUpperCase().trim();
    if(!text) return;

    appendUserMessage(text);
    input.value = '';

    setTimeout(() => {
        if (text === "YES" || text === "INVITE ME") {
            appendBotMessage("I knew you had the spirit! Here is your first **Grape 🍇**.");
            appendBotMessage("Now, listen: your guide is waiting. Go to **Sheridan College** and find the **Physical Wine-Vessel Map**.");
            appendBotMessage("Scan the code on that map to unlock the next gate. Don't get lost!");
            updateGrapes();
        } else {
            appendBotMessage("What? The music is so loud! Just say **YES** if you want to join the dream!");
        }
    }, 800);
}

function appendBotMessage(text) {
    const history = document.getElementById('chatbot-history');
    const p = document.createElement('p');
    p.className = 'bot-msg';
    // 支持简单的加粗 Markdown
    p.innerHTML = `Satyr: ${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}`;
    history.appendChild(p);
    history.scrollTop = history.scrollHeight;
}

function appendUserMessage(text) {
    const history = document.getElementById('chatbot-history');
    const p = document.createElement('p');
    p.className = 'user-msg';
    p.innerText = text;
    history.appendChild(p);
    history.scrollTop = history.scrollHeight;
}

function updateGrapes() {
    if(grapes === 0) {
        grapes = 1;
        document.getElementById('grape-count').innerText = grapes;
    }
}

// --- QUEST 2: APOLLO DIALOGUE SYSTEM 逻辑 ---

const apolloScript = {
    start: {
        speaker: "APOLLO",
        text: "Stop right there, Dionysus. You think this dream is your playground? Patterns don't lie—you are walking into a loop.",
        choices: [
            { text: "I'm finally enjoying myself. Back off!", next: "dion_speaks" }
        ]
    },
    dion_speaks: {
        speaker: "DION", // 此时 Dion 会亮起
        text: "I don't care about your logic, Apollo! This is my dream, my party. Why can't you just let people be happy?",
        choices: [
            { text: "Why do you always interrupt?", next: "apollo_rebuttal" }
        ]
    },
    apollo_rebuttal: {
        speaker: "APOLLO", // 此时 Apollo 亮起
        text: "I seek clarity. If you are so certain of your path, prove it in the labyrinth. Your 'joy' won't save you there.",
        choices: [
            { text: "Enter the Maze", next: "to_quest3" }
        ]
    }
};

function enterQuest2() {
    // 1. 彻底隐藏 Quest 1 的所有元素
    document.getElementById('campus').classList.add('hidden');
    // 修正：确保 Satyr 的聊天框和触发精灵图也被隐藏
    document.getElementById('chatbot-container').classList.add('hidden'); 
    
    // 2. 显示 Quest 2
    document.getElementById('quest2').classList.remove('hidden');
    runApolloScene('start');
}

function runApolloScene(step) {
    // 逻辑跳转：进入 Quest 3
    if (step === 'to_quest3') {
        navigateTo('quest3');
        return;
    }

    const data = apolloScript[step];
    const textElement = document.getElementById('apollo-text');
    const choicesContainer = document.getElementById('apollo-choices');
    const apolloImg = document.getElementById('apollo-img');
    const dionImg = document.getElementById('dion-img');

    // 1. 更新文本
    textElement.innerText = data.text;

    // 2. 更新立绘高亮 (修正 Dion 一直黑着的问题)
    if (data.speaker === "APOLLO") {
        apolloImg.className = "portrait active";
        dionImg.className = "portrait dim";
    } else if (data.speaker === "DION") {
        dionImg.className = "portrait active";
        apolloImg.className = "portrait dim";
    }

    // 3. 更新按钮 (修正按钮不显示的问题)
    choicesContainer.innerHTML = ""; 
    data.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.innerText = choice.text;
        btn.className = "dialogue-btn"; // 可以在 CSS 里统一样式
        btn.onclick = () => runApolloScene(choice.next);
        choicesContainer.appendChild(btn);
    });
}