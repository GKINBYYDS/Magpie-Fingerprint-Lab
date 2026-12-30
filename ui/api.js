// HTTP 层：所有请求相对 document.baseURI（可能挂在反向代理的路径前缀下），带口令头。

function readKey() {
  const metas = document.querySelectorAll('meta[name="fplab-key"]');
  let key = "";
  for (const meta of metas) {
    const value = meta.getAttribute("content") || "";
    if (value) key = value;
  }
  return key;
}

const KEY = readKey();
const BASE = new URL("api/", document.baseURI);

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function urlOf(path, query) {
  const url = new URL(path, BASE);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }
  return url;
}

// 无 CORS 传输：云端代理剥 ACAO 头，fetch 读不到响应。
// GET 用 script 标签 JSONP，写请求用 form+隐藏 iframe + postMessage。
let seq = 0;
function transport(method, path, { body, query } = {}) {
  return new Promise((resolve, reject) => {
    const id = `fplab${++seq}_${Date.now()}`;
    const timer = setTimeout(() => { cleanup(); reject(new ApiError("network", 0)); }, 120000);
    const cleanup = () => { clearTimeout(timer); delete window[id]; window.removeEventListener("message", onMsg); };
    const done = (status, data) => {
      cleanup();
      if (status >= 200 && status < 300) resolve(data);
      else reject(new ApiError((data && data.error) || `HTTP ${status}`, status));
    };
    const onMsg = (event) => {
      if (event.data && event.data.cb === id && event.data.fplab) done(event.data.fplab.status, event.data.fplab.data);
    };
    if (method === "GET") {
      window[id] = ({ status, data }) => done(status, data);
      const url = urlOf(path, { ...query, __cb: id, __key: KEY });
      const script = document.createElement("script");
      script.src = url.toString();
      script.onerror = () => { cleanup(); reject(new ApiError("network", 0)); };
      script.onload = () => script.remove();
      document.head.appendChild(script);
    } else {
      window.addEventListener("message", onMsg);
      const frame = document.createElement("iframe");
      frame.name = id; frame.style.display = "none";
      document.body.appendChild(frame);
      const form = document.createElement("form");
      form.method = "POST"; form.target = id;
      form.action = urlOf(path, query).toString();
      const field = (name, value) => {
        const input = document.createElement("input");
        input.type = "hidden"; input.name = name; input.value = value;
        form.appendChild(input);
      };
      field("__cb", id); field("__key", KEY); field("__method", method);
      field("__json", JSON.stringify(body ?? {}));
      document.body.appendChild(form);
      form.submit();
      setTimeout(() => { form.remove(); frame.remove(); }, 5000);
    }
  });
}

export async function request(method, path, { body, query } = {}) {
  return transport(method, path, { body, query });
}

const get = (path, query, signal) => request("GET", path, { query, signal });
const post = (path, body = {}) => request("POST", path, { body });
const patch = (path, body) => request("PATCH", path, { body });
const del = (path) => request("DELETE", path);
const enc = encodeURIComponent;

export const api = {
  bootstrap: () => get("bootstrap"),
  patchSettings: (part) => patch("settings", part),
  getNotify: () => get("notify"),
  saveNotify: (body) => request("PUT", "notify", { body }),
  testNotify: (channel) => post("notify/test", { channel }),
  testProxy: (body) => post("proxy-test", body),
  getAutoOff: () => get("autooff"),
  saveAutoOff: (body) => request("PUT", "autooff", { body }),
  testAutoOff: (adminKey) => post("autooff/test", adminKey ? { adminKey } : {}),
  autoOffEntry: (id, action) => post(`autooff/entries/${enc(id)}/${action}`),
  caps: () => get("caps"),
  capRun: (id) => get(`caps/${enc(id)}`),
  startCaps: (body) => post("caps", body),
  cancelCaps: (id) => post(`caps/${enc(id)}/cancel`),
  deleteCaps: (ids) => post("caps/delete", { ids }),
  capsGallery: (filter) => post("caps/gallery", filter),
  deleteCapsArt: (ids) => post("caps/art-delete", { ids }),
  saveCapsBank: (bank) => request("PUT", "caps/bank", { body: bank }),
  qqOpenid: (body, signal) => request("POST", "notify/qq-openid", { body, signal }),

  syncProviders: () => post("providers/sync"),
  createProvider: (body) => post("providers", body),
  updateProvider: (id, body) => patch(`providers/${enc(id)}`, body),
  deleteProvider: (id) => del(`providers/${enc(id)}`),
  pullModels: (id) => post(`providers/${enc(id)}/models`),
  // order: 供应商 id 的完整顺序；null = 恢复跟随 magpie。
  setProviderOrder: (order) => request("PUT", "providers/order", { body: { order } }),

  challenges: (body) => post("challenges", body),

  startRuns: (body) => post("runs", body),
  listRuns: (query, signal) => get("runs", query, signal),
  getRun: (id) => get(`runs/${enc(id)}`),
  cancelRun: (id) => post(`runs/${enc(id)}/cancel`),
  resumeRun: (id) => post(`runs/${enc(id)}/resume`),
  resample: (id, body) => post(`runs/${enc(id)}/resample`, body),
  verify: (id) => post(`runs/${enc(id)}/verify`),
  deleteRuns: (ids) => post("runs/delete", { ids }),
  // 由本地服务写到导出目录，返回 { path, dir }。
  saveExport: (ids) => post("export/save", { ids }),

  board: () => get("board"),
  checkup: (body) => post("checkup", body),
  trends: (query) => get("trends", query),

  listPresets: () => get("presets"),
  createPreset: (body) => post("presets", body),
  updatePreset: (id, body) => patch(`presets/${enc(id)}`, body),
  deletePreset: (id) => del(`presets/${enc(id)}`),
  restorePresets: () => post("presets/restore"),

  listOverrides: () => get("overrides"),
  createOverride: (body) => post("overrides", body),
  updateOverride: (id, body) => patch(`overrides/${enc(id)}`, body),
  deleteOverride: (id) => del(`overrides/${enc(id)}`),
  setOverrideOrder: (order) => request("PUT", "overrides/order", { body: { order } }),

  listSchedules: () => get("schedules"),
  createSchedule: (body) => post("schedules", body),
  updateSchedule: (id, body) => patch(`schedules/${enc(id)}`, body),
  deleteSchedule: (id) => del(`schedules/${enc(id)}`),
  runSchedule: (id) => post(`schedules/${enc(id)}/run`),

  bank: () => get("bank"),
  updateBank: (force) => post("bank/update", { force: Boolean(force) }),

  syncClients: () => post("clients/sync"),
  updateClient: (id, body) => patch(`clients/${enc(id)}`, body),
  resetClients: () => post("clients/reset"),

  exportRuns: (ids) => get("export", { ids: ids.join(",") }),
};

// 接口没有约定列表类响应的包装名：数组、{ <name>: [...] }、单个对象都认。
export function listOf(data, name) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data[name])) return data[name];
  return null;
}

// SSE 在无 CORS 代理下不可用：直接报 open，界面靠手动刷新。
export function connectEvents(onEvent, onStatus) {
  onStatus?.("open", { first: true });
  return () => onStatus?.("closed");
}
