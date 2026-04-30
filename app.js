const submissionText = `我正在构建“小龙虾 Agent 群”，它是一个面向个人效率和公司项目交付的 AI Agent 自动化中枢。项目解决的核心痛点是：日常开发、运营复盘和跨平台数据处理依赖大量重复人工操作，信息散落在代码仓库、浏览器后台、飞书文档/表格和终端日志中，导致交付慢、复盘难、异常定位成本高。我用 Codex、Claude Code、Hermes Agent 等工具搭建了多 Agent 协作流程：Planner 先把需求拆成可执行任务，Coder 生成脚本和页面，Browser Agent 负责登录后台、采集与回放验证，QA Agent 检查数据一致性和边界情况，Reporter Agent 自动生成飞书式复盘表、运行日志和项目报告。当前已经落地到电商/营销自动化场景，例如多店铺短信营销记录导出、清洗、生成复盘 Excel/HTML 大盘，并沉淀为可重复运行的工作流。该项目包含长链推理、多 Agent 并行协作、人工确认节点和结果回写，目标是把个人 Agent 能力扩展成公司项目的稳定交付基础设施。`;

const agents = [
  ["Planner", "拆解目标、识别风险、生成执行队列", "规划中"],
  ["Coder", "生成脚本、接口和可部署页面", "执行中"],
  ["Browser", "浏览器后台采集、点击和回放验证", "待命"],
  ["QA", "校验数据一致性、异常和回归风险", "待命"],
  ["Reporter", "生成飞书文档、表格和申请证明", "待命"],
];

const logs = [
  ["info", "读取项目上下文：识别现有自动化脚本、导出文件和复盘模板"],
  ["info", "Planner 将目标拆为：数据采集、清洗、报告生成、上线展示"],
  ["ok", "Coder 生成静态工作台页面，可部署到 GitHub Pages / Vercel"],
  ["ok", "Browser Agent 完成页面关键交互回放：模拟运行、复制文案、日志追加"],
  ["warn", "QA 标记人工确认点：上传账单截图、终端运行记录或 GitHub 链接"],
  ["ok", "Reporter 输出 04 申请文案与项目影响力摘要"],
];

const agentList = document.querySelector("#agentList");
const terminal = document.querySelector("#terminal");
const runDemo = document.querySelector("#runDemo");
const resetDemo = document.querySelector("#resetDemo");
const runState = document.querySelector("#runState");
const timestamp = document.querySelector("#timestamp");
const textArea = document.querySelector("#submissionText");
const copyText = document.querySelector("#copyText");
const flowNodes = [...document.querySelectorAll(".flow-node")];

let currentStep = 0;
let timer = null;

function renderAgents(activeIndex = 1) {
  agentList.innerHTML = agents
    .map((agent, index) => {
      const [name, task, state] = agent;
      const icon = index === activeIndex ? "zap" : "circle";
      const badge = index === activeIndex ? "Active" : state;
      return `
        <div class="agent-row">
          <span class="avatar"><i data-lucide="${icon}"></i></span>
          <div>
            <strong>${name}</strong>
            <span>${task}</span>
          </div>
          <span class="badge">${badge}</span>
        </div>
      `;
    })
    .join("");
  refreshIcons();
}

function renderLogs(limit = 3) {
  terminal.innerHTML = logs
    .slice(0, limit)
    .map(([type, line], index) => {
      const stamp = `T+${String(index * 7).padStart(2, "0")}s`;
      return `<p><span class="time">${stamp}</span> <span class="${type}">[${type.toUpperCase()}]</span> ${line}</p>`;
    })
    .join("");
  terminal.scrollTop = terminal.scrollHeight;
}

function setStep(step) {
  currentStep = step;
  flowNodes.forEach((node, index) => node.classList.toggle("active", index <= step));
  renderAgents(Math.min(step, agents.length - 1));
  runState.textContent = step >= flowNodes.length - 1 ? "已完成" : "运行中";
}

function runSimulation() {
  clearInterval(timer);
  let step = 0;
  let logLimit = 1;
  setStep(0);
  renderLogs(logLimit);
  runState.textContent = "运行中";

  timer = setInterval(() => {
    step += 1;
    logLimit = Math.min(logLimit + 1, logs.length);
    setStep(Math.min(step, flowNodes.length - 1));
    renderLogs(logLimit);

    if (step >= flowNodes.length - 1 && logLimit >= logs.length) {
      clearInterval(timer);
      runState.textContent = "已完成";
    }
  }, 850);
}

async function copySubmission() {
  try {
    await navigator.clipboard.writeText(submissionText);
    copyText.querySelector("span").textContent = "已复制";
    setTimeout(() => {
      copyText.querySelector("span").textContent = "复制 04";
    }, 1400);
  } catch {
    textArea.select();
    document.execCommand("copy");
  }
}

function resetSimulation() {
  clearInterval(timer);
  setStep(0);
  renderLogs(3);
  runState.textContent = "待运行";
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function boot() {
  textArea.value = submissionText;
  timestamp.textContent = new Date().toLocaleString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
  renderAgents();
  renderLogs(3);
  refreshIcons();
  runDemo.addEventListener("click", runSimulation);
  resetDemo.addEventListener("click", resetSimulation);
  copyText.addEventListener("click", copySubmission);
}

window.addEventListener("DOMContentLoaded", boot);
