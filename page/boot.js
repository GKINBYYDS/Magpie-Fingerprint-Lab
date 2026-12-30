// 带路页：把 magpie 的框架导航到本插件的页面服务。
// 插件页面的 CSP 是 connect-src 'none'，不能先探测服务，只能直接跳转。
(async () => {
  const DEFAULT_PORT = 3497;
  const words = {
    en: {
      title: "Fingerprint Lab",
      connecting: "Connecting to the local fingerprint service...",
      stopped: (port) => `The local fingerprint service is not answering (127.0.0.1:${port}). If the page stays blank, open this address in a browser on this computer:`,
      remote: (port) => `The service listens on 127.0.0.1:${port} on the machine running magpie. Open the page there, or forward that port.`,
      retry: "Retry",
    },
    zh: {
      title: "模型指纹检测",
      connecting: "正在连接本地指纹检测服务…",
      stopped: (port) => `本地指纹检测服务没有应答（127.0.0.1:${port}）。如果页面一直空白，请把下面的地址复制到本机浏览器打开：`,
      remote: (port) => `服务只在运行 magpie 的那台机器上监听 127.0.0.1:${port}，请在本机打开或做端口转发。`,
      retry: "重试",
    },
  };

  const said = document.getElementById("said");
  const retry = document.getElementById("retry");
  const address = document.getElementById("address");

  let port = DEFAULT_PORT;
  let theme = "light";
  let lang = "en";
  let service = "";

  const pickLang = (value) => (String(value || "").toLowerCase().startsWith("zh") ? "zh" : "en");
  function followLanguage(value) {
    lang = pickLang(value);
    const text = words[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = text.title;
    document.getElementById("title").textContent = text.title;
    said.textContent = text.connecting;
    retry.textContent = text.retry;
  }

  try {
    const current = await window.magpie?.ready;
    if (current) {
      theme = current.dark ? "dark" : "light";
      lang = pickLang(current.lang || lang);
    }
  } catch {
    // 没有桥接时页面照样能用。
  }

  let serviceUrl = "";
  try {
    const options = await window.magpie?.options?.get?.();
    const value = Number(options?.port);
    if (Number.isInteger(value) && value > 0 && value < 65536) port = value;
    // 云端适配：options.serviceUrl 指向外部部署的指纹服务（https），
    // 优先于 magpie 给的本机服务地址。1API 这类门户代理下，
    // 跳转到容器内服务路径会被门户登录拦截，外部地址不受影响。
    if (typeof options?.serviceUrl === "string" && /^https:\/\//.test(options.serviceUrl)) {
      serviceUrl = options.serviceUrl;
    }
  } catch {
    // 用声明的默认端口。
  }

  try {
    const value = window.magpie?.service;
    if (typeof value === "string" && /^https?:\/\//.test(value)) service = value;
  } catch {
    // 桌面窗口直接导航到回环地址。
  }

  followLanguage(lang);

  const query = new URLSearchParams();
  query.set("theme", theme);
  query.set("lang", lang);
  query.set("embedded", "1");
  // 每次打开换一个地址，浏览器不会拿缓存里的旧文档（旧口令）。
  query.set("_", String(Date.now()));

  // 从供应商菜单点进来时，带上点的是哪个供应商。
  let provider = "";
  try {
    provider = window.magpie?.context?.provider?.id || "";
  } catch {
    // 没有上下文就不带。
  }
  if (provider) query.set("provider", provider);

  const go = (base) => location.replace(base + (base.includes("?") ? "&" : "?") + query.toString());

  retry.hidden = false;
  retry.addEventListener("click", () => location.reload());

  let base = serviceUrl || service;
  if (!base) {
    const host = String(location.hostname || "").toLowerCase().replace(/^\[|\]$/g, "");
    const local = !host || host === "localhost" || host.endsWith(".localhost") || host === "::1" || /^127\./.test(host);
    if (!local) {
      said.textContent = words[lang].remote(port);
      return;
    }
    base = "http://127.0.0.1:" + port + "/";
    // 服务没起来时跳转过去只会看到空白：几秒后把原因和地址写回这一页。
    setTimeout(() => {
      said.textContent = words[lang].stopped(port);
      address.value = base;
      address.hidden = false;
      address.onclick = () => address.select();
    }, 5000);
  }

  // 云端门户（如 1API）用 cookie 鉴权：沙盒 iframe 自己跳转时
  // cookie 不会被带上，门户返回登录拦截页。改走 magpie.open
  // 在浏览器新标签顶层打开，cookie 正常发送，服务页能加载。
  const host = String(location.hostname || "").toLowerCase().replace(/^\[|\]$/g, "");
  const localHost = !host || host === "localhost" || host.endsWith(".localhost") || host === "::1" || /^127\./.test(host);
  const openTop = () => {
    const url = base + (base.includes("?") ? "&" : "?") + query.toString();
    if (window.magpie?.open) {
      window.magpie.open(url).catch(() => go(base));
    } else {
      go(base);
    }
  };

  // 菜单项可能在页面注册处理函数之后才送到：收到后带着供应商重新跳转。
  try {
    window.magpie?.onAction?.((action) => {
      const id = action?.provider?.id;
      if (!id) return;
      query.set("provider", id);
      if (localHost) go(base);
      else openTop();
    });
  } catch {
    // 旧版 magpie 没有菜单项。
  }

  if (localHost) {
    go(base);
  } else {
    said.textContent = lang === "zh"
      ? "点下面的按钮在新标签打开模型指纹检测（云端门户需要在顶层页面带登录状态）。"
      : "Open Fingerprint Lab in a new tab (the cloud portal needs its login cookie, which only a top-level page sends).";
    retry.textContent = lang === "zh" ? "打开模型指纹检测" : "Open Fingerprint Lab";
    const fresh = retry.cloneNode(true);
    retry.replaceWith(fresh);
    fresh.addEventListener("click", openTop);
  }
})();
