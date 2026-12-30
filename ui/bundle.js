(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // ui/dom.js
  var PROPS = /* @__PURE__ */ new Set([
    "value",
    "checked",
    "disabled",
    "hidden",
    "tabIndex",
    "type",
    "href",
    "id",
    "title",
    "placeholder",
    "name",
    "min",
    "max",
    "step",
    "rows",
    "readOnly",
    "selected",
    "htmlFor",
    "open",
    "indeterminate",
    "colSpan",
    "autocomplete",
    "spellcheck",
    "required",
    "multiple",
    "inputMode",
    "maxLength"
  ]);
  function append(el, kid) {
    if (kid === null || kid === void 0 || kid === false || kid === true) return;
    if (Array.isArray(kid)) {
      for (const item of kid) append(el, item);
      return;
    }
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    if (props) {
      for (const [key, value] of Object.entries(props)) {
        if (value === null || value === void 0 || value === false) continue;
        if (key === "class") el.className = value;
        else if (key === "text") el.textContent = String(value);
        else if (key === "style") {
          if (typeof value === "string") el.style.cssText = value;
          else for (const [name, v] of Object.entries(value)) {
            if (name.startsWith("--")) el.style.setProperty(name, v);
            else el.style[name] = v;
          }
        } else if (key === "dataset") Object.assign(el.dataset, value);
        else if (key.startsWith("on") && typeof value === "function") el.addEventListener(key.slice(2).toLowerCase(), value);
        else if (PROPS.has(key)) el[key] = value;
        else el.setAttribute(key, value === true ? "" : String(value));
      }
    }
    append(el, kids);
    return el;
  }
  function add(el, ...kids) {
    append(el, kids);
    return el;
  }
  function mount(el, ...kids) {
    el.replaceChildren();
    append(el, kids);
    return el;
  }
  var SVG_NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs, ...kids) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) if (value !== null && value !== void 0) el.setAttribute(key, String(value));
    }
    for (const kid of kids.flat()) if (kid) el.append(kid);
    return el;
  }
  var ICONS = {
    sun: "M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 2.5v2M12 19.5v2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M2.5 12h2M19.5 12h2M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
    moon: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z",
    monitor: "M4 5h16v11H4zM9 20h6M12 16v4",
    check: "M5 12.5l4.5 4.5L19 7.5",
    calendar: "M5 6h14v14H5zM5 10h14M9 4v4M15 4v4",
    clock: "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16zM12 8v4.5l3 2",
    x: "M6 6l12 12M18 6L6 18",
    copy: "M9 9h10v11H9zM5 15V4h10",
    refresh: "M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6",
    plus: "M12 5v14M5 12h14",
    trash: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v6M14 11v6",
    search: "M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM20 20l-4-4",
    play: "M8 5.5l10.5 6.5L8 18.5z",
    stop: "M7 7h10v10H7z",
    warn: "M12 4l9 16H3zM12 10v5M12 17.6v.01",
    down: "M6 9l6 6l6-6",
    up: "M6 15l6-6l6 6",
    right: "M9 6l6 6l-6 6",
    left: "M15 6l-6 6l6 6",
    eye: "M2 12s3.6-7 10-7s10 7 10 7s-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
    eyeoff: "M2 12s3.6-7 10-7s10 7 10 7s-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6zM4 4l16 16",
    download: "M12 4v11M7 11l5 5l5-5M5 20h14",
    arrow: "M5 12h14M13 6l6 6l-6 6",
    edit: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
    detect: "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M9 9.5v5M12 7.5v9M15 10.5v3",
    board: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    caps: "M4 18a8 8 0 1 1 16 0M12 18l3.5-5M7 14.5l-1.5-.8M17 14.5l1.5-.8M12 10V8.5",
    history: "M4 6h16M4 12h16M4 18h10",
    schedules: "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16zM12 8v4l3 2",
    settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4",
    trend: "M5 19v-8M9.5 19V5M14 19v-6M18.5 19V9",
    compare: "M5 8h10M12 5l3 3l-3 3M19 16H9M12 13l-3 3l3 3",
    bank: "M4 20h16M6 20V10M10 20V10M14 20V10M18 20V10M3 10l9-6l9 6z",
    link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
    // 判定字形
    "v-match": "M5 12.5l4.5 4.5L19 7.5",
    "v-weak": "M4.5 9.5c2.4-2.6 5-2.6 7.5 0s5.1 2.6 7.5 0M4.5 15.5c2.4-2.6 5-2.6 7.5 0s5.1 2.6 7.5 0",
    "v-family": "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16zM12 4v16",
    "v-mismatch": "M6 6l12 12M18 6L6 18",
    "v-unlisted": "M9 9.2a3 3 0 1 1 4.6 2.5c-1 .7-1.6 1.3-1.6 2.6M12 17.8v.01",
    "v-failed": "M12 5v9M12 17.8v.01",
    "v-none": "M6 12h12"
  };
  var DOTS = {
    more: "M12 5.5v.01M12 12v.01M12 18.5v.01",
    grip: "M9 6v.01M15 6v.01M9 12v.01M15 12v.01M9 18v.01M15 18v.01"
  };
  function icon(name, size = 16) {
    const dots2 = DOTS[name];
    const el = svg("svg", {
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      "stroke-width": dots2 ? 2.6 : 1.7,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      class: "icon"
    });
    el.append(svg("path", { d: dots2 || ICONS[name] || ICONS["v-none"] }));
    return el;
  }
  function brandMark(size = 22) {
    const el = svg("svg", { viewBox: "0 0 22 22", width: size, height: size, "aria-hidden": "true", class: "mark" });
    const cols = [
      [2, 9, 13, 1, 0.45],
      [5, 6, 16, 2, 0.7],
      [8.5, 4, 18, 3, 0.9],
      [12.5, 3, 19, 4, 1],
      [16, 5, 17, 2, 0.7],
      [18.6, 8, 14, 1, 0.45],
      [20.6, 10.5, 11.5, 1, 0.3]
    ];
    for (const [x, y1, y2, w, o] of cols) {
      el.append(svg("rect", { x: x - w / 2, y: y1, width: w, height: y2 - y1, fill: "currentColor", opacity: o }));
    }
    return el;
  }

  // ui/i18n.js
  var lang = "zh";
  var getLang = () => lang;
  function setLang(next) {
    lang = next === "en" ? "en" : "zh";
  }
  var S = {
    "app.title": ["\u6A21\u578B\u6307\u7EB9\u68C0\u6D4B", "Fingerprint Lab"],
    "app.subtitle": ["\u6A21\u578B\u6307\u7EB9\u68C0\u6D4B", "Model fingerprinting"],
    "nav.label": ["\u4E3B\u5BFC\u822A", "Main navigation"],
    "nav.detect": ["\u68C0\u6D4B", "Detect"],
    "nav.caps": ["\u5B9E\u6D4B", "Capabilities"],
    "nav.board": ["\u770B\u677F", "Board"],
    "nav.history": ["\u8BB0\u5F55", "History"],
    "nav.schedules": ["\u5B9A\u65F6", "Schedules"],
    "nav.settings": ["\u8BBE\u7F6E", "Settings"],
    "nav.activeRuns": ["{n} \u4E2A\u68C0\u6D4B\u8FDB\u884C\u4E2D", "{n} detection(s) running"],
    "top.lang": ["\u5207\u6362\u8BED\u8A00", "Switch language"],
    "top.theme": ["\u4E3B\u9898", "Theme"],
    "top.theme.current": ["\u4E3B\u9898\uFF1A{mode}", "Theme: {mode}"],
    "conn.connecting": ["\u8FDE\u63A5\u4E2D", "Connecting"],
    "conn.open": ["\u5B9E\u65F6\u66F4\u65B0", "Live"],
    "conn.retry": ["\u91CD\u8FDE\u4E2D", "Reconnecting"],
    "common.cancel": ["\u53D6\u6D88", "Cancel"],
    "common.confirm": ["\u786E\u5B9A", "Confirm"],
    "common.save": ["\u4FDD\u5B58", "Save"],
    "common.saved": ["\u5DF2\u4FDD\u5B58", "Saved"],
    "common.delete": ["\u5220\u9664", "Delete"],
    "common.edit": ["\u7F16\u8F91", "Edit"],
    "common.remove": ["\u79FB\u9664", "Remove"],
    "common.close": ["\u5173\u95ED", "Close"],
    "common.copy": ["\u590D\u5236", "Copy"],
    "common.copied": ["\u5DF2\u590D\u5236", "Copied"],
    "common.download": ["\u4E0B\u8F7D", "Download"],
    "common.retry": ["\u91CD\u8BD5", "Retry"],
    "common.refresh": ["\u5237\u65B0", "Refresh"],
    "common.loading": ["\u52A0\u8F7D\u4E2D", "Loading"],
    "common.expand": ["\u5C55\u5F00", "Expand"],
    "common.collapse": ["\u6536\u8D77", "Collapse"],
    "common.show": ["\u663E\u793A", "Show"],
    "common.hide": ["\u9690\u85CF", "Hide"],
    "common.all": ["\u5168\u9009", "All"],
    "common.none": ["\u5168\u4E0D\u9009", "None"],
    "common.off": ["\u5DF2\u505C\u7528", "Off"],
    "common.on": ["\u5F00", "On"],
    "common.offState": ["\u5173", "Off"],
    "common.actions": ["\u64CD\u4F5C", "Actions"],
    "err.network": ["\u8FDE\u4E0D\u4E0A\u672C\u5730\u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4 magpie \u8FD8\u5F00\u7740", "Cannot reach the local service. Check that magpie is still running."],
    "err.unknown": ["\u672A\u77E5\u9519\u8BEF", "Unknown error"],
    "err.bootstrap": ["\u754C\u9762\u6570\u636E\u52A0\u8F7D\u5931\u8D25", "Could not load the app data"],
    "err.view": ["\u8FD9\u4E2A\u9875\u9762\u51FA\u9519\u4E86", "This view failed to render"],
    "copy.blocked": ["\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u5199\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u5168\u9009\u590D\u5236\u3002", "The clipboard is blocked here. Select the text and copy it manually."],
    "export.title": ["\u5BFC\u51FA JSON", "Export JSON"],
    "export.note": ["\u5DF2\u53BB\u6389\u5BC6\u94A5\u548C\u63A5\u53E3\u5730\u5740\u3002", "Keys and endpoint addresses are removed."],
    "export.savedTo": ["\u5DF2\u4FDD\u5B58\u5230", "Saved to"],
    "export.copyPath": ["\u590D\u5236\u8DEF\u5F84", "Copy path"],
    "export.pathCopied": ["\u5DF2\u590D\u5236\u8DEF\u5F84", "Path copied"],
    "export.saveFailed": ["\u4FDD\u5B58\u5931\u8D25", "Could not save"],
    "list.sep": ["\u3001", ", "],
    "combo.empty": ["\u6CA1\u6709\u5339\u914D\u9879", "No matches"],
    "combo.useTyped": ["\u56DE\u8F66\u4F7F\u7528\u201C{v}\u201D", "Press Enter to use \u201C{v}\u201D"],
    "kv.add": ["\u6DFB\u52A0\u4E00\u884C", "Add row"],
    "kv.name": ["\u540D\u79F0", "Name"],
    "kv.value": ["\u503C", "Value"],
    "time.justNow": ["\u521A\u521A", "just now"],
    "time.soon": ["\u9A6C\u4E0A", "in a moment"],
    "time.ago.min": ["{n} \u5206\u949F\u524D", "{n} min ago"],
    "time.ago.hour": ["{n} \u5C0F\u65F6\u524D", "{n} h ago"],
    "time.ago.day": ["{n} \u5929\u524D", "{n} d ago"],
    "time.in.min": ["{n} \u5206\u949F\u540E", "in {n} min"],
    "time.in.hour": ["{n} \u5C0F\u65F6\u540E", "in {n} h"],
    "time.in.day": ["{n} \u5929\u540E", "in {n} d"],
    "unit.minutes": ["{n} \u5206\u949F", "{n} min"],
    "unit.hours": ["{n} \u5C0F\u65F6", "{n} h"],
    "unit.minute": ["\u5206\u949F", "min"],
    "unit.hour": ["\u5C0F\u65F6", "hours"],
    "provider.gone": ["\u5DF2\u5728 magpie \u4E2D\u505C\u7528\u6216\u79FB\u9664", "Off or removed in magpie"],
    "provider.hidden": ["\u5DF2\u5728 magpie \u4E2D\u505C\u7528", "Switched off in magpie"],
    /* 路由组 */
    "group.term": ["\u8DEF\u7531\u7EC4", "Routing group"],
    "group.all": ["\u5168\u90E8\u8DEF\u7531\u7EC4", "All routing groups"],
    "group.allMembers": ["\u5168\u90E8\u6210\u5458", "All members"],
    "group.members": ["\u6210\u5458", "Members"],
    "group.membersN": ["{n} \u4E2A\u6210\u5458", "{n} member(s)"],
    "group.off": ["\u5DF2\u505C\u7528", "off"],
    "group.memberOff": ["\u7EC4\u5185\u5DF2\u5173\u95ED", "Off in group"],
    "group.keyAuto": ["\u81EA\u52A8", "auto"],
    "group.pick": ["\u9009\u62E9\u8DEF\u7531\u7EC4", "Pick a routing group"],
    "group.explain": ["\u8DEF\u7531\u7EC4\u6309\u6210\u5458\u9010\u4E2A\u68C0\u6D4B\uFF1A\u6BCF\u4E2A\u6210\u5458\u7528\u5B83\u5728\u7EC4\u91CC\u6307\u5B9A\u7684\u5BC6\u94A5\u76F4\u8FDE\uFF0C\u5404\u51FA\u4E00\u4E2A\u7ED3\u8BBA\u3002", "A routing group is checked member by member: each member is called directly with the key the group assigns it, and gets its own verdict."],
    "group.estimate": ["\u5C06\u53D1\u9001 {n}\xD7{rounds}\xD73 = {total} \u4E2A\u8BF7\u6C42", "Will send {n}\xD7{rounds}\xD73 = {total} requests"],
    "group.needMember": ["\u81F3\u5C11\u52FE\u9009\u4E00\u4E2A\u6210\u5458", "Tick at least one member"],
    "group.heading": ["\u8DEF\u7531\u7EC4 {name}", "Routing group {name}"],
    "group.skipped": ["\u6709 {n} \u4E2A\u6210\u5458\u6CA1\u6709\u68C0\u6D4B\uFF1A", "{n} member(s) were not checked:"],
    "group.skip.off-in-group": ["\u7EC4\u5185\u5DF2\u5173\u95ED", "off in the group"],
    "group.skip.provider-off": ["\u4F9B\u5E94\u5546\u5DF2\u5728 magpie \u4E2D\u505C\u7528", "provider is switched off in magpie"],
    "group.skip.group-unknown": ["\u8DEF\u7531\u7EC4\u5DF2\u4E0D\u5B58\u5728", "the routing group no longer exists"],
    "group.gatewayKey": ["\u7ECF\u7F51\u5173\u8F6C\u53D1\uFF0C\u65E0\u6CD5\u56FA\u5B9A\u5BC6\u94A5", "Routed through the gateway; the key cannot be pinned"],
    "group.skip.provider-unknown": ["\u4F9B\u5E94\u5546\u4E0D\u5728\u5217\u8868\u91CC", "provider is not in the list"],
    "group.skip.key-unknown": ["\u6307\u5B9A\u7684\u5BC6\u94A5\u5DF2\u4E0D\u5B58\u5728", "the assigned key no longer exists"],
    "group.skip.no-model": ["\u4F9B\u5E94\u5546\u6CA1\u6709\u8FD9\u4E2A\u6A21\u578B", "the provider does not list this model"],
    "group.skip.model-delisted": ["\u6A21\u578B\u5DF2\u4E0B\u7EBF", "model delisted"],
    "group.summary": ["\u5DF2\u6D4B {checked}/{members}", "{checked}/{members} checked"],
    "group.detail": ["\u8DEF\u7531\u7EC4\uFF1A{name} \xB7 \u6210\u5458 {provider} \xB7 \u5BC6\u94A5 {key}", "Routing group: {name} \xB7 member {provider} \xB7 key {key}"],
    "group.checkup.title": ["\u4F53\u68C0\u8DEF\u7531\u7EC4\uFF1A{name}", "Checkup: routing group {name}"],
    "group.sched.target": ["\u8DEF\u7531\u7EC4 {name}\uFF08\u5168\u90E8\u542F\u7528\u7684\u6210\u5458\uFF09", "Routing group {name} (all enabled members)"],
    "group.sched.note": ["\u8DEF\u7531\u7EC4\u7684\u6210\u5458\u5728\u6BCF\u6B21\u8FD0\u884C\u65F6\u91CD\u65B0\u8BFB\u53D6\uFF0C\u8FD9\u91CC\u6309\u5F53\u524D\u542F\u7528\u7684\u6210\u5458\u6570\u4F30\u7B97\u3002", "Group membership is re-read at every run; the estimate uses the members enabled right now."],
    "group.sched.summary": ["\u8DEF\u7531\u7EC4 {name}\uFF08{n} \u4E2A\u6210\u5458\uFF09", "Routing group {name} ({n} members)"],
    "routing.rotate": ["\u8F6E\u8F6C", "Rotate"],
    "routing.order": ["\u987A\u5E8F", "In order"],
    "routing.smart": ["\u667A\u80FD", "Smart"],
    "routing.usage": ["\u6309\u7528\u91CF", "By usage"],
    "routing.pace": ["\u5300\u901F", "Paced"],
    "routing.weight": ["\u6309\u6743\u91CD", "Weighted"],
    "routing.free": ["\u514D\u8D39\u4F18\u5148", "Free first"],
    "routing.fast": ["\u6700\u5FEB", "Fastest"],
    "routing.cheap": ["\u6700\u4FBF\u5B9C", "Cheapest"],
    "routing.drain": ["\u7528\u5C3D", "Drain"],
    "routing.expiring": ["\u4E34\u671F\u4F18\u5148", "Expiring first"],
    "kind.key": ["\u76F4\u8FDE", "Direct"],
    "kind.gateway": ["\u7F51\u5173", "Gateway"],
    "api.auto": ["\u81EA\u52A8", "Auto"],
    "client.standard": ["\u6807\u51C6 API", "Standard API"],
    "client.match": ["\u6309\u534F\u8BAE\u5339\u914D", "Match protocol"],
    "lang.random": ["\u968F\u673A", "Random"],
    "lang.other": ["\u5176\u4ED6", "Other"],
    "lang.zh": ["\u4E2D\u6587", "Chinese"],
    "lang.en": ["\u82F1\u6587", "English"],
    "lang.ja": ["\u65E5\u6587", "Japanese"],
    "lang.ko": ["\u97E9\u6587", "Korean"],
    "lang.fr": ["\u6CD5\u6587", "French"],
    "origin.manual": ["\u624B\u52A8", "Manual"],
    "origin.schedule": ["\u5B9A\u65F6", "Schedule"],
    "origin.checkup": ["\u4F53\u68C0", "Checkup"],
    "origin.recheck": ["\u590D\u6D4B", "Re-check"],
    "verdict.match": ["\u4E00\u81F4", "Match"],
    "verdict.weak": ["\u7F6E\u4FE1\u5EA6\u4E0D\u8DB3", "Low confidence"],
    "verdict.family": ["\u540C\u5BB6\u65CF\u4E0D\u540C\u578B\u53F7", "Same model line, different revision"],
    "verdict.mismatch": ["\u4E0D\u7B26", "Mismatch"],
    "verdict.unlisted": ["\u4E0D\u5728\u53C2\u8003\u5E93", "Not in bank"],
    "verdict.failed": ["\u68C0\u6D4B\u5931\u8D25", "Failed"],
    "verdict.none": ["\u672A\u5224\u5B9A", "No verdict"],
    "verdict.reason.match": ["\u5B9E\u6D4B\u7B2C\u4E00\u540D\u5C31\u662F\u58F0\u79F0\u7684\u6A21\u578B\uFF0C\u7F6E\u4FE1\u5EA6\u8FBE\u6807\u3002", "The top candidate is the claimed model, with enough confidence."],
    "verdict.reason.weak": ["\u7B2C\u4E00\u540D\u4E0E\u58F0\u79F0\u7684\u6A21\u578B\u4E00\u81F4\uFF0C\u4F46\u7F6E\u4FE1\u5EA6\u4E0D\u8DB3\uFF0C\u6216\u6709\u6548\u6837\u672C\u4E0D\u591F\u4E09\u6761\u3002", "The top candidate matches the claim, but confidence is low or fewer than three samples were valid."],
    "verdict.reason.family": ["\u5B9E\u6D4B\u66F4\u50CF\u540C\u4E00\u5177\u4F53\u578B\u53F7\u7EBF\u7684\u53E6\u4E00\u4E2A\u5FEB\u7167\u6216\u4FEE\u8BA2\u3002", "The replies look more like another revision of the same model line."],
    "verdict.reason.mismatch": ["\u5B9E\u6D4B\u7B2C\u4E00\u540D\u4E0E\u58F0\u79F0\u7684\u6A21\u578B\u4E0D\u662F\u540C\u4E00\u5177\u4F53\u578B\u53F7\u7EBF\u3002", "The top candidate is not in the claimed model line."],
    "verdict.reason.unlisted": ["\u58F0\u79F0\u7684\u6A21\u578B\u4E0D\u5728\u53C2\u8003\u5E93\u91CC\uFF0C\u53EA\u80FD\u7ED9\u51FA\u6700\u63A5\u8FD1\u7684\u5019\u9009\u3002", "The claimed model is not in the bank; only the closest candidates can be listed."],
    "verdict.reason.failed": ["\u6837\u672C\u4E0D\u53EF\u8BC4\u5206\uFF0C\u6216\u8BF7\u6C42\u6CA1\u6709\u6210\u529F\u3002", "The samples could not be scored, or the requests failed."],
    "verdict.reason.none": ["\u8FD8\u6CA1\u6709\u5224\u5B9A\u3002", "No verdict yet."],
    "run.status.queued": ["\u6392\u961F\u4E2D", "Queued"],
    "run.status.running": ["\u68C0\u6D4B\u4E2D", "Running"],
    "run.status.done": ["\u5DF2\u5B8C\u6210", "Done"],
    "run.status.cancelled": ["\u5DF2\u505C\u6B62", "Stopped"],
    "run.status.interrupted": ["\u5DF2\u4E2D\u65AD", "Interrupted"],
    /* 检测 */
    "detect.target": ["\u68C0\u6D4B\u76EE\u6807", "Targets"],
    "detect.config": ["\u68C0\u6D4B\u914D\u7F6E", "Configuration"],
    "detect.targetType": ["\u76EE\u6807\u7C7B\u578B", "Target type"],
    "detect.provider": ["\u4F9B\u5E94\u5546", "Provider"],
    "detect.key": ["\u5BC6\u94A5", "Key"],
    "detect.account": ["\u8D26\u53F7", "Account"],
    "detect.acctAuto": ["\u81EA\u52A8\uFF08\u7531 magpie \u9009\u8D26\u53F7\uFF09", "Auto (magpie picks the account)"],
    "detect.acctEach": ["\u6BCF\u4E2A\u8D26\u53F7\u5404\u6D4B\u4E00\u6B21\uFF08{n} \u4E2A\uFF09", "Each account once ({n})"],
    "checkup.accts": ["\u8D26\u53F7", "Accounts"],
    "checkup.accts.auto": ["\u4E0D\u52FE\u9009\uFF1A\u7531 magpie \u81EA\u52A8\u9009\u8D26\u53F7\u3002", "None ticked: magpie picks the account."],
    "checkup.accts.one": ["\u53EA\u7528\u52FE\u9009\u7684\u8FD9\u4E2A\u8D26\u53F7\u3002", "Only the ticked account is used."],
    "checkup.accts.each": ["\u52FE\u9009\u7684 {n} \u4E2A\u8D26\u53F7\u5404\u81EA\u628A\u6240\u9009\u6A21\u578B\u6D4B\u4E00\u904D\uFF0C\u65B9\u4FBF\u5BF9\u6BD4\u54EA\u4E2A\u8D26\u53F7\u6709\u95EE\u9898\u3002", "Each of the {n} ticked accounts runs every chosen model, so you can tell which account is off."],
    "history.detail.account": ["\u8D26\u53F7\uFF1A", "Account: "],
    "filter.allAccounts": ["\u5168\u90E8\u8D26\u53F7", "All accounts"],
    "prov.acctsN": ["{n} \u4E2A\u8D26\u53F7", "{n} account(s)"],
    "detect.model": ["\u6A21\u578B", "Model"],
    "detect.pickProvider": ["\u641C\u7D22\u4F9B\u5E94\u5546", "Search providers"],
    "detect.pickModel": ["\u9009\u62E9\u6216\u8F93\u5165\u6A21\u578B ID", "Pick or type a model id"],
    "detect.noMatch": ["\u6CA1\u6709\u5339\u914D\u7684\u4F9B\u5E94\u5546", "No matching provider"],
    "detect.noModels": ["\u8FD9\u4E2A\u4F9B\u5E94\u5546\u6CA1\u6709\u6A21\u578B\u5217\u8868\uFF0C\u53EF\u76F4\u63A5\u8F93\u5165\u6A21\u578B ID", "No model list for this provider. Type a model id."],
    "detect.modelCount": ["{n} \u4E2A\u6A21\u578B", "{n} models"],
    "detect.keyAuto": ["\u81EA\u52A8\uFF08\u7B2C\u4E00\u628A\u53EF\u7528\u7684\uFF09", "Auto (first usable key)"],
    "detect.keyOff": ["{label}\uFF08\u5DF2\u505C\u7528\uFF09", "{label} (off)"],
    "detect.keySpread": ["\u8F6E\u6D41\u4F7F\u7528\u542F\u7528\u7684 {n} \u628A\u5BC6\u94A5", "Rotate across the {n} enabled keys"],
    "detect.keyCap": ["\u5E76\u53D1\u4E0A\u9650 {n}", "max {n} at once"],
    "checkup.keys": ["\u5BC6\u94A5", "Keys"],
    "checkup.keys.auto": ["\u4E0D\u52FE\u9009\uFF1A\u81EA\u52A8\u7528\u7B2C\u4E00\u628A\u53EF\u7528\u7684\u5BC6\u94A5\u3002", "None ticked: the first usable key is used."],
    "checkup.keys.one": ["\u53EA\u7528\u52FE\u9009\u7684\u8FD9\u628A\u5BC6\u94A5\u3002", "Only the ticked key is used."],
    "checkup.keys.spread": ["\u6A21\u578B\u6309\u987A\u5E8F\u8F6E\u6D41\u5206\u7ED9\u52FE\u9009\u7684 {n} \u628A\u5BC6\u94A5\uFF1B\u6BCF\u628A\u540C\u65F6\u5728\u9014\u7684\u8BF7\u6C42\u4E0D\u8D85\u8FC7\u5B83\u5728 magpie \u91CC\u8BBE\u7684\u5E76\u53D1\u4E0A\u9650\u3002\u8981\u771F\u6B63\u63D0\u901F\uFF0C\u8BF7\u540C\u65F6\u8C03\u9AD8\u8BBE\u7F6E\u91CC\u7684\u5E76\u53D1\u6570\u3002", "Models are handed to the {n} ticked keys in turn; each key never has more requests out than its concurrency limit in magpie. Raise the concurrency in Settings to actually go faster."],
    "checkup.keys.off": ["\u5DF2\u505C\u7528", "Off"],
    "checkup.spreadNote": ["\u6A21\u578B\u6309\u987A\u5E8F\u8F6E\u6D41\u5206\u7ED9\u5404\u628A\u5BC6\u94A5\uFF1B\u6BCF\u628A\u5BC6\u94A5\u540C\u65F6\u5728\u9014\u7684\u8BF7\u6C42\u4E0D\u8D85\u8FC7\u5B83\u5728 magpie \u91CC\u8BBE\u7684\u5E76\u53D1\u4E0A\u9650\u3002\u8981\u771F\u6B63\u63D0\u901F\uFF0C\u8BF7\u540C\u65F6\u8C03\u9AD8\u8BBE\u7F6E\u91CC\u7684\u5E76\u53D1\u6570\u3002", "Models are handed to the keys in turn; each key never has more requests out than its concurrency limit in magpie. Raise the concurrency in Settings to actually go faster."],
    "detect.keyUnnamed": ["\u672A\u547D\u540D", "Unnamed"],
    "detect.gatewayHint": ["\u7ECF magpie \u7F51\u5173\u8F6C\u53D1\uFF0C\u65E0\u9700\u5BC6\u94A5", "Routed through the magpie gateway; no key needed"],
    "detect.addTarget": ["\u6DFB\u52A0\u76EE\u6807", "Add target"],
    "detect.removeTarget": ["\u79FB\u9664\u8FD9\u4E2A\u76EE\u6807", "Remove this target"],
    "detect.sync": ["\u540C\u6B65\u4F9B\u5E94\u5546", "Sync providers"],
    "detect.synced": ["\u5DF2\u540C\u6B65\uFF1A\u65B0\u589E {a}\uFF0C\u66F4\u65B0 {u}\uFF0C\u79FB\u9664 {r}", "Synced: {a} added, {u} updated, {r} removed"],
    "detect.lastSync": ["\u4E0A\u6B21\u540C\u6B65 {when}", "Synced {when}"],
    "detect.noProviders": ["\u8FD8\u6CA1\u6709\u4F9B\u5E94\u5546\u3002\u5148\u4ECE magpie \u540C\u6B65\uFF0C\u6216\u624B\u52A8\u6DFB\u52A0\u4E00\u4E2A\u3002", "No providers yet. Sync from magpie or add one manually."],
    "detect.addProvider": ["\u6DFB\u52A0\u4F9B\u5E94\u5546", "Add provider"],
    "detect.overrideNote": ["\u6240\u9009\u76EE\u6807\u547D\u4E2D {n} \u6761\u8986\u76D6\u89C4\u5219\uFF0C\u6CA1\u624B\u52A8\u6539\u8FC7\u7684\u5B57\u6BB5\u4EE5\u89C4\u5219\u4E3A\u51C6\u3002", "{n} override rule(s) apply to these targets; fields you have not changed follow the rules."],
    "detect.overrideLink": ["\u67E5\u770B\u89C4\u5219", "View rules"],
    "detect.preset": ["\u9884\u8BBE", "Preset"],
    "detect.customConfig": ["\u81EA\u5B9A\u4E49\u914D\u7F6E", "Custom configuration"],
    "detect.modified": ["\u5DF2\u4FEE\u6539", "Modified"],
    "detect.saveAs": ["\u53E6\u5B58\u4E3A\u65B0\u9884\u8BBE", "Save as new preset"],
    "detect.managePresets": ["\u7BA1\u7406\u9884\u8BBE", "Manage presets"],
    "detect.start": ["\u5F00\u59CB\u68C0\u6D4B", "Start"],
    "detect.shuffle": ["\u6362\u4E00\u7EC4\u63D0\u793A\u8BCD", "New prompts"],
    "detect.stop": ["\u505C\u6B62", "Stop"],
    "detect.resume": ["\u7EE7\u7EED", "Resume"],
    "detect.sharePrompts": ["\u6240\u6709\u76EE\u6807\u5171\u7528\u4E00\u7EC4\u63D0\u793A\u8BCD", "Share one prompt set across targets"],
    "detect.sharePrompts.hint": ["\u5173\u95ED\u540E\u6BCF\u4E2A\u76EE\u6807\u5404\u7528\u4E00\u7EC4\uFF1B\u6837\u672C\u5361\u663E\u793A\u5F53\u524D\u9009\u4E2D\u76EE\u6807\u7684\u90A3\u7EC4\u3002", "When off, each target gets its own set; the sample cards show the selected target's set."],
    "detect.needTarget": ["\u5148\u9009\u597D\u4F9B\u5E94\u5546\u548C\u6A21\u578B", "Pick a provider and a model first"],
    "detect.engineDown": ["\u68C0\u6D4B\u5F15\u64CE\u6CA1\u6709\u8F7D\u5165\uFF0C\u6682\u65F6\u4E0D\u80FD\u68C0\u6D4B\u3002\u770B\u677F\u548C\u8BB0\u5F55\u7167\u5E38\u53EF\u7528\u3002", "The detection engine did not load, so detection is unavailable. Board and History still work."],
    "detect.startFailed": ["\u6CA1\u80FD\u5F00\u59CB\u68C0\u6D4B", "The detection could not be started"],
    "detect.challengeFailed": ["\u63D0\u793A\u8BCD\u751F\u6210\u5931\u8D25", "Could not generate prompts"],
    "detect.batch": ["\u6279\u91CF\u8FDB\u5EA6", "Batch progress"],
    "detect.progress.batch": ["\u5DF2\u5B8C\u6210 {done}/{n} \u4E2A\u76EE\u6807", "{done}/{n} targets finished"],
    "detect.progress.run": ["\u7B2C {r}/{n} \u8F6E \xB7 \u6709\u6548\u6837\u672C {valid}/{total}", "Round {r}/{n} \xB7 valid samples {valid}/{total}"],
    "cfg.api": ["\u63A5\u53E3\u534F\u8BAE", "API protocol"],
    "cfg.api.hint.auto": ["\u6309\u4F9B\u5E94\u5546\u7684\u9ED8\u8BA4\u534F\u8BAE\u53D1\u9001", "Uses the provider's default protocol"],
    "cfg.api.hint.chat_completions": ["POST \u2026/chat/completions", "POST \u2026/chat/completions"],
    "cfg.api.hint.responses": ["POST \u2026/responses", "POST \u2026/responses"],
    "cfg.api.hint.messages": ["POST \u2026/messages", "POST \u2026/messages"],
    "cfg.api.hint.gemini": ["POST \u2026/v1beta", "POST \u2026/v1beta"],
    "cfg.client": ["\u5BA2\u6237\u7AEF\u65B9\u5F0F", "Client"],
    "cfg.clientMode": ["\u6A21\u62DF\u7A0B\u5EA6", "Emulation level"],
    "cfg.clientMode.lite": ["\u53EA\u5E26\u8BF7\u6C42\u5934", "Headers only"],
    "cfg.clientMode.full": ["\u8BF7\u6C42\u5934\u548C\u8BF7\u6C42\u4F53\u90FD\u6309\u5BA2\u6237\u7AEF\u7684\u6837\u5B50\u53D1", "Headers and body shaped like the client"],
    "cfg.client.note": ["\u5BA2\u6237\u7AEF\u9884\u8BBE\u53EA\u5BF9\u76F4\u8FDE\u4F9B\u5E94\u5546\u751F\u6548\u3002", "Client presets only apply to direct providers."],
    "cfg.effort": ["\u63A8\u7406\u5F3A\u5EA6", "Reasoning effort"],
    "cfg.effort.hint": ["\u4F5C\u4E3A reasoning_effort \u53D1\u9001\u7ED9\u4E0A\u6E38\uFF1B\u4E0A\u6E38\u4E0D\u652F\u6301\u8BE5\u6863\u4F4D\u65F6\u8BF7\u6C42\u4F1A\u62A5\u9519\u3002", "Sent upstream as reasoning_effort; a level the upstream does not support will fail the request."],
    "cfg.effort.carbonAll": ["Gemini 4 Carbon \u53EA\u652F\u6301 Low / Medium / High\uFF0C\u4F1A\u6309 High \u53D1\u9001\u3002", "Gemini 4 Carbon only supports Low / Medium / High, so High will be sent."],
    "cfg.effort.carbonSome": ["\u76EE\u6807\u91CC\u7684 Gemini 4 Carbon \u53EA\u652F\u6301 Low / Medium / High\uFF0C\u5B83\u4F1A\u6309 High \u53D1\u9001\uFF0C\u5176\u4ED6\u6A21\u578B\u4E0D\u53D7\u5F71\u54CD\u3002", "Gemini 4 Carbon in these targets only supports Low / Medium / High, so it gets High; other models are unaffected."],
    "cfg.tier": ["\u670D\u52A1\u7B49\u7EA7", "Service tier"],
    "cfg.tier.default": ["\u9ED8\u8BA4", "Default"],
    "cfg.tier.hint.default": ["\u4E0D\u53D1\u9001\u670D\u52A1\u7B49\u7EA7\u53C2\u6570", "No service tier parameter is sent"],
    "cfg.tier.hint.set": ["\u53D1\u9001 service_tier = {v}", "Sends service_tier = {v}"],
    "cfg.rounds": ["\u68C0\u6D4B\u8F6E\u6570", "Rounds"],
    "cfg.rounds.hint": ["\u6BCF\u4E2A\u76EE\u6807\u5171\u53D1\u9001 {n} \u4E2A\u8BF7\u6C42", "{n} requests per target"],
    "cfg.lang": ["\u63D0\u793A\u8BCD\u8BED\u8A00", "Prompt language"],
    "cfg.timeout": ["\u8D85\u65F6\uFF08\u79D2\uFF09", "Timeout (s)"],
    "sample.retried": ["\u91CD\u8BD5 {n} \u6B21", "Retried {n}\xD7"],
    "sample.retrying": ["\u4E0A\u6E38\u51FA\u9519\uFF0C\u7B2C {n} \u6B21\u91CD\u8BD5\u2026", "Upstream error, retry {n}\u2026"],
    "cfg.timeout.hint.caps": ["\u6BCF\u4E2A\u8BF7\u6C42\u5355\u72EC\u8BA1\u65F6\uFF0C\u542B\u5EFA\u8FDE\uFF0C\u7B49\u5230\u9996\u4E2A\u5B57\u8282\u4E3A\u6B62\uFF1B\u5F00\u59CB\u56DE\u590D\u540E\u4E0D\u518D\u53D7\u5B83\u9650\u5236\uFF08\u5355\u4E2A\u8BF7\u6C42\u6700\u957F 10 \u5206\u949F\uFF0C\u6700\u5927\u8F93\u51FA\u6309\u957F\u5EA6\u653E\u5BBD\uFF09\u3002", "Per request, including connecting, until the first byte. Once the reply starts it no longer applies (10 minutes per request at most; Max output allows more)."],
    "cfg.timeout.hint": ["\u542B\u5EFA\u8FDE\u65F6\u95F4\uFF1B\u6D41\u5F0F\u7B49\u9996\u4E2A\u5B57\u8282\uFF0C\u975E\u6D41\u5F0F\u7B49\u5B8C\u6574\u56DE\u590D", "Includes connecting; waits for the first stream byte or the full non-streaming reply"],
    "cfg.stream": ["\u6D41\u5F0F\u8F93\u51FA", "Streaming"],
    "cfg.stream.hint": ["\u8FB9\u751F\u6210\u8FB9\u663E\u793A", "Show the reply as it is generated"],
    "cfg.parallel": ["\u5E76\u884C\u8BF7\u6C42", "Parallel requests"],
    "cfg.parallel.hint": ["\u4E09\u4E2A\u6837\u672C\u540C\u65F6\u53D1\u9001", "Send the three samples at once"],
    "cfg.lenient": ["\u5BBD\u677E\u6A21\u5F0F", "Lenient mode"],
    "cfg.lenient.hint": ["\u8FBE\u5230\u76EE\u6807\u6570\u5B57\u6570\u65F6\u81EA\u52A8\u7ED3\u675F\u6D41\u5F0F\u53D6\u6837\uFF1B\u975E\u6D41\u5F0F\u5B8C\u6574\u56DE\u590D\u8D85\u51FA\u76EE\u6807\u65F6\u88C1\u526A\u591A\u4F59\u6570\u5B57\u3002\u5173\u95ED\u540E\u8981\u6C42\u56DE\u590D\u81EA\u7136\u5B8C\u6574\u7ED3\u675F\u3002", "Ends a streamed sample once the target count is reached; trims extra numbers from a complete non-streamed reply. When off, the reply must end naturally."],
    "cfg.autoVerify": ["\u53D6\u6837\u5B8C\u6210\u540E\u81EA\u52A8\u9A8C\u8BC1", "Verify automatically"],
    "cfg.autoVerify.hint": ["\u4E09\u6761\u6837\u672C\u53D6\u5B8C\u5C31\u8BC4\u5206", "Score as soon as the samples are in"],
    "cfg.sum.stream": ["\u6D41\u5F0F", "streamed"],
    "cfg.sum.nostream": ["\u975E\u6D41\u5F0F", "not streamed"],
    "cfg.sum.parallel": ["\u5E76\u884C", "parallel"],
    "cfg.sum.serial": ["\u4E32\u884C", "serial"],
    "cfg.sum.lenient": ["\u5BBD\u677E", "lenient"],
    "cfg.sum.strict": ["\u4E25\u683C", "strict"],
    "cfg.sum.rounds": ["{n} \u8F6E", "{n} round(s)"],
    "sample.title": ["\u6837\u672C {n}", "Sample {n}"],
    "sample.menu": ["\u6837\u672C\u64CD\u4F5C", "Sample actions"],
    "sample.prompt": ["\u63D0\u793A\u8BCD", "Prompt"],
    "sample.reply": ["\u56DE\u590D", "Reply"],
    "sample.expected": ["\u76EE\u6807 {n} \u4E2A", "target {n}"],
    "sample.noPrompt": ["\u63D0\u793A\u8BCD\u8FD8\u6CA1\u751F\u6210", "No prompt yet"],
    "sample.copyPrompt": ["\u590D\u5236\u63D0\u793A\u8BCD", "Copy prompt"],
    "sample.copyReply": ["\u590D\u5236\u56DE\u590D", "Copy reply"],
    "sample.swapPrompt": ["\u6362\u8FD9\u6761\u63D0\u793A\u8BCD", "Replace this prompt"],
    "sample.submit": ["\u63D0\u4EA4\u8FD9\u6761\u6837\u672C", "Submit this sample"],
    "sample.resample": ["\u91CD\u53D6\u8FD9\u6761\u6837\u672C", "Resample"],
    "sample.waiting": ["\u7B49\u5F85\u53D6\u6837", "Waiting to sample"],
    "sample.requesting": ["\u8BF7\u6C42\u5DF2\u53D1\u51FA", "Request sent"],
    "sample.firstToken": ["\u7B49\u5F85\u9996\u5B57", "Waiting for first token"],
    "sample.noStats": ["\u2014", "\u2014"],
    "sample.shortNote": ["\u53EA\u53D6\u5230 {n} \u4E2A\u6570\u5B57\uFF0C\u4E0D\u591F\u8BC4\u5206\u3002", "Only {n} numbers came back; not enough to score."],
    "sample.anomalous": ["\u5206\u5E03\u5F02\u5E38\uFF0C\u5EFA\u8BAE\u66F4\u6362\u63D0\u793A\u8BCD\u91CD\u6D4B", "Unusual distribution. Try another prompt."],
    "sample.responseModel": ["\u54CD\u5E94\u91CC\u7684\u6A21\u578B\u540D", "Model named in the response"],
    "sample.status.idle": ["\u5F85\u53D6\u6837", "Idle"],
    "sample.status.requesting": ["\u8BF7\u6C42\u4E2D", "Requesting"],
    "sample.status.streaming": ["\u53D6\u6837\u4E2D", "Sampling"],
    "sample.status.done": ["\u5DF2\u5B8C\u6210", "Done"],
    "sample.status.capped": ["\u5DF2\u622A\u65AD", "Capped"],
    "sample.status.short": ["\u6570\u5B57\u4E0D\u8DB3", "Too few numbers"],
    "sample.status.error": ["\u51FA\u9519", "Error"],
    "sample.status.stopped": ["\u5DF2\u505C\u6B62", "Stopped"],
    "result.title": ["\u68C0\u6D4B\u7ED3\u679C", "Result"],
    "result.empty": ["\u53D6\u6837\u5B8C\u6210\u540E\u5728\u8FD9\u91CC\u7ED9\u51FA\u5224\u5B9A\u548C\u5019\u9009\u6392\u540D\u3002", "The verdict and ranking appear here once sampling finishes."],
    "result.running": ["\u6B63\u5728\u53D6\u6837\uFF0C\u6709\u6548\u6837\u672C {valid}/{total}\u3002\u53D6\u5B8C\u540E\u7ED9\u51FA\u5224\u5B9A\u3002", "Sampling: {valid}/{total} valid. The verdict follows."],
    "result.unverified": ["\u6837\u672C\u5DF2\u53D6\u5B8C\uFF0C\u8FD8\u6CA1\u8BC4\u5206\u3002", "Samples are in but not scored yet."],
    "result.noSamples": ["\u6CA1\u6709\u53EF\u8BC4\u5206\u7684\u6837\u672C\u3002", "No sample could be scored."],
    "result.verify": ["\u9A8C\u8BC1", "Verify"],
    "result.export": ["\u5BFC\u51FA JSON", "Export JSON"],
    "result.openHistory": ["\u5728\u8BB0\u5F55\u4E2D\u67E5\u770B", "Open in History"],
    "result.rounds": ["\u8F6E\u6B21", "Rounds"],
    "result.round.all": ["\u6C47\u603B", "Overall"],
    "result.round.n": ["\u7B2C {n} \u8F6E", "Round {n}"],
    "result.agreement": ["{n} \u8F6E\u4E2D {k} \u8F6E\u7B2C\u4E00\u540D\u4E00\u81F4\uFF08{pct}%\uFF09", "{k} of {n} rounds agree on the top candidate ({pct}%)"],
    "result.claimed": ["\u58F0\u79F0\u7684\u6A21\u578B", "Claimed"],
    "result.claimed.unlisted": ["\u4E0D\u5728\u53C2\u8003\u5E93", "Not in bank"],
    "result.claimedTag": ["\u58F0\u79F0", "claimed"],
    "result.detected": ["\u5B9E\u6D4B\u7B2C\u4E00\u540D", "Top candidate"],
    "result.apiFallback": ["\u539F\u9009\u4E2D\u7684 {from} \u534F\u8BAE\u4E0D\u53D7\u652F\u6301\uFF0C\u5DF2\u81EA\u52A8\u6539\u7528 {to} \u534F\u8BAE\u3002", "The upstream does not support {from}, so this run switched to {to} automatically."],
    "result.confidence": ["\u7F6E\u4FE1\u5EA6", "Confidence"],
    "result.rankOnly": ["\u4EC5\u6392\u540D", "Rank only"],
    "result.lowConfidence": ["\u7F6E\u4FE1\u5EA6\u4E0D\u8DB3", "Low confidence"],
    "result.lowConfidence.note": ["\u7F6E\u4FE1\u5EA6\u4F4E\u4E8E 75%\uFF0C\u8FD9\u6B21\u7684\u7B2C\u4E00\u540D\u53EA\u80FD\u5F53\u7EBF\u7D22\uFF0C\u5EFA\u8BAE\u6362\u4E00\u7EC4\u63D0\u793A\u8BCD\u590D\u6D4B\u3002", "Confidence is under 75%. Treat the top candidate as a lead and retest with new prompts."],
    "result.validSamples": ["\u6709\u6548\u6837\u672C", "Valid samples"],
    "result.route": ["\u534F\u8BAE \xB7 \u5BA2\u6237\u7AEF", "Protocol \xB7 client"],
    "result.bank": ["\u53C2\u8003\u5E93", "Bank"],
    "result.pooled": ["\u672C\u6B21\u6570\u5B57\u5206\u5E03", "Number distribution"],
    "result.noTop": ["\u6CA1\u6709\u5019\u9009", "No candidate"],
    "result.protocolBadge": ["\u534F\u8BAE\u4E0D\u652F\u6301", "Unsupported protocol"],
    "result.protocolTitle": ["{provider} \u4E0D\u652F\u6301\u6240\u9009\u7684 {api} \u534F\u8BAE", "{provider} does not support the selected {api} protocol"],
    "result.protocolNotSent": ["\u5F53\u524D\u4F9B\u5E94\u5546\u914D\u7F6E\u6CA1\u6709\u8FD9\u4E2A\u534F\u8BAE\u7684\u7AEF\u70B9\u3002\u672A\u53D1\u9001\u53D6\u6837\u8BF7\u6C42\uFF0C\u4E5F\u6CA1\u6709\u8FDB\u884C\u6A21\u578B\u5224\u5B9A\u3002", "No endpoint is configured for this protocol. No sampling request was sent and the model was not evaluated."],
    "result.protocolRejected": ["\u53D6\u6837\u8BF7\u6C42\u5DF2\u53D1\u51FA\uFF0C\u4F46\u4E0A\u6E38\u660E\u786E\u62D2\u7EDD\u4E86\u8FD9\u4E2A\u534F\u8BAE\uFF0C\u65E0\u6CD5\u5224\u5B9A\u6A21\u578B\u3002\u8BF7\u68C0\u67E5\u7AEF\u70B9\u6216\u6539\u7528\u5176\u4ED6\u534F\u8BAE\u3002", "Sampling requests were sent, but the upstream rejected this protocol. The model was not evaluated. Check the endpoint or select another protocol."],
    "result.protocolAvailable": ["\u53EF\u6539\u7528\u5DF2\u914D\u7F6E\u7684\u534F\u8BAE\uFF1A{apis}\u3002", "Configured alternatives: {apis}."],
    "result.protocolChange": ["\u8BF7\u66F4\u6362\u534F\u8BAE\u6216\u68C0\u67E5\u4F9B\u5E94\u5546\u7684\u7AEF\u70B9\u914D\u7F6E\u3002", "Select another protocol or check the provider's endpoint configuration."],
    "result.noRanking": ["\u6CA1\u6709\u53EF\u7528\u7684\u6392\u540D\u3002", "No ranking available."],
    "result.showAll": ["\u5C55\u5F00\u5168\u90E8 {n} \u4E2A\u5019\u9009", "Show all {n} candidates"],
    "result.showTop": ["\u53EA\u770B\u524D {n} \u4E2A", "Show top {n}"],
    "result.disclaimer": ["\u6392\u540D\u662F\u53C2\u8003\u5E93\u5185\u7684\u5C01\u95ED\u96C6\u5408\u6392\u5E8F\uFF0C\u4E0D\u662F\u8EAB\u4EFD\u8BC1\u660E\u3002", "The ranking is a closed-set ordering within the reference bank, not proof of identity."],
    /* 看板 */
    "board.sum.checked": ["\u5DF2\u68C0\u6D4B\u6A21\u578B", "Checked"],
    "board.sum.match": ["\u4E00\u81F4", "Match"],
    "board.sum.doubt": ["\u5B58\u7591", "Doubtful"],
    "board.sum.mismatch": ["\u4E0D\u7B26", "Mismatch"],
    "board.sum.other": ["\u65E0\u6CD5\u5224\u5B9A", "Undecided"],
    "board.sum.never": ["\u672A\u68C0\u6D4B", "Never checked"],
    "board.statFilter": ["\u6309\u7ED3\u8BBA\u7B5B\u9009", "Filter by verdict"],
    "board.statOnly": ["\u53EA\u770B\u300C{what}\u300D", "Show only \u201C{what}\u201D"],
    "board.statClear": ["\u53D6\u6D88\u7B5B\u9009\u300C{what}\u300D", "Clear the \u201C{what}\u201D filter"],
    "board.onlyAbnormal": ["\u4EC5\u770B\u5F02\u5E38", "Abnormal only"],
    "board.search": ["\u641C\u7D22\u6A21\u578B", "Search models"],
    "board.updatedAt": ["\u66F4\u65B0\u4E8E {when}", "Updated {when}"],
    "board.empty": ["\u8FD8\u6CA1\u6709\u53EF\u68C0\u6D4B\u7684\u6A21\u578B\u3002\u5148\u540C\u6B65\u6216\u6DFB\u52A0\u4F9B\u5E94\u5546\u3002", "No models to check yet. Sync or add a provider first."],
    "board.noAbnormal": ["\u6CA1\u6709\u5F02\u5E38\u7684\u6A21\u578B\u3002", "Nothing abnormal."],
    "board.noMatch": ["\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u6761\u4EF6\u7684\u6A21\u578B\u3002", "No model matches these filters."],
    "board.loadFailed": ["\u770B\u677F\u52A0\u8F7D\u5931\u8D25", "Could not load the board"],
    "board.groupCount": ["{n} \u4E2A\u6A21\u578B", "{n} models"],
    "board.groupBad": ["{n} \u4E2A\u5F02\u5E38", "{n} abnormal"],
    "board.providers": ["\u4F9B\u5E94\u5546", "Providers"],
    "board.collapseAll": ["\u5168\u90E8\u6536\u8D77", "Collapse all"],
    "board.expandAll": ["\u5168\u90E8\u5C55\u5F00", "Expand all"],
    "board.checkup": ["\u4F53\u68C0", "Checkup"],
    "board.detect": ["\u68C0\u6D4B", "Detect"],
    "board.trend": ["\u8D8B\u52BF", "Trend"],
    "board.lastRun": ["\u4E0A\u6B21\u8BB0\u5F55", "Last run"],
    "board.never": ["\u672A\u68C0\u6D4B", "Never checked"],
    "board.delisted": ["\u5DF2\u4E0B\u7EBF", "Delisted"],
    "board.offMagpieHint": ["\u8FD9\u4E2A\u4F9B\u5E94\u5546\u5728 magpie \u4E2D\u5DF2\u505C\u7528\uFF0C\u53EA\u80FD\u67E5\u770B\u8BB0\u5F55\uFF1B\u5728 magpie \u91CC\u91CD\u65B0\u542F\u7528\u540E\u624D\u80FD\u68C0\u6D4B\u3002", "This provider is switched off in magpie. Records stay viewable; switch it back on in magpie to detect again."],
    "board.autoOff": ["\u5DF2\u81EA\u52A8\u7981\u7528", "Auto-disabled"],
    "board.delistedNoDetect": ["\u8FD9\u4E2A\u6A21\u578B\u5DF2\u7ECF\u4E0D\u5728\u4F9B\u5E94\u5546\u7684\u6A21\u578B\u5217\u8868\u91CC\uFF0C\u4E0D\u80FD\u518D\u68C0\u6D4B\uFF1B\u8D8B\u52BF\u548C\u4E0A\u6B21\u8BB0\u5F55\u4ECD\u53EF\u67E5\u770B\u3002", "This model is no longer in the provider's model list, so it can't be detected. Its trend and last run are still available."],
    "board.delistedHint": ["\u8FD9\u4E2A\u6A21\u578B\u5DF2\u4E0D\u5728\u4F9B\u5E94\u5546\u7684\u6A21\u578B\u8868\u91CC\uFF0C\u53EA\u4FDD\u7559\u5386\u53F2\u8BB0\u5F55\uFF1B\u4E0D\u8BA1\u5165\u6C47\u603B\uFF0C\u4F53\u68C0\u548C\u5B9A\u65F6\u4EFB\u52A1\u4E5F\u4E0D\u518D\u68C0\u6D4B\u5B83\u3002", "This model is no longer in the provider's model list. Its history is kept, but it is left out of the totals, checkups and schedules."],
    "board.modelGone": ["\u7591\u4F3C\u4E0B\u7EBF", "Possibly retired"],
    "board.routeMismatch": ["\u8DEF\u7531\u4E0D\u4E00\u81F4", "Route mismatch"],
    "result.routeCheck.ok": ["\u8DEF\u7531\u5DF2\u6838\u5BF9", "route verified"],
    "result.routeCheck.partial": ["\u8D26\u53F7\u672A\u6838\u5BF9", "account not verified"],
    "result.routeCheck.unknown": ["\u8DEF\u7531\u672A\u6838\u5BF9", "route not verified"],
    "result.routeCheck.mismatch": ["\u8DEF\u7531\u4E0D\u4E00\u81F4", "route mismatch"],
    "result.routeCheck.original": ["\u6837\u672C\u4E0D\u662F\u5168\u90E8\u7531\u88AB\u6D4B\u6E20\u9053\u5E94\u7B54\uFF0C\u7ED3\u8BBA\u4E0D\u8BA1\u5165\u3002\u6309\u6307\u7EB9\u672C\u6765\u6700\u63A5\u8FD1 {top}\uFF08{pct}\uFF09\u3002", "Not every sample was answered by the channel under test, so there's no verdict. By fingerprint alone the closest was {top} ({pct})."],
    "board.modelGoneHint": ["\u4E0A\u6B21\u68C0\u6D4B\u65F6\u4E0A\u6E38\u56DE\u590D\u6A21\u578B\u4E0D\u5B58\u5728\uFF0C\u53EF\u80FD\u5DF2\u4E0B\u7EBF\uFF1B\u4E0D\u7B97\u4F5C\u5F02\u5E38\u3002", "On the last check the upstream said the model does not exist, so it may be retired. Not counted as abnormal."],
    "board.cellCounts": ["{n} \u6B21", "{n} runs"],
    "board.cellCounts.bad": ["{n} \u6B21 \xB7 {k} \u6B21\u4E0D\u7B26", "{n} runs \xB7 {k} bad"],
    "checkup.title": ["\u4F53\u68C0\uFF1A{name}", "Checkup: {name}"],
    "checkup.models": ["\u6A21\u578B\uFF08\u5171 {n} \u4E2A\uFF09", "Models ({n})"],
    "checkup.defaultPreset": ["\u9ED8\u8BA4\u914D\u7F6E", "Default configuration"],
    "checkup.estimateAccts": ["\u5C06\u53D1\u9001 {n}\xD73 \u4E2A\u8BF7\u6C42\uFF08{models} \u4E2A\u6A21\u578B \xD7 {accts} \u4E2A\u8D26\u53F7 \xD7 {rounds} \u8F6E\uFF0C\u5171 {total} \u4E2A\uFF09", "Will send {n}\xD73 requests ({models} models \xD7 {accts} accounts \xD7 {rounds} round(s), {total} in total)"],
    "board.groupCountAccts": ["{n} \u4E2A\u6A21\u578B \xB7 {k} \u4E2A\u8D26\u53F7", "{n} models \xB7 {k} accounts"],
    "checkup.estimate": ["\u5C06\u53D1\u9001 {n}\xD73 \u4E2A\u8BF7\u6C42\uFF08{models} \u4E2A\u6A21\u578B \xD7 {rounds} \u8F6E\uFF0C\u5171 {total} \u4E2A\uFF09", "Will send {n}\xD73 requests ({models} models \xD7 {rounds} round(s), {total} in total)"],
    "checkup.note": ["\u6BCF\u4E2A\u6A21\u578B\u5404\u6D4B\u4E00\u6B21\uFF0C\u6309\u8BBE\u7F6E\u91CC\u7684\u5E76\u53D1\u6570\u6392\u961F\u6267\u884C\u3002", "Each model is checked once, queued at the concurrency set in Settings."],
    "checkup.start": ["\u5F00\u59CB\u4F53\u68C0", "Start checkup"],
    "checkup.active": ["\u6B63\u5728\u4F53\u68C0\u770B\u677F\u4E2D\u9009\u4E2D\u7684 {n} \u4E2A\u6A21\u578B", "Checking up {n} model(s) picked on the board"],
    "checkup.exit": ["\u9000\u51FA\u4F53\u68C0", "Exit checkup"],
    "checkup.started": ["\u4F53\u68C0\u5DF2\u5F00\u59CB\uFF0C\u5171 {n} \u4E2A\u6A21\u578B", "Checkup started for {n} model(s)"],
    /* 记录 */
    "col.time": ["\u65F6\u95F4", "Time"],
    "col.provider": ["\u4F9B\u5E94\u5546", "Provider"],
    "col.model": ["\u6A21\u578B", "Model"],
    "col.apiClient": ["\u534F\u8BAE \xB7 \u5BA2\u6237\u7AEF", "API \xB7 client"],
    "col.verdict": ["\u5224\u5B9A", "Verdict"],
    "col.top": ["\u7B2C\u4E00\u540D", "Top"],
    "col.confidence": ["\u7F6E\u4FE1\u5EA6", "Confidence"],
    "col.validSamples": ["\u6709\u6548\u6837\u672C", "Valid"],
    "col.duration": ["\u8017\u65F6", "Duration"],
    "col.origin": ["\u6765\u6E90", "Origin"],
    "col.status": ["\u72B6\u6001", "Status"],
    "col.target": ["\u76EE\u6807", "Target"],
    "filter.allProviders": ["\u5168\u90E8\u4F9B\u5E94\u5546", "All providers"],
    "filter.allModels": ["\u5168\u90E8\u6A21\u578B", "All models"],
    "filter.allVerdicts": ["\u5168\u90E8\u5224\u5B9A", "All verdicts"],
    "filter.allOrigins": ["\u5168\u90E8\u6765\u6E90", "All origins"],
    "filter.model": ["\u6A21\u578B ID", "Model id"],
    "range.label": ["\u65F6\u95F4\u8303\u56F4", "Time range"],
    "range.today": ["\u4ECA\u5929", "Today"],
    "range.24h": ["24 \u5C0F\u65F6", "24 h"],
    "range.7d": ["7 \u5929", "7 days"],
    "range.30d": ["30 \u5929", "30 days"],
    "range.all": ["\u5168\u90E8", "All"],
    "range.custom": ["\u81EA\u5B9A\u4E49", "Custom"],
    "range.hintFirst": ["\u5148\u9009\u7B2C\u4E00\u5929\uFF0C\u518D\u9009\u6700\u540E\u4E00\u5929", "Pick the first day, then the last"],
    "range.hintLast": ["\u518D\u9009\u6700\u540E\u4E00\u5929", "Now pick the last day"],
    "range.hoursUnit": ["\u5C0F\u65F6\u5185", "hours"],
    "range.hoursAria": ["\u6700\u8FD1\u591A\u5C11\u5C0F\u65F6", "Last how many hours"],
    "range.lastHours": ["\u6700\u8FD1 {n} \u5C0F\u65F6", "Last {n} h"],
    "range.lastDays": ["\u6700\u8FD1 {n} \u5929", "Last {n} days"],
    "range.chip.yesterday": ["\u6628\u5929", "Yesterday"],
    "range.chip.thisMonth": ["\u672C\u6708", "This month"],
    "range.chip.lastMonth": ["\u4E0A\u4E2A\u6708", "Last month"],
    "range.chip.90d": ["90 \u5929", "90 days"],
    "range.prevMonth": ["\u4E0A\u4E2A\u6708", "Previous month"],
    "range.nextMonth": ["\u4E0B\u4E2A\u6708", "Next month"],
    "range.weekdays": ["\u4E00,\u4E8C,\u4E09,\u56DB,\u4E94,\u516D,\u65E5", "Mo,Tu,We,Th,Fr,Sa,Su"],
    "range.timeFrom": ["\u5F00\u59CB\u65F6\u523B", "Start time"],
    "range.timeTo": ["\u7ED3\u675F\u65F6\u523B", "End time"],
    "filter.clear": ["\u6E05\u9664\u7B5B\u9009", "Clear filters"],
    "history.empty": ["\u8FD8\u6CA1\u6709\u68C0\u6D4B\u8BB0\u5F55\u3002", "No detections yet."],
    "history.goDetect": ["\u53BB\u68C0\u6D4B", "Run a detection"],
    "history.noMatch": ["\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u6761\u4EF6\u7684\u8BB0\u5F55\u3002", "No run matches these filters."],
    "history.loadFailed": ["\u8BB0\u5F55\u52A0\u8F7D\u5931\u8D25", "Could not load runs"],
    "history.count": ["\u5DF2\u663E\u793A {n} / \u5171 {total} \u6761", "{n} of {total} shown"],
    "history.more": ["\u52A0\u8F7D\u66F4\u591A", "Load more"],
    "history.selectAll": ["\u5168\u9009\u672C\u9875", "Select all shown"],
    "history.selectRow": ["\u9009\u62E9 {model}", "Select {model}"],
    "history.compare": ["\u5BF9\u6BD4", "Compare"],
    "history.compare.need": ["\u52FE\u9009\u4E24\u6761\u8BB0\u5F55\u540E\u53EF\u4EE5\u5BF9\u6BD4", "Select exactly two runs to compare"],
    "history.compare.loadFailed": ["\u5BF9\u6BD4\u6570\u636E\u52A0\u8F7D\u5931\u8D25", "Could not load the runs to compare"],
    "history.trend": ["\u8D8B\u52BF", "Trend"],
    "history.compare.noResult": ["\u5DF2\u505C\u6B62\u6216\u5931\u8D25\u7684\u8BB0\u5F55\u6CA1\u6709\u7ED3\u679C\uFF0C\u4E0D\u80FD\u5BF9\u6BD4", "Stopped or failed runs have no result to compare"],
    "history.trend.hint": ["\u770B\u8D8B\u52BF\uFF1A\u5148\u7B5B\u9009\u5230\u4E00\u4E2A\u4F9B\u5E94\u5546\u548C\u4E00\u4E2A\u6A21\u578B", "For a trend, filter to one provider and one model"],
    "history.trend.need": ["\u5148\u7B5B\u9009\u5230\u4E00\u4E2A\u4F9B\u5E94\u5546\u548C\u4E00\u4E2A\u6A21\u578B", "Filter to one provider and one model first"],
    "history.delete.title": ["\u5220\u9664\u8BB0\u5F55", "Delete runs"],
    "history.delete.message": ["\u5C06\u5220\u9664 {n} \u6761\u68C0\u6D4B\u8BB0\u5F55\uFF0C\u5220\u9664\u540E\u65E0\u6CD5\u6062\u590D\u3002", "{n} run(s) will be deleted. This cannot be undone."],
    "history.deleted": ["\u5DF2\u5220\u9664 {n} \u6761", "{n} deleted"],
    "history.back": ["\u8FD4\u56DE\u8BB0\u5F55", "Back to History"],
    "history.notFound": ["\u8FD9\u6761\u8BB0\u5F55\u4E0D\u5B58\u5728\uFF0C\u53EF\u80FD\u5DF2\u88AB\u5220\u9664\u3002", "This run does not exist. It may have been deleted."],
    "history.detail.loadFailed": ["\u8BB0\u5F55\u8BE6\u60C5\u52A0\u8F7D\u5931\u8D25", "Could not load this run"],
    "history.detail.key": ["\u5BC6\u94A5\uFF1A", "Key: "],
    "history.detail.preset": ["\u9884\u8BBE\uFF1A{name}", "Preset: {name}"],
    "history.detail.again": ["\u518D\u6D4B\u4E00\u6B21", "Detect again"],
    "history.request": ["\u8BF7\u6C42\u4FE1\u606F", "Request"],
    "history.request.route": ["\u7EBF\u8DEF", "Route"],
    "history.request.headers": ["\u8BF7\u6C42\u5934\u540D\u79F0", "Header names"],
    "history.request.sample": ["\u6837\u672C", "Sample"],
    "history.request.usage": ["tokens \u5165 / \u51FA / \u63A8\u7406", "tokens in / out / reasoning"],
    "compare.title": ["\u4E24\u6B21\u68C0\u6D4B\u7684\u5206\u5E03\u5BF9\u6BD4", "Distribution compare"],
    "compare.aria": ["\u4E24\u6B21\u68C0\u6D4B\u7684\u6570\u5B57\u5206\u5E03\u53E0\u56FE\uFF1AA \u671D\u4E0A\uFF0CB \u671D\u4E0B", "Overlay of two number distributions: A above, B below"],
    "compare.axis": ["A \u2191\u3000B \u2193", "A \u2191   B \u2193"],
    "compare.hoverHint": ["\u628A\u6307\u9488\u79FB\u5230\u7EBF\u4E0A\u770B\u8FD9\u4E00\u6BB5\u7684\u5360\u6BD4", "Hover a column to read its share"],
    "compare.overlap": ["\u76F4\u65B9\u56FE\u91CD\u5408\u5EA6", "Histogram overlap"],
    "compare.overlap.note": ["71 \u7BB1\u5404\u81EA\u5F52\u4E00\u540E\u9010\u7BB1\u53D6\u8F83\u5C0F\u503C\u6C42\u548C\uFF0C\u53EA\u662F\u76F4\u89C2\u53C2\u8003\uFF0C\u4E0D\u662F\u8BC4\u5206\u3002", "Sum of per-bin minima over 71 normalised bins. A visual aid, not a score."],
    "trend.title": ["\u8D8B\u52BF", "Trend"],
    "trend.range": ["\u65F6\u95F4\u8303\u56F4", "Range"],
    "trend.days": ["\u6700\u8FD1 {n} \u5929", "Last {n} days"],
    "trend.empty": ["\u8FD9\u4E2A\u6A21\u578B\u5728\u6240\u9009\u8303\u56F4\u5185\u8FD8\u6CA1\u6709\u5B8C\u6210\u7684\u68C0\u6D4B\u3002", "No finished detection for this model in the range."],
    "trend.loadFailed": ["\u8D8B\u52BF\u52A0\u8F7D\u5931\u8D25", "Could not load the trend"],
    "trend.summary": ["\u6700\u8FD1 {n} \u6B21\u4E2D\u6709 {k} \u6B21\u4E0D\u7B26\uFF08{pct}%\uFF09", "{k} of the last {n} runs were bad ({pct}%)"],
    "trend.lastBad": ["\u6700\u8FD1\u4E00\u6B21\u4E0D\u7B26\uFF1A{when}", "last bad: {when}"],
    "trend.timeline": ["\u7F6E\u4FE1\u5EA6\u65F6\u95F4\u7EBF", "Confidence timeline"],
    "trend.timeline.aria": ["{n} \u6B21\u68C0\u6D4B\u7684\u7F6E\u4FE1\u5EA6\u65F6\u95F4\u7EBF", "Confidence timeline of {n} runs"],
    "trend.hoverHint": ["\u6BCF\u6839\u7EBF\u662F\u4E00\u6B21\u68C0\u6D4B\uFF1A\u9AD8\u5EA6 = \u7F6E\u4FE1\u5EA6\uFF0C\u989C\u8272 = \u5224\u5B9A\u3002\u70B9\u4E00\u4E0B\u6253\u5F00\u8BB0\u5F55\u3002", "One line per run: height = confidence, ink = verdict. Click to open."],
    "trend.hours": ["\u6309\u5C0F\u65F6\u5206\u5E03", "By hour of day"],
    "trend.hours.hint": ["\u7EBF\u8D8A\u7C97\uFF0C\u8FD9\u4E2A\u5C0F\u65F6\u91CC\u4E0D\u7B26\u7684\u6BD4\u4F8B\u8D8A\u9AD8\u3002", "Heavier lines mean a larger share of bad runs in that hour."],
    "trend.hours.readout": ["{h}:00 \xB7 {total} \u6B21 \xB7 {bad} \u6B21\u4E0D\u7B26", "{h}:00 \xB7 {total} runs \xB7 {bad} bad"],
    "trend.legend": ["\u7EBF\u5BBD = \u4E25\u91CD\u7A0B\u5EA6", "weight = severity"],
    /* 定时 */
    "sched.onlyWhileOpen": ["\u5B9A\u65F6\u68C0\u6D4B\u53EA\u5728 magpie \u5F00\u7740\u7684\u65F6\u5019\u6267\u884C\uFF0C\u5173\u6389\u671F\u95F4\u9519\u8FC7\u7684\u4E0D\u4F1A\u8865\u8DD1\u3002", "Schedules only run while magpie is open. Missed runs are not made up."],
    "sched.create": ["\u65B0\u5EFA\u5B9A\u65F6", "New schedule"],
    "sched.edit": ["\u7F16\u8F91\u5B9A\u65F6", "Edit schedule"],
    "sched.empty": ["\u8FD8\u6CA1\u6709\u5B9A\u65F6\u68C0\u6D4B\u3002\u5EFA\u4E00\u4E2A\uFF0C\u8BA9\u5B83\u5B9A\u671F\u66FF\u4F60\u76EF\u7740\u3002", "No schedules yet. Create one to keep watch for you."],
    "sched.loadFailed": ["\u5B9A\u65F6\u5217\u8868\u52A0\u8F7D\u5931\u8D25", "Could not load schedules"],
    "sched.name": ["\u540D\u79F0", "Name"],
    "sched.name.placeholder": ["\u4F8B\u5982\uFF1A\u6BCF\u5929\u62BD\u67E5\u4E3B\u529B\u6A21\u578B", "e.g. Daily spot check"],
    "sched.unnamed": ["\u672A\u547D\u540D", "Unnamed"],
    "sched.targetType": ["\u76EE\u6807\u7C7B\u578B", "Target type"],
    "sched.targets": ["\u68C0\u6D4B\u76EE\u6807", "Targets"],
    "sched.noTargets": ["\u6CA1\u6709\u76EE\u6807", "No targets"],
    "sched.allModels": ["\u5168\u90E8\u6A21\u578B", "all models"],
    "sched.allModelsN": ["\u5168\u90E8\u6A21\u578B\uFF08{n} \u4E2A\uFF09", "All models ({n})"],
    "sched.moreTargets": ["\u7B49 {n} \u4E2A", "+{n} more"],
    "sched.presetGone": ["\u9884\u8BBE\u5DF2\u5220\u9664", "Preset deleted"],
    "sched.interval": ["\u95F4\u9694", "Interval"],
    "sched.custom": ["\u81EA\u5B9A\u4E49", "Custom"],
    "sched.customMinutes": ["\u81EA\u5B9A\u4E49\u95F4\u9694\uFF08\u5206\u949F\uFF09", "Custom interval in minutes"],
    "sched.every": ["\u6BCF {v}", "every {v}"],
    "sched.jitter": ["\u968F\u673A\u6296\u52A8", "Jitter"],
    "sched.jitter.hint": ["\u6BCF\u6B21\u5728\u95F4\u9694\u4E0A\u968F\u673A\u63D0\u524D\u6216\u63A8\u540E\u8FD9\u4E2A\u6BD4\u4F8B\uFF0C\u907F\u514D\u603B\u5728\u56FA\u5B9A\u65F6\u523B\u53D1\u8BF7\u6C42\u3002", "Each run is moved earlier or later by up to this share, so requests do not land on a fixed clock."],
    "sched.jitterN": ["\u6296\u52A8 {n}%", "jitter {n}%"],
    "sched.limitHours": ["\u9650\u5B9A\u65F6\u6BB5", "Limit hours"],
    "sched.limitHours.hint": ["\u53EA\u5728\u8FD9\u6BB5\u672C\u5730\u65F6\u95F4\u5185\u6267\u884C\uFF1B\u5F00\u59CB\u665A\u4E8E\u7ED3\u675F\u8868\u793A\u8DE8\u591C\u3002", "Run only inside this local-time window. A start later than the end spans midnight."],
    "sched.hours.from": ["\u5F00\u59CB\u65F6\u95F4", "From"],
    "sched.hours.to": ["\u7ED3\u675F\u65F6\u95F4", "To"],
    "sched.dailyMax": ["\u6BCF\u65E5\u4E0A\u9650", "Daily cap"],
    "sched.dailyMax.hint": ["\u4E00\u5929\u6700\u591A\u8DD1\u51E0\u6279\uFF08\u6BCF\u6279\u628A\u6240\u6709\u76EE\u6807\u5404\u6D4B\u4E00\u904D\uFF09\uFF0C0 \u8868\u793A\u4E0D\u9650\u3002", "Most batches per local day (a batch checks every target once). 0 means no limit."],
    "sched.dailyN": ["\u6BCF\u65E5\u81F3\u591A {n} \u6279", "at most {n} batches/day"],
    "sched.dailyUnlimited": ["\u4E0D\u9650\u6B21\u6570", "no daily cap"],
    "sched.cost": ["\u6BCF\u6B21\u7EA6\u53D1\u9001 {targets}\xD7{rounds}\xD73 = {total} \u4E2A\u8BF7\u6C42\uFF1B\u6309\u5F53\u524D\u95F4\u9694\uFF0C\u6BCF\u5929\u81F3\u591A\u7EA6 {perDay} \u4E2A\u3002", "About {targets}\xD7{rounds}\xD73 = {total} requests per run; at this interval, up to about {perDay} a day."],
    "sched.needTarget": ["\u81F3\u5C11\u8981\u6709\u4E00\u4E2A\u76EE\u6807", "Add at least one target"],
    "sched.last": ["\u4E0A\u6B21", "Last"],
    "sched.next": ["\u4E0B\u6B21", "next"],
    "sched.never": ["\u8FD8\u6CA1\u8DD1\u8FC7", "never"],
    "sched.paused": ["\u5DF2\u6682\u505C", "paused"],
    "sched.runNow": ["\u7ACB\u5373\u8FD0\u884C", "Run now"],
    "sched.started": ["\u5DF2\u5F00\u59CB\uFF0C\u5171 {n} \u4E2A\u76EE\u6807", "Started for {n} target(s)"],
    "sched.delete.title": ["\u5220\u9664\u5B9A\u65F6", "Delete schedule"],
    "sched.delete.message": ["\u5C06\u5220\u9664\u201C{name}\u201D\u3002\u5DF2\u6709\u7684\u68C0\u6D4B\u8BB0\u5F55\u4E0D\u53D7\u5F71\u54CD\u3002", "\u201C{name}\u201D will be deleted. Existing runs are kept."],
    "sched.skipped": ["\u8DF3\u8FC7 {n} \u4E2A\uFF1A", "{n} skipped: "],
    "sched.status.ok": ["\u6B63\u5E38", "OK"],
    "sched.status.bad": ["\u53D1\u73B0\u4E0D\u7B26", "Bad result"],
    "sched.status.failed": ["\u68C0\u6D4B\u5931\u8D25", "Failed"],
    "sched.status.gone": ["\u6A21\u578B\u7591\u4F3C\u4E0B\u7EBF", "Model possibly retired"],
    "sched.gone": ["{n} \u4E2A\u6A21\u578B\u7591\u4F3C\u4E0B\u7EBF", "{n} model(s) possibly retired"],
    "sched.delistedNote": ["{list} \u5DF2\u4E0B\u7EBF\uFF08\u4E0D\u5728\u4F9B\u5E94\u5546\u7684\u6A21\u578B\u8868\u91CC\uFF09\uFF0C\u5230\u70B9\u65F6\u4F1A\u8DF3\u8FC7\u3002", "{list} is delisted (no longer in the provider's model list) and will be skipped."],
    "sched.delistedHint": ["\u8FD9\u4E2A\u6A21\u578B\u5DF2\u4E0D\u5728\u4F9B\u5E94\u5546\u7684\u6A21\u578B\u8868\u91CC\uFF0C\u5230\u70B9\u65F6\u4F1A\u8DF3\u8FC7\u3002", "This model is no longer in the provider's model list and will be skipped."],
    "sched.status.running": ["\u8FD0\u884C\u4E2D", "Running"],
    "sched.status.cancelled": ["\u5DF2\u53D6\u6D88", "Cancelled"],
    /* 设置 */
    "settings.tab.providers": ["\u4F9B\u5E94\u5546", "Providers"],
    "settings.tab.presets": ["\u9884\u8BBE\u4E0E\u8986\u76D6", "Presets & overrides"],
    "settings.tab.clients": ["\u5BA2\u6237\u7AEF", "Clients"],
    "settings.tab.bank": ["\u53C2\u8003\u5E93", "Reference bank"],
    "settings.tab.notify": ["\u901A\u77E5", "Notifications"],
    "notify.title": ["\u901A\u77E5", "Notifications"],
    "notify.enabled": ["\u542F\u7528\u901A\u77E5", "Enable notifications"],
    "notify.enabled.hint": ["\u9ED8\u8BA4\u5173\u95ED\u3002\u5173\u95ED\u65F6\u4E0D\u53D1\u4EFB\u4F55\u901A\u77E5\uFF0C\u6E20\u9053\u8BBE\u7F6E\u4FDD\u7559\u3002", "Off by default. While off, nothing is sent; channel settings are kept."],
    "notify.sources": ["\u901A\u77E5\u54EA\u4E9B\u68C0\u6D4B", "Which detections notify"],
    "notify.sources.hint": ["\u4E00\u6279\u68C0\u6D4B\u5168\u90E8\u7ED3\u675F\u540E\u53D1\u4E00\u6761\uFF1B\u5168\u90E8\u88AB\u505C\u6B62\u7684\u4E0D\u53D1\u3002", "One message after a whole batch finishes; batches that were all stopped send nothing."],
    "notify.source.schedule": ["\u5B9A\u65F6\u4EFB\u52A1", "Schedules"],
    "notify.source.manual": ["\u624B\u52A8\u68C0\u6D4B", "Manual detection"],
    "notify.source.checkup": ["\u4F53\u68C0", "Checkups"],
    "notify.dedupe": ["\u540C\u4E00\u5F02\u5E38\u4E0D\u91CD\u590D\u63D0\u9192", "Don't repeat the same issue"],
    "notify.dedupe.hint": ["\u540C\u4E00\u4E2A\u6A21\u578B\uFF08\u540C\u4E00\u628A\u5BC6\u94A5\uFF09\u51FA\u73B0\u540C\u4E00\u79CD\u5F02\u5E38\uFF0C\u5728\u8FD9\u6BB5\u65F6\u95F4\u5185\u53EA\u63D0\u9192\u4E00\u6B21\uFF1B0 = \u6BCF\u6B21\u90FD\u63D0\u9192\u3002\u52FE\u4E86\u300C\u68C0\u6D4B\u7ED3\u679C\u300D\u7684\u6E20\u9053\u6BCF\u6279\u90FD\u4F1A\u53D1\u3002", "The same issue on the same model (and key) is sent once within this window; 0 = every time. Channels with \u201CResults\u201D on still get every batch."],
    "notify.hours": ["\u5C0F\u65F6", "hours"],
    "notify.channels": ["\u901A\u77E5\u6E20\u9053", "Channels"],
    "notify.add": ["\u6DFB\u52A0\u6E20\u9053", "Add channel"],
    "notify.add.title": ["\u6DFB\u52A0{type}", "Add {type}"],
    "notify.edit": ["\u7F16\u8F91\u300C{name}\u300D", "Edit \u201C{name}\u201D"],
    "notify.empty": ["\u8FD8\u6CA1\u6709\u901A\u77E5\u6E20\u9053\u3002", "No channels yet."],
    "notify.channelOn": ["\u542F\u7528\u300C{name}\u300D", "Enable \u201C{name}\u201D"],
    "notify.lastOk": ["\u4E0A\u6B21\u53D1\u9001\u6210\u529F\uFF1A{when}", "Last sent: {when}"],
    "notify.lastFail": ["\u4E0A\u6B21\u53D1\u9001\u5931\u8D25\uFF08{when}\uFF09\uFF1A{reason}", "Last send failed ({when}): {reason}"],
    "notify.delete.title": ["\u5220\u9664\u901A\u77E5\u6E20\u9053", "Delete channel"],
    "notify.delete.msg": ["\u5220\u9664\u300C{name}\u300D\uFF1F\u5B83\u4FDD\u5B58\u7684\u5BC6\u94A5\u4E5F\u4F1A\u4E00\u8D77\u5220\u6389\u3002", "Delete \u201C{name}\u201D? Its saved secrets are deleted too."],
    "notify.test": ["\u53D1\u9001\u6D4B\u8BD5", "Send test"],
    "notify.test.ok": ["\u6D4B\u8BD5\u901A\u77E5\u5DF2\u53D1\u51FA\u3002", "Test notification sent."],
    "notify.test.failed": ["\u53D1\u9001\u5931\u8D25\uFF1A{reason}", "Send failed: {reason}"],
    "notify.optional": ["\u53EF\u9009", "Optional"],
    "notify.secret.saved": ["\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u4E0D\u4FEE\u6539", "Saved \u2014 leave empty to keep"],
    "notify.secret.savedArea": ["\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u4E0D\u4FEE\u6539\uFF1B\u586B\u4E86\u5C31\u6574\u4F53\u66FF\u6362", "Saved \u2014 leave empty to keep; anything typed replaces it"],
    "notify.type.desktop": ["\u684C\u9762\u901A\u77E5\uFF08\u7CFB\u7EDF\u901A\u77E5\uFF09", "Desktop (system notification)"],
    "notify.type.browser": ["\u6D4F\u89C8\u5668\u901A\u77E5", "Browser notification"],
    "notify.type.webhook": ["\u901A\u7528 Webhook", "Generic webhook"],
    "notify.type.qq": ["QQ \u673A\u5668\u4EBA", "QQ bot"],
    "notify.type.wecom": ["\u4F01\u4E1A\u5FAE\u4FE1\u673A\u5668\u4EBA", "WeCom bot"],
    "notify.type.dingtalk": ["\u9489\u9489\u673A\u5668\u4EBA", "DingTalk bot"],
    "notify.type.feishu": ["\u98DE\u4E66\u673A\u5668\u4EBA", "Feishu / Lark bot"],
    "notify.type.telegram": ["Telegram Bot", "Telegram bot"],
    "notify.f.name": ["\u540D\u79F0", "Name"],
    "notify.f.method": ["\u65B9\u6CD5", "Method"],
    "notify.f.url": ["\u5730\u5740", "URL"],
    "notify.f.webhook": ["Webhook \u5730\u5740", "Webhook URL"],
    "notify.f.headers": ["\u8BF7\u6C42\u5934", "Headers"],
    "notify.f.headers.hint": ["\u6BCF\u884C\u4E00\u4E2A\uFF0C\u5982 Authorization: Bearer xxx\u3002\u548C\u5730\u5740\u4E00\u6837\u6309\u5BC6\u94A5\u4FDD\u5B58\u3002", "One per line, e.g. Authorization: Bearer xxx. Stored as a secret, like the URL."],
    "notify.f.template": ["JSON \u6A21\u677F", "JSON template"],
    "notify.f.template.hint": ["\u7559\u7A7A\u53D1\u9ED8\u8BA4 JSON\uFF08\u6807\u9898\u3001\u6B63\u6587\u3001\u6C47\u603B\u3001\u6BCF\u4E2A\u6A21\u578B\u7684\u7ED3\u8BBA\uFF09\u3002\u53EF\u7528\u5360\u4F4D\u7B26\uFF1A{{title}} {{text}} {{markdown}}\uFF08\u6309\u5B57\u7B26\u4E32\u8F6C\u4E49\uFF0C\u653E\u5728\u5F15\u53F7\u91CC\uFF09\u3001{{payload}}\uFF08\u6574\u4EFD\u9ED8\u8BA4 JSON\uFF09\u3002", "Leave empty to send the default JSON (title, text, counts, each model's verdict). Placeholders: {{title}} {{text}} {{markdown}} (escaped, put them inside quotes) and {{payload}} (the whole default JSON)."],
    "notify.events": ["\u63A5\u6536\u54EA\u4E9B\u901A\u77E5", "What to send"],
    "notify.events.none": ["\u4EC0\u4E48\u90FD\u4E0D\u53D1\uFF08\u6CA1\u52FE\u9009\u901A\u77E5\u7C7B\u578B\uFF09", "Nothing (no type checked)"],
    "notify.event.result": ["\u68C0\u6D4B\u7ED3\u679C", "Results"],
    "notify.event.result.short": ["\u68C0\u6D4B\u7ED3\u679C", "Results"],
    "notify.event.result.hint": ["\u6BCF\u6279\u68C0\u6D4B\u7ED3\u675F\u90FD\u53D1\u4E00\u6761\u6C47\u603B\uFF0C\u4E0D\u7BA1\u6709\u6CA1\u6709\u5F02\u5E38\u3002", "A summary after every batch, abnormal or not."],
    "notify.event.abnormal": ["\u5F02\u5E38", "Abnormal"],
    "notify.event.abnormal.short": ["\u5F02\u5E38", "Abnormal"],
    "notify.event.abnormal.hint": ["\u51FA\u73B0\u300C\u4E0D\u7B26\u300D\u6216\u300C\u5B58\u7591\u300D\u65F6\u53D1\u3002", "When a model is \u201CMismatch\u201D or \u201CDoubtful\u201D."],
    "notify.event.failed": ["\u65E0\u6CD5\u5224\u5B9A", "Undecided"],
    "notify.event.failed.short": ["\u65E0\u6CD5\u5224\u5B9A", "Undecided"],
    "notify.event.failed.hint": ["\u68C0\u6D4B\u5931\u8D25\u3001\u6216\u58F0\u79F0\u7684\u6A21\u578B\u4E0D\u5728\u53C2\u8003\u5E93\u65F6\u53D1\u3002", "When a detection fails or the claimed model is not in the bank."],
    "notify.event.gone": ["\u7591\u4F3C\u4E0B\u7EBF", "Possibly delisted"],
    "notify.event.gone.short": ["\u7591\u4F3C\u4E0B\u7EBF", "Delisted"],
    "notify.event.gone.hint": ["\u4E0A\u6E38\u8BF4\u6A21\u578B\u4E0D\u5B58\u5728\u65F6\u53D1\u3002", "When the upstream says the model does not exist."],
    "notify.event.recovered": ["\u6062\u590D\u4E00\u81F4", "Back to match"],
    "notify.event.recovered.short": ["\u6062\u590D\u4E00\u81F4", "Recovered"],
    "notify.event.recovered.hint": ["\u4E0A\u4E00\u6B21\u662F\u4E0D\u7B26\u6216\u5B58\u7591\u3001\u8FD9\u6B21\u4E00\u81F4\u65F6\u53D1\u3002", "When a model that was \u201CMismatch\u201D or \u201CDoubtful\u201D last time matches again."],
    "notify.desktop.note": ["\u7531\u63D2\u4EF6\u6240\u5728\u7535\u8111\u7684\u7CFB\u7EDF\u5F39\u51FA\uFF1AmacOS \u7528\u7CFB\u7EDF\u901A\u77E5\uFF0CWindows \u7528 Toast\uFF0CLinux \u9700\u8981 notify-send\u3002\u9875\u9762\u5173\u7740\u4E5F\u4F1A\u5F39\uFF0C\u53EA\u8981 magpie \u5728\u8FD0\u884C\u3002", "Shown by the computer the plugin runs on: macOS notifications, Windows toasts, or notify-send on Linux. Works with the page closed, as long as magpie is running."],
    "notify.browser.note": ["\u53EA\u5728\u6D4F\u89C8\u5668\u91CC\u76F4\u63A5\u6253\u5F00\u672C\u673A\u5730\u5740\uFF08\u5982 http://127.0.0.1:3497\uFF09\u65F6\u5F39\u51FA\uFF1B\u5728 magpie \u91CC\u6253\u5F00\u63D2\u4EF6\u4E0D\u4F1A\u5F39\u3002\u9875\u9762\u8981\u5F00\u7740\uFF0C\u70B9\u901A\u77E5\u56DE\u5230\u770B\u677F\u3002", "Only shown when the plugin is opened directly in a browser at a local address (such as http://127.0.0.1:3497), not inside magpie. The page must stay open; clicking the notification opens the board."],
    "notify.browser.allow": ["\u5141\u8BB8\u6D4F\u89C8\u5668\u901A\u77E5", "Allow notifications"],
    "notify.browser.embedded": ["\u5F53\u524D\u662F\u5728 magpie \u91CC\u6253\u5F00\u7684\uFF0C\u4E0D\u4F1A\u5F39\u6D4F\u89C8\u5668\u901A\u77E5\uFF1B\u8BF7\u5728\u6D4F\u89C8\u5668\u91CC\u76F4\u63A5\u6253\u5F00\u672C\u673A\u5730\u5740\u3002", "This page is open inside magpie, so browser notifications are off; open the local address directly in a browser."],
    "notify.browser.perm.granted": ["\u6D4F\u89C8\u5668\u5DF2\u5141\u8BB8\u901A\u77E5\u3002", "Notifications are allowed."],
    "notify.browser.perm.default": ["\u8FD8\u6CA1\u6709\u5141\u8BB8\u6D4F\u89C8\u5668\u901A\u77E5\u3002", "Notifications are not allowed yet."],
    "notify.browser.perm.denied": ["\u6D4F\u89C8\u5668\u62D2\u7EDD\u4E86\u901A\u77E5\uFF0C\u8BF7\u5728\u5730\u5740\u680F\u7684\u7AD9\u70B9\u8BBE\u7F6E\u91CC\u5141\u8BB8\u3002", "Notifications are blocked; allow them in the site settings next to the address bar."],
    "notify.browser.perm.unsupported": ["\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u901A\u77E5\u3002", "This browser does not support notifications."],
    "notify.qq.mode": ["\u63A5\u5165\u65B9\u5F0F", "Connection"],
    "notify.qq.official": ["QQ \u5B98\u65B9\u673A\u5668\u4EBA", "Official QQ bot"],
    "notify.qq.official.note": ["\u5B98\u65B9\u673A\u5668\u4EBA\u53D1\u4E3B\u52A8\u6D88\u606F\u6709\u9650\u5236\uFF1A\u79C1\u804A\u9700\u8981\u5BF9\u65B9\u5728\u673A\u5668\u4EBA\u8D44\u6599\u5361\u6253\u5F00\u300C\u4E3B\u52A8\u6D88\u606F\u300D\uFF1B\u7FA4\u804A\u9700\u8981\u7FA4\u4E3B\u6253\u5F00\u300C\u673A\u5668\u4EBA\u4E3B\u52A8\u5728\u7FA4\u804A\u5185\u53D1\u8A00\u300D\u3002\u76EE\u6807\u586B openid\u3002", "Official bots have limits on proactive messages: for a private chat the user must turn on proactive messages on the bot's profile; for a group the owner must allow the bot to post. The target is an openid."],
    "notify.qq.baseUrl": ["OneBot HTTP \u5730\u5740", "OneBot HTTP URL"],
    "notify.qq.baseUrl.hint": ["NapCat\u3001LLOneBot\u3001Lagrange \u7B49\u5B9E\u73B0\u7684 HTTP \u670D\u52A1\u5730\u5740\u3002", "The HTTP API address of NapCat, LLOneBot, Lagrange or similar."],
    "notify.qq.token": ["Access Token", "Access token"],
    "notify.qq.sandbox": ["\u6C99\u7BB1\u73AF\u5883", "Sandbox"],
    "notify.qq.target": ["\u53D1\u5230", "Send to"],
    "notify.qq.private": ["\u79C1\u804A", "Private chat"],
    "notify.qq.group": ["\u7FA4\u804A", "Group"],
    "notify.qq.targetId.private": ["QQ \u53F7", "QQ number"],
    "notify.qq.targetId.group": ["\u7FA4\u53F7", "Group number"],
    "notify.qq.targetId.oprivate": ["\u7528\u6237 openid", "User openid"],
    "notify.qq.targetId.ogroup": ["\u7FA4 openid", "Group openid"],
    "notify.qq.fetch": ["\u83B7\u53D6 openid", "Get openid"],
    "notify.qq.fetch.need": ["\u5148\u586B AppID \u548C AppSecret\u3002", "Fill in the AppID and AppSecret first."],
    "notify.qq.fetch.waiting": ["\u5DF2\u8FDE\u4E0A\u673A\u5668\u4EBA\uFF0C\u7B49\u5F85\u6D88\u606F\uFF1A\u7528\u624B\u673A QQ \u79C1\u804A\u673A\u5668\u4EBA\u53D1\u4E00\u53E5\u8BDD\uFF0C\u6216\u5728\u7FA4\u91CC @ \u5B83\uFF08\u6700\u591A\u7B49 3 \u5206\u949F\uFF09\u3002", "Connected to the bot. Send it a private message, or @ it in a group (waits up to 3 minutes)."],
    "notify.qq.fetch.gotPrivate": ["\u5DF2\u62FF\u5230\u4F60\u7684\u7528\u6237 openid\uFF08\u6536\u5230\u300C{text}\u300D\uFF09\uFF0C\u5DF2\u5207\u5230\u79C1\u804A\u3002", 'Got your user openid (received "{text}") and switched to private chat.'],
    "notify.qq.fetch.gotGroup": ["\u5DF2\u62FF\u5230\u7FA4 openid\uFF08\u6536\u5230\u300C{text}\u300D\uFF09\uFF0C\u5DF2\u5207\u5230\u7FA4\u804A\u3002", 'Got the group openid (received "{text}") and switched to group.'],
    "notify.qq.fetch.failed": ["\u83B7\u53D6\u5931\u8D25\uFF1A{reason}", "Couldn't get it: {reason}"],
    "notify.dingtalk.secret": ["\u52A0\u7B7E\u5BC6\u94A5", "Signing secret"],
    "notify.dingtalk.secret.hint": ["\u5B89\u5168\u8BBE\u7F6E\u9009\u300C\u52A0\u7B7E\u300D\u65F6\u586B\u3002\u9009\u300C\u81EA\u5B9A\u4E49\u5173\u952E\u8BCD\u300D\u7684\u8BDD\uFF0C\u628A\u5173\u952E\u8BCD\u8BBE\u6210\u300C\u6307\u7EB9\u68C0\u6D4B\u300D\uFF08\u82F1\u6587\u754C\u9762\u4E3A Fingerprint Lab\uFF09\u3002", "Fill in when the security setting is \u201Csign\u201D. With \u201Ccustom keywords\u201D, use \u6307\u7EB9\u68C0\u6D4B (or Fingerprint Lab for English messages)."],
    "notify.feishu.secret": ["\u7B7E\u540D\u6821\u9A8C\u5BC6\u94A5", "Signing secret"],
    "notify.feishu.secret.hint": ["\u673A\u5668\u4EBA\u5B89\u5168\u8BBE\u7F6E\u91CC\u5F00\u4E86\u300C\u7B7E\u540D\u6821\u9A8C\u300D\u65F6\u586B\u3002", "Fill in when signature verification is on in the bot's security settings."],
    "notify.telegram.chat.hint": ["\u79C1\u804A\u586B\u81EA\u5DF1\u7684\u7528\u6237 ID\uFF0C\u7FA4\u7EC4\u4EE5 -100 \u5F00\u5934\u3002", "Your user id for a private chat; group ids start with -100."],
    "notify.telegram.api": ["API \u5730\u5740", "API base"],
    "notify.telegram.api.hint": ["\u53EF\u9009\u3002\u8FDE\u4E0D\u4E0A api.telegram.org \u65F6\u586B\u81EA\u5EFA\u7684\u53CD\u4EE3\u5730\u5740\u3002", "Optional. A reverse proxy when api.telegram.org is unreachable."],
    "settings.tab.runtime": ["\u8FD0\u884C\u4E0E\u5B58\u50A8", "Runtime & storage"],
    "settings.tab.autooff": ["\u81EA\u52A8\u7981\u7528", "Auto-disable"],
    "autooff.title": ["\u81EA\u52A8\u7981\u7528", "Auto-disable"],
    "autooff.enabled": ["\u542F\u7528\u81EA\u52A8\u7981\u7528", "Enable auto-disable"],
    "autooff.enabled.hint": ["\u68C0\u6D4B\u53D1\u73B0\u58F0\u79F0\u6A21\u578B\u7684\u7F6E\u4FE1\u5EA6\u4E0D\u8DB3\u65F6\uFF0C\u901A\u8FC7 magpie \u505C\u7528\u5BF9\u5E94\u7684\u6A21\u578B\uFF08\u6216\u6574\u628A\u5BC6\u94A5\u3001\u8BA2\u9605\u8D26\u53F7\uFF09\uFF1B\u590D\u6D4B\u6062\u590D\u540E\u518D\u542F\u7528\u3002\u9ED8\u8BA4\u5173\u95ED\u3002", "When a detection finds low confidence for the claimed model, that model (or the whole key or signed-in account) is turned off in magpie, and turned back on once re-checks recover. Off by default."],
    "autooff.needKey": ["\u8FD8\u6CA1\u4FDD\u5B58\u7BA1\u7406\u5BC6\u94A5\uFF0C\u4FDD\u5B58\u524D\u4E0D\u4F1A\u505C\u7528\u4EFB\u4F55\u6E20\u9053\u3002", "No management key saved yet; nothing will be disabled until one is."],
    "autooff.key": ["magpie \u7BA1\u7406\u5BC6\u94A5", "magpie management key"],
    "autooff.key.label": ["\u7F51\u5173\u5BC6\u94A5", "Gateway key"],
    "autooff.key.placeholder": ["\u7C98\u8D34\u4E00\u628A\u80FD\u7BA1\u7406 magpie \u7684\u7F51\u5173\u5BC6\u94A5", "Paste a gateway key that may manage magpie"],
    "autooff.key.saved": ["\u5DF2\u4FDD\u5B58\uFF08{hint}\uFF09\uFF0C\u7559\u7A7A\u4E0D\u4FEE\u6539", "Saved ({hint}); leave empty to keep it"],
    "autooff.key.hint": ["\u5728 magpie \u7684\u300C\u7F51\u5173 \u2192 \u7F51\u5173\u5BC6\u94A5\u300D\u91CC\u65B0\u5EFA\u4E00\u628A\u5BC6\u94A5\uFF0C\u5728\u5B83\u83DC\u5355\u7684\u300CAdvanced\u300D\u91CC\u628A\u7BA1\u7406 magpie \u8BBE\u4E3A\u300C\u4EC5\u672C\u673A\u300D\uFF08\u6216\u8FD0\u884C magpie gateway-key admin <id> local\uFF09\u3002\u5BC6\u94A5\u53EA\u5B58\u5728\u672C\u673A\u7684\u63D2\u4EF6\u6570\u636E\u91CC\uFF0C\u9875\u9762\u62FF\u4E0D\u5230\u3002", "Create a key under Gateway \u2192 Gateway keys in magpie, then set Manage magpie to From this computer in its menu's Advanced (or run magpie gateway-key admin <id> local). The key stays in the plugin's local data; pages never see it."],
    "autooff.key.empty": ["\u5148\u586B\u5199\u5BC6\u94A5", "Enter a key first"],
    "autooff.key.clear": ["\u6E05\u9664\u5BC6\u94A5", "Remove key"],
    "autooff.key.clear.msg": ["\u6E05\u9664\u540E\u81EA\u52A8\u7981\u7528\u4F1A\u5173\u95ED\uFF1B\u5DF2\u7ECF\u505C\u7528\u7684\u6E20\u9053\u4ECD\u4F1A\u5728\u5230\u671F\u65F6\u7531 magpie \u81EA\u52A8\u542F\u7528\u3002", "Auto-disable turns off. Channels already disabled are still turned back on by magpie when their time is up."],
    "autooff.test": ["\u6D4B\u8BD5\u8FDE\u63A5", "Test connection"],
    "autooff.testing": ["\u6B63\u5728\u8FDE\u63A5 magpie \u7BA1\u7406\u63A5\u53E3\u2026", "Connecting to magpie's management API\u2026"],
    "autooff.test.ok": ["\u8FDE\u63A5\u6210\u529F\uFF0C\u8FD9\u628A\u5BC6\u94A5\u53EF\u4EE5\u7BA1\u7406 magpie\u3002", "Connected: this key may manage magpie."],
    "autooff.test.no-key": ["\u8FD8\u6CA1\u6709\u586B\u5199\u6216\u4FDD\u5B58\u5BC6\u94A5\u3002", "No key entered or saved."],
    "autooff.test.unauthorized": ["magpie \u6CA1\u8BA4\u51FA\u8FD9\u628A\u5BC6\u94A5\uFF08401\uFF09\u3002", "magpie did not accept this key (401)."],
    "autooff.test.forbidden": ["\u8FD9\u628A\u5BC6\u94A5\u6CA1\u6709\u7BA1\u7406 magpie \u7684\u6743\u9650\uFF08403\uFF09\uFF1A\u5728\u5B83\u83DC\u5355\u7684 Advanced \u91CC\u6253\u5F00\u300C\u7BA1\u7406 magpie\u300D\u3002{error}", "This key may not manage magpie (403): turn on Manage magpie in its menu's Advanced. {error}"],
    "autooff.test.unsupported": ["\u8FD9\u4E2A\u7248\u672C\u7684 magpie \u6CA1\u6709\u7BA1\u7406\u63A5\u53E3\uFF0C\u8BF7\u5148\u5347\u7EA7 magpie\u3002", "This magpie has no management API; update magpie first."],
    "autooff.test.error": ["\u8FDE\u63A5\u5931\u8D25\uFF1A{error}", "Connection failed: {error}"],
    "autooff.rules": ["\u89C4\u5219", "Rules"],
    "autooff.sources": ["\u54EA\u4E9B\u68C0\u6D4B\u4F1A\u89E6\u53D1", "Which detections can trigger it"],
    "autooff.sources.hint": ["\u590D\u6D4B\u672C\u8EAB\u4E0D\u7B97\u5728\u5185\u3002\u6CA1\u6D4B\u6210\u3001\u4E0D\u5728\u53C2\u8003\u5E93\u91CC\u7684\u7ED3\u679C\u4E0D\u8BA1\u5165\u3002", "Re-checks don't count. Failed results and models not in the bank are ignored."],
    "autooff.source.schedule": ["\u5B9A\u65F6\u68C0\u6D4B", "Scheduled"],
    "autooff.source.checkup": ["\u4F53\u68C0", "Checkup"],
    "autooff.source.manual": ["\u624B\u52A8\u68C0\u6D4B", "Manual"],
    "autooff.trigger": ["\u4EC0\u4E48\u65F6\u5019\u505C\u7528", "When to disable"],
    "autooff.trigger.below": ["\u58F0\u79F0\u6A21\u578B\u7684\u7F6E\u4FE1\u5EA6\u4F4E\u4E8E", "Claimed model's confidence below"],
    "autooff.trigger.times": ["%\uFF0C\u8FDE\u7EED", "%, for"],
    "autooff.trigger.unit": ["\u6B21", "results in a row"],
    "autooff.trigger.hint": ["\u7B2C\u4E00\u6B21\u4E0D\u8DB3\u65F6\u4F1A\u9A6C\u4E0A\u5BF9\u540C\u4E00\u6E20\u9053\u8865\u6D4B\u4E00\u8F6E\u786E\u8BA4\uFF0C\u4E0D\u7528\u7B49\u4E0B\u4E00\u6B21\u5B9A\u65F6\u3002", "After the first low result the same channel is re-checked right away to confirm, without waiting for the next schedule."],
    "autooff.mode": ["\u505C\u7528\u65B9\u5F0F", "How long"],
    "autooff.mode.recover": ["\u76F4\u5230\u6062\u590D", "Until it recovers"],
    "autooff.mode.timed": ["\u56FA\u5B9A\u65F6\u957F", "Fixed time"],
    "autooff.mode.hint": ["\u505C\u7528\u6574\u628A\u5BC6\u94A5\u6216\u8D26\u53F7\u65F6\uFF0C\u4E24\u79CD\u65B9\u5F0F\u90FD\u4F1A\u7ED9 magpie \u8BBE\u5230\u671F\u65F6\u95F4\uFF0C\u63D2\u4EF6\u6CA1\u5728\u8FD0\u884C\u65F6 magpie \u4E5F\u4F1A\u6309\u65F6\u542F\u7528\uFF1B\u53EA\u505C\u7528\u6A21\u578B\u65F6\u7531\u63D2\u4EF6\u5230\u70B9\u653E\u56DE\u53BB\u3002", "When a whole key or account is turned off, both set an end time in magpie, so magpie turns it back on even if the plugin isn't running; a single model is put back by the plugin when time is up."],
    "autooff.recover.every": ["\u6BCF\u9694", "Re-check every"],
    "autooff.recover.minutes": ["\u5206\u949F\u590D\u6D4B\u4E00\u6B21", "minutes"],
    "autooff.recover.reach": ["\u7F6E\u4FE1\u5EA6\u8FBE\u5230", "Turn back on after confidence reaches"],
    "autooff.recover.times": ["%\uFF0C\u8FDE\u7EED", "%,"],
    "autooff.recover.restore": ["\u6B21\u540E\u542F\u7528", "times in a row"],
    "autooff.recover.max": ["\u6700\u957F\u505C\u7528", "Disable for at most"],
    "autooff.recover.maxUnit": ["\u5C0F\u65F6\uFF08\u5230\u70B9\u81EA\u52A8\u6062\u590D\uFF09", "hours (then it's turned back on)"],
    "autooff.timed.for": ["\u505C\u7528", "Disable for"],
    "autooff.timed.unit": ["\u5C0F\u65F6", "hours"],
    "autooff.timed.note": ["\u5230\u671F\u524D 10 \u5206\u949F\u590D\u6D4B\u4E00\u6B21\uFF1A\u7F6E\u4FE1\u5EA6\u8FBE\u5230 {restore}% \u5C31\u63D0\u524D\u542F\u7528\uFF0C\u5426\u5219\u518D\u987A\u5EF6\u4E00\u4E2A\u65F6\u957F\u3002", "Re-checked 10 minutes before the end: back on if confidence reaches {restore}%, otherwise extended by another period."],
    "autooff.protectLast": ["\u4E0D\u505C\u7528\u4F9B\u5E94\u5546\u91CC\u6700\u540E\u4E00\u4E2A\u5728\u7528\u7684\u5BC6\u94A5\u6216\u8D26\u53F7", "Never disable a provider's last key or account in use"],
    "autooff.protectLast.hint": ["\u907F\u514D\u6574\u4E2A\u4F9B\u5E94\u5546\u65AD\u6D41\u3002magpie \u672C\u8EAB\u4E5F\u4E0D\u5141\u8BB8\u505C\u7528\u6700\u540E\u4E00\u628A\u5728\u7528\u7684\u5BC6\u94A5\u3002", "Keeps the provider serving. magpie itself also refuses to turn off the last key in use."],
    "autooff.wholeProvider": ["\u6CA1\u6307\u5B9A\u8D26\u53F7\u65F6\uFF0C\u5141\u8BB8\u505C\u7528\u6574\u4E2A\u4F9B\u5E94\u5546", "Allow disabling a whole provider when no account was chosen"],
    "autooff.wholeProvider.hint": ["\u53EA\u5BF9\u7ECF magpie \u7F51\u5173\u3001\u6CA1\u6307\u5B9A\u8BA2\u9605\u8D26\u53F7\u7684\u68C0\u6D4B\u751F\u6548\u3002\u6574\u4E2A\u4F9B\u5E94\u5546\u505C\u7528\u65F6 magpie \u4F1A\u628A\u7528\u5B83\u7684\u5BA2\u6237\u7AEF\u6362\u5230\u522B\u7684\u6A21\u578B\uFF0C\u505C\u7528\u671F\u95F4\u4E5F\u6CA1\u6CD5\u590D\u6D4B\uFF0C\u53EA\u80FD\u7B49\u5230\u671F\u3002", "Only for detections through magpie's gateway with no account chosen. magpie moves the agents using it to other models, and it can't be re-checked while off; it comes back when time is up."],
    "autooff.notify": ["\u505C\u7528\u548C\u6062\u590D\u65F6\u53D1\u901A\u77E5", "Notify when disabling and restoring"],
    "autooff.notify.hint": ["\u53D1\u7ED9\u901A\u77E5\u8BBE\u7F6E\u91CC\u6253\u5F00\u4E86\u300C\u5F02\u5E38\u300D\uFF08\u505C\u7528\uFF09\u6216\u300C\u6062\u590D\u300D\uFF08\u6062\u590D\uFF09\u7684\u6E20\u9053\u3002", "Sent to the notification channels with Abnormal (disable) or Recovered (restore) turned on."],
    "autooff.list": ["\u5F53\u524D\u505C\u7528", "Disabled now"],
    "autooff.empty": ["\u6CA1\u6709\u88AB\u81EA\u52A8\u7981\u7528\u7684\u6E20\u9053", "No channel is auto-disabled"],
    "autooff.level.key": ["\u5BC6\u94A5", "Key"],
    "autooff.level.model": ["\u4EC5\u6B64\u6A21\u578B", "This model only"],
    "autooff.scope": ["\u505C\u7528\u8303\u56F4", "What to turn off"],
    "autooff.scope.model": ["\u53EA\u505C\u7528\u8FD9\u4E2A\u6A21\u578B", "Only this model"],
    "autooff.scope.channel": ["\u6574\u628A\u5BC6\u94A5\u6216\u8D26\u53F7", "The whole key or account"],
    "autooff.scope.hint": ["\u53EA\u505C\u7528\u8FD9\u4E2A\u6A21\u578B\uFF1A\u4ECE\u8FD9\u628A\u5BC6\u94A5\u6216\u8FD9\u4E2A\u8D26\u53F7\u7684\u53EF\u7528\u6A21\u578B\u91CC\u53BB\u6389\u5B83\uFF0C\u5176\u4ED6\u6A21\u578B\u7167\u5E38\u53EF\u7528\uFF1B\u8FD9\u4E00\u6B65 magpie \u4E0D\u4F1A\u5230\u70B9\u81EA\u52A8\u6062\u590D\uFF0C\u7531\u63D2\u4EF6\u8D1F\u8D23\uFF08\u63D2\u4EF6\u6CA1\u8FD0\u884C\u65F6\u7B49\u4E0B\u6B21\u542F\u52A8\uFF09\u3002\u53BB\u6389\u540E\u4E00\u4E2A\u6A21\u578B\u90FD\u4E0D\u5269\u65F6\uFF0C\u6539\u4E3A\u505C\u7528\u6574\u628A\u5BC6\u94A5\u6216\u8D26\u53F7\u3002", "Only this model: it's taken off the models this key or account serves, and the rest keep working. magpie doesn't put it back by itself, so the plugin does (on its next start if it isn't running). If no model would be left, the whole key or account is turned off instead."],
    "autooff.level.account": ["\u8D26\u53F7", "Account"],
    "autooff.level.provider": ["\u6574\u4E2A\u4F9B\u5E94\u5546", "Whole provider"],
    "autooff.row.conf": ["\u7F6E\u4FE1\u5EA6 {pct}", "Confidence {pct}"],
    "autooff.row.top": ["\u5B9E\u6D4B\u6700\u63A5\u8FD1 {name}", "closest to {name}"],
    "autooff.row.since": ["{when}\u505C\u7528", "disabled {when}"],
    "autooff.row.until": ["\u6700\u665A {at} \u542F\u7528", "back on by {at}"],
    "autooff.row.checked": ["\u4E0A\u6B21\u590D\u6D4B {when}\uFF0C\u7F6E\u4FE1\u5EA6 {pct}\uFF08{passes}/{need}\uFF09", "last re-check {when}, confidence {pct} ({passes}/{need})"],
    "autooff.row.next": ["\u4E0B\u6B21\u590D\u6D4B {at}", "next re-check {at}"],
    "autooff.row.noCheck": ["\u7B49\u5230\u671F\u81EA\u52A8\u542F\u7528", "waits for its end time"],
    "autooff.recheck": ["\u7ACB\u5373\u590D\u6D4B", "Re-check now"],
    "autooff.restore": ["\u7ACB\u5373\u542F\u7528", "Turn on now"],
    "autooff.restore.msg": ["\u5728 magpie \u91CC\u91CD\u65B0\u542F\u7528 {name}\uFF0C\u5E76\u79FB\u9664\u8FD9\u6761\u8BB0\u5F55\u3002", "Turn {name} back on in magpie and remove this entry."],
    "autooff.forget": ["\u79FB\u9664\u8BB0\u5F55", "Remove entry"],
    "autooff.forget.msg": ["\u53EA\u79FB\u9664\u63D2\u4EF6\u91CC\u7684\u8BB0\u5F55\uFF0C\u4E0D\u6539 magpie\uFF1B{name} \u4F1A\u4FDD\u6301\u505C\u7528\uFF0C\u5230\u671F\u540E\u7531 magpie \u81EA\u52A8\u542F\u7528\u3002", "Removes the plugin's entry only; {name} stays off in magpie until its end time."],
    "autooff.done.recheck": ["\u5DF2\u5F00\u59CB\u590D\u6D4B", "Re-check started"],
    "autooff.done.restore": ["\u5DF2\u542F\u7528", "Turned on"],
    "autooff.done.forget": ["\u5DF2\u79FB\u9664", "Removed"],
    "prov.syncNow": ["\u7ACB\u5373\u540C\u6B65", "Sync now"],
    "prov.add": ["\u6DFB\u52A0\u4F9B\u5E94\u5546", "Add provider"],
    "prov.edit": ["\u7F16\u8F91\u4F9B\u5E94\u5546", "Edit provider"],
    "prov.autoSync": ["\u81EA\u52A8\u540C\u6B65", "Auto sync"],
    "prov.autoSync.hint": ["\u542F\u52A8\u65F6\u548C\u4E4B\u540E\u6BCF 10 \u5206\u949F\u4ECE magpie \u8BFB\u4E00\u6B21\u4F9B\u5E94\u5546\uFF1B\u4E0D\u4F1A\u52A8\u624B\u52A8\u6DFB\u52A0\u7684\u3002", "Reads providers from magpie at start and every 10 minutes. Manual providers are left alone."],
    "prov.gateway.ok": ["magpie \u7F51\u5173 {addr} \xB7 \u53EF\u8FBE", "magpie gateway {addr} \xB7 reachable"],
    "prov.gateway.down": ["magpie \u7F51\u5173 {addr} \xB7 \u8FDE\u4E0D\u4E0A", "magpie gateway {addr} \xB7 unreachable"],
    "prov.order.label": ["\u6392\u5E8F\uFF1A", "Order:"],
    "prov.order.follow": ["\u8DDF\u968F magpie", "Following magpie"],
    "prov.order.custom": ["\u81EA\u5B9A\u4E49", "Custom"],
    "prov.order.restore": ["\u6062\u590D\u8DDF\u968F magpie", "Follow magpie again"],
    "prov.order.hint": ["\u8DDF\u968F\u65F6\uFF0C\u5728 magpie \u91CC\u8C03\u6574\u4F9B\u5E94\u5546\u987A\u5E8F\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u540C\u6B65\uFF1B\u62D6\u52A8\u4EFB\u610F\u4E00\u884C\u5373\u6539\u4E3A\u81EA\u5B9A\u4E49\u987A\u5E8F\u3002", "While following, reorder providers in magpie and this list syncs by itself. Dragging any row switches to a custom order."],
    "prov.order.handle": ["\u8C03\u6574 {name} \u7684\u987A\u5E8F\uFF0C\u5F53\u524D\u7B2C {n} \u4F4D\uFF0C\u5171 {total} \u4E2A", "Reorder {name}, position {n} of {total}"],
    "prov.order.handle.tip": ["\u62D6\u52A8\u6392\u5E8F\uFF1B\u4E5F\u53EF\u4EE5\u7528 \u2191 \u2193 Home End", "Drag to reorder, or use \u2191 \u2193 Home End"],
    "prov.order.menu": ["{name} \u7684\u6392\u5E8F\u64CD\u4F5C", "Ordering actions for {name}"],
    "prov.order.up": ["\u4E0A\u79FB", "Move up"],
    "prov.order.down": ["\u4E0B\u79FB", "Move down"],
    "prov.order.top": ["\u7F6E\u9876", "Move to top"],
    "prov.order.bottom": ["\u7F6E\u5E95", "Move to bottom"],
    "prov.order.moved": ["\u5DF2\u79FB\u5230\u7B2C {n} \u4F4D", "Moved to position {n}"],
    "prov.order.cancelled": ["\u5DF2\u53D6\u6D88\u79FB\u52A8", "Move cancelled"],
    "prov.order.following": ["\u5DF2\u6062\u590D\u8DDF\u968F magpie \u7684\u987A\u5E8F", "Now following magpie's order"],
    "prov.order.failed": ["\u987A\u5E8F\u6CA1\u4FDD\u5B58\u4E0A\uFF0C\u5DF2\u8FD8\u539F", "The order was not saved and has been restored"],
    "prov.order.unsupported": ["\u5F53\u524D\u670D\u52A1\u8FD8\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u987A\u5E8F", "This service version does not support a custom order"],
    "prov.empty": ["\u8FD8\u6CA1\u6709\u4F9B\u5E94\u5546\u3002\u4ECE magpie \u540C\u6B65\uFF0C\u6216\u624B\u52A8\u6DFB\u52A0\u4E00\u4E2A\u3002", "No providers yet. Sync from magpie or add one manually."],
    "prov.source.manual": ["\u624B\u52A8", "Manual"],
    "prov.modelsN": ["{n} \u4E2A\u6A21\u578B", "{n} models"],
    "prov.noKeyNeeded": ["\u65E0\u9700\u5BC6\u94A5", "no key needed"],
    "prov.keysN": ["{n} \u628A\u5BC6\u94A5", "{n} key(s)"],
    "prov.manualAdded": ["\u624B\u52A8\u6DFB\u52A0", "added manually"],
    "prov.keys": ["\u5BC6\u94A5", "Keys"],
    "prov.syncedAt": ["{when}\u540C\u6B65", "synced {when}"],
    "prov.pullModels": ["\u4ECE\u4E0A\u6E38\u62C9\u53D6\u6A21\u578B", "Pull models"],
    "prov.pulled": ["\u6A21\u578B\u5217\u8868\u5DF2\u66F4\u65B0\uFF0C\u5171 {n} \u4E2A", "Model list updated: {n}"],
    "prov.delete.title": ["\u5220\u9664\u4F9B\u5E94\u5546", "Delete provider"],
    "prov.delete.message": ["\u5C06\u5220\u9664\u201C{name}\u201D\u548C\u5B83\u4FDD\u5B58\u7684\u5BC6\u94A5\u3002\u5DF2\u6709\u7684\u68C0\u6D4B\u8BB0\u5F55\u4E0D\u53D7\u5F71\u54CD\u3002", "\u201C{name}\u201D and its stored keys will be deleted. Existing runs are kept."],
    "prov.name": ["\u540D\u79F0", "Name"],
    "prov.name.placeholder": ["\u6DFB\u52A0\u4F9B\u5E94\u5546\u540D\u79F0", "Provider name"],
    "prov.defaultApi": ["\u9ED8\u8BA4\u534F\u8BAE", "Default protocol"],
    "prov.defaultApi.hint": ["\u914D\u7F6E\u91CC\u9009\u201C\u81EA\u52A8\u201D\u65F6\u7528\u5B83", "Used when the configuration says Auto"],
    "prov.endpoint.hint": ["\u81F3\u5C11\u586B\u4E00\u4E2A\u3002\u586B\u5B8C\u6574\u5730\u5740\uFF0C\u6216\u586B\u5230 /v1 \u4E3A\u6B62\uFF08Gemini \u586B\u5230 /v1beta\uFF09\u3002", "Fill at least one. Give the full URL, or stop at /v1 (/v1beta for Gemini)."],
    "prov.keys.hint": ["\u5BC6\u94A5\u53EA\u4FDD\u5B58\u5728\u672C\u673A\uFF0C\u754C\u9762\u4E0A\u53EA\u663E\u793A\u5C3E\u53F7\u3002", "Keys stay on this machine. Only the tail is ever shown."],
    "prov.key.add": ["\u6DFB\u52A0\u5BC6\u94A5", "Add key"],
    "prov.key.name": ["\u5BC6\u94A5\u540D\u79F0", "Key name"],
    "prov.key.value": ["\u5BC6\u94A5", "Key"],
    "prov.key.remove": ["\u79FB\u9664\u8FD9\u4E2A\u5BC6\u94A5", "Remove this key"],
    "prov.key.defaultName": ["\u9ED8\u8BA4", "default"],
    "prov.models": ["\u6A21\u578B ID", "Model ids"],
    "prov.models.hint": ["\u6BCF\u884C\u4E00\u4E2A\u3002\u4FDD\u5B58\u540E\u4E5F\u53EF\u4EE5\u4ECE\u4E0A\u6E38\u62C9\u53D6\u3002", "One per line. You can also pull them from upstream after saving."],
    "prov.headers": ["\u989D\u5916\u8BF7\u6C42\u5934", "Extra headers"],
    "prov.err.name": ["\u8BF7\u586B\u5199\u540D\u79F0", "Enter a name"],
    "prov.err.url": ["\u63A5\u53E3\u5730\u5740\u8981\u4EE5 http:// \u6216 https:// \u5F00\u5934", "Endpoint URLs must start with http:// or https://"],
    "prov.err.endpoint": ["\u81F3\u5C11\u586B\u4E00\u4E2A\u63A5\u53E3\u5730\u5740", "Fill at least one endpoint"],
    "preset.title": ["\u9884\u8BBE", "Presets"],
    "preset.create": ["\u65B0\u5EFA\u9884\u8BBE", "New preset"],
    "preset.edit": ["\u7F16\u8F91\u9884\u8BBE", "Edit preset"],
    "preset.name": ["\u9884\u8BBE\u540D\u79F0", "Preset name"],
    "preset.name.placeholder": ["\u4F8B\u5982\uFF1A\u591C\u95F4\u4E25\u683C\u590D\u6838", "e.g. Strict nightly"],
    "preset.saved": ["\u9884\u8BBE\u5DF2\u4FDD\u5B58", "Preset saved"],
    "preset.builtin": ["\u5185\u7F6E", "Built-in"],
    "preset.builtin.quick": ["\u6807\u51C6\u5FEB\u6D4B", "Quick"],
    "preset.builtin.strict": ["\u4E25\u683C\u590D\u6838", "Strict"],
    "preset.builtin.coding": ["\u7F16\u7A0B\u5BA2\u6237\u7AEF", "Coding clients"],
    "preset.default": ["\u9ED8\u8BA4", "Default"],
    "preset.setDefault": ["\u8BBE\u4E3A\u9ED8\u8BA4", "Make default"],
    "preset.duplicate": ["\u590D\u5236\u4E00\u4EFD", "Duplicate"],
    "preset.copyOf": ["{name} \u526F\u672C", "{name} copy"],
    "preset.restore": ["\u6062\u590D\u5185\u7F6E\u9884\u8BBE", "Restore built-ins"],
    "preset.restored": ["\u5185\u7F6E\u9884\u8BBE\u5DF2\u6062\u590D", "Built-in presets restored"],
    "preset.empty": ["\u4E00\u4E2A\u9884\u8BBE\u90FD\u6CA1\u6709\u4E86\u3002", "No presets left."],
    "preset.delete.title": ["\u5220\u9664\u9884\u8BBE", "Delete preset"],
    "preset.delete.message": ["\u5C06\u5220\u9664\u9884\u8BBE\u201C{name}\u201D\u3002", "Preset \u201C{name}\u201D will be deleted."],
    "preset.delete.builtin": ["\u201C{name}\u201D\u662F\u5185\u7F6E\u9884\u8BBE\uFF0C\u5220\u9664\u540E\u4E0D\u4F1A\u81EA\u52A8\u56DE\u6765\uFF0C\u9700\u8981\u65F6\u53EF\u7528\u201C\u6062\u590D\u5185\u7F6E\u9884\u8BBE\u201D\u3002", "\u201C{name}\u201D is built in. It will not come back by itself; use \u201CRestore built-ins\u201D if you need it."],
    "override.title": ["\u8986\u76D6\u89C4\u5219", "Override rules"],
    "override.intro": ["\u7ED9\u67D0\u4E2A\u4F9B\u5E94\u5546\u6216\u67D0\u4E9B\u6A21\u578B\u56FA\u5B9A\u51E0\u9879\u914D\u7F6E\uFF0C\u4F18\u5148\u4E8E\u9884\u8BBE\u3002", "Pin a few settings for a provider or some of its models. Rules win over presets."],
    "override.add": ["\u6DFB\u52A0\u89C4\u5219", "Add rule"],
    "override.edit": ["\u7F16\u8F91\u89C4\u5219", "Edit rule"],
    "override.empty": ["\u8FD8\u6CA1\u6709\u8986\u76D6\u89C4\u5219\u3002", "No override rules yet."],
    "override.scope": ["\u8303\u56F4", "Scope"],
    "override.scope.all": ["\u6574\u4E2A\u4F9B\u5E94\u5546", "Whole provider"],
    "override.scope.model": ["\u6307\u5B9A\u6A21\u578B", "Matching models"],
    "override.glob": ["\u6A21\u578B\u901A\u914D", "Model pattern"],
    "override.glob.hint": ["* \u5339\u914D\u4EFB\u610F\u5B57\u7B26\uFF0C\u533A\u5206\u5927\u5C0F\u5199\uFF0C\u4F8B\u5982 gpt-5*", "* matches anything; case-sensitive, e.g. gpt-5*"],
    "override.patch": ["\u8986\u76D6\u7684\u5B57\u6BB5", "Overridden fields"],
    "override.patch.hint": ["\u53EA\u9009\u8981\u56FA\u5B9A\u7684\u5B57\u6BB5\uFF0C\u5176\u4F59\u4FDD\u6301\u201C\u4E0D\u8986\u76D6\u201D\u3002", "Set only the fields to pin. Leave the rest on \u201CKeep\u201D."],
    "override.keep": ["\u4E0D\u8986\u76D6", "Keep"],
    "override.noPatch": ["\u6CA1\u6709\u8986\u76D6\u4EFB\u4F55\u5B57\u6BB5", "Nothing overridden"],
    "override.needPatch": ["\u81F3\u5C11\u8986\u76D6\u4E00\u4E2A\u5B57\u6BB5", "Override at least one field"],
    "override.effort.empty": ["\u4E0D\u53D1\u9001", "not sent"],
    "override.langs": ["\u63D0\u793A\u8BCD\u8BED\u79CD", "Prompt languages"],
    "override.langs.hint": ["\u52FE\u9009\u540E\u53EA\u7528\u8FD9\u4E9B\u8BED\u79CD\u7684\u63D0\u793A\u8BCD\u68C0\u6D4B\uFF1B\u90FD\u4E0D\u52FE\u5219\u4E0D\u8986\u76D6\uFF0C\u4E94\u79CD\u8BED\u79CD\u968F\u673A\u3002", "Only prompts in the checked languages are used. Leave all unchecked to keep all five at random."],
    "override.langs.picked": ["\u53EA\u7528\u52FE\u9009\u7684 {n} \u79CD\u8BED\u79CD\u7684\u63D0\u793A\u8BCD\u68C0\u6D4B\u3002", "Only prompts in the {n} checked languages are used."],
    "override.langs.few": ["\u53EA\u7528\u52FE\u9009\u7684 {n} \u79CD\u8BED\u79CD\uFF1B\u4E0D\u8DB3\u4E09\u79CD\uFF0C\u540C\u4E00\u7EC4\u63D0\u793A\u8BCD\u91CC\u4F1A\u6709\u8BED\u79CD\u91CD\u590D\u3002", "Only the {n} checked languages are used; with fewer than three, a set repeats languages."],
    "override.note": ["\u5907\u6CE8", "Note"],
    "override.order": ["\u987A\u5E8F", "Order"],
    "override.order.hint": ["\u4ECE\u4E0A\u5230\u4E0B\u4F9D\u6B21\u53E0\u52A0\uFF0C\u4E0B\u9762\u7684\u89C4\u5219\u4F1A\u76D6\u8FC7\u4E0A\u9762\u7684\u540C\u540D\u5B57\u6BB5\uFF1B\u62D6\u52A8\u5DE6\u4FA7\u624B\u67C4\u8C03\u6574\u987A\u5E8F\u3002", "Rules stack top to bottom; a lower rule wins over the same field in a rule above it. Drag the handle on the left to reorder."],
    "override.order.handle": ["\u8C03\u6574\u8FD9\u6761\u89C4\u5219\u7684\u987A\u5E8F\uFF0C\u5F53\u524D\u7B2C {n} \u6761\uFF0C\u5171 {total} \u6761", "Reorder this rule, {n} of {total}"],
    "override.note.placeholder": ["\u4E3A\u4EC0\u4E48\u8981\u8FD9\u6761\u89C4\u5219", "Why this rule exists"],
    "override.delete.title": ["\u5220\u9664\u89C4\u5219", "Delete rule"],
    "override.delete.message": ["\u5C06\u5220\u9664\u8FD9\u6761\u8986\u76D6\u89C4\u5219\u3002", "This override rule will be deleted."],
    "clients.sync": ["\u4ECE magpie \u540C\u6B65\u8BF7\u6C42\u5934", "Sync headers from magpie"],
    "clients.synced": ["\u8BF7\u6C42\u5934\u5DF2\u540C\u6B65", "Headers synced"],
    "clients.reset": ["\u6062\u590D\u9ED8\u8BA4", "Reset to defaults"],
    "clients.reset.title": ["\u6062\u590D\u9ED8\u8BA4\u5BA2\u6237\u7AEF\u9884\u8BBE", "Reset client presets"],
    "clients.reset.message": ["\u624B\u52A8\u6539\u8FC7\u548C\u540C\u6B65\u6765\u7684\u8BF7\u6C42\u5934\u90FD\u4F1A\u4E22\u6389\u3002", "Manually edited and synced headers will be discarded."],
    "clients.resetDone": ["\u5DF2\u6062\u590D\u9ED8\u8BA4", "Reset to defaults"],
    "clients.note": ["\u5BA2\u6237\u7AEF\u9884\u8BBE\u8BA9\u53D6\u6837\u8BF7\u6C42\u5E26\u4E0A\u5BF9\u5E94\u5BA2\u6237\u7AEF\u7684\u8BF7\u6C42\u5934\uFF08full \u6A21\u5F0F\u4E0B\u8FDE\u8BF7\u6C42\u4F53\u4E5F\u6309\u5B83\u7684\u6837\u5B50\u53D1\uFF09\u3002\u53EA\u5BF9\u76F4\u8FDE\u4F9B\u5E94\u5546\u751F\u6548\u3002", "A client preset sends the sampling request with that client's headers (and, in full mode, its body shape). Direct providers only."],
    "clients.empty": ["\u6CA1\u6709\u5BA2\u6237\u7AEF\u9884\u8BBE\u3002", "No client presets."],
    "clients.edit": ["\u7F16\u8F91\u8BF7\u6C42\u5934", "Edit headers"],
    "clients.editTitle": ["\u7F16\u8F91\u8BF7\u6C42\u5934\uFF1A{name}", "Edit headers: {name}"],
    "clients.edit.hint": ["\u8FD9\u4E9B\u8BF7\u6C42\u5934\u4F1A\u52A0\u5728\u53D6\u6837\u8BF7\u6C42\u4E0A\u3002\u4E0D\u8981\u5728\u8FD9\u91CC\u653E\u5BC6\u94A5\u3002", "These headers are added to sampling requests. Do not put keys here."],
    "clients.noHeaders": ["\u4E0D\u9644\u52A0\u8BF7\u6C42\u5934\u3002", "No extra headers."],
    "clients.removes": ["\u53BB\u6389\u7684\u8BF7\u6C42\u5934\uFF1A", "Removed headers:"],
    "clients.query": ["\u67E5\u8BE2\u53C2\u6570\uFF1A", "Query:"],
    "clients.body": ["\u8BF7\u6C42\u4F53\u8865\u4E01\u7684\u5B57\u6BB5\uFF1A", "Body patch fields:"],
    "clients.headersN": ["{n} \u4E2A\u8BF7\u6C42\u5934", "{n} header(s)"],
    "clients.syncedAt": ["{when}\u540C\u6B65", "synced {when}"],
    "bank.title": ["\u53C2\u8003\u5E93", "Bank"],
    "bank.notLoaded": ["\u5C1A\u672A\u4E0B\u8F7D", "Not downloaded"],
    "bank.notLoaded.long": ["\u53C2\u8003\u5E93\u5C1A\u672A\u4E0B\u8F7D\u3002\u70B9\u201C\u7ACB\u5373\u68C0\u67E5\u66F4\u65B0\u201D\u4E0B\u8F7D\u4E00\u4EFD\u3002", "The reference bank has not been downloaded. Use \u201CCheck for updates\u201D to fetch it."],
    "bank.waiting": ["\u70B9\u53F3\u4FA7\u4E0B\u8F7D", "Use Check to download"],
    "bank.rail.channel": ["\u6765\u81EA {name}", "from {name}"],
    "bank.rail.built": ["\u6784\u5EFA\u4E8E {date}", "built {date}"],
    "bank.from": ["\u5F53\u524D\u53C2\u8003\u5E93\u6765\u81EA\uFF1A{name} \xB7 \u6784\u5EFA\u4E8E {date}", "Installed bank: {name} \xB7 built {date}"],
    "bank.fromUnknown": ["\u5F53\u524D\u53C2\u8003\u5E93\u6784\u5EFA\u4E8E {date}", "Installed bank built {date}"],
    "bank.channels": ["\u66F4\u65B0\u6E20\u9053", "Update channels"],
    "bank.channels.note": ["\u6BCF\u6B21\u68C0\u67E5\u4F1A\u6BD4\u8F83\u4E24\u4E2A\u6E20\u9053\uFF0C\u53EA\u5B89\u88C5\u8F83\u65B0\u7684\u4E00\u4EFD\u3002", "Each check compares both channels and installs only the newer one."],
    "bank.channel.site": ["lm.ikale.io \u6837\u672C\u5E93", "lm.ikale.io sample bank"],
    "bank.channel.github": ["GitHub \u6E90\u4ED3\u5E93", "GitHub source repository"],
    "bank.ch.name": ["\u6E20\u9053", "Channel"],
    "bank.ch.built": ["\u8BE5\u6E20\u9053\u7684\u6784\u5EFA\u65F6\u95F4", "Channel build time"],
    "bank.ch.checked": ["\u4E0A\u6B21\u68C0\u67E5", "Last checked"],
    "bank.ch.status": ["\u72B6\u6001", "Status"],
    "bank.ch.failed": ["\u8FDE\u63A5\u5931\u8D25", "Connection failed"],
    "bank.ch.newest": ["\u6700\u65B0", "Newest"],
    "bank.ch.older": ["\u8F83\u65E7", "Older"],
    "bank.ch.never": ["\u8FD8\u6CA1\u68C0\u67E5\u8FC7", "Never checked"],
    "bank.ch.installed": ["\u5DF2\u5B89\u88C5", "Installed"],
    "bank.error": ["\u66F4\u65B0\u51FA\u9519", "Update failed"],
    "bank.modelsN": ["{n} \u4E2A\u6A21\u578B", "{n} models"],
    "bank.checkedRel": ["{when}\u68C0\u67E5\u8FC7", "checked {when}"],
    "bank.check": ["\u68C0\u67E5\u66F4\u65B0", "Check"],
    "bank.style": ["\u7EBF\u573A\u6837\u5F0F", "Line field"],
    "bank.style.index": ["\u7D22\u5F15", "Index"],
    "bank.style.moire": ["\u5149\u6805", "Moir\xE9"],
    "bank.style.fall": ["\u843D\u7EBF", "Rain"],
    "bank.style.hint.index": ["\u7D22\u5F15\uFF1A\u6A21\u578B\u4E00\u6839\u6839\u6392\u5F00\uFF0C\u6309\u5BB6\u65CF\u6210\u884C\uFF0C\u6BCF\u65CF\u8D77\u9996\u7684\u90A3\u6839\u7565\u9AD8\u3002\u9605\u8BFB\u7A97\u5728\u5176\u95F4\u7F13\u7F13\u5F80\u8FD4\uFF0C\u6307\u9488\u843D\u5728\u54EA\u6839\u7EBF\u4E0A\uFF0C\u5C31\u8BA4\u51FA\u54EA\u4E2A\u6A21\u578B\u3002", "Index: the models stand in a row, one line each, grouped by family, the first of each family a little taller. Reading windows drift slowly among them; wherever the pointer lands, it names that model."],
    "bank.style.hint.moire": ["\u5149\u6805\uFF1A\u4E24\u5C42\u758F\u5BC6\u5FAE\u5DEE\u7684\u7AD6\u7EBF\u4EA4\u53E0\uFF0C\u53EA\u5728\u76F8\u5408\u5904\u7559\u4E0B\u7B14\u8FF9\uFF0C\u4E8E\u662F\u6709\u659C\u5E26\u7F13\u7F13\u6F02\u79FB\u3002\u6307\u9488\u5982\u4E00\u679A\u900F\u955C\uFF0C\u63A0\u8FC7\u65F6\u6761\u5E26\u8F7B\u8F7B\u5F2F\u6298\u3002", "Moir\xE9: two layers of lines, spaced a hair apart, overlap and leave ink only where they meet, so slanted bands drift slowly by. The pointer is a lens; bands bend gently as it passes."],
    "bank.style.hint.fall": ["\u843D\u7EBF\uFF1A\u7A00\u758F\u7684\u5217\u91CC\uFF0C\u77ED\u7EBF\u5404\u81EA\u6162\u6162\u4E0B\u5760\uFF0C\u50CF\u5F88\u5B89\u9759\u7684\u96E8\u3002\u6307\u9488\u7ECF\u8FC7\uFF0C\u9644\u8FD1\u7684\u7EBF\u88AB\u8F7B\u8F7B\u62E8\u5F00\uFF0C\u7B49\u5B83\u8D70\u8FDC\uFF0C\u53C8\u4E00\u4E00\u5F39\u56DE\u3002", "Rain: in sparse columns, short strokes sink slowly, each at its own pace, like a very quiet rain. The pointer passes and nearby strokes part gently; once it moves on, they spring back one by one."],
    "bank.checkNow": ["\u7ACB\u5373\u68C0\u67E5\u66F4\u65B0", "Check for updates"],
    "bank.updated": ["\u53C2\u8003\u5E93\u5DF2\u66F4\u65B0", "Bank updated"],
    "bank.upToDate": ["\u53C2\u8003\u5E93\u5DF2\u662F\u6700\u65B0", "Bank is up to date"],
    "bank.sdkUpdated": ["SDK \u5DF2\u66F4\u65B0\u5230 {v}", "SDK updated to {v}"],
    "bank.sdkCurrent": ["SDK {v}", "SDK {v}"],
    "bank.restart": ["\u91CD\u542F magpie \u540E\u751F\u6548", "takes effect after magpie restarts"],
    "bank.builtAt": ["\u6784\u5EFA\u65F6\u95F4", "Built"],
    "bank.modelCount": ["\u6A21\u578B\u6570", "Models"],
    "bank.source": ["\u6765\u6E90", "Source"],
    "bank.sdkSource.vendor": ["\u5185\u7F6E", "bundled"],
    "bank.sdkSource.downloaded": ["\u5DF2\u4E0B\u8F7D", "downloaded"],
    "bank.checkedAt": ["\u4E0A\u6B21\u68C0\u67E5", "Last checked"],
    "bank.updatedAt": ["\u4E0A\u6B21\u66F4\u65B0", "Last updated"],
    "bank.auto": ["\u81EA\u52A8\u66F4\u65B0\u53C2\u8003\u5E93", "Update the bank automatically"],
    "bank.auto.hint": ["\u6309\u4E0B\u9762\u7684\u95F4\u9694\u68C0\u67E5\uFF0C\u6709\u65B0\u7248\u5C31\u6362\u4E0A\uFF1B\u65B0\u6570\u636E\u8F7D\u5165\u5931\u8D25\u4F1A\u56DE\u6EDA\u3002", "Checks at the interval below and swaps in new data; rolls back if it fails to load."],
    "bank.sdkAuto": ["\u81EA\u52A8\u66F4\u65B0\u68C0\u6D4B SDK", "Update the detector SDK automatically"],
    "bank.sdkAuto.hint": ["\u4ECE npm \u53D6\u65B0\u7248\u5E76\u6821\u9A8C\u5B8C\u6574\u6027\uFF0C\u6821\u9A8C\u4E0D\u8FC7\u4E0D\u66FF\u6362\u3002", "Fetches new versions from npm and verifies integrity; never replaces on a failed check."],
    "bank.interval": ["\u68C0\u67E5\u95F4\u9694", "Check interval"],
    "bank.models": ["\u53C2\u8003\u5E93\u91CC\u7684\u6A21\u578B", "Models in the bank"],
    "bank.search": ["\u641C\u7D22\u6A21\u578B\u6216\u5BB6\u65CF", "Search models or families"],
    "bank.empty": ["\u53C2\u8003\u5E93\u5C1A\u672A\u4E0B\u8F7D\u3002", "The reference bank has not been downloaded."],
    "bank.noMatch": ["\u6CA1\u6709\u5339\u914D\u7684\u6A21\u578B\u3002", "No matching model."],
    "bank.shown": ["{n} / {total}", "{n} / {total}"],
    "theme.auto": ["\u8DDF\u968F\u7CFB\u7EDF", "System"],
    "theme.light": ["\u6D45\u8272", "Light"],
    "theme.dark": ["\u6DF1\u8272", "Dark"],
    "runtime.run": ["\u8FD0\u884C", "Runtime"],
    "runtime.concurrency": ["\u5E76\u53D1\u68C0\u6D4B\u6570", "Concurrent detections"],
    "runtime.retries": ["\u81EA\u52A8\u91CD\u8BD5", "Auto retry"],
    "runtime.retries.off": ["\u5173", "Off"],
    "runtime.offProviders": ["magpie \u4E2D\u505C\u7528\u7684\u4F9B\u5E94\u5546", "Providers switched off in magpie"],
    "runtime.offProviders.hide": ["\u9690\u85CF", "Hide"],
    "runtime.offProviders.gray": ["\u7F6E\u7070\u663E\u793A", "Show dimmed"],
    "runtime.offProviders.hint": ["\u7F6E\u7070\u65F6\u5728\u770B\u677F\u548C\u68C0\u6D4B\u5217\u8868\u91CC\u7167\u6837\u5217\u51FA\uFF0C\u4F46\u53EA\u80FD\u770B\u8BB0\u5F55\uFF0C\u4E0D\u80FD\u9009\u4E2D\u68C0\u6D4B\uFF1B\u4F53\u68C0\u3001\u5B9A\u65F6\u4EFB\u52A1\u548C\u8DEF\u7531\u7EC4\u90FD\u4F1A\u8DF3\u8FC7\u3002", "Dimmed providers still appear on the board and in detection lists, but only their records can be viewed; they can't be picked, and checkups, schedules and routing groups skip them."],
    "runtime.retries.hint": ["\u4E0A\u6E38\u65AD\u6D41\u3001\u8FC7\u8F7D\u30015xx \u6216 429 \u65F6\u91CD\u65B0\u53D6\u6837\uFF1B\u9274\u6743\u3001\u989D\u5EA6\u3001\u8D85\u65F6\u4E0D\u91CD\u8BD5\u3002", "Resample on dropped streams, overload, 5xx or 429; never on auth, quota or timeouts."],
    "runtime.concurrency.hint": ["\u540C\u65F6\u8FDB\u884C\u7684\u68C0\u6D4B\u6570\u91CF\uFF1B\u6279\u91CF\u548C\u4F53\u68C0\u6309\u5B83\u6392\u961F\u3002\u5B9E\u6D4B\u53E6\u6309\u540C\u6837\u7684\u6570\u91CF\u6392\u961F\u3002", "How many detections run at once. Batches and checkups queue behind it. Capability tests get their own queue of the same size."],
    "runtime.proxy": ["\u68C0\u6D4B\u4EE3\u7406", "Detection proxy"],
    "runtime.proxy.mode": ["\u4EE3\u7406", "Proxy"],
    "runtime.proxy.mode.env": ["\u8DDF\u968F\u7CFB\u7EDF", "Follow system"],
    "runtime.proxy.mode.custom": ["\u6307\u5B9A\u5730\u5740", "Custom"],
    "runtime.proxy.mode.off": ["\u4E0D\u4F7F\u7528", "Off"],
    "runtime.proxy.mode.hint": ["\u5BF9\u6574\u4E2A\u63D2\u4EF6\u751F\u6548\uFF0C\u5F71\u54CD\u6240\u6709\u76F4\u8FDE\uFF08\u586B\u4E86\u5BC6\u94A5\uFF09\u7684\u4F9B\u5E94\u5546\u3002\u8DDF\u968F\u7CFB\u7EDF\uFF1A\u8BFB HTTPS_PROXY / HTTP_PROXY\uFF0CWindows \u4E0A\u6CA1\u8BBE\u65F6\u7528\u7CFB\u7EDF\u4EE3\u7406\u3002\u8BA2\u9605\u7B49\u7ECF magpie \u8F6C\u53D1\u7684\u8BF7\u6C42\u7531 magpie \u81EA\u5DF1\u51B3\u5B9A\u3002", "Applies to the whole plugin, for every provider with its own key. Follow system reads HTTPS_PROXY / HTTP_PROXY, or the Windows system proxy when unset. Requests routed through magpie follow magpie's own network."],
    "runtime.proxy.url": ["\u4EE3\u7406\u5730\u5740", "Proxy address"],
    "runtime.proxy.url.hint": ["HTTP \u6216 HTTPS \u4EE3\u7406\uFF0C\u53EF\u5E26\u8D26\u53F7\u5BC6\u7801\uFF1B\u4E0D\u652F\u6301 SOCKS\u3002", "An HTTP or HTTPS proxy, credentials allowed. SOCKS isn't supported."],
    "runtime.proxy.invalid": ["\u4EE3\u7406\u5730\u5740\u65E0\u6548\uFF1A\u8BF7\u586B http:// \u6216 https:// \u5F00\u5934\u7684\u5730\u5740\u3002", "Invalid proxy address. Use one starting with http:// or https://."],
    "runtime.proxy.test": ["\u6D4B\u8BD5\u8FDE\u901A", "Test connection"],
    "runtime.proxy.testing": ["\u6B63\u5728\u6D4B\u8BD5\u2026", "Testing\u2026"],
    "runtime.proxy.ok": ["\u8FDE\u901A\uFF1A{target} \u8FD4\u56DE HTTP {status}\uFF0C\u7528\u65F6 {ms} ms\uFF08{via}\uFF09", "Reachable: {target} answered HTTP {status} in {ms} ms ({via})"],
    "runtime.proxy.bad": ["\u8FDE\u4E0D\u4E0A\uFF08{via}\uFF09\uFF1A{error}", "Unreachable ({via}): {error}"],
    "runtime.proxy.via.proxy": ["\u7ECF\u4EE3\u7406", "via proxy"],
    "runtime.proxy.via.direct": ["\u76F4\u8FDE", "direct"],
    "caps.tab.run": ["\u8FD0\u884C", "Run"],
    "caps.tab.records": ["\u8BB0\u5F55", "Records"],
    "caps.tab.gallery": ["\u753B\u5ECA", "Gallery"],
    "caps.batch": ["\u672C\u6B21\u5B9E\u6D4B \xB7 {n} \u4E2A\u76EE\u6807", "This batch \xB7 {n} targets"],
    "caps.records.all": ["\u5168\u90E8\u5B9E\u6D4B\u8BB0\u5F55", "All test records"],
    "caps.records.empty": ["\u8FD8\u6CA1\u6709\u5B9E\u6D4B\u8BB0\u5F55\u3002", "No capability tests yet."],
    "caps.records.delete": ["\u5C06\u5220\u9664 {n} \u6761\u5B9E\u6D4B\u8BB0\u5F55\u548C\u5176\u4E2D\u7684\u753B\u4F5C\uFF0C\u5220\u9664\u540E\u65E0\u6CD5\u6062\u590D\u3002", "{n} test record(s) and their drawings will be deleted. This cannot be undone."],
    "caps.records.result": ["\u7ED3\u679C", "Result"],
    "caps.records.allResults": ["\u5168\u90E8\u7ED3\u679C", "All results"],
    "caps.records.allTests": ["\u5168\u90E8\u6D4B\u8BD5\u9879", "All tests"],
    "caps.records.r.pass": ["\u5168\u90E8\u901A\u8FC7", "All passed"],
    "caps.records.r.warn": ["\u6709\u7591\u70B9", "Suspicious"],
    "caps.records.r.fail": ["\u6709\u672A\u901A\u8FC7", "Has failures"],
    "caps.records.r.running": ["\u8FDB\u884C\u4E2D", "Running"],
    "caps.records.r.stopped": ["\u6CA1\u8DD1\u5B8C", "Unfinished"],
    "caps.records.back": ["\u8FD4\u56DE\u8BB0\u5F55", "Back to records"],
    "caps.tab.bank": ["\u9898\u5E93", "Library"],
    "caps.tests": ["\u6D4B\u8BD5\u9879", "Tests"],
    "caps.options": ["\u9009\u9879", "Options"],
    "caps.start": ["\u5F00\u59CB\u5B9E\u6D4B", "Run tests"],
    "caps.stop": ["\u505C\u6B62", "Stop"],
    "caps.needTarget": ["\u5148\u9009\u4F9B\u5E94\u5546\u548C\u6A21\u578B\u3002", "Pick a provider and a model first."],
    "caps.skipped": ["\u6709 {n} \u4E2A\u8DEF\u7531\u7EC4\u6210\u5458\u8DD1\u4E0D\u4E86\uFF0C\u5DF2\u8DF3\u8FC7\u3002", "{n} routing-group members can't run and were skipped."],
    "caps.progress": ["{done}/{n} \xB7 \u6B63\u5728\u6D4B\uFF1A{current}", "{done}/{n} \xB7 running: {current}"],
    "caps.result": ["\u5B9E\u6D4B\u7ED3\u679C", "Results"],
    "caps.recent": ["\u6700\u8FD1\u5B9E\u6D4B", "Recent runs"],
    "caps.origin.schedule": ["\u5B9A\u65F6", "Scheduled"],
    "caps.cantDeleteLive": ["\u8FD8\u5728\u8FD0\u884C\uFF0C\u5148\u505C\u6B62\u518D\u5220\u9664\u3002", "Still running. Stop it before deleting."],
    "caps.heavy.title": ["\u8FD9\u6B21\u4F1A\u7528\u6389\u5F88\u591A token", "This will use a lot of tokens"],
    "caps.heavy.body": ["\u4E0A\u4E0B\u6587\u5BB9\u91CF\u548C\u5927\u6D77\u635E\u9488\u8981\u53D1\u9001\u5F88\u957F\u7684\u8F93\u5165\uFF0C\u5355\u6B21\u53EF\u80FD\u6D88\u8017\u51E0\u5341\u4E07\u5230\u4E0A\u767E\u4E07 token\uFF0C\u6309\u91CF\u8BA1\u8D39\u7684\u4F9B\u5E94\u5546\u4F1A\u4EA7\u751F\u76F8\u5E94\u5F00\u9500\u3002\u786E\u5B9A\u5F00\u59CB\u5417\uFF1F", "Context capacity and needle-in-a-haystack send very long inputs and can use hundreds of thousands to millions of tokens; pay-as-you-go providers will bill for them. Start anyway?"],
    "caps.builtin": ["\u5185\u7F6E", "Built-in"],
    "caps.test.tool": ["\u5DE5\u5177\u8C03\u7528", "Tool calling"],
    "caps.test.tool.hint": ["\u8C03\u7528\u5DE5\u5177\u3001\u53C2\u6570\u662F\u5426\u5408\u89C4\u3001\u62FF\u5230\u5DE5\u5177\u7ED3\u679C\u540E\u80FD\u5426\u7528\u4E0A\uFF0C\u4EE5\u53CA\u80FD\u5426\u4E00\u6B21\u5E76\u884C\u8C03\u7528\u3002", "Calls a tool, checks the arguments, feeds the result back, and tries a parallel call."],
    "caps.test.stream": ["\u6D41\u5F0F\u8D28\u91CF", "Streaming"],
    "caps.test.stream.hint": ["\u9996\u5B57\u5EF6\u8FDF\u3001\u751F\u6210\u901F\u5EA6\u3001\u7528\u91CF\u662F\u5426\u968F\u6D41\u8FD4\u56DE\u3001\u6D41\u662F\u5426\u5B8C\u6574\u7ED3\u675F\uFF0C\u80FD\u770B\u51FA\u4F2A\u6D41\u5F0F\u3002", "Time to first token, speed, usage in the stream, a clean end; spots fake streaming."],
    "caps.test.vision": ["\u56FE\u7247\u7406\u89E3", "Image input"],
    "caps.test.vision.hint": ["\u53D1\u4E00\u5F20\u968F\u673A\u56DB\u4F4D\u6570\u5B57\u7684\u56FE\u7247\uFF0C\u770B\u6A21\u578B\u80FD\u5426\u8BFB\u51FA\u6765\uFF1B\u80FD\u770B\u51FA\u56FE\u7247\u88AB\u4E22\u5F03\u6216\u591A\u6A21\u6001\u88AB\u5173\u6389\u3002", "Sends an image of a random 4-digit number; spots dropped images or disabled vision."],
    "caps.test.maxout": ["\u6700\u5927\u8F93\u51FA", "Max output"],
    "caps.test.maxout.hint": ["\u8BA9\u6A21\u578B\u6570\u5230\u4E00\u4E2A\u8D85\u8FC7\u4E0A\u9650\u7684\u6570\uFF0C\u770B\u5B9E\u9645\u8F93\u51FA\u80FD\u5426\u8FBE\u5230\u8BBE\u5B9A\u7684\u4E0A\u9650\u3001\u7ED3\u675F\u539F\u56E0\u662F\u5426\u5982\u5B9E\u3002", "Has the model count past the limit: does output reach it, is the stop reason honest."],
    "caps.test.qa": ["\u95EE\u7B54", "Questions"],
    "caps.test.qa.hint": ["\u7528\u9898\u5E93\u91CC\u7684\u9898\u76EE\u8003\u4E00\u8003\uFF0C\u81EA\u52A8\u548C\u53C2\u8003\u7B54\u6848\u6BD4\u5BF9\u3002", "Asks questions from the library and checks them against the reference answers."],
    "caps.test.draw": ["\u7ED8\u56FE", "Drawing"],
    "caps.test.draw.hint": ["\u8BA9\u6A21\u578B\u753B SVG / HTML\uFF0C\u5728\u753B\u5ECA\u91CC\u76F4\u63A5\u770B\u753B\u9762\u3002", "Has the model draw in SVG or HTML and shows the picture in the gallery."],
    "caps.test.context": ["\u4E0A\u4E0B\u6587\u5BB9\u91CF", "Context capacity"],
    "caps.test.context.hint": ["\u9010\u6B65\u52A0\u957F\u8F93\u5165\uFF0C\u627E\u51FA\u5B9E\u9645\u80FD\u63A5\u53D7\u7684\u6700\u5927\u957F\u5EA6\uFF0C\u5E76\u68C0\u67E5\u662F\u5426\u88AB\u4E2D\u8F6C\u622A\u65AD\u3002\u53EA\u80FD\u624B\u52A8\u8FD0\u884C\u3002", "Grows the input to find the largest size accepted, and checks for truncation. Manual only."],
    "caps.test.needle": ["\u5927\u6D77\u635E\u9488", "Needle in a haystack"],
    "caps.test.needle.hint": ["\u5728\u957F\u6587\u672C\u5F00\u5934\u3001\u4E2D\u95F4\u3001\u672B\u5C3E\u5404\u85CF\u4E00\u53E5\u8BDD\uFF0C\u770B\u6A21\u578B\u80FD\u5426\u627E\u5230\u3002\u53EA\u80FD\u624B\u52A8\u8FD0\u884C\u3002", "Hides a sentence near the start, middle and end of a long text. Manual only."],
    "caps.status.pass": ["\u901A\u8FC7", "Passed"],
    "caps.status.warn": ["\u6709\u7591\u70B9", "Suspicious"],
    "caps.status.fail": ["\u672A\u901A\u8FC7", "Failed"],
    "caps.status.error": ["\u6CA1\u6D4B\u6210", "Error"],
    "caps.status.manual": ["\u5F85\u4EBA\u5DE5\u5224\u5B9A", "Needs review"],
    "caps.status.running": ["\u8FDB\u884C\u4E2D", "Running"],
    "caps.status.queued": ["\u6392\u961F\u4E2D", "Queued"],
    "caps.status.skipped": ["\u5DF2\u8DF3\u8FC7", "Skipped"],
    "caps.status.stopped": ["\u5DF2\u505C\u6B62", "Stopped"],
    "caps.status.interrupted": ["\u5DF2\u4E2D\u65AD", "Interrupted"],
    "caps.status.done": ["\u5DF2\u5B8C\u6210", "Done"],
    "caps.status.failed": ["\u6CA1\u80FD\u5F00\u59CB", "Failed to start"],
    "caps.state.queued": ["\u7B49\u5F85\u4E2D\u2026", "Waiting\u2026"],
    "caps.state.running": ["\u6B63\u5728\u6D4B\u8BD5\u2026", "Testing\u2026"],
    "caps.state.skipped": ["\u6CA1\u6709\u8FD0\u884C\u3002", "Not run."],
    "caps.state.stopped": ["\u5DF2\u505C\u6B62\u3002", "Stopped."],
    "caps.yes": ["\u662F", "Yes"],
    "caps.no": ["\u5426", "No"],
    "caps.na": ["\u2014", "\u2014"],
    "caps.answer": ["\u6A21\u578B\u56DE\u7B54", "Answer"],
    "caps.estimated": ["\u4F30\u7B97", "estimated"],
    "caps.tool.called": ["\u8C03\u7528\u4E86\u5DE5\u5177", "Called the tool"],
    "caps.tool.args": ["\u53C2\u6570\u6B63\u786E", "Valid arguments"],
    "caps.tool.roundtrip": ["\u7528\u4E0A\u4E86\u5DE5\u5177\u7ED3\u679C", "Used the result"],
    "caps.tool.parallel": ["\u5E76\u884C\u8C03\u7528", "Parallel calls"],
    "caps.tool.argsLabel": ["\u8C03\u7528\u53C2\u6570", "Arguments"],
    "caps.tool.fake": ["\u6A21\u578B\u628A\u5DE5\u5177\u8C03\u7528\u5199\u6210\u4E86\u666E\u901A\u6587\u672C\uFF0C\u4E0A\u6E38\u53EF\u80FD\u6CA1\u6709\u628A\u5DE5\u5177\u5B9A\u4E49\u4F20\u7ED9\u6A21\u578B\u3002", "The model wrote the tool call as plain text; the tools may not have reached the model."],
    "caps.tool.noCall": ["\u6A21\u578B\u6CA1\u6709\u8C03\u7528\u5DE5\u5177\u3002", "The model did not call the tool."],
    "caps.tool.lost": ["\u5DE5\u5177\u8FD4\u56DE\u7684\u6E29\u5EA6\u662F {temp}\uFF0C\u6A21\u578B\u7684\u56DE\u7B54\u91CC\u6CA1\u6709\u7528\u4E0A\u3002", "The tool returned {temp}, but the answer did not use it."],
    "caps.stream.ttft": ["\u9996\u5B57\u5EF6\u8FDF", "Time to first token"],
    "caps.stream.tps": ["\u751F\u6210\u901F\u5EA6", "Speed"],
    "caps.stream.output": ["\u8F93\u51FA tokens", "Output tokens"],
    "caps.stream.total": ["\u603B\u7528\u65F6", "Total time"],
    "caps.stream.events": ["\u6D41\u4E8B\u4EF6\u6570", "Stream events"],
    "caps.stream.finish": ["\u7ED3\u675F\u539F\u56E0", "Finish reason"],
    "caps.stream.flag.not-streamed": ["\u4E0A\u6E38\u6CA1\u6709\u6309\u6D41\u5F0F\u8FD4\u56DE\uFF08\u6574\u6BB5 JSON\uFF09\u3002", "The upstream answered with one JSON body instead of a stream."],
    "caps.stream.flag.buffered": ["\u51E0\u767E\u5B57\u53EA\u5206\u6210\u4E00\u4E24\u6BB5\u5230\u8FBE\uFF0C\u7591\u4F3C\u4F2A\u6D41\u5F0F\uFF08\u6512\u6EE1\u518D\u53D1\uFF09\u3002", "Hundreds of characters arrived in one or two chunks: likely buffered, fake streaming."],
    "caps.stream.flag.no-usage": ["\u6D41\u91CC\u6CA1\u6709\u8FD4\u56DE\u7528\u91CF\u3002", "The stream carried no usage."],
    "caps.stream.flag.no-terminal": ["\u6D41\u6CA1\u6709\u6B63\u5E38\u7ED3\u675F\uFF08\u7F3A\u5C11\u7ED3\u675F\u4E8B\u4EF6\uFF09\u3002", "The stream never sent its closing event."],
    "caps.stream.flag.empty": ["\u6CA1\u6709\u6536\u5230\u4EFB\u4F55\u6587\u5B57\u3002", "No text arrived."],
    "caps.vision.expected": ["\u56FE\u4E2D\u6570\u5B57", "Number in the image"],
    "caps.vision.answer": ["\u6A21\u578B\u8BFB\u51FA", "Model read"],
    "caps.vision.rejected": ["\u4E0A\u6E38\u62D2\u7EDD\u4E86\u56FE\u7247\u8F93\u5165\uFF1A\u8FD9\u4E2A\u6A21\u578B\u6216\u4E2D\u8F6C\u4E0D\u652F\u6301\u56FE\u7247\u3002", "The upstream rejected the image: no image input on this model or relay."],
    "caps.maxout.requested": ["\u8BF7\u6C42\u7684\u4E0A\u9650", "Requested limit"],
    "caps.maxout.output": ["\u5B9E\u9645\u8F93\u51FA", "Actual output"],
    "caps.maxout.finish": ["\u7ED3\u675F\u539F\u56E0", "Finish reason"],
    "caps.maxout.last": ["\u6570\u5230", "Counted to"],
    "caps.maxout.capped": ["\u53EA\u8F93\u51FA\u4E86\u7EA6 {n} tokens \u5C31\u88AB\u622A\u65AD\uFF0C\u8F93\u51FA\u4E0A\u9650\u53EF\u80FD\u88AB\u4E2D\u8F6C\u538B\u4F4E\u4E86\u3002", "Cut off at about {n} tokens: the relay may cap the output lower."],
    "caps.maxout.early": ["\u6A21\u578B\u81EA\u5DF1\u505C\u4E0B\u4E86\uFF08\u91CD\u8BD5\u4E24\u6B21\u4E5F\u4E00\u6837\uFF09\uFF0C\u6CA1\u6709\u89E6\u53CA\u4E0A\u9650\uFF1A\u591A\u534A\u662F\u6A21\u578B\u4E0D\u613F\u4E00\u6B21\u8F93\u51FA\u8FD9\u4E48\u957F\uFF0C\u8FD9\u4E00\u9879\u4E0D\u80FD\u8BF4\u660E\u4E0A\u9650\u88AB\u538B\u4F4E\u3002\u53EF\u4EE5\u6362\u4E2A\u66F4\u5C0F\u7684\u4E0A\u9650\u518D\u6D4B\u3002", "The model stopped on its own (also on two retries) before the limit: it likely won't write that much in one reply, so this doesn't show a lower cap. Try a smaller limit."],
    "caps.maxout.rejected": ["\u4E0A\u6E38\u62D2\u7EDD\u4E86\u8FD9\u4E2A\u4E0A\u9650\uFF0C\u53EF\u4EE5\u6362\u4E00\u4E2A\u66F4\u5C0F\u7684\u503C\u518D\u8BD5\u3002", "The upstream refused this limit. Try a smaller one."],
    "caps.qa.expected": ["\u53C2\u8003\u7B54\u6848", "Reference"],
    "caps.qa.reply": ["\u5B8C\u6574\u56DE\u7B54", "Full reply"],
    "caps.draw.open": ["\u653E\u5927\u67E5\u770B", "View larger"],
    "caps.draw.saved": ["\u6587\u4EF6\uFF1A{file}", "File: {file}"],
    "caps.context.accepted": ["\u5B9E\u6D4B\u53EF\u63A5\u53D7", "Accepted"],
    "caps.context.rejected": ["\u5F00\u59CB\u88AB\u62D2", "Rejected from"],
    "caps.context.none": ["\u6CA1\u6709\u88AB\u62D2", "Never"],
    "caps.context.limit": ["\u6D4B\u8BD5\u4E0A\u9650", "Test limit"],
    "caps.context.used": ["\u672C\u6B21\u7528\u6389", "Tokens used"],
    "caps.context.testLimit": ["\u5230\u6D4B\u8BD5\u4E0A\u9650\u90FD\u6CA1\u6709\u88AB\u62D2\uFF0C\u5B9E\u9645\u5BB9\u91CF\u81F3\u5C11\u662F\u8FD9\u4E48\u591A\u3002", "Never rejected up to the test limit; the real capacity is at least this."],
    "caps.context.budget": ["\u9884\u7B97\u7528\u5B8C\uFF0C\u63D0\u524D\u505C\u4E0B\u4E86\u3002", "Stopped early: the budget ran out."],
    "caps.context.inconclusive": ["\u4E2D\u9014\u51FA\u9519\uFF08\u4E0D\u662F\u957F\u5EA6\u8D85\u9650\uFF09\uFF0C\u7ED3\u679C\u4E0D\u5B8C\u6574\u3002", "An error that isn't a length limit stopped the search."],
    "caps.context.truncated": ["\u53D1\u9001\u7EA6 {sent} tokens\uFF0C\u4E0A\u6E38\u53EA\u8BA1\u4E86 {got}\uFF1A\u8F93\u5165\u53EF\u80FD\u88AB\u4E2D\u8F6C\u622A\u65AD\u4E86\u3002", "Sent about {sent} tokens but the upstream counted {got}: the input may be truncated."],
    "caps.needle.depth": ["{n}% \u5904", "At {n}%"],
    "caps.needle.hit": ["\u627E\u5230", "Found"],
    "caps.needle.miss": ["\u6CA1\u627E\u5230", "Missed"],
    "caps.needle.error": ["\u51FA\u9519", "Error"],
    "caps.needle.context-limit": ["\u8D85\u51FA\u957F\u5EA6", "Too long"],
    "caps.needle.about": ["\u957F\u5EA6\u7EA6 {n} tokens\uFF0C\u4E09\u5904\u5404\u6D4B\u4E00\u6B21\u3002", "About {n} tokens, one try at each depth."],
    "caps.opt.maxTokens": ["\u6700\u5927\u8F93\u51FA\u4E0A\u9650", "Output limit"],
    "caps.opt.maxTokens.hint": ["\u8BBE\u6210\u6A21\u578B\u6807\u79F0\u7684\u6700\u5927\u8F93\u51FA\u3002", "Set it to the model's advertised maximum."],
    "caps.opt.contextLimit": ["\u4E0A\u4E0B\u6587\u6D4B\u8BD5\u4E0A\u9650", "Context test limit"],
    "caps.opt.contextLimit.hint": ["\u4ECE 4K \u5F00\u59CB\u7FFB\u500D\uFF0C\u5230\u8FD9\u91CC\u4E3A\u6B62\u3002", "Doubles from 4K up to this size."],
    "caps.opt.contextBudget": ["\u4E0A\u4E0B\u6587\u9884\u7B97", "Context budget"],
    "caps.opt.contextBudget.hint": ["\u8FD9\u4E00\u9879\u7D2F\u8BA1\u6700\u591A\u7528\u6389\u591A\u5C11\u8F93\u5165 token\u3002", "The most input tokens this test may use in total."],
    "caps.opt.needleLength": ["\u635E\u9488\u6587\u672C\u957F\u5EA6", "Haystack length"],
    "caps.opt.needleCustom": ["\u81EA\u5B9A\u4E49", "Custom"],
    "caps.opt.needleLength.hint": ["\u4E09\u6B21\u8BF7\u6C42\uFF0C\u6BCF\u6B21\u8FD9\u4E48\u957F\u3002\u81EA\u5B9A\u4E49\u6309 K tokens \u586B\uFF0C1 \u5230 2048\u3002", "Three requests of this length. Custom is in K tokens, 1 to 2048."],
    "caps.opt.questions": ["\u9898\u76EE", "Questions"],
    "caps.opt.questions.hint": ["\u5728\u201C\u9898\u5E93\u201D\u91CC\u53EF\u4EE5\u52A0\u81EA\u5DF1\u7684\u9898\u3002", "Add your own in the Library tab."],
    "caps.opt.prompts": ["\u7ED8\u56FE\u63D0\u793A\u8BCD", "Drawing prompts"],
    "caps.opt.prompts.hint": ["\u5728\u201C\u9898\u5E93\u201D\u91CC\u53EF\u4EE5\u52A0\u81EA\u5DF1\u7684\u63D0\u793A\u8BCD\u3002", "Add your own in the Library tab."],
    "caps.gallery.intro": ["\u540C\u4E00\u4E2A\u63D0\u793A\u8BCD\u4E0B\uFF0C\u4E0D\u540C\u6A21\u578B\u3001\u4E0D\u540C\u65F6\u95F4\u7684\u753B\u4F5C\u653E\u5728\u4E00\u8D77\u6BD4\u8F83\u3002\u70B9\u5F00\u53EF\u4EE5\u653E\u5927\u3002", "Drawings from different models and times, side by side. Click one to enlarge."],
    "caps.gallery.filter": ["\u6309\u63D0\u793A\u8BCD\u7B5B\u9009", "Filter by prompt"],
    "caps.gallery.all": ["\u5168\u90E8\u63D0\u793A\u8BCD", "All prompts"],
    "caps.gallery.missing": ["\u6587\u4EF6\u4E0D\u89C1\u4E86\uFF08\u53EF\u80FD\u5728\u63D2\u4EF6\u5916\u88AB\u79FB\u52A8\u6216\u5220\u9664\uFF09", "File missing (moved or deleted outside the plugin)"],
    "caps.gallery.noMatch": ["\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u753B\u4F5C\u3002", "No drawings match these filters."],
    "caps.gallery.delete.title": ["\u5220\u9664\u753B\u4F5C\uFF1F", "Delete drawings?"],
    "caps.gallery.delete.message": ["\u5220\u9664\u9009\u4E2D\u7684 {n} \u5E45\u753B\u4F5C\uFF0C\u7ED8\u56FE\u8F93\u51FA\u76EE\u5F55\u91CC\u7684\u6587\u4EF6\u4E5F\u4F1A\u5220\u6389\u3002\u5B9E\u6D4B\u8BB0\u5F55\u4F1A\u4FDD\u7559\uFF0C\u53EA\u662F\u770B\u4E0D\u5230\u8FD9\u5E45\u753B\u4E86\u3002", "Delete the {n} selected drawings, including their files in the drawing folder. The test records stay without the picture."],
    "caps.gallery.deleted": ["\u5DF2\u5220\u9664 {n} \u5E45\u753B\u4F5C", "Deleted {n} drawings"],
    "caps.gallery.selectAll": ["\u5168\u9009", "Select all"],
    "caps.gallery.selectNone": ["\u53D6\u6D88\u5168\u9009", "Clear selection"],
    "caps.gallery.select": ["\u9009\u4E2D\u8FD9\u5E45\u753B", "Select this drawing"],
    "caps.draw.deleted": ["\u8FD9\u5E45\u753B\u5DF2\u4ECE\u753B\u5ECA\u5220\u9664\u3002", "This drawing was deleted from the gallery."],
    "caps.gallery.empty": ["\u8FD8\u6CA1\u6709\u753B\u4F5C\u3002\u5728\u201C\u8FD0\u884C\u201D\u91CC\u52FE\u4E0A\u201C\u7ED8\u56FE\u201D\u8BD5\u8BD5\u3002", "No drawings yet. Tick Drawing in Run."],
    "caps.bank.prompts": ["\u7ED8\u56FE\u63D0\u793A\u8BCD", "Drawing prompts"],
    "caps.bank.questions": ["\u95EE\u7B54\u9898\u76EE", "Questions"],
    "caps.bank.addPrompt": ["\u6DFB\u52A0\u63D0\u793A\u8BCD", "Add prompt"],
    "caps.bank.editPrompt": ["\u7F16\u8F91\u63D0\u793A\u8BCD", "Edit prompt"],
    "caps.bank.promptName": ["\u540D\u79F0", "Name"],
    "caps.bank.promptName.placeholder": ["\u6BD4\u5982\uFF1A\u732B\u54AA\u5F39\u94A2\u7434", "e.g. A cat playing piano"],
    "caps.bank.promptText": ["\u63D0\u793A\u8BCD", "Prompt"],
    "caps.bank.promptText.placeholder": ["Generate an SVG of \u2026", "Generate an SVG of \u2026"],
    "caps.bank.promptText.hint": ["\u8BA9\u6A21\u578B\u8F93\u51FA SVG \u6216\u5B8C\u6574\u7684 HTML\uFF1B\u56DE\u7B54\u91CC\u7684\u4EE3\u7801\u4F1A\u88AB\u53D6\u51FA\u6765\u5355\u72EC\u4FDD\u5B58\u3002", "Ask for SVG or a full HTML page; the code is pulled out of the reply and saved."],
    "caps.bank.addQuestion": ["\u6DFB\u52A0\u9898\u76EE", "Add question"],
    "caps.bank.editQuestion": ["\u7F16\u8F91\u9898\u76EE", "Edit question"],
    "caps.bank.qTitle": ["\u6807\u9898", "Title"],
    "caps.bank.qTitle.placeholder": ["\u6BD4\u5982\uFF1A\u8FC7\u6CB3\u95EE\u9898", "e.g. River crossing"],
    "caps.bank.qPrompt": ["\u9898\u76EE\u5185\u5BB9", "Question"],
    "caps.bank.qPrompt.placeholder": ["\u5B8C\u6574\u7684\u9898\u76EE\uFF0C\u53EF\u4EE5\u7528 Markdown \u8868\u683C\u3002", "The full question. Markdown tables are fine."],
    "caps.bank.qPrompt.hint": ["\u53D1\u9001\u65F6\u4F1A\u5728\u672B\u5C3E\u8981\u6C42\u6A21\u578B\u5355\u72EC\u4E00\u884C\u5199\u51FA\u201C\u7B54\u6848\uFF1A\u2026\u201D\u3002", "A line asking for a final \u201CAnswer: \u2026\u201D line is added when sending."],
    "caps.bank.qAnswer": ["\u53C2\u8003\u7B54\u6848", "Reference answer"],
    "caps.bank.qMatch": ["\u5224\u5B9A\u65B9\u5F0F", "Grading"],
    "caps.bank.qMatch.hint": ["\u6570\u5B57\uFF1A\u6BD4\u8F83\u6570\u503C\uFF1B\u6B63\u5219\uFF1A\u6309\u6B63\u5219\u5339\u914D\uFF1B\u4EBA\u5DE5\uFF1A\u53EA\u8BB0\u5F55\u56DE\u7B54\u3002", "Number compares values; regex matches a pattern; manual just records the answer."],
    "caps.bank.required": ["\u8BF7\u628A\u6807\u9898\u3001\u5185\u5BB9\u548C\u53C2\u8003\u7B54\u6848\u586B\u5B8C\u6574\u3002", "Fill in the title, the text and the reference answer."],
    "caps.bank.delete.title": ["\u5220\u9664\u8FD9\u4E00\u9879\uFF1F", "Delete this item?"],
    "caps.bank.delete.message": ["\u201C{name}\u201D\u4F1A\u4ECE\u9898\u5E93\u91CC\u5220\u6389\uFF0C\u5DF2\u6709\u7684\u5B9E\u6D4B\u8BB0\u5F55\u4E0D\u53D7\u5F71\u54CD\u3002", "\u201C{name}\u201D will be removed from the bank. Past test records stay."],
    "caps.bank.delete.builtin": ["\u201C{name}\u201D\u662F\u5185\u7F6E\u7684\uFF0C\u5220\u6389\u540E\u4E0D\u4F1A\u81EA\u52A8\u6062\u590D\uFF0C\u9700\u8981\u7684\u8BDD\u53EA\u80FD\u81EA\u5DF1\u518D\u52A0\u56DE\u6765\u3002\u5DF2\u6709\u7684\u5B9E\u6D4B\u8BB0\u5F55\u4E0D\u53D7\u5F71\u54CD\u3002", "\u201C{name}\u201D is built in and won't come back by itself; you'd have to add it again. Past test records stay."],
    "caps.bank.empty": ["\u8FD9\u91CC\u8FD8\u662F\u7A7A\u7684\u3002", "Nothing here yet."],
    "caps.bank.orderHint": ["\u62D6\u52A8\u5DE6\u4FA7\u624B\u67C4\u8C03\u6574\u987A\u5E8F\uFF0C\u8FD0\u884C\u9875\u548C\u5B9A\u65F6\u91CC\u7684\u52FE\u9009\u5217\u8868\u6309\u8FD9\u4E2A\u987A\u5E8F\u6392\u3002", "Drag the handle on the left to reorder. Run and schedules list them in this order."],
    "caps.bank.answerIs": ["\u53C2\u8003\u7B54\u6848 {answer}\uFF08{match}\uFF09", "Answer {answer} ({match})"],
    "caps.match.number": ["\u6570\u5B57", "Number"],
    "caps.match.exact": ["\u5B8C\u5168\u4E00\u81F4", "Exact"],
    "caps.match.contains": ["\u5305\u542B", "Contains"],
    "caps.match.regex": ["\u6B63\u5219", "Regex"],
    "caps.match.manual": ["\u4EBA\u5DE5\u5224\u5B9A", "Manual"],
    "runtime.artDir": ["\u7ED8\u56FE\u8F93\u51FA\u76EE\u5F55", "Drawing folder"],
    "runtime.artDir.hint": ["\u5B9E\u6D4B\u7684\u753B\u4F5C\u53EA\u5B58\u5728\u8FD9\u91CC\uFF08\u6309\u65E5\u671F\u5206\u6587\u4EF6\u5939\uFF09\uFF0C\u753B\u5ECA\u4E5F\u4ECE\u8FD9\u91CC\u8BFB\u3002\u7559\u7A7A\u5219\u7528\u7535\u8111\u7684\u201C\u4E0B\u8F7D\u201D\u6587\u4EF6\u5939\u3002\u6539\u4E86\u76EE\u5F55\uFF0C\u5DF2\u6709\u7684\u753B\u4F1A\u4E00\u8D77\u642C\u8FC7\u53BB\u3002", "Drawings are kept only here, one folder per day, and the gallery reads them from here. Leave empty to use your Downloads folder. Changing it moves existing drawings along."],
    "runtime.artDir.invalid": ["\u8FD9\u4E2A\u76EE\u5F55\u4E0D\u80FD\u7528\uFF1A\u8BF7\u586B\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u5E76\u786E\u8BA4\u6709\u5199\u5165\u6743\u9650\u3002", "This folder can't be used. Enter an absolute path you can write to."],
    "sched.kind": ["\u79CD\u7C7B", "Type"],
    "sched.kind.detect": ["\u6307\u7EB9\u68C0\u6D4B", "Fingerprint"],
    "sched.kind.caps": ["\u80FD\u529B\u5B9E\u6D4B", "Capability tests"],
    "sched.caps.hint": ["\u4E0A\u4E0B\u6587\u5BB9\u91CF\u548C\u5927\u6D77\u635E\u9488\u592A\u8017 token\uFF0C\u53EA\u80FD\u5728\u201C\u5B9E\u6D4B\u201D\u9875\u624B\u52A8\u8FD0\u884C\u3002", "Context capacity and needle-in-a-haystack use too many tokens; run them by hand on the Capabilities page."],
    "sched.caps.cost": ["\u6BCF\u6B21 {targets} \u4E2A\u76EE\u6807 \xD7 {tests} \u9879\uFF1B\u6BCF\u5929\u6700\u591A\u7EA6 {perDay} \u6B21\u5B9E\u6D4B\u3002", "{targets} target(s) \xD7 {tests} test(s) per run; up to about {perDay} runs a day."],
    "sched.caps.started": ["\u5DF2\u6392\u961F {n} \u4E2A\u5B9E\u6D4B\uFF0C\u5728\u201C\u5B9E\u6D4B\u201D\u9875\u67E5\u770B\u3002", "Queued {n} capability run(s). See the Capabilities page."],
    "caps.needTest": ["\u81F3\u5C11\u52FE\u9009\u4E00\u9879\u3002", "Pick at least one test."],
    "notify.source.caps": ["\u5B9E\u6D4B\u672A\u901A\u8FC7", "Capability test failed"],
    "caps.builtin.candy": ["\u7CD6\u679C\u9898", "Candy puzzle"],
    "caps.builtin.cards": ["9 \u5F20\u724C\u9898", "Nine-card puzzle"],
    "caps.builtin.pelican": ["\u9E48\u9E55\u9A91\u81EA\u884C\u8F66", "Pelican on a bicycle"],
    "runtime.store": ["\u5B58\u50A8", "Storage"],
    "runtime.keepRuns": ["\u4FDD\u7559\u8BB0\u5F55\u6570", "Runs to keep"],
    "runtime.keepRuns.hint": ["\u8D85\u51FA\u540E\u81EA\u52A8\u5220\u6389\u6700\u65E9\u7684\u8BB0\u5F55\u3002", "The oldest runs are deleted beyond this number."],
    "runtime.exportDir": ["\u8BB0\u5F55\u5BFC\u51FA\u76EE\u5F55", "Export folder"],
    "runtime.exportDir.hint": ["\u201C\u5BFC\u51FA JSON\u201D\u91CC\u70B9\u4E0B\u8F7D\u65F6\u4FDD\u5B58\u5230\u8FD9\u91CC\u3002\u7559\u7A7A\u5219\u4FDD\u5B58\u5230\u7535\u8111\u7684\u201C\u4E0B\u8F7D\u201D\u6587\u4EF6\u5939\u3002", "Where Download in Export JSON saves files. Leave empty to use your Downloads folder."],
    "runtime.exportDir.invalid": ["\u8FD9\u4E2A\u76EE\u5F55\u4E0D\u80FD\u7528\uFF1A\u8BF7\u586B\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u5E76\u786E\u8BA4\u6709\u5199\u5165\u6743\u9650\u3002", "This folder can't be used. Enter an absolute path you can write to."],
    "runtime.stored": ["\u73B0\u5728\u5B58\u6709 {n} \u6761\u8BB0\u5F55", "{n} run(s) stored now"]
  };
  function t(key, vars) {
    const entry = S[key];
    if (!entry) return key;
    let text = entry[lang === "en" ? 1 : 0];
    if (vars) text = text.replace(/\{(\w+)\}/g, (all, name) => name in vars ? String(vars[name]) : all);
    return text;
  }
  var hasKey = (key) => key in S;
  var BUILTIN_PRESET_KEYS = { "\u6807\u51C6\u5FEB\u6D4B": "preset.builtin.quick", "\u4E25\u683C\u590D\u6838": "preset.builtin.strict", "\u7F16\u7A0B\u5BA2\u6237\u7AEF": "preset.builtin.coding" };
  function presetName(name) {
    const key = BUILTIN_PRESET_KEYS[name];
    return key ? t(key) : name;
  }

  // ui/api.js
  function readKey() {
    const metas = document.querySelectorAll('meta[name="fplab-key"]');
    let key = "";
    for (const meta of metas) {
      const value = meta.getAttribute("content") || "";
      if (value) key = value;
    }
    return key;
  }
  var KEY = readKey();
  var BASE = new URL("api/", document.baseURI);
  var ApiError = class extends Error {
    constructor(message, status) {
      super(message);
      this.name = "ApiError";
      this.status = status;
    }
  };
  function urlOf(path, query) {
    const url = new URL(path, BASE);
    if (query) {
      for (const [key, value] of Object.entries(query)) {
        if (value === void 0 || value === null || value === "") continue;
        url.searchParams.set(key, String(value));
      }
    }
    return url;
  }
  var seq = 0;
  function transport(method, path, { body, query } = {}) {
    return new Promise((resolve, reject) => {
      const id = `fplab${++seq}_${Date.now()}`;
      const timer = setTimeout(() => {
        cleanup();
        reject(new ApiError("network", 0));
      }, 12e4);
      const cleanup = () => {
        clearTimeout(timer);
        delete window[id];
        window.removeEventListener("message", onMsg);
      };
      const done = (status, data2) => {
        cleanup();
        if (status >= 200 && status < 300) resolve(data2);
        else reject(new ApiError(data2 && data2.error || `HTTP ${status}`, status));
      };
      const onMsg = (event) => {
        if (event.data && event.data.cb === id && event.data.fplab) done(event.data.fplab.status, event.data.fplab.data);
      };
      if (method === "GET") {
        window[id] = ({ status, data: data2 }) => done(status, data2);
        const url = urlOf(path, { ...query, __cb: id, __key: KEY });
        const script = document.createElement("script");
        script.src = url.toString();
        script.onerror = () => {
          cleanup();
          reject(new ApiError("network", 0));
        };
        script.onload = () => script.remove();
        document.head.appendChild(script);
      } else {
        window.addEventListener("message", onMsg);
        const frame3 = document.createElement("iframe");
        frame3.name = id;
        frame3.style.display = "none";
        document.body.appendChild(frame3);
        const form = document.createElement("form");
        form.method = "POST";
        form.target = id;
        form.action = urlOf(path, query).toString();
        const field2 = (name, value) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = name;
          input.value = value;
          form.appendChild(input);
        };
        field2("__cb", id);
        field2("__key", KEY);
        field2("__method", method);
        field2("__json", JSON.stringify(body ?? {}));
        document.body.appendChild(form);
        form.submit();
        setTimeout(() => {
          form.remove();
          frame3.remove();
        }, 5e3);
      }
    });
  }
  async function request(method, path, { body, query } = {}) {
    return transport(method, path, { body, query });
  }
  var get = (path, query, signal) => request("GET", path, { query, signal });
  var post = (path, body = {}) => request("POST", path, { body });
  var patch = (path, body) => request("PATCH", path, { body });
  var del = (path) => request("DELETE", path);
  var enc = encodeURIComponent;
  var api = {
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
    exportRuns: (ids) => get("export", { ids: ids.join(",") })
  };
  function listOf(data2, name) {
    if (Array.isArray(data2)) return data2;
    if (data2 && Array.isArray(data2[name])) return data2[name];
    return null;
  }
  function connectEvents(onEvent, onStatus) {
    onStatus?.("open", { first: true });
    return () => onStatus?.("closed");
  }

  // ui/store.js
  var state = {
    ready: false,
    version: "",
    settings: {
      theme: "auto",
      lang: "auto",
      autoSyncProviders: true,
      bankAutoUpdate: true,
      sdkAutoUpdate: true,
      bankCheckHours: 6,
      keepRuns: 2e3,
      defaultPresetId: "",
      concurrency: 2
    },
    providers: [],
    // 服务端已经排好序：界面任何地方都按这个顺序画，不再自己排
    providerOrder: void 0,
    // undefined = 服务不支持自定义顺序；null = 跟随 magpie；数组 = 自定义顺序
    hiddenProviders: [],
    // 在 magpie 里停用、已经不再列出的供应商：[{ id, name }]，只用来给旧引用配个名字
    groups: [],
    // magpie 的路由组（成员 = 供应商/模型#密钥）；空 = 不出任何路由组界面
    presets: [],
    overrides: [],
    schedules: [],
    clients: [],
    bank: null,
    langs: [],
    magpie: { gateway: "", reachable: false },
    sdk: { current: "", source: null },
    standalone: false,
    exportDefaultDir: "",
    // 服务端给的默认导出目录（电脑的“下载”文件夹）
    engineError: "",
    bankBusy: false,
    // 正在检查 / 更新参考库（流动小条换成扫光）
    runs: /* @__PURE__ */ new Map(),
    // id → Run（进行中的、和这次会话里打开过的）
    conn: "connecting",
    // connecting | open | retry
    params: { theme: "", lang: "", embedded: false, provider: "" }
  };
  var listeners = /* @__PURE__ */ new Map();
  function on(topic, fn) {
    let set = listeners.get(topic);
    if (!set) listeners.set(topic, set = /* @__PURE__ */ new Set());
    set.add(fn);
    return () => set.delete(fn);
  }
  function emit(topic, payload) {
    const set = listeners.get(topic);
    if (!set) return;
    for (const fn of [...set]) {
      try {
        fn(payload);
      } catch (error) {
        console.error(`[fplab] listener ${topic}`, error);
      }
    }
  }
  var runSeenAt = /* @__PURE__ */ new Map();
  function setRun(run) {
    if (!run || !run.id) return;
    state.runs.set(run.id, run);
    runSeenAt.set(run.id, Date.now());
    if (state.runs.size > 120) {
      for (const [id, item] of state.runs) {
        if (state.runs.size <= 80) break;
        if (item.status !== "running" && item.status !== "queued") {
          state.runs.delete(id);
          runSeenAt.delete(id);
        }
      }
    }
    emit("run", run);
  }
  var isActive = (run) => Boolean(run && (run.status === "running" || run.status === "queued"));
  function upsert(list, item) {
    const at = list.findIndex((entry) => entry.id === item.id);
    if (at >= 0) list[at] = item;
    else list.push(item);
    return list;
  }
  var providerById = (id) => state.providers.find((provider) => provider.id === id) || null;
  var presetById = (id) => state.presets.find((preset) => preset.id === id) || null;
  var memory = /* @__PURE__ */ new Map();
  var local = {
    get(key) {
      try {
        const value = window.localStorage.getItem(`fplab:${key}`);
        if (value !== null) return value;
      } catch {
      }
      return memory.has(key) ? memory.get(key) : null;
    },
    set(key, value) {
      memory.set(key, String(value));
      try {
        window.localStorage.setItem(`fplab:${key}`, String(value));
      } catch {
      }
    }
  };

  // ui/linefield.js
  var WEIGHTS = [1, 2, 3, 4];
  var ALPHAS = [0.3, 0.58, 0.86, 1];
  var TIMELINE_WEIGHTS = [2, 2.5, 3, 4];
  var TIMELINE_ALPHAS = [0.62, 0.72, 0.86, 1];
  var VALUE_MAX = 355;
  var MONO = '10px ui-monospace, "JetBrains Mono", "Cascadia Code", Consolas, monospace';
  var fields = /* @__PURE__ */ new Set();
  var reducedQuery = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduced = () => Boolean(reducedQuery?.matches);
  var LATTICE = 128;
  var lattice = (() => {
    const out = new Float32Array(LATTICE * LATTICE);
    let s = 7319;
    for (let i = 0; i < out.length; i++) {
      s ^= s << 13;
      s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5;
      s >>>= 0;
      out[i] = s / 4294967295 * 2 - 1;
    }
    return out;
  })();
  var smooth = (v) => v * v * (3 - 2 * v);
  function noise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const fx = smooth(x - xi), fy = smooth(y - yi);
    const at = (a, b) => lattice[(b % LATTICE + LATTICE) % LATTICE * LATTICE + (a % LATTICE + LATTICE) % LATTICE];
    const top = at(xi, yi) * (1 - fx) + at(xi + 1, yi) * fx;
    const bottom = at(xi, yi + 1) * (1 - fx) + at(xi + 1, yi + 1) * fx;
    return top * (1 - fy) + bottom * fy;
  }
  var ro = typeof ResizeObserver === "function" ? new ResizeObserver((entries) => {
    for (const entry of entries) entry.target.__lf?.resize();
  }) : null;
  var io = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const field2 = entry.target.__lf;
      if (!field2) continue;
      field2.visible = entry.isIntersecting;
      if (field2.visible) field2.draw();
    }
    kick();
  }) : null;
  var raf = 0;
  function frame(ts) {
    raf = 0;
    if (document.hidden || reduced()) return;
    let any = false;
    for (const field2 of fields) {
      if (!field2.animated || !field2.visible) continue;
      if (!field2.canvas.isConnected) continue;
      any = true;
      if (ts - field2.lastTs >= field2.interval) {
        field2.lastTs = ts;
        field2.draw(ts);
      }
    }
    if (any) raf = requestAnimationFrame(frame);
  }
  function kick() {
    if (!raf && !document.hidden && !reduced()) raf = requestAnimationFrame(frame);
  }
  document.addEventListener("visibilitychange", kick);
  reducedQuery?.addEventListener?.("change", () => {
    for (const field2 of fields) field2.draw();
    kick();
  });
  function refreshLineFields() {
    for (const field2 of [...fields]) {
      if (!field2.canvas.isConnected) {
        field2.destroy();
        continue;
      }
      field2.inks = null;
      field2.draw();
    }
  }
  function sweepLineFields() {
    for (const field2 of [...fields]) if (!field2.canvas.isConnected) field2.destroy();
  }
  function levelOf(ratio) {
    if (ratio <= 0) return -1;
    if (ratio < 0.25) return 0;
    if (ratio < 0.5) return 1;
    if (ratio < 0.8) return 2;
    return 3;
  }
  function binCounts(numbers, bins) {
    const out = new Array(bins).fill(0);
    const size = VALUE_MAX / bins;
    for (const n of numbers || []) {
      if (!(n >= 1 && n <= VALUE_MAX)) continue;
      out[Math.min(bins - 1, Math.floor((n - 1) / size))] += 1;
    }
    return out;
  }
  var LineField = class {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.o = { mode: "dist", ...options };
      this.visible = true;
      this.inks = null;
      this.w = 0;
      this.h = 0;
      this.dpr = 0;
      this.hoverCol = -1;
      this.lastTs = 0;
      canvas.__lf = this;
      canvas.classList.add("lf");
      if (!canvas.hasAttribute("role")) canvas.setAttribute("aria-hidden", "true");
      fields.add(this);
      ro?.observe(canvas);
      io?.observe(canvas);
      if (this.o.onHover || this.o.onPick) this.bindPointer();
      this.resize();
      if (this.animated) kick();
    }
    get animated() {
      return this.o.mode === "idle";
    }
    // 等待态漂移很慢，12fps 足够，也省电。
    get interval() {
      return 80;
    }
    set(patch2) {
      const before = this.animated;
      Object.assign(this.o, patch2);
      this.draw();
      if (this.animated && !before) kick();
    }
    bindPointer() {
      const at = (event) => {
        const rect = this.canvas.getBoundingClientRect();
        const geo = this.geo;
        if (!geo || !rect.width) return -1;
        const x = event.clientX - rect.left;
        const col = Math.round((x - geo.x0) / geo.pitch);
        return col >= 0 && col < geo.n ? col : -1;
      };
      this.canvas.addEventListener("pointermove", (event) => {
        const col = at(event);
        if (col === this.hoverCol) return;
        this.hoverCol = col;
        this.o.onHover?.(col);
        this.draw();
      });
      this.canvas.addEventListener("pointerleave", () => {
        this.hoverCol = -1;
        this.o.onHover?.(-1);
        this.draw();
      });
      if (this.o.onPick) {
        this.canvas.style.cursor = "pointer";
        this.canvas.addEventListener("click", (event) => {
          const col = at(event);
          if (col >= 0) this.o.onPick(col);
        });
      }
    }
    resize() {
      const canvas = this.canvas;
      const w = canvas.clientWidth;
      const h2 = canvas.clientHeight;
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      if (!w || !h2) return;
      if (w === this.w && h2 === this.h && dpr === this.dpr) return;
      this.w = w;
      this.h = h2;
      this.dpr = dpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h2 * dpr);
      this.draw();
    }
    ink(name) {
      if (!this.inks) this.inks = /* @__PURE__ */ new Map();
      let value = this.inks.get(name);
      if (!value) {
        value = getComputedStyle(this.canvas).getPropertyValue(name).trim() || "#888";
        this.inks.set(name, value);
      }
      return value;
    }
    // 一根竖线：x 为列中心，从 y1 到 y0（y0 在下），按档位取线宽和不透明度，分节画。
    column(ctx2, x, y0, y1, level, color, scale = 1, seg = 5, gap = 1, weights = WEIGHTS, alphas = ALPHAS) {
      const width = Math.max(1 / this.dpr, weights[level] * scale);
      const left = Math.round((x - width / 2) * this.dpr) / this.dpr;
      ctx2.globalAlpha = alphas[level];
      ctx2.fillStyle = color;
      if (!seg) {
        ctx2.fillRect(left, y1, width, y0 - y1);
        return;
      }
      for (let y = y0; y - 0.5 > y1; y -= seg + gap) {
        const top = Math.max(y1, y - seg);
        ctx2.fillRect(left, top, width, y - top);
      }
    }
    draw(ts) {
      if (!this.canvas.isConnected) return;
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      if (dpr !== this.dpr || this.canvas.clientWidth !== this.w || this.canvas.clientHeight !== this.h) {
        this.w = 0;
        this.resize();
        if (!this.w) return;
      }
      if (!this.w || !this.h) return;
      const ctx2 = this.canvas.getContext("2d");
      if (!ctx2) return;
      ctx2.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx2.clearRect(0, 0, this.w, this.h);
      ctx2.globalAlpha = 1;
      const mode = this.o.mode;
      if (mode === "idle") this.drawIdle(ctx2, ts);
      else if (mode === "compare") this.drawCompare(ctx2);
      else if (mode === "strip") this.drawStrip(ctx2);
      else if (mode === "timeline") this.drawTimeline(ctx2);
      else if (mode === "hours") this.drawHours(ctx2);
      else this.drawDist(ctx2);
      ctx2.globalAlpha = 1;
    }
    layout(n, pad4 = 8) {
      const inner = this.w - pad4 * 2;
      const pitch = inner / n;
      const geo = { n, pitch, x0: pad4 + pitch / 2, scale: Math.min(1, Math.max(0.5, pitch / 5.5)) };
      this.geo = geo;
      return geo;
    }
    drawDist(ctx2) {
      const { w, h: h2 } = this;
      const numbers = this.o.numbers || [];
      const bins = this.o.bins || (w >= 300 ? 71 : w >= 150 ? 36 : 24);
      const counts = binCounts(numbers, bins);
      const geo = this.layout(bins, this.o.pad ?? 8);
      const inkName = this.o.ink || "--line-ink";
      const ink = this.ink(inkName);
      const grid = this.ink("--grid");
      const top = this.o.live || this.hoverCol >= 0 ? 16 : 6;
      const base = h2 - 4;
      const seg = h2 < 48 ? 4 : 5;
      const span = base - top;
      const max = Math.max(4, ...counts);
      ctx2.globalAlpha = 1;
      ctx2.fillStyle = grid;
      for (let i = 0; i < bins; i++) {
        const x = Math.round((geo.x0 + i * geo.pitch - 0.5) * this.dpr) / this.dpr;
        ctx2.fillRect(x, base - 2, 1, 2);
      }
      for (let i = 0; i < bins; i++) {
        if (!counts[i]) continue;
        const ratio = counts[i] / max;
        const height = Math.max(seg, Math.round(ratio * span / (seg + 1)) * (seg + 1));
        this.column(ctx2, geo.x0 + i * geo.pitch, base - 3, Math.max(top, base - 3 - height), levelOf(ratio), ink, geo.scale, seg, 1);
      }
      let mark = -1;
      let text = "";
      if (this.hoverCol >= 0) {
        mark = this.hoverCol;
      } else if (this.o.live && numbers.length) {
        const last = numbers[numbers.length - 1];
        mark = Math.min(bins - 1, Math.floor((last - 1) / (VALUE_MAX / bins)));
        text = String(last);
      }
      if (mark >= 0) this.bracket(ctx2, geo.x0 + mark * geo.pitch, top - 3, base + 1, Math.max(7, geo.pitch + 3), text);
    }
    // 检测蓝角标 + 等宽坐标：唯一的叠加装饰。
    bracket(ctx2, x, y1, y2, width, text) {
      const blue = this.ink("--detect");
      const half = width / 2;
      const left = Math.round(x - half) + 0.5;
      const right = Math.round(x + half) + 0.5;
      const tick = 3;
      ctx2.globalAlpha = 1;
      ctx2.strokeStyle = blue;
      ctx2.lineWidth = 1;
      ctx2.beginPath();
      for (const [cx, dx] of [[left, tick], [right, -tick]]) {
        ctx2.moveTo(cx + dx, y1 + 0.5);
        ctx2.lineTo(cx, y1 + 0.5);
        ctx2.lineTo(cx, y1 + 0.5 + tick);
        ctx2.moveTo(cx + dx, y2 - 0.5);
        ctx2.lineTo(cx, y2 - 0.5);
        ctx2.lineTo(cx, y2 - 0.5 - tick);
      }
      ctx2.stroke();
      if (text) {
        ctx2.font = MONO;
        ctx2.fillStyle = blue;
        ctx2.textBaseline = "alphabetic";
        const tw = ctx2.measureText(text).width;
        const tx = Math.min(this.w - tw - 4, Math.max(4, x - tw / 2));
        ctx2.fillText(text, tx, y1 - 3);
      }
    }
    drawIdle(ctx2, ts) {
      const { w, h: h2 } = this;
      const pitch = 7;
      const cols = Math.max(4, Math.floor((w - 8) / pitch));
      const x0 = (w - (cols - 1) * pitch) / 2;
      const seg = 9;
      const rows = Math.ceil(h2 / (seg + 2));
      const time = reduced() || !ts ? 0 : ts / 1e3;
      const seed = this.o.seed || 3;
      const ink = this.ink(this.o.ink || "--line-ink");
      const dim = this.o.dim ?? 0.5;
      const buckets = [[], [], [], []];
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const v = noise(c * 0.15 + seed * 7.3, r * 0.16 - time * 0.17) * 0.5 + 0.5;
          const level = v < 0.44 ? 0 : v < 0.58 ? 1 : v < 0.72 ? 2 : 3;
          buckets[level].push(c, r);
        }
      }
      ctx2.fillStyle = ink;
      for (let level = 0; level < 4; level++) {
        const list = buckets[level];
        const width = WEIGHTS[level];
        ctx2.globalAlpha = ALPHAS[level] * dim;
        for (let i = 0; i < list.length; i += 2) {
          const x = Math.round(x0 + list[i] * pitch - width / 2);
          ctx2.fillRect(x, list[i + 1] * (seg + 2) + 1, width, seg);
        }
      }
    }
    drawCompare(ctx2) {
      const { w, h: h2 } = this;
      const bins = w >= 320 ? 71 : 36;
      const a = binCounts(this.o.a || [], bins);
      const b = binCounts(this.o.b || [], bins);
      const sumA = a.reduce((x, y) => x + y, 0) || 1;
      const sumB = b.reduce((x, y) => x + y, 0) || 1;
      const fa = a.map((v) => v / sumA);
      const fb = b.map((v) => v / sumB);
      const max = Math.max(1e-4, ...fa, ...fb);
      const geo = this.layout(bins, 10);
      const mid = Math.round(h2 / 2);
      const span = mid - 16;
      const seg = 5;
      const inkA = this.ink("--line-ink");
      const inkB = this.ink("--line-ink-2");
      const grid = this.ink("--grid");
      ctx2.fillStyle = grid;
      for (let i = 0; i < bins; i++) {
        const x = Math.round((geo.x0 + i * geo.pitch - 0.5) * this.dpr) / this.dpr;
        ctx2.fillRect(x, mid - 1, 1, 2);
      }
      for (let i = 0; i < bins; i++) {
        const x = geo.x0 + i * geo.pitch;
        if (fa[i] > 0) {
          const ratio = fa[i] / max;
          const height = Math.max(seg, Math.round(ratio * span / (seg + 1)) * (seg + 1));
          this.column(ctx2, x, mid - 3, mid - 3 - height, levelOf(ratio), inkA, geo.scale, seg, 1);
        }
        if (fb[i] > 0) {
          const ratio = fb[i] / max;
          const height = Math.max(seg, Math.round(ratio * span / (seg + 1)) * (seg + 1));
          const width = Math.max(1 / this.dpr, WEIGHTS[levelOf(ratio)] * geo.scale);
          const left = Math.round((x - width / 2) * this.dpr) / this.dpr;
          ctx2.globalAlpha = ALPHAS[levelOf(ratio)];
          ctx2.fillStyle = inkB;
          for (let y = mid + 3; y + 0.5 < mid + 3 + height; y += seg + 1) ctx2.fillRect(left, y, width, Math.min(seg, mid + 3 + height - y));
        }
      }
      if (this.hoverCol >= 0) this.bracket(ctx2, geo.x0 + this.hoverCol * geo.pitch, 6, h2 - 6, Math.max(7, geo.pitch + 3), "");
    }
    // columns: [{ level: 0–4 (0 = 空位), tall?: 0–1, ink?: '--css-var' }]
    drawStrip(ctx2) {
      const { w, h: h2 } = this;
      const columns = this.o.columns || [];
      const n = Math.max(1, this.o.slots || columns.length);
      const geo = this.layout(n, this.o.pad ?? 4);
      const defaultInk = this.o.ink || "--line-ink";
      const grid = this.ink("--grid");
      const base = h2 - 2;
      const top = 2;
      const offset = n - columns.length;
      for (let i = 0; i < n; i++) {
        const col = columns[i - offset];
        const x = geo.x0 + i * geo.pitch;
        if (!col || !col.level) {
          ctx2.globalAlpha = 1;
          ctx2.fillStyle = grid;
          ctx2.fillRect(Math.round(x - 0.5), base - Math.max(3, (base - top) * 0.22), 1, Math.max(3, (base - top) * 0.22));
          continue;
        }
        const tall = col.tall ?? 1;
        this.column(ctx2, x, base, base - Math.max(4, (base - top) * tall), col.level - 1, this.ink(col.ink || defaultInk), Math.min(1, geo.pitch / 6), this.o.seg ?? 6, 1);
      }
    }
    // points: [{ p: 0–1 | null, ink: '--css-var', level: 1–4 }]，最新的在最右。
    drawTimeline(ctx2) {
      const { w, h: h2 } = this;
      const points = this.o.points || [];
      const pad4 = 10;
      const maxCols = Math.floor((w - pad4 * 2) / 5);
      const shown = points.slice(-maxCols);
      this.shownOffset = points.length - shown.length;
      const n = Math.max(shown.length, Math.min(maxCols, 24));
      const pitch = Math.min(12, (w - pad4 * 2) / n);
      const x0 = w - pad4 - pitch / 2 - (n - 1) * pitch;
      this.geo = { n, pitch, x0, shift: n - shown.length };
      const base = h2 - 6;
      const top = 14;
      const span = base - top;
      const grid = this.ink("--grid");
      ctx2.fillStyle = grid;
      for (let i = 0; i < n; i++) ctx2.fillRect(Math.round(x0 + i * pitch - 0.5), base, 1, 2);
      const ty = Math.round(base - span * 0.75) + 0.5;
      ctx2.fillRect(0, ty, 6, 1);
      ctx2.fillRect(w - 6, ty, 6, 1);
      const scale = Math.min(1, pitch / 6);
      shown.forEach((point, index) => {
        const x = x0 + (index + n - shown.length) * pitch;
        const p = typeof point.p === "number" ? Math.max(0, Math.min(1, point.p)) : null;
        const height = p === null ? 6 : Math.max(6, Math.round(p * span / 6) * 6);
        const level = Math.min(3, Math.max(0, (point.level || 1) - 1));
        this.column(ctx2, x, base - 2, base - 2 - height, level, this.ink(point.ink || "--line-ink"), scale, 5, 1, TIMELINE_WEIGHTS, TIMELINE_ALPHAS);
      });
      if (this.hoverCol >= 0) this.bracket(ctx2, x0 + this.hoverCol * pitch, top - 6, base + 3, Math.max(7, pitch + 1), "");
    }
    // hours: 24 个 { total, bad }
    drawHours(ctx2) {
      const { h: h2 } = this;
      const hours = this.o.hours || [];
      const geo = this.layout(24, 8);
      const base = h2 - 6;
      const top = 14;
      const span = base - top;
      const max = Math.max(1, ...hours.map((x) => x?.total || 0));
      const grid = this.ink("--grid");
      const ink = this.ink("--line-ink");
      const bad = this.ink("--verdict-mismatch");
      for (let i = 0; i < 24; i++) {
        const x = geo.x0 + i * geo.pitch;
        const item = hours[i] || { total: 0, bad: 0 };
        ctx2.globalAlpha = 1;
        ctx2.fillStyle = grid;
        ctx2.fillRect(Math.round(x - 0.5), base, 1, 2);
        if (!item.total) continue;
        const share = item.bad / item.total;
        const level = share <= 0 ? 0 : share <= 0.25 ? 1 : share <= 0.5 ? 2 : 3;
        const height = Math.max(6, Math.round(item.total / max * span / 6) * 6);
        this.column(ctx2, x, base - 2, base - 2 - height, level, share > 0 ? bad : ink, Math.min(1, geo.pitch / 6), 5, 1);
      }
      if (this.hoverCol >= 0) this.bracket(ctx2, geo.x0 + this.hoverCol * geo.pitch, top - 6, base + 3, Math.max(7, geo.pitch - 2), "");
    }
    destroy() {
      fields.delete(this);
      ro?.unobserve(this.canvas);
      io?.unobserve(this.canvas);
      delete this.canvas.__lf;
    }
  };
  function lineField(options = {}, attrs = {}) {
    const canvas = document.createElement("canvas");
    for (const [key, value] of Object.entries(attrs)) canvas.setAttribute(key, value);
    const field2 = new LineField(canvas, options);
    canvas.field = field2;
    return canvas;
  }
  function ticks(probability, { count = 24, height = 12, pitch = 5 } = {}) {
    const p = typeof probability === "number" && Number.isFinite(probability) ? Math.max(0, Math.min(1, probability)) : 0;
    const filled = Math.round(p * count);
    const width = count * pitch;
    const el = svg("svg", { class: "ticks", width, height, viewBox: `0 0 ${width} ${height}`, "aria-hidden": "true" });
    for (let i = 0; i < count; i++) {
      const on2 = i < filled;
      const level = on2 ? Math.min(3, Math.floor(i / count * 4)) : 0;
      const w = WEIGHTS[level];
      const rect = svg("rect", { x: i * pitch + (pitch - w) / 2, y: on2 ? 0 : height - 4, width: w, height: on2 ? height : 4, fill: "currentColor" });
      if (!on2) rect.setAttribute("class", "off");
      else rect.setAttribute("opacity", ALPHAS[Math.max(1, level)]);
      el.append(rect);
    }
    return el;
  }

  // ui/actions.js
  var prefersDark = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null;
  async function requestPrompts(shown, index = null) {
    const count = index === null ? 3 : 1;
    const others = shown.filter((item, slot) => item && slot !== index);
    const current2 = index === null ? null : shown[index]?.lang;
    const data2 = await api.challenges(index === null ? { count } : {
      count,
      excludeCounts: others.map((item) => item.expected_count),
      ...current2 ? { excludeLangs: [current2] } : {}
    });
    if (data2?.challenges?.length !== count || !data2.challenges.every((item) => item?.prompt)) throw new Error(t("detect.challengeFailed"));
    return data2.challenges;
  }
  function resolveTheme() {
    const saved = state.settings.theme;
    if (saved === "light" || saved === "dark") return saved;
    if (prefersDark) return prefersDark.matches ? "dark" : "light";
    if (state.params.theme === "light" || state.params.theme === "dark") return state.params.theme;
    return "light";
  }
  function applyTheme() {
    const theme = resolveTheme();
    const root = document.documentElement;
    if (root.dataset.theme === theme) return theme;
    root.classList.add("theme-switching");
    root.dataset.theme = theme;
    requestAnimationFrame(() => {
      refreshLineFields();
      requestAnimationFrame(() => root.classList.remove("theme-switching"));
    });
    emit("theme", theme);
    return theme;
  }
  prefersDark?.addEventListener?.("change", () => applyTheme());
  function resolveLang() {
    const saved = state.settings.lang;
    if (saved === "zh" || saved === "en") return saved;
    if (state.params.lang === "zh" || state.params.lang === "en") return state.params.lang;
    return "zh";
  }
  function applyLang() {
    const lang2 = resolveLang();
    setLang(lang2);
    document.documentElement.lang = lang2 === "zh" ? "zh-CN" : "en";
    return lang2;
  }
  async function saveSettings(patch2) {
    Object.assign(state.settings, patch2);
    if ("theme" in patch2) {
      local.set("theme", patch2.theme);
      applyTheme();
    }
    if ("lang" in patch2) local.set("lang", patch2.lang);
    emit("settings", patch2);
    const saved = await api.patchSettings(patch2);
    const settings = saved?.settings || saved;
    if (settings && typeof settings === "object" && "theme" in settings) {
      state.settings = { ...state.settings, ...settings };
      emit("settings", patch2);
    }
    return state.settings;
  }
  function setBank(value) {
    const bank = value?.bank && typeof value.bank === "object" ? value.bank : value;
    if (value?.sdk?.current) state.sdk = { ...state.sdk || {}, current: value.sdk.current };
    if (!bank || typeof bank !== "object") return;
    state.bank = { ...state.bank || {}, ...bank };
    emit("bank", state.bank);
  }
  async function checkBank(force = true) {
    state.bankBusy = true;
    emit("bankBusy", true);
    try {
      const result = await api.updateBank(force);
      state.bankChanged = Boolean(result?.changed);
      if (result?.bank) setBank(result);
      return result || {};
    } finally {
      state.bankBusy = false;
      emit("bankBusy", false);
    }
  }
  var orderOf = (data2, fallback) => Array.isArray(data2.providerOrder) ? data2.providerOrder : data2.providerOrder === null ? null : fallback;
  function applyProviders(data2) {
    if (!data2 || typeof data2 !== "object") return false;
    if (data2.magpie) state.magpie = data2.magpie;
    if ("providerOrder" in data2) state.providerOrder = orderOf(data2, state.providerOrder);
    if (Array.isArray(data2.groups)) state.groups = data2.groups;
    if (Array.isArray(data2.hiddenProviders)) state.hiddenProviders = data2.hiddenProviders;
    return setList("providers", data2);
  }
  function setList(name, data2) {
    const list = listOf(data2, name);
    if (!list) return false;
    state[name] = list;
    emit(name);
    return true;
  }
  function applyItem(name, data2, singular) {
    if (setList(name, data2)) return;
    const item = singular && data2?.[singular] || data2;
    if (item && typeof item === "object" && item.id) {
      upsert(state[name], item);
      emit(name);
    }
  }
  function removeItem(name, id) {
    state[name] = state[name].filter((item) => item.id !== id);
    emit(name);
  }
  async function reloadBootstrap() {
    const data2 = await api.bootstrap();
    applyBootstrap(data2);
    return data2;
  }
  function applyBootstrap(data2) {
    if (!data2) return;
    state.version = data2.version || state.version;
    if (data2.settings) state.settings = { ...state.settings, ...data2.settings };
    for (const name of ["providers", "presets", "overrides", "schedules", "clients", "langs"]) {
      if (Array.isArray(data2[name])) state[name] = data2[name];
    }
    state.providerOrder = "providerOrder" in data2 ? orderOf(data2, void 0) : void 0;
    state.groups = Array.isArray(data2.groups) ? data2.groups : [];
    state.hiddenProviders = Array.isArray(data2.hiddenProviders) ? data2.hiddenProviders : [];
    if (data2.bank) state.bank = data2.bank;
    if (data2.magpie) state.magpie = data2.magpie;
    if (data2.notify) state.notify = data2.notify;
    if (data2.autoOff) state.autoOff = data2.autoOff;
    if (data2.sdk) state.sdk = data2.sdk;
    state.standalone = Boolean(data2.standalone);
    state.exportDefaultDir = typeof data2.exportDefaultDir === "string" ? data2.exportDefaultDir : "";
    state.engineError = data2.sdk && data2.sdk.current === null ? String(data2.bank?.error || "the detection engine is unavailable") : "";
    for (const run of data2.activeRuns || []) if (run?.id) state.runs.set(run.id, run);
    state.ready = true;
    for (const name of ["providers", "presets", "overrides", "schedules", "clients", "bank", "notify", "autoOff"]) emit(name);
  }

  // ui/bankfield.js
  var BANK_FIELD_STYLES = ["index", "moire", "fall"];
  var WIDTH = [0.75, 1.1, 1.7, 2.5];
  var ALPHA = [0.4, 0.62, 0.86, 1];
  var motionQuery = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduced2 = () => Boolean(motionQuery?.matches);
  var clamp = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
  var levelOf2 = (v, cuts) => v < cuts[0] ? 0 : v < cuts[1] ? 1 : v < cuts[2] ? 2 : 3;
  var bump = (z) => Math.abs(z) >= 1 ? 0 : Math.cos(Math.PI * z / 2) ** 2;
  var easeInOut = (k) => k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
  function lattice2(seed, size = 256) {
    let state2 = seed >>> 0 || 1;
    const values = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      state2 ^= state2 << 13;
      state2 >>>= 0;
      state2 ^= state2 >>> 17;
      state2 ^= state2 << 5;
      state2 >>>= 0;
      values[i] = state2 / 4294967295;
    }
    return (x) => {
      const base = Math.floor(x), t2 = x - base, s = t2 * t2 * (3 - 2 * t2);
      const a = values[(base % size + size) % size], b = values[((base + 1) % size + size) % size];
      return a + (b - a) * s;
    };
  }
  function seedOf(bank) {
    const text = String(bank?.sha256 || bank?.builtAt || "fingerprint-lab");
    let hash2 = 2166136261;
    for (let i = 0; i < text.length; i++) hash2 = Math.imul(hash2 ^ text.charCodeAt(i), 16777619);
    return hash2 >>> 0;
  }
  function groupedModels(bank) {
    const list = Array.isArray(bank?.models) ? bank.models : [];
    const order = /* @__PURE__ */ new Map();
    for (const model of list) {
      const family = model.family_name || model.family || "";
      if (!order.has(family)) order.set(family, []);
      order.get(family).push({ name: model.display_name || model.model || "", family });
    }
    const out = [];
    for (const group of order.values()) group.forEach((item, i) => out.push({ ...item, first: i === 0 }));
    return out;
  }
  function indexField(w, h2, bank) {
    const models = groupedModels(bank);
    const empty2 = models.length === 0;
    const count = empty2 ? 28 : models.length;
    const big = w > 420;
    const padX = big ? 20 : 10;
    const families = empty2 ? 0 : models.filter((m) => m.first).length - 1;
    const gap = empty2 ? 0 : Math.min(big ? 9 : 3.2, (w - padX * 2) / (count * 2));
    const pitch = (w - padX * 2 - families * gap) / Math.max(1, count - 1);
    const sub = pitch > 7 ? Math.round(pitch / 4) : 1;
    const tx = [], owner = [];
    let x = padX;
    for (let i = 0; i < count; i++) {
      if (i && !empty2 && models[i].first) x += gap;
      tx.push(x);
      owner.push(i);
      const nextStartsFamily = i + 1 >= count || !empty2 && models[i + 1].first;
      if (!nextStartsFamily) for (let k = 1; k < sub; k++) {
        tx.push(x + k * pitch / sub);
        owner.push(-1);
      }
      x += pitch;
    }
    const ticks2 = tx.length;
    const heights = [0.22, 0.4, 0.62, 0.84];
    const subHeights = [0.12, 0.24, 0.42, 0.6];
    const reach = big ? clamp(w * 0.05, 46, 72) : 26;
    const widthScale = Math.min(1, pitch / sub * 0.6 / (WIDTH[3] * (big ? 1.3 : 1)));
    const trail = new Float32Array(ticks2);
    const windows = big ? [
      { speed: 0.2, phase: 0.4, gain: 0.58, span: 1 },
      { speed: 0.131, phase: 2.6, gain: 0.46, span: 0.8 },
      { speed: 0.273, phase: 4.5, gain: 0.5, span: 0.9 },
      { speed: 0.167, phase: 5.6, gain: 0.54, span: 0.72 },
      { speed: 0.229, phase: 1.5, gain: 0.44, span: 0.84 }
    ] : [{ speed: 0.2, phase: 0, gain: 0.55, span: 1 }];
    const at = new Float32Array(windows.length);
    let focus = w / 2, focusV = 0, strength = 0, sweep = -reach, picked = -1, ring = -1, ringAccent = false;
    return {
      widthScale,
      settle(changed) {
        ring = 0;
        ringAccent = Boolean(changed);
      },
      draw(env) {
        const { t: t2, dt, pointer, busyK, still } = env;
        for (let k = 0; k < windows.length; k++) at[k] = w / 2 + Math.sin(t2 * windows[k].speed + windows[k].phase) * (w / 2 - reach * 0.85);
        if (pointer.inside) {
          if (strength < 0.05 || still) {
            focus = pointer.x;
            focusV = 0;
          } else {
            focusV += (120 * (pointer.x - focus) - 20 * focusV) * dt;
            focus += focusV * dt;
          }
        }
        strength = still ? pointer.inside ? 1 : 0 : strength + ((pointer.inside ? 1 : 0) - strength) * Math.min(1, dt * 6);
        const quiet = 1 - strength * 0.4;
        if (busyK > 0.01 && !still) {
          sweep += dt * (w + reach * 2) / 1.7;
          if (sweep > w + reach) sweep = -reach;
        } else sweep = -reach;
        if (ring >= 0) {
          ring += dt / 0.95;
          if (ring >= 1) ring = -1;
        }
        const ringR = ring >= 0 ? easeInOut(ring) * (w / 2 + reach) : 0;
        const ringGain = ring >= 0 ? Math.sqrt(1 - ring) : 0;
        const lines = [];
        for (let i = 0; i < ticks2; i++) {
          const px = tx[i], model = owner[i];
          let idle = bump((px - focus) / reach) * strength;
          for (let k = 0; k < windows.length; k++) idle = Math.max(idle, bump((px - at[k]) / (reach * windows[k].span)) * windows[k].gain * quiet);
          idle *= 1 - busyK;
          const read = busyK > 0.01 ? bump((px - sweep) / reach) * busyK : 0;
          trail[i] = Math.max(trail[i] * Math.exp(-dt * 1.7), read);
          const wave = ringGain ? bump((Math.abs(px - w / 2) - ringR) / (reach * 0.9)) * ringGain : 0;
          const lift = Math.max(idle, read, trail[i] * 0.42, wave * 0.9);
          const base = model < 0 ? 0 : empty2 ? 0.1 : models[model].first ? 0.34 : 0.12;
          const level = levelOf2(base + lift * (model < 0 ? 0.8 : 1), [0.3, 0.58, 0.9]);
          const half = h2 * (model < 0 ? subHeights : heights)[level] / 2;
          const accent = read > 0.3 && busyK > 0.5 || still && busyK > 0.5 && level > 0 || ringAccent && wave > 0.3;
          lines.push([level, px, h2 / 2 - half, px, h2 / 2 + half, accent]);
        }
        picked = -1;
        if (pointer.inside && !empty2 && busyK < 0.5) {
          let best = 1e9;
          for (let i = 0; i < ticks2; i++) {
            if (owner[i] < 0) continue;
            const d = Math.abs(tx[i] - pointer.x);
            if (d < best) {
              best = d;
              picked = owner[i];
            }
          }
        }
        return lines;
      },
      label() {
        return picked < 0 ? null : models[picked].name;
      },
      lively() {
        return ring >= 0 || Math.abs(focusV) > 0.5 || strength > 0.01 && strength < 0.99;
      }
    };
  }
  function moireField(w, h2) {
    const big = w > 420;
    const pitch = big ? 6 : 5, rows = big ? 7 : 5, padX = big ? 20 : 12, padY = big ? 14 : 7;
    const cols = Math.floor((w - padX * 2) / pitch) + 1;
    const x0 = (w - (cols - 1) * pitch) / 2;
    const cell = (h2 - padY * 2) / rows;
    const p2 = pitch * 1.085, slope = pitch * 0.124, reach = big ? 84 : 52;
    const IDLE = 0.42;
    let lens = 0, drift = 0, speed = IDLE;
    return {
      widthScale: big ? 1 : 1.4,
      settle() {
      },
      draw(env) {
        const { dt, pointer, busyK, still } = env;
        const wantLens = pointer.inside && busyK < 0.5 ? 1 : 0;
        lens = still ? wantLens : lens + (wantLens - lens) * Math.min(1, dt * 7);
        speed += ((busyK > 0.5 ? 3.4 : IDLE) - speed) * Math.min(1, dt * 2.5);
        if (!still) drift += speed * dt;
        const lines = [];
        for (let r = 0; r < rows; r++) {
          const y = padY + r * cell;
          for (let c = 0; c < cols; c++) {
            const px = x0 + c * pitch;
            const infl = lens > 0.01 ? Math.max(0, 1 - Math.hypot(px - pointer.x, (y + cell / 2 - pointer.y) * 1.6) / reach) : 0;
            const phase = (c * pitch + r * slope + drift + lens * infl * infl * p2 * 0.5) / p2;
            const near = 1 - Math.abs(phase - Math.floor(phase) - 0.5) * 2;
            if (near < 0.5) continue;
            const level = levelOf2(near, [0.62, 0.78, 0.92]);
            lines.push([level, px, y + 0.8, px, y + cell - 0.8, busyK > 0.5 && level >= 2]);
          }
        }
        return lines;
      },
      lively() {
        return Math.abs(speed - IDLE) > 0.02 || lens > 0.01 && lens < 0.99;
      }
    };
  }
  function fallField(w, h2, bank) {
    const big = w > 420;
    const pitch = big ? 8 : 6, pad4 = big ? 20 : 12, edge = big ? 8 : 4;
    const cols = Math.floor((w - pad4 * 2) / pitch) + 1;
    const x0 = (w - (cols - 1) * pitch) / 2;
    const noise2 = lattice2(seedOf(bank));
    const scale = h2 / 56;
    const col = [];
    for (let c = 0; c < cols; c++) {
      if (noise2(c * 2.7 + 90) < 0.24) {
        col.push(null);
        continue;
      }
      const level = levelOf2(noise2(c * 0.33 + 5) * 0.7 + noise2(c * 1.9 + 40) * 0.3, [0.5, 0.66, 0.8]);
      col.push({
        level,
        speed: (2.4 + 4.2 * noise2(c * 3.3 + 11)) * (1 - level * 0.16) * scale,
        phase: noise2(c * 5.1 + 70) * 80 * scale,
        dash: (14 + level * 3 + noise2(c * 4.3) * 10) * scale,
        period: (58 + noise2(c * 1.3 + 8) * 34) * scale
      });
    }
    const dx = new Float32Array(cols), dv = new Float32Array(cols);
    let fallen = 0, rate = 1, moving = false;
    return {
      settle() {
      },
      draw(env) {
        const { dt, pointer, busyK, still } = env;
        rate += ((busyK > 0.5 ? 7 : 1) - rate) * Math.min(1, dt * 2.4);
        if (!still) fallen += dt * rate;
        const stretch = 1 + (rate - 1) * 0.14;
        const lines = [];
        moving = false;
        for (let c = 0; c < cols; c++) {
          const px = x0 + c * pitch;
          const d = px - pointer.x;
          const infl = pointer.inside ? Math.max(0, 1 - Math.abs(d) / (big ? 70 : 44)) : 0;
          const target = Math.sign(d) * infl * infl * pointer.pulse * (big ? 12 : 8);
          if (still) dx[c] = 0;
          else {
            dv[c] += (145 * (target - dx[c]) - 19 * dv[c]) * dt;
            dx[c] += dv[c] * dt;
            if (Math.abs(dv[c]) > 0.5 || Math.abs(dx[c]) > 0.05) moving = true;
          }
          const item = col[c];
          if (!item) continue;
          const dash = item.dash * stretch;
          const offset = (item.phase + fallen * item.speed) % item.period;
          for (let y = offset - item.period; y < h2; y += item.period) {
            const from = Math.max(edge, y), to = Math.min(h2 - edge, y + dash);
            if (to - from < 2) continue;
            lines.push([item.level, px + dx[c], from, px + dx[c], to, busyK > 0.5 && item.level >= 2]);
          }
        }
        return lines;
      },
      lively() {
        return moving || Math.abs(rate - 1) > 0.05;
      }
    };
  }
  var MAKERS = { index: indexField, moire: moireField, fall: fallField };
  function mountBankField(canvas, { getBank = () => null, getTheme = () => "", getStyle = () => "index", onHover = null } = {}) {
    canvas.setAttribute("aria-hidden", "true");
    const ctx2 = canvas.getContext("2d");
    let w = 0, h2 = 0, dpr = 0;
    let field2 = null, fieldKey = "";
    let inks = null, theme = getTheme();
    let busy = false, busyK = 0;
    let visible = true, raf2 = 0, prevTs = 0, lastDraw = 0, time = 3, dead = false, hover = null;
    const pointer = { x: -999, y: -999, cx: 0, cy: 0, inside: false, pending: false, pulse: 0, lastX: -999 };
    const ink = (name) => {
      if (!inks) inks = /* @__PURE__ */ new Map();
      let value = inks.get(name);
      if (!value) {
        value = getComputedStyle(canvas).getPropertyValue(name).trim() || "#888";
        inks.set(name, value);
      }
      return value;
    };
    function measure() {
      const cw = canvas.clientWidth, ch = canvas.clientHeight;
      const ratio = Math.min(3, window.devicePixelRatio || 1);
      if (!cw || !ch) return false;
      if (cw !== w || ch !== h2 || ratio !== dpr) {
        w = cw;
        h2 = ch;
        dpr = ratio;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h2 * dpr);
      }
      return true;
    }
    function ensureField() {
      const style = BANK_FIELD_STYLES.includes(getStyle()) ? getStyle() : "index";
      const bank = getBank();
      const key = `${style}:${w}x${h2}:${seedOf(bank)}:${bank?.models?.length ?? 0}`;
      if (key !== fieldKey) {
        fieldKey = key;
        field2 = MAKERS[style](w, h2, bank);
      }
    }
    function say(text) {
      if (text === hover) return;
      hover = text;
      try {
        onHover?.(text);
      } catch {
      }
    }
    function draw(ts) {
      if (dead || !measure()) return;
      const now = getTheme();
      if (now !== theme) {
        theme = now;
        inks = null;
      }
      ensureField();
      const still = reduced2();
      const dt = ts && prevTs ? Math.min((ts - prevTs) / 1e3, 1 / 30) : 0;
      prevTs = ts || 0;
      if (!still) time += dt;
      if (pointer.pending) {
        const box = canvas.getBoundingClientRect();
        pointer.x = pointer.cx - box.left;
        pointer.y = pointer.cy - box.top;
        pointer.pending = false;
        if (Math.abs(pointer.x - pointer.lastX) > 1.5) {
          pointer.pulse = 1;
          pointer.lastX = pointer.x;
        }
      }
      pointer.pulse *= Math.exp(-dt * 5.5);
      busyK = still ? busy ? 1 : 0 : busyK + ((busy ? 1 : 0) - busyK) * Math.min(1, dt * 5);
      if (busyK < 2e-3) busyK = 0;
      const lines = field2.draw({ w, h: h2, t: time, dt, pointer, busyK, still });
      ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2.clearRect(0, 0, w, h2);
      ctx2.lineCap = "butt";
      const scale = (w > 420 ? 1.3 : 1) * (field2.widthScale ?? 1);
      for (const accent of [false, true]) {
        ctx2.strokeStyle = ink(accent ? "--line-ink-2" : "--line-ink");
        for (let level = 0; level < 4; level++) {
          let any = false;
          ctx2.beginPath();
          for (const line of lines) {
            if (line[0] !== level || Boolean(line[5]) !== accent) continue;
            ctx2.moveTo(line[1], line[2]);
            ctx2.lineTo(line[3], line[4]);
            any = true;
          }
          if (!any) continue;
          ctx2.lineWidth = Math.max(0.6, WIDTH[level] * scale);
          ctx2.globalAlpha = accent ? Math.max(ALPHA[level], 0.8) : ALPHA[level];
          ctx2.stroke();
        }
      }
      ctx2.globalAlpha = 1;
      say(field2.label ? field2.label() : null);
    }
    function frame3(ts) {
      raf2 = 0;
      if (dead || document.hidden || !visible || reduced2() || !canvas.isConnected) {
        prevTs = 0;
        return;
      }
      const lively = pointer.inside || pointer.pulse > 0.01 || busy || busyK > 0 || field2?.lively?.();
      if (lively || ts - lastDraw >= 33) {
        lastDraw = ts;
        draw(ts);
      }
      raf2 = requestAnimationFrame(frame3);
    }
    function kick2() {
      if (!raf2 && !dead && !document.hidden && visible && !reduced2()) raf2 = requestAnimationFrame(frame3);
    }
    const note = (event) => {
      pointer.cx = event.clientX;
      pointer.cy = event.clientY;
      pointer.inside = true;
      pointer.pending = true;
      if (reduced2()) draw();
      else kick2();
    };
    const onLeave = () => {
      pointer.inside = false;
      pointer.pending = false;
      if (reduced2()) draw();
    };
    canvas.addEventListener("pointerenter", note);
    canvas.addEventListener("pointerdown", note);
    canvas.addEventListener("pointermove", note);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);
    const ro2 = typeof ResizeObserver === "function" ? new ResizeObserver(() => draw()) : null;
    ro2?.observe(canvas);
    const io2 = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        draw();
        kick2();
      }
    }) : null;
    io2?.observe(canvas);
    const onVisibility = () => {
      prevTs = 0;
      kick2();
    };
    document.addEventListener("visibilitychange", onVisibility);
    const onMotion = () => {
      draw();
      kick2();
    };
    motionQuery?.addEventListener?.("change", onMotion);
    const themeWatch = typeof MutationObserver === "function" ? new MutationObserver(() => requestAnimationFrame(() => draw())) : null;
    themeWatch?.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    draw();
    kick2();
    return {
      setBusy(value, { changed = false } = {}) {
        const next = Boolean(value);
        if (busy && !next) field2?.settle?.(changed);
        busy = next;
        if (reduced2()) draw();
        else kick2();
      },
      // 参考库或样式变了：下一帧按新的重建（ensureField 自己比对）。
      setBank() {
        if (reduced2()) draw();
        else kick2();
      },
      refresh() {
        draw();
        kick2();
      },
      destroy() {
        dead = true;
        if (raf2) cancelAnimationFrame(raf2);
        raf2 = 0;
        ro2?.disconnect();
        io2?.disconnect();
        themeWatch?.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        motionQuery?.removeEventListener?.("change", onMotion);
        canvas.removeEventListener("pointerenter", note);
        canvas.removeEventListener("pointerdown", note);
        canvas.removeEventListener("pointermove", note);
        canvas.removeEventListener("pointerleave", onLeave);
        canvas.removeEventListener("pointercancel", onLeave);
      }
    };
  }

  // ui/format.js
  var VERDICTS = ["match", "weak", "family", "mismatch", "unlisted", "failed"];
  var SEVERITY = { match: 1, weak: 2, family: 3, mismatch: 4, unlisted: 1, failed: 2 };
  var ABNORMAL = /* @__PURE__ */ new Set(["weak", "family", "mismatch", "failed"]);
  var isAbnormal = (item) => Boolean(item?.last) && ABNORMAL.has(item.last.verdict) && !item.delisted && item.known !== false && item.last.cause !== "model-gone";
  var toMs = (value) => {
    if (typeof value === "number") return value;
    if (typeof value === "string" && value) {
      const parsed = /^\d+$/.test(value) ? Number(value) : Date.parse(value);
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  };
  var pad = (n) => String(n).padStart(2, "0");
  function fmtDate(value) {
    const ms2 = toMs(value);
    if (ms2 === null) return "\u2014";
    const d = new Date(ms2);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }
  function fmtTime(value, { seconds = false } = {}) {
    const ms2 = toMs(value);
    if (ms2 === null) return "\u2014";
    const d = new Date(ms2);
    const clock = `${pad(d.getHours())}:${pad(d.getMinutes())}${seconds ? `:${pad(d.getSeconds())}` : ""}`;
    const sameYear = d.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear();
    return `${sameYear ? "" : `${d.getFullYear()}-`}${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${clock}`;
  }
  function fmtFull(value) {
    const ms2 = toMs(value);
    if (ms2 === null) return "\u2014";
    const d = new Date(ms2);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  function channelName(channel) {
    if (!channel) return "";
    const item = typeof channel === "string" ? { id: channel } : channel;
    const name = item.name && typeof item.name === "object" ? item.name[getLang()] || item.name.zh || item.name.en : "";
    if (name) return name;
    return hasKey(`bank.channel.${item.id}`) ? t(`bank.channel.${item.id}`) : String(item.id || "");
  }
  function relTime(value, now = Date.now()) {
    const ms2 = toMs(value);
    if (ms2 === null) return "\u2014";
    const diff3 = now - ms2;
    const abs = Math.abs(diff3);
    const key = diff3 >= 0 ? "ago" : "in";
    if (abs < 45e3) return t(diff3 >= 0 ? "time.justNow" : "time.soon");
    if (abs < 36e5) return t(`time.${key}.min`, { n: Math.max(1, Math.round(abs / 6e4)) });
    if (abs < 864e5) return t(`time.${key}.hour`, { n: Math.round(abs / 36e5) });
    if (abs < 864e5 * 30) return t(`time.${key}.day`, { n: Math.round(abs / 864e5) });
    return fmtDate(ms2);
  }
  function fmtDuration(ms2) {
    if (ms2 === null || ms2 === void 0 || !Number.isFinite(ms2)) return "\u2014";
    if (ms2 < 6e4) return `${(ms2 / 1e3).toFixed(1)}s`;
    const total = Math.round(ms2 / 1e3);
    return `${Math.floor(total / 60)}m ${pad(total % 60)}s`;
  }
  var fmtPct = (p, digits = 1) => p === null || p === void 0 || !Number.isFinite(p) ? "\u2014" : `${(p * 100).toFixed(digits)}%`;
  function fmtInterval(minutes) {
    const n = Number(minutes) || 0;
    if (n >= 60 && n % 60 === 0) return t("unit.hours", { n: n / 60 });
    return t("unit.minutes", { n });
  }
  function verdictReason(verdict) {
    if (!verdict) return "";
    const i18n = verdict.reasonI18n;
    if (i18n && typeof i18n === "object") return i18n[getLang()] || i18n.zh || i18n.en || "";
    return typeof verdict.reason === "string" ? verdict.reason : "";
  }
  var minValid = (expected) => Math.max(80, Math.ceil((Number(expected) || 0) * 0.55));
  var STATE_ALIASES = {
    queued: "idle",
    pending: "idle",
    idle: "idle",
    requesting: "requesting",
    waiting: "requesting",
    sending: "requesting",
    connecting: "requesting",
    streaming: "streaming",
    sampling: "streaming",
    running: "streaming",
    done: "done",
    complete: "done",
    completed: "done",
    capped: "capped",
    truncated: "capped",
    stopped: "stopped",
    cancelled: "stopped",
    canceled: "stopped",
    aborted: "stopped"
  };
  function sampleStatus(sample) {
    if (!sample) return "idle";
    const alias = STATE_ALIASES[sample.state];
    if (alias) return alias;
    const expected = sample.expectedCount ?? sample.expected_count;
    const count = sample.count ?? 0;
    const floor = typeof sample.minimumCount === "number" ? sample.minimumCount : minValid(expected);
    const httpBad = typeof sample.httpStatus === "number" && sample.httpStatus >= 400;
    const text = String(sample.error || "");
    if (!httpBad && (/insufficient|数字不足|too few/i.test(text) || count > 0 && expected && count < floor && !text)) return "short";
    if (!httpBad && count > 0 && expected && count < floor && /number|数字|count/i.test(text)) return "short";
    return "error";
  }
  var isLiveStatus = (status) => status === "requesting" || status === "streaming";
  var isFailedSample = (sample) => ["error", "short"].includes(sampleStatus(sample));
  var isAccepted = (sample) => Boolean(sample && (sample.state === "done" || sample.state === "capped"));
  function parseNumbers(text, live = false) {
    const source = String(text || "");
    const out = [];
    const pattern = /\d+/g;
    let match;
    while (match = pattern.exec(source)) {
      if (live && match.index + match[0].length === source.length) break;
      const value = Number(match[0]);
      if (value >= 1 && value <= 355) out.push(value);
    }
    return out;
  }
  function numbersOf(sample) {
    if (!sample) return [];
    if (Array.isArray(sample.numbers) && sample.numbers.length) return sample.numbers;
    return parseNumbers(sample.text ?? sample.rawText ?? "", isLiveStatus(sampleStatus(sample)));
  }
  function poolNumbers(run) {
    const out = [];
    for (const round of run?.rounds || []) {
      for (const sample of round.samples || []) {
        if (!sample) continue;
        for (const n of numbersOf(sample)) out.push(n);
      }
    }
    return out;
  }
  function validSamples(run) {
    let valid = 0;
    let total = 0;
    for (const round of run?.rounds || []) {
      for (const sample of round.samples || []) {
        total += 1;
        if (isAccepted(sample)) valid += 1;
      }
    }
    return { valid, total: total || (run?.config?.rounds || 1) * 3 };
  }
  function statsLine(sample, { now = Date.now() } = {}) {
    if (!sample) return "";
    const zh = getLang() === "zh";
    const status = sampleStatus(sample);
    const live = isLiveStatus(status);
    const parts = [];
    const count = typeof sample.count === "number" ? sample.count : numbersOf(sample).length;
    if (Number.isFinite(count) && (count > 0 || !live)) parts.push(zh ? `${count} \u4E2A\u6570\u5B57` : `${count} numbers`);
    let elapsed = typeof sample.elapsedMs === "number" ? sample.elapsedMs : null;
    if (live) {
      const started = toMs(sample.startedAt);
      if (started !== null) elapsed = Math.max(0, now - started);
    }
    if (elapsed !== null) parts.push(zh ? `\u8017\u65F6 ${(elapsed / 1e3).toFixed(2)}s` : `${(elapsed / 1e3).toFixed(2)}s`);
    if (typeof sample.ttftMs === "number") parts.push(zh ? `\u9996\u5B57 ${(sample.ttftMs / 1e3).toFixed(2)}s` : `first token ${(sample.ttftMs / 1e3).toFixed(2)}s`);
    if (typeof sample.tps === "number" && Number.isFinite(sample.tps)) parts.push(`${sample.tpsEstimated ? "\u2248" : ""}${sample.tps.toFixed(1)} tok/s`);
    return parts.join(" \xB7 ");
  }
  var apiLabel = (api2) => ({ auto: t("api.auto"), chat_completions: "Chat Completions", responses: "Responses", messages: "Messages", gemini: "Gemini" })[api2] || api2 || "\u2014";
  var apiShort = (api2) => ({ auto: t("api.auto"), chat_completions: "Chat", responses: "Responses", messages: "Messages", gemini: "Gemini" })[api2] || api2 || "\u2014";
  function protocolIssueOf(item) {
    if (item?.protocolIssue) return item.protocolIssue;
    const legacy = /^provider .+ has no (messages|responses|chat_completions|gemini) endpoint$/i.exec(item?.error || "");
    return legacy ? { stage: "configuration", api: legacy[1].toLowerCase() } : null;
  }
  var clientLabel = (client) => ({ standard: t("client.standard"), "claude-code": "Claude Code", codex: "Codex", antigravity: "Antigravity", match: t("client.match") })[client] || client || "\u2014";
  function langName(code) {
    if (code === "random") return t("lang.random");
    const found = (state.langs || []).find((item) => item && item.code === code);
    const name = found?.name?.[getLang()];
    if (typeof name === "string" && name && name !== code) return name;
    return hasKey(`lang.${code}`) ? t(`lang.${code}`) : t("lang.other");
  }
  function globMatch(pattern, value) {
    const text = String(pattern ?? "");
    if (!text.includes("*")) return text === String(value ?? "");
    const source = text.split("*").map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*");
    return new RegExp(`^${source}$`).test(String(value ?? ""));
  }
  function overridesFor(overrides, providerId, model) {
    return (overrides || []).filter((rule) => rule && rule.providerId === providerId && (!rule.model || globMatch(rule.model, model)));
  }
  function runKeyLabel(run) {
    const hint = run?.target?.keyHint;
    if (!hint) return "";
    const provider = state.providers.find((item) => item.id === run.target.providerId);
    const key = (provider?.keys || []).find((item) => item.id === run.target.keyId);
    if (String(run.target.keyId || "").startsWith("acct:")) return String(hint);
    return key?.name ? `${key.name} \xB7 ${hint}` : String(hint);
  }
  var groupById = (id) => (state.groups || []).find((group) => group.id === id) || null;
  var routingLabel = (routing) => !routing ? "" : hasKey(`routing.${routing}`) ? t(`routing.${routing}`) : String(routing);
  var memberUsable = (member) => Boolean(member) && member.known !== false && !member.providerOff;
  var memberWhyNot = (member) => t(member?.providerOff ? "group.skip.provider-off" : member?.providerName ? "group.skip.no-model" : "group.skip.provider-unknown");
  var hiddenProvider = (id) => (state.hiddenProviders || []).find((item) => item.id === id) || null;
  var grayOffProviders = () => state.settings?.offProviders === "gray" ? state.hiddenProviders || [] : [];
  function providerRef(id) {
    const provider = state.providers.find((item) => item.id === id);
    if (provider) return { status: "ok", name: provider.name || id };
    const hidden = hiddenProvider(id);
    if (hidden) return { status: "hidden", name: hidden.name || id };
    return { status: "gone", name: String(id || "") };
  }
  function providerRefText(id) {
    const ref = providerRef(id);
    return ref.status === "ok" ? ref.name : `${ref.name}\uFF08${t(ref.status === "hidden" ? "provider.hidden" : "provider.gone")}\uFF09`;
  }
  var skipReason = (reason) => hasKey(`group.skip.${reason}`) ? t(`group.skip.${reason}`) : String(reason || "");
  function memberLabel(member, { model = true } = {}) {
    if (!member) return "";
    const parts = [member.providerName || member.providerId || "?"];
    if (model) parts.push(member.model);
    parts.push(member.keyHint || t("group.keyAuto"));
    return parts.join(" \xB7 ");
  }
  var groupLabel = (group) => [group.name || group.id, routingLabel(group.routing), t("group.membersN", { n: (group.members || []).length })].filter(Boolean).join(" \xB7 ");
  var enabledMembers = (group) => (group?.members || []).filter((member) => memberUsable(member) && !member.off);
  var clone = (value) => value === void 0 ? void 0 : JSON.parse(JSON.stringify(value));
  var EFFORTS = ["low", "medium", "high", "xhigh", "max"];
  var BUILTIN_EFFORTS = {
    standard: [["low", "Low"], ["medium", "Medium"], ["high", "High"], ["xhigh", "Xhigh"], ["max", "Max"]],
    "claude-code": [["low", "Low"], ["medium", "Medium"], ["high", "High"], ["xhigh", "Extra"], ["max", "Max"]],
    codex: [["low", "Light"], ["medium", "Medium"], ["high", "High"], ["xhigh", "Extra High"], ["max", "Max"]],
    antigravity: [["low", "Low"], ["medium", "Medium"], ["high", "High"], ["xhigh", "Extra High"]]
  };
  var capital = (value) => value.charAt(0).toUpperCase() + value.slice(1);
  var MATCH_BY_API = { messages: "claude-code", responses: "codex", chat_completions: "standard", gemini: "antigravity" };
  var CARBON = /gemini[-_ ]?4(?:\.\d+)?[-_ ]carbon/i;
  var allCarbon = (models) => Array.isArray(models) && models.length > 0 && models.every((model) => CARBON.test(String(model || "")));
  function effortOptions(client, api2, models) {
    const id = client === "match" ? MATCH_BY_API[api2] || "standard" : client || "standard";
    const profile = (state.clients || []).find((item) => item?.id === id);
    let list = Array.isArray(profile?.efforts) && profile.efforts.length ? profile.efforts.filter((item) => EFFORTS.includes(item?.value)).map((item) => ({ value: item.value, label: String(item.label || capital(item.value)) })) : (BUILTIN_EFFORTS[id] || BUILTIN_EFFORTS.standard).map(([value, label]) => ({ value, label }));
    if (api2 === "gemini") list = list.filter((item) => item.value !== "max");
    if (allCarbon(models)) list = list.filter((item) => ["low", "medium", "high"].includes(item.value));
    return list.length ? list : BUILTIN_EFFORTS.standard.map(([value, label]) => ({ value, label }));
  }
  var effortLabel = (config) => effortOptions(config.client, config.api).find((item) => item.value === config.effort)?.label || config.effort;
  var DEFAULT_CONFIG = {
    api: "auto",
    client: "standard",
    clientMode: "lite",
    effort: "medium",
    serviceTier: "default",
    stream: true,
    parallel: true,
    lenient: true,
    autoVerify: true,
    rounds: 1,
    timeoutSec: 120
  };
  function normalizeConfig(config) {
    const out = { ...DEFAULT_CONFIG, ...clone(config || {}) };
    delete out.lang;
    if (!EFFORTS.includes(out.effort)) out.effort = "medium";
    return out;
  }
  function configSummary(config, { caps = false } = {}) {
    const c = normalizeConfig(config);
    const parts = [apiShort(c.api), clientLabel(c.client) + (c.client === "standard" ? "" : ` ${c.clientMode}`)];
    if (!caps) {
      parts.push(c.stream ? t("cfg.sum.stream") : t("cfg.sum.nostream"));
      parts.push(c.parallel ? t("cfg.sum.parallel") : t("cfg.sum.serial"));
      parts.push(c.lenient ? t("cfg.sum.lenient") : t("cfg.sum.strict"));
      parts.push(t("cfg.sum.rounds", { n: c.rounds }));
    }
    parts.push(`effort ${effortLabel(c)}`);
    if (c.serviceTier && c.serviceTier !== "default") parts.push(c.serviceTier);
    return parts.join(" \xB7 ");
  }

  // ui/emptyart.js
  var SEEDS = { overrides: 37, board: 51, generic: 5 };
  var WIDTH2 = [0.75, 1.1, 1.7, 2.5];
  var ALPHA2 = [0.4, 0.62, 0.86, 1];
  var motionQuery2 = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduced3 = () => Boolean(motionQuery2?.matches);
  var clamp2 = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
  var easeOut = (k) => 1 - (1 - clamp2(k, 0, 1)) ** 3;
  var bump2 = (z) => Math.abs(z) >= 1 ? 0 : Math.cos(Math.PI * z / 2) ** 2;
  var hash = (n) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  var centred = (h2, share) => [h2 / 2 - h2 * share / 2, h2 / 2 + h2 * share / 2];
  var V = (level, x, y0, y1, accent = false, alpha = 1) => [level, x, y0, y1, accent, alpha];
  function tape(w, h2) {
    const pitch = 6, pen = Math.min(w - 16, w * 0.78), speed = 9;
    return (t2) => {
      const lines = [];
      const scroll = t2 * speed;
      for (let k = Math.floor(scroll / pitch); k >= 0; k--) {
        const x = pen - (scroll - k * pitch);
        if (x < 8) break;
        const born = clamp2((scroll - k * pitch) / pitch, 0, 1);
        const mark = k % 11 === 0;
        const [y0, y1] = centred(h2, (mark ? 0.5 : 0.28) * easeOut(born));
        lines.push(V(mark ? 1 : 0, x, y0, y1, false, clamp2((x - 8) / 54, 0, 1)));
      }
      const [p0, p1] = centred(h2, 0.74);
      lines.push(V(2, pen + 0.5, p0, p1, true));
      return lines;
    };
  }
  function interval(w, h2) {
    const gap = 46, speed = 15, now = w * 0.68, jitter = 10;
    return (t2) => {
      const scroll = t2 * speed;
      const lines = [];
      const first = Math.floor((scroll - now) / gap) - 1;
      for (let k = first; k < first + Math.ceil(w / gap) + 3; k++) {
        const ideal = k * gap - scroll + now;
        if (ideal > 6 && ideal < w - 6) {
          const [a, b] = centred(h2, 0.26);
          lines.push(V(0, ideal, a, b));
        }
        const x = ideal + (hash(k + 40) - 0.5) * 2 * jitter;
        if (x < 6 || x > w - 6) continue;
        const flash = bump2((x - now) / 9);
        const future = x > now;
        const [y0, y1] = centred(h2, future ? 0.5 : 0.7 + flash * 0.14);
        lines.push(V(future ? 1 : flash > 0.2 ? 3 : 2, x, y0, y1, flash > 0.2, future ? 0.7 : clamp2((x - 6) / 40, 0, 1)));
      }
      lines.push(V(0, now, 5, h2 - 5, true, 0.75));
      return lines;
    };
  }
  function notifyPulse(w, h2) {
    const cx = w / 2, period = 2.6, speed = 46, reach = w / 2 - 10;
    return (t2) => {
      const lines = [];
      for (let x = 10; x < w - 8; x += 11) {
        if (Math.abs(x - cx) < 12) continue;
        const [a, b] = centred(h2, 0.16);
        lines.push(V(0, x, a, b, false, 0.55));
      }
      for (let k = 0; k < 3; k++) {
        const age = (t2 + k * period / 3) % period * speed;
        if (age > reach) continue;
        const fade = 1 - age / reach;
        const [y0, y1] = centred(h2, 0.66 * (0.55 + 0.45 * fade));
        for (const dir of [-1, 1]) lines.push(V(age < 30 ? 2 : 1, cx + dir * (8 + age), y0, y1, age < 24, fade));
      }
      const beat = bump2((t2 % period + period) % period / 0.35);
      const [c0, c1] = centred(h2, 0.7 + beat * 0.12);
      lines.push(V(3, cx, c0, c1, true));
      return lines;
    };
  }
  var SCENES = { history: tape, schedules: interval, notify: notifyPulse };
  function play(canvas, make, getTheme) {
    canvas.setAttribute("aria-hidden", "true");
    const ctx2 = canvas.getContext("2d");
    let w = 0, h2 = 0, dpr = 0, scene = null, inks = null, theme = getTheme();
    let raf2 = 0, last = 0, clock = 40, visible = true, dead = false;
    const ink = (name) => {
      if (!inks) inks = {};
      if (!inks[name]) inks[name] = getComputedStyle(canvas).getPropertyValue(name).trim() || "#888";
      return inks[name];
    };
    function draw() {
      if (dead) return;
      const cw = canvas.clientWidth, ch = canvas.clientHeight;
      if (!cw || !ch) return;
      const ratio = Math.min(3, window.devicePixelRatio || 1);
      if (cw !== w || ch !== h2 || ratio !== dpr) {
        w = cw;
        h2 = ch;
        dpr = ratio;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h2 * dpr);
        scene = make(w, h2);
      }
      const now = getTheme();
      if (now !== theme) {
        theme = now;
        inks = null;
      }
      ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2.clearRect(0, 0, w, h2);
      ctx2.lineCap = "butt";
      for (const line of scene(clock)) {
        ctx2.strokeStyle = ink(line[4] ? "--line-ink-2" : "--line-ink");
        ctx2.lineWidth = WIDTH2[line[0]];
        ctx2.globalAlpha = (line[4] ? Math.max(ALPHA2[line[0]], 0.82) : ALPHA2[line[0]]) * line[5];
        ctx2.beginPath();
        ctx2.moveTo(line[1], line[2]);
        ctx2.lineTo(line[1], line[3]);
        ctx2.stroke();
      }
      ctx2.globalAlpha = 1;
    }
    function frame3(ts) {
      raf2 = 0;
      if (dead || document.hidden || !visible || reduced3() || !canvas.isConnected) {
        last = 0;
        return;
      }
      clock += last ? Math.min((ts - last) / 1e3, 1 / 30) : 0;
      last = ts;
      draw();
      raf2 = requestAnimationFrame(frame3);
    }
    const kick2 = () => {
      if (!raf2 && !dead && !document.hidden && visible && !reduced3()) raf2 = requestAnimationFrame(frame3);
    };
    const ro2 = typeof ResizeObserver === "function" ? new ResizeObserver(() => draw()) : null;
    ro2?.observe(canvas);
    const io2 = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        draw();
        kick2();
      }
    }) : null;
    io2?.observe(canvas);
    const onVisibility = () => {
      last = 0;
      kick2();
    };
    document.addEventListener("visibilitychange", onVisibility);
    const onMotion = () => {
      draw();
      kick2();
    };
    motionQuery2?.addEventListener?.("change", onMotion);
    const themeWatch = typeof MutationObserver === "function" ? new MutationObserver(() => requestAnimationFrame(draw)) : null;
    themeWatch?.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    draw();
    kick2();
    return {
      destroy() {
        dead = true;
        if (raf2) cancelAnimationFrame(raf2);
        raf2 = 0;
        ro2?.disconnect();
        io2?.disconnect();
        themeWatch?.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        motionQuery2?.removeEventListener?.("change", onMotion);
      }
    };
  }
  function mountEmptyArt(canvas, kind = "generic", { getTheme = () => document.documentElement.dataset.theme } = {}) {
    if (SCENES[kind]) {
      canvas.style.width = "220px";
      canvas.style.maxWidth = "100%";
      canvas.style.height = "56px";
      return play(canvas, SCENES[kind], getTheme);
    }
    const field2 = new LineField(canvas, { mode: "idle", seed: SEEDS[kind] ?? SEEDS.generic, dim: 0.55 });
    return {
      destroy() {
        field2.destroy();
      }
    };
  }

  // ui/components/ui.js
  var seq2 = 0;
  var uid = (prefix = "u") => `${prefix}${++seq2}`;
  var toastHost = null;
  function toast(message, kind = "info", { timeout } = {}) {
    if (!toastHost || !toastHost.isConnected) {
      toastHost = h("div", { class: "toasts", role: "status", "aria-live": "polite", "aria-atomic": "false" });
      add(document.body, toastHost);
    }
    const top = [...document.querySelectorAll("dialog[open]")].pop();
    const host = top || document.body;
    if (toastHost.parentNode !== host) add(host, toastHost);
    const el = h("div", { class: "toast", dataset: { k: kind } }, h("span", { class: "grow", text: message }));
    const close = () => el.remove();
    add(el, h("button", { class: "btn btn-ghost btn-sm btn-icon", type: "button", "aria-label": t("common.close"), onclick: close }, icon("x", 14)));
    add(toastHost, el);
    while (toastHost.children.length > 4) toastHost.firstChild.remove();
    setTimeout(close, timeout ?? (kind === "error" ? 8e3 : 3600));
  }
  function errorText(error) {
    if (!error) return t("err.unknown");
    if (error.name === "ApiError" && error.status === 0) return t("err.network");
    return String(error.message || error);
  }
  var toastError = (error, prefix) => {
    if (error?.name === "AbortError") return;
    toast((prefix ? `${prefix}\uFF1A` : "") + errorText(error), "error");
  };
  function setBusy(btn, busy) {
    btn.classList.toggle("is-busy", busy);
    if (busy) btn.setAttribute("aria-busy", "true");
    else btn.removeAttribute("aria-busy");
  }
  async function runBusy(btn, fn) {
    if (btn.classList.contains("is-busy")) return;
    try {
      const result = fn();
      if (result && typeof result.then === "function") {
        setBusy(btn, true);
        await result;
      }
    } catch (error) {
      toastError(error);
    } finally {
      setBusy(btn, false);
    }
  }
  function button(label, opts = {}) {
    const classes = ["btn"];
    if (opts.variant) classes.push(`btn-${opts.variant}`);
    if (opts.sm) classes.push("btn-sm");
    if (!label) classes.push("btn-icon");
    if (opts.cls) classes.push(opts.cls);
    const el = h("button", {
      type: opts.type || "button",
      class: classes.join(" "),
      title: opts.title,
      "aria-label": opts.aria || (label ? null : opts.title),
      disabled: opts.disabled
    });
    if (opts.icon) add(el, icon(opts.icon, opts.sm ? 14 : 16));
    if (label) add(el, h("span", { text: label }));
    if (opts.onClick) el.addEventListener("click", (event) => runBusy(el, () => opts.onClick(event, el)));
    return el;
  }
  function segmented({ options, value, onChange, label, labelledby, disabled }) {
    const el = h("div", { class: "seg", role: "radiogroup", "aria-label": label, "aria-labelledby": labelledby });
    let current2 = value;
    const buttons = options.map((option) => option.icon ? h("button", {
      type: "button",
      class: "seg-opt seg-icon",
      role: "radio",
      title: option.title || option.label,
      "aria-label": option.label,
      dataset: { value: String(option.value) },
      disabled: disabled || option.disabled
    }, icon(option.icon, 14)) : h("button", {
      type: "button",
      class: "seg-opt",
      role: "radio",
      text: option.label,
      title: option.title,
      dataset: { value: String(option.value) },
      disabled: disabled || option.disabled
    }));
    const paint = () => {
      buttons.forEach((btn, index) => {
        const selected = options[index].value === current2;
        btn.setAttribute("aria-checked", selected ? "true" : "false");
        btn.tabIndex = selected || !options.some((o) => o.value === current2) && index === 0 ? 0 : -1;
      });
    };
    const pick = (index, focus) => {
      const option = options[index];
      if (!option || option.disabled) return;
      if (focus) buttons[index].focus();
      if (option.value === current2) return;
      current2 = option.value;
      paint();
      onChange?.(current2);
    };
    buttons.forEach((btn, index) => {
      btn.addEventListener("click", () => pick(index, false));
      btn.addEventListener("keydown", (event) => {
        const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        let next = index;
        for (let i = 0; i < options.length; i++) {
          next = (next + step + options.length) % options.length;
          if (!options[next].disabled) break;
        }
        pick(next, true);
      });
    });
    add(el, ...buttons);
    paint();
    el.set = (next) => {
      current2 = next;
      paint();
    };
    el.get = () => current2;
    return el;
  }
  function toggle({ label, hint, checked, onChange, disabled }) {
    const input = h("input", { type: "checkbox", role: "switch", checked: Boolean(checked), disabled });
    input.addEventListener("change", () => onChange?.(input.checked));
    const el = h(
      "label",
      { class: "switch" },
      input,
      h("span", { class: "track", "aria-hidden": "true" }),
      h("span", { class: "switch-text" }, h("b", { text: label }), hint ? h("span", { text: hint }) : null)
    );
    el.input = input;
    el.set = (value) => {
      input.checked = Boolean(value);
    };
    return el;
  }
  function select({ options, value, onChange, cls, aria, disabled, id }) {
    const el = h("select", { class: `select ${cls || ""}`, "aria-label": aria, disabled, id });
    for (const option of options) {
      add(el, h("option", { value: String(option.value), text: option.label, disabled: option.disabled }));
    }
    el.value = String(value ?? "");
    if (onChange) el.addEventListener("change", () => onChange(el.value));
    return el;
  }
  function openPop(anchor, pop, { onClose, matchWidth = true, align = "left", fit = true, inside = null } = {}) {
    const host = inside || anchor.closest("dialog") || document.body;
    add(host, pop);
    const placeInside = () => {
      pop.classList.add("pop-inside");
      pop.style.top = `${anchor.offsetTop + anchor.offsetHeight + 4}px`;
      pop.style[align === "right" ? "right" : "left"] = "0px";
      pop.style[align === "right" ? "left" : "right"] = "auto";
      const box = pop.getBoundingClientRect();
      const scale = box.width / pop.offsetWidth || 1;
      if (align === "right" && box.left < 8) pop.style.right = `${-(8 - box.left) / scale}px`;
      if (align !== "right" && box.right > window.innerWidth - 8) pop.style.left = `${-(box.right - window.innerWidth + 8) / scale}px`;
    };
    const place = () => {
      if (inside) return placeInside();
      const rect = anchor.getBoundingClientRect();
      if (matchWidth) pop.style.minWidth = `${Math.max(180, rect.width)}px`;
      const height = pop.offsetHeight;
      const width = pop.offsetWidth;
      const below = window.innerHeight - rect.bottom - 8;
      const top = below >= Math.min(height, 200) || below >= rect.top ? rect.bottom + 4 : Math.max(8, rect.top - 4 - height);
      if (fit) pop.style.maxHeight = `${Math.max(120, Math.min(320, top > rect.top ? window.innerHeight - top - 8 : rect.top - 12))}px`;
      let left = align === "right" ? rect.right - width : rect.left;
      left = Math.max(8, Math.min(left, window.innerWidth - width - 8));
      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
    };
    let closed = false;
    const close = (reason) => {
      if (closed) return;
      closed = true;
      document.removeEventListener("pointerdown", outside, true);
      window.removeEventListener("resize", place);
      document.removeEventListener("scroll", scrolled, true);
      pop.remove();
      onClose?.(reason);
    };
    const outside = (event) => {
      if (pop.contains(event.target) || anchor.contains(event.target)) return;
      close("outside");
    };
    const scrolled = (event) => {
      if (pop.contains(event.target)) return;
      place();
    };
    document.addEventListener("pointerdown", outside, true);
    window.addEventListener("resize", place);
    document.addEventListener("scroll", scrolled, true);
    place();
    return { close, place };
  }
  function combobox({ value = "", options, onChange, placeholder, free = false, aria, labelledby, emptyText, mono }) {
    const listId = uid("lb");
    const input = h("input", {
      class: `input${mono ? " mono" : ""}`,
      type: "text",
      role: "combobox",
      autocomplete: "off",
      spellcheck: false,
      placeholder,
      "aria-autocomplete": "list",
      "aria-expanded": "false",
      "aria-controls": listId,
      "aria-label": aria,
      "aria-labelledby": labelledby
    });
    const el = h("div", { class: "combo" }, input);
    let current2 = value;
    let pop = null;
    let handle = null;
    let active = -1;
    let shown = [];
    let typed = false;
    const all = () => (typeof options === "function" ? options() : options) || [];
    const labelOf = (v) => {
      const found = all().find((option) => option.value === v);
      return found ? found.label : free ? String(v ?? "") : "";
    };
    const sync = () => {
      input.value = labelOf(current2);
    };
    const renderList = () => {
      const query = typed ? input.value.trim().toLowerCase() : "";
      shown = all().filter((option) => !query || `${option.label} ${option.value} ${option.sub || ""}`.toLowerCase().includes(query));
      const nodes = shown.map((option, index) => {
        const node = h(
          "div",
          {
            class: "pop-opt",
            role: "option",
            id: `${listId}-${index}`,
            "aria-selected": option.value === current2 ? "true" : "false",
            "aria-disabled": option.disabled ? "true" : null
          },
          h("span", { class: "opt-main" }, h("span", { class: `ellipsis${mono ? " mono small" : ""}`, text: option.label }), option.sub ? h("small", { class: "ellipsis", text: option.sub }) : null),
          (option.chips || []).map((chip) => h("span", { class: `chip ${chip.cls || ""}`, text: chip.text })),
          option.value === current2 ? icon("check", 14) : null
        );
        node.addEventListener("pointerdown", (event) => event.preventDefault());
        node.addEventListener("click", () => {
          if (!option.disabled) commit(option.value);
        });
        return node;
      });
      if (!nodes.length) {
        nodes.push(h("div", { class: "pop-empty", text: free && input.value.trim() ? t("combo.useTyped", { v: input.value.trim() }) : emptyText || t("combo.empty") }));
      }
      mount(pop, nodes);
      active = shown.findIndex((option) => option.value === current2 && !option.disabled);
      if (query) active = shown.findIndex((option) => !option.disabled);
      paintActive2();
      handle?.place();
    };
    const paintActive2 = () => {
      [...pop.children].forEach((node, index) => node.classList.toggle("is-active", index === active));
      if (active >= 0 && shown[active]) {
        input.setAttribute("aria-activedescendant", `${listId}-${active}`);
        pop.children[active]?.scrollIntoView({ block: "nearest" });
      } else input.removeAttribute("aria-activedescendant");
    };
    const open = () => {
      if (pop) return;
      pop = h("div", { class: "pop", role: "listbox", id: listId });
      handle = openPop(el, pop, {
        onClose: () => {
          pop = null;
          handle = null;
          input.setAttribute("aria-expanded", "false");
          input.removeAttribute("aria-activedescendant");
        }
      });
      input.setAttribute("aria-expanded", "true");
      renderList();
    };
    const close = () => handle?.close();
    const commit = (next) => {
      const changed = next !== current2;
      current2 = next;
      typed = false;
      sync();
      close();
      if (changed) onChange?.(current2);
    };
    const settle = () => {
      if (free && typed) commit(input.value.trim());
      else {
        typed = false;
        sync();
        close();
      }
    };
    input.addEventListener("focus", () => input.select());
    input.addEventListener("click", open);
    input.addEventListener("input", () => {
      typed = true;
      open();
      renderList();
    });
    input.addEventListener("blur", () => setTimeout(() => {
      if (document.activeElement !== input) settle();
    }, 0));
    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (!pop) {
          open();
          return;
        }
        const step = event.key === "ArrowDown" ? 1 : -1;
        let next = active;
        for (let i = 0; i < shown.length; i++) {
          next = (next + step + shown.length) % shown.length;
          if (!shown[next].disabled) break;
        }
        active = shown.length ? next : -1;
        paintActive2();
      } else if (event.key === "Enter") {
        if (pop && active >= 0 && shown[active] && !shown[active].disabled) {
          event.preventDefault();
          commit(shown[active].value);
        } else if (free && typed) {
          event.preventDefault();
          commit(input.value.trim());
        }
      } else if (event.key === "Escape") {
        if (pop) {
          event.preventDefault();
          event.stopPropagation();
          typed = false;
          sync();
          close();
        }
      }
    });
    sync();
    el.input = input;
    el.set = (next) => {
      current2 = next;
      typed = false;
      sync();
    };
    el.get = () => current2;
    return el;
  }
  function menuButton({ label, title, icon: iconName = "more", items, sm = true, variant = "ghost" }) {
    const btn = button(label || "", { icon: iconName, title, sm, variant });
    btn.setAttribute("aria-haspopup", "menu");
    btn.setAttribute("aria-expanded", "false");
    let handle = null;
    const open = () => {
      if (handle) {
        handle.close();
        return;
      }
      const pop = h("div", { class: "pop", role: "menu", "aria-label": title || label });
      const entries = [];
      for (const item of items()) {
        if (!item) continue;
        if (item === "sep") {
          add(pop, h("div", { class: "pop-sep", role: "separator" }));
          continue;
        }
        const radio = typeof item.checked === "boolean";
        const node = h(
          "button",
          {
            type: "button",
            class: `menu-item${item.danger ? " danger" : ""}`,
            role: radio ? "menuitemradio" : "menuitem",
            "aria-checked": radio ? String(item.checked) : null,
            disabled: item.disabled,
            tabIndex: -1
          },
          item.icon ? icon(item.icon, 14) : null,
          h("span", { class: radio ? "grow" : "", text: item.label }),
          radio ? h("span", { class: "menu-check" }, item.checked ? icon("check", 14) : null) : null
        );
        node.addEventListener("click", () => {
          handle?.close("select");
          Promise.resolve().then(() => item.onSelect?.()).catch(toastError);
        });
        entries.push(node);
        add(pop, node);
      }
      pop.addEventListener("keydown", (event) => {
        const enabled = entries.filter((node) => !node.disabled);
        const at = enabled.indexOf(document.activeElement);
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const next = enabled[(at + (event.key === "ArrowDown" ? 1 : -1) + enabled.length) % enabled.length];
          next?.focus();
        } else if (event.key === "Home") {
          event.preventDefault();
          enabled[0]?.focus();
        } else if (event.key === "End") {
          event.preventDefault();
          enabled[enabled.length - 1]?.focus();
        } else if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          handle?.close("esc");
        } else if (event.key === "Tab") {
          handle?.close("tab");
        }
      });
      handle = openPop(btn, pop, {
        matchWidth: false,
        align: "right",
        onClose: (reason) => {
          handle = null;
          delete btn.refreshDisabled;
          btn.setAttribute("aria-expanded", "false");
          if (reason !== "outside" && reason !== "tab") btn.focus();
        }
      });
      btn.refreshDisabled = () => {
        const current2 = items().filter((item) => item && item !== "sep");
        if (current2.length !== entries.length) return handle?.close();
        entries.forEach((node, index) => {
          node.disabled = Boolean(current2[index].disabled);
          node.querySelector("span").textContent = current2[index].label;
        });
      };
      btn.setAttribute("aria-expanded", "true");
      (entries.find((node) => !node.disabled && node.getAttribute("aria-checked") === "true") || entries.find((node) => !node.disabled) || pop).focus?.();
    };
    btn.setIcon = (name) => btn.querySelector("svg.icon")?.replaceWith(icon(name, sm ? 14 : 16));
    btn.addEventListener("click", open);
    btn.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" && !handle) {
        event.preventDefault();
        open();
      }
    });
    return btn;
  }
  function dialog({ title, body, footer, cls = "", onClose }) {
    const titleId = uid("dt");
    const el = h("dialog", { class: `dlg ${cls}`, "aria-labelledby": titleId });
    let result;
    const close = (value) => {
      result = value;
      if (el.open) el.close();
      else finish();
    };
    let done;
    const closed = new Promise((resolve) => {
      done = resolve;
    });
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (toastHost && el.contains(toastHost)) document.body.append(toastHost);
      el.remove();
      onClose?.(result);
      done(result);
    };
    const bodyEl = h("div", { class: "dlg-body" }, body);
    const footEl = footer ? h("div", { class: "dlg-foot" }, footer) : null;
    add(
      el,
      h(
        "div",
        { class: "dlg-head" },
        h("h2", { id: titleId, text: title }),
        h("button", { type: "button", class: "btn btn-ghost btn-icon btn-sm", "aria-label": t("common.close"), onclick: () => close(void 0) }, icon("x", 16))
      ),
      bodyEl,
      footEl
    );
    el.addEventListener("close", finish);
    add(document.body, el);
    try {
      el.showModal();
    } catch {
      el.setAttribute("open", "");
    }
    return { el, body: bodyEl, foot: footEl, close, closed };
  }
  function confirmDialog({ title, message, confirm, danger = false, cancel }) {
    return new Promise((resolve) => {
      const ok = button(confirm || t("common.confirm"), { variant: danger ? "danger" : "primary", onClick: () => dlg.close(true) });
      const no = button(cancel || t("common.cancel"), { onClick: () => dlg.close(false) });
      const dlg = dialog({
        title,
        cls: "narrow",
        body: h("p", { class: "muted", text: message }),
        footer: [no, ok],
        onClose: (value) => resolve(value === true)
      });
      no.focus();
    });
  }
  function promptDialog({ title, label, value = "", placeholder, confirm, hint }) {
    return new Promise((resolve) => {
      const id = uid("in");
      const input = h("input", { class: "input", id, type: "text", value, placeholder, maxLength: 80 });
      const submit = () => {
        const text = input.value.trim();
        if (!text) {
          input.setAttribute("aria-invalid", "true");
          input.focus();
          return;
        }
        dlg.close(text);
      };
      const form = h("form", { class: "stack", onsubmit: (event) => {
        event.preventDefault();
        submit();
      } }, h("div", { class: "field" }, h("label", { class: "field-label", htmlFor: id, text: label }), input, hint ? h("div", { class: "field-hint", text: hint }) : null));
      const dlg = dialog({
        title,
        cls: "narrow",
        body: form,
        footer: [button(t("common.cancel"), { onClick: () => dlg.close(null) }), button(confirm || t("common.save"), { variant: "primary", onClick: submit })],
        onClose: (result) => resolve(typeof result === "string" ? result : null)
      });
      input.focus();
      input.select();
    });
  }
  async function tryClipboard(text) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
    }
    try {
      const area = h("textarea", { style: "position:fixed;left:-999px;top:0;opacity:0", value: text, readOnly: true, "aria-hidden": "true", tabIndex: -1 });
      (document.querySelector("dialog[open]") || document.body).append(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
  async function copyText(text, { title } = {}) {
    if (!text) return;
    if (await tryClipboard(text)) {
      toast(t("common.copied"), "ok");
      return;
    }
    textDialog({ title: title || t("common.copy"), text, note: t("copy.blocked") });
  }
  function textDialog({ title, text, note, save: save2 }) {
    const area = h("textarea", { class: "textarea mono", readOnly: true, rows: 16, value: text, "aria-label": title, spellcheck: false, style: "min-height:300px" });
    const footer = [];
    const savedLine = h("div", { class: "saved-path", role: "status", hidden: true });
    if (save2) {
      const download = button(t("common.download"), { icon: "download", onClick: async () => {
        download.disabled = true;
        try {
          const { path } = await save2();
          mount(
            savedLine,
            icon("check", 14),
            h("span", { class: "saved-label", text: t("export.savedTo") }),
            h("span", { class: "mono ellipsis grow", text: path, title: path }),
            button(t("export.copyPath"), { sm: true, icon: "copy", onClick: async () => {
              if (await tryClipboard(path)) {
                toast(t("export.pathCopied"), "ok");
                dlg.close();
              } else toast(t("copy.blocked"), "info");
            } })
          );
          savedLine.hidden = false;
        } catch (error) {
          toast(`${t("export.saveFailed")}\uFF1A${error.message || error}`, "error");
        } finally {
          download.disabled = false;
        }
      } });
      footer.push(download);
    }
    footer.push(button(t("common.copy"), { icon: "copy", variant: "primary", onClick: async () => {
      if (await tryClipboard(text)) toast(t("common.copied"), "ok");
      else {
        area.focus();
        area.select();
        toast(t("copy.blocked"), "info");
      }
    } }));
    const dlg = dialog({ title, cls: "wide", body: [note ? h("p", { class: "note", text: note }) : null, area, savedLine], footer });
    area.focus();
    area.select();
    return dlg;
  }
  function tabs({ items, value, onChange, label }) {
    const el = h("div", { class: "tabs", role: "tablist", "aria-label": label });
    let current2 = value;
    const buttons = items.map((item) => h(
      "button",
      { type: "button", class: "tab", role: "tab", dataset: { id: String(item.id) } },
      h("span", { text: item.label }),
      item.badge !== void 0 && item.badge !== null ? h("span", { class: "mono", text: String(item.badge) }) : null
    ));
    const paint = () => buttons.forEach((btn, index) => {
      const selected = items[index].id === current2;
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.tabIndex = selected ? 0 : -1;
    });
    const pick = (index, focus) => {
      if (focus) buttons[index].focus();
      if (items[index].id === current2) return;
      current2 = items[index].id;
      paint();
      onChange?.(current2);
    };
    buttons.forEach((btn, index) => {
      btn.addEventListener("click", () => pick(index, false));
      btn.addEventListener("keydown", (event) => {
        const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (step) {
          event.preventDefault();
          pick((index + step + items.length) % items.length, true);
        } else if (event.key === "Home") {
          event.preventDefault();
          pick(0, true);
        } else if (event.key === "End") {
          event.preventDefault();
          pick(items.length - 1, true);
        }
      });
    });
    add(el, ...buttons);
    paint();
    el.set = (next) => {
      current2 = next;
      paint();
    };
    return el;
  }
  function field(label, control, hint, { full = false, error } = {}) {
    const id = control.id || uid("f");
    const target = control.matches?.("input,select,textarea") ? control : control.querySelector?.("input,select,textarea");
    const labelId = uid("fl");
    let labelEl;
    if (target && !control.matches?.(".seg")) {
      if (!target.id) target.id = id;
      labelEl = h("label", { class: "field-label", htmlFor: target.id, id: labelId, text: label });
    } else {
      labelEl = h("span", { class: "field-label", id: labelId, text: label });
      control.setAttribute?.("aria-labelledby", labelId);
    }
    const hintEl = h("div", { class: "field-hint", text: hint || "", hidden: !hint });
    const el = h("div", { class: `field${full ? " full" : ""}` }, labelEl, control, hintEl, error ? h("div", { class: "field-error", text: error }) : null);
    el.setHint = (text) => {
      hintEl.textContent = text || "";
      hintEl.hidden = !text;
    };
    return el;
  }
  function passwordInput({ value = "", placeholder, aria, id }) {
    const input = h("input", { class: "input mono", type: "password", value, placeholder, autocomplete: "off", spellcheck: false, "aria-label": aria, id });
    const btn = h("button", { type: "button", class: "btn btn-ghost btn-icon", "aria-label": t("common.show"), "aria-pressed": "false" }, icon("eye", 14));
    btn.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.setAttribute("aria-pressed", show ? "true" : "false");
      btn.setAttribute("aria-label", show ? t("common.hide") : t("common.show"));
      mount(btn, icon(show ? "eyeoff" : "eye", 14));
    });
    const el = h("div", { class: "input-wrap" }, input, btn);
    el.input = input;
    return el;
  }
  function kvEditor(initial = {}, { keyPlaceholder, valuePlaceholder, addLabel } = {}) {
    const rows = h("div", { class: "kvrows" });
    const addRow = (key = "", value = "") => {
      const row = h(
        "div",
        { class: "kvrow" },
        h("input", { class: "input input-sm mono", type: "text", value: key, placeholder: keyPlaceholder || "header-name", "aria-label": t("kv.name"), spellcheck: false, autocomplete: "off" }),
        h("input", { class: "input input-sm mono", type: "text", value, placeholder: valuePlaceholder || "value", "aria-label": t("kv.value"), spellcheck: false, autocomplete: "off" }),
        button("", { icon: "x", title: t("common.remove"), sm: true, variant: "ghost", onClick: () => row.remove() })
      );
      add(rows, row);
      return row;
    };
    for (const [key, value] of Object.entries(initial || {})) addRow(key, String(value));
    const el = h(
      "div",
      { class: "stack" },
      rows,
      h("div", {}, button(addLabel || t("kv.add"), { icon: "plus", sm: true, variant: "ghost", onClick: () => addRow().querySelector("input").focus() }))
    );
    el.get = () => {
      const out = {};
      for (const row of rows.children) {
        const [key, value] = row.querySelectorAll("input");
        const name = key.value.trim();
        if (name) out[name] = value.value;
      }
      return out;
    };
    return el;
  }
  function skeleton(rows = 6, widths = [18, 30, 14, 22]) {
    return h(
      "div",
      { class: "list", "aria-busy": "true", "aria-label": t("common.loading") },
      Array.from({ length: rows }, (_, r) => h(
        "div",
        { class: "skel-row" },
        widths.map((width, i) => h("span", { class: "skel", style: { width: `${Math.max(8, width - (r * 7 + i * 3) % 9)}%`, animationDelay: `${r * 60 % 400}ms` } }))
      ))
    );
  }
  var emptyArts = /* @__PURE__ */ new Set();
  var sweepTimer = 0;
  function sweepEmptyArt() {
    for (const item of [...emptyArts]) {
      if (item.canvas.isConnected) continue;
      item.handle.destroy();
      emptyArts.delete(item);
    }
  }
  function empty(text, action, kind = "generic") {
    const canvas = h("canvas", { class: "empty-art", "aria-hidden": "true" });
    const handle = mountEmptyArt(canvas, kind, { getTheme: () => document.documentElement.dataset.theme, getVariant: () => null });
    emptyArts.add({ canvas, handle });
    clearTimeout(sweepTimer);
    sweepTimer = setTimeout(sweepEmptyArt, 0);
    return h("div", { class: "empty" }, canvas, h("p", { text }), action || null);
  }
  var goneTag = (status) => h("span", { class: "chip off", text: t(status === "hidden" ? "provider.hidden" : "provider.gone") });
  var keyLabel = (key) => key?.account ? `${key.name}${key.plan ? ` \xB7 ${key.plan}` : ""}` : `${key?.name || t("detect.keyUnnamed")} \xB7 ${key?.hint || "\u2026"}`;
  var KEY_SPREAD = "*spread";
  var KEY_EACH = "*each";
  function keyControl({ provider, value, onChange, cls, spread = false, each = false }) {
    const accounts = provider?.kind === "gateway";
    const keys = provider ? accounts ? (provider.keys || []).filter((key) => key.account) : provider.keys || [] : [];
    if (accounts && keys.length >= 2) {
      const canEach = each;
      return { mode: "select", el: select({
        aria: t("detect.account"),
        cls,
        value: canEach && value === KEY_EACH || keys.some((key) => key.id === value) ? value : "",
        options: [
          { value: "", label: t("detect.acctAuto") },
          ...canEach ? [{ value: KEY_EACH, label: t("detect.acctEach", { n: keys.length }) }] : [],
          ...keys.map((key) => ({ value: key.id, label: keyLabel(key) }))
        ],
        onChange
      }) };
    }
    if (keys.length >= 2) {
      const usable = keys.filter((key) => !key.off).length;
      const withCap = (key) => key.concurrency ? `${keyLabel(key)} \xB7 ${t("detect.keyCap", { n: key.concurrency })}` : keyLabel(key);
      const canSpread = spread && usable >= 2;
      return { mode: "select", el: select({
        aria: t("detect.key"),
        cls,
        value: canSpread && value === KEY_SPREAD || keys.some((key) => key.id === value && !key.off) ? value : "",
        options: [
          { value: "", label: t("detect.keyAuto") },
          ...canSpread ? [{ value: KEY_SPREAD, label: t("detect.keySpread", { n: usable }) }] : [],
          ...keys.map((key) => ({ value: key.id, label: key.off ? t("detect.keyOff", { label: keyLabel(key) }) : withCap(key), disabled: Boolean(key.off) }))
        ],
        onChange
      }) };
    }
    if (keys.length === 1) return { mode: "single", el: h("div", { class: `static-value mono ${cls || ""}`, text: keyLabel(keys[0]), title: keyLabel(keys[0]) }) };
    return { mode: "none", el: null };
  }
  function errorState(what, error, retry) {
    return h(
      "div",
      { class: "empty error", role: "alert" },
      h("p", { text: what }),
      h("p", { class: "why", text: errorText(error) }),
      retry ? button(t("common.retry"), { icon: "refresh", onClick: retry }) : null
    );
  }
  function verdictBadge(verdict, label) {
    const v = verdict || "none";
    const text = label && typeof label === "object" ? label[getLang()] || label.zh || label.en : typeof label === "string" ? label : "";
    return h("span", { class: "verdict", dataset: { v } }, icon(`v-${v}`, 14), h("span", { text: text || t(`verdict.${v}`) }));
  }
  function statusBadge(status, label) {
    return h("span", { class: "status", dataset: { s: status }, text: label });
  }

  // ui/views/detect.js
  var detect_exports = {};
  __export(detect_exports, {
    adoptBatch: () => adoptBatch,
    mount: () => mount2,
    prefillGroup: () => prefillGroup,
    prefillTarget: () => prefillTarget
  });

  // ui/components/config.js
  function configForm({ value, onChange, models, caps = false }) {
    const modelList = () => (typeof models === "function" ? models() : []) || [];
    let config = normalizeConfig(value);
    const change = (patch2) => {
      config = { ...config, ...patch2 };
      if (!effortOptions(config.client, config.api).some((item) => item.value === config.effort)) config.effort = "medium";
      paint();
      onChange?.(config);
    };
    const api2 = segmented({
      value: config.api,
      onChange: (v) => change({ api: v }),
      options: [
        { value: "auto", label: t("api.auto") },
        { value: "chat_completions", label: "Chat Completions" },
        { value: "responses", label: "Responses" },
        { value: "messages", label: "Messages" },
        { value: "gemini", label: "Gemini" }
      ]
    });
    const apiField = field(t("cfg.api"), api2, "");
    const builtinClients = ["standard", "claude-code", "codex", "antigravity"];
    const extraClients = (state.clients || []).filter((client2) => !builtinClients.includes(client2.id));
    const client = segmented({
      value: config.client,
      onChange: (v) => change({ client: v }),
      options: [
        { value: "standard", label: t("client.standard") },
        { value: "claude-code", label: "Claude Code" },
        { value: "codex", label: "Codex" },
        { value: "antigravity", label: "Antigravity" },
        ...extraClients.map((item) => ({ value: item.id, label: item.name || item.id })),
        { value: "match", label: t("client.match") }
      ]
    });
    const mode = segmented({
      value: config.clientMode,
      onChange: (v) => change({ clientMode: v }),
      label: t("cfg.clientMode"),
      options: [{ value: "lite", label: "lite", title: t("cfg.clientMode.lite") }, { value: "full", label: "full", title: t("cfg.clientMode.full") }]
    });
    const clientField = field(t("cfg.client"), h("div", { class: "row wrap" }, client, mode), t("cfg.client.note"));
    client.setAttribute("aria-label", t("cfg.client"));
    const effortSlot = h("div", {});
    let effort = null;
    let effortKey = "";
    const paintEffort = () => {
      const list = modelList();
      const options = effortOptions(config.client, config.api, list);
      const capped = ["xhigh", "max"].includes(config.effort) && list.some((model) => CARBON.test(String(model || "")));
      effortField?.setHint(capped ? t(allCarbon(list) ? "cfg.effort.carbonAll" : "cfg.effort.carbonSome") : t("cfg.effort.hint"));
      const key = options.map((item) => `${item.value}:${item.label}`).join("|");
      if (key !== effortKey) {
        effortKey = key;
        effort = segmented({ value: config.effort, onChange: (v) => change({ effort: v }), options });
        effort.setAttribute("aria-label", t("cfg.effort"));
        effortSlot.replaceChildren(effort);
      }
      effort.set(capped && allCarbon(list) ? "high" : config.effort);
    };
    var effortField = field(t("cfg.effort"), effortSlot, t("cfg.effort.hint"));
    const tier = segmented({
      value: config.serviceTier,
      onChange: (v) => change({ serviceTier: v }),
      options: [{ value: "flex", label: "Flex" }, { value: "default", label: t("cfg.tier.default") }, { value: "fast", label: "Fast" }, { value: "ultrafast", label: "Ultrafast" }]
    });
    const tierField = field(t("cfg.tier"), tier, "");
    const rounds = segmented({
      value: config.rounds,
      onChange: (v) => change({ rounds: v }),
      options: [1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n) }))
    });
    const roundsField = field(t("cfg.rounds"), rounds, "");
    const timeout = h("input", { class: "input input-num mono", type: "number", min: 5, max: 3600, step: 5, value: String(config.timeoutSec ?? 120) });
    timeout.addEventListener("change", () => {
      const seconds = Math.round(Number(timeout.value));
      if (Number.isFinite(seconds) && seconds >= 5 && seconds <= 3600) change({ timeoutSec: seconds });
      else timeout.value = String(config.timeoutSec);
    });
    const timeoutField = field(t("cfg.timeout"), timeout, t(caps ? "cfg.timeout.hint.caps" : "cfg.timeout.hint"));
    const stream = toggle({ label: t("cfg.stream"), hint: t("cfg.stream.hint"), checked: config.stream, onChange: (v) => change({ stream: v }) });
    const parallel = toggle({ label: t("cfg.parallel"), hint: t("cfg.parallel.hint"), checked: config.parallel, onChange: (v) => change({ parallel: v }) });
    const lenient = toggle({ label: t("cfg.lenient"), hint: t("cfg.lenient.hint"), checked: config.lenient, onChange: (v) => change({ lenient: v }) });
    const autoVerify = toggle({ label: t("cfg.autoVerify"), hint: t("cfg.autoVerify.hint"), checked: config.autoVerify, onChange: (v) => change({ autoVerify: v }) });
    function paint() {
      api2.set(config.api);
      client.set(config.client);
      mode.set(config.clientMode);
      mode.hidden = config.client === "standard";
      paintEffort();
      tier.set(config.serviceTier);
      rounds.set(config.rounds);
      if (document.activeElement !== timeout) timeout.value = String(config.timeoutSec ?? DEFAULT_CONFIG.timeoutSec);
      stream.set(config.stream);
      parallel.set(config.parallel);
      lenient.set(config.lenient);
      autoVerify.set(config.autoVerify);
      apiField.setHint(t(`cfg.api.hint.${config.api}`));
      tierField.setHint(config.serviceTier === "default" ? t("cfg.tier.hint.default") : t("cfg.tier.hint.set", { v: config.serviceTier }));
      roundsField.setHint(t("cfg.rounds.hint", { n: config.rounds * 3 }));
    }
    const el = h(
      "div",
      { class: "stack gap-16" },
      // 两栏：左 = 接口协议 / 客户端方式 / 推理强度；右 = 服务等级 / 检测轮数 / 超时。窄了就按这个顺序叠成一栏。
      h(
        "div",
        { class: "cfg-cols" },
        h("div", { class: "cfg-col" }, apiField, clientField, effortField),
        h("div", { class: "cfg-col" }, tierField, caps ? null : roundsField, timeoutField)
      ),
      caps ? null : h("hr", { class: "divider" }),
      caps ? null : h("div", { class: "cfg-toggles four" }, stream, parallel, lenient, autoVerify)
    );
    el.set = (next) => {
      config = normalizeConfig(next);
      paint();
    };
    el.get = () => ({ ...config });
    el.refresh = () => paintEffort();
    paint();
    return el;
  }

  // ui/components/sample.js
  function sampleCard({ index, readOnly = false, actions = {} }) {
    let challenge = null;
    let sample = null;
    let timer = 0;
    let open = false;
    const badgeSlot = h("span", {});
    const retryChip = h("span", { class: "chip small", hidden: true });
    const errorMessage = () => sample?.error || (sampleStatus(sample) === "short" ? t("sample.shortNote", { n: sample.count ?? 0 }) : "");
    const copyableReply = () => sample?.rawText || sample?.text || (isFailedSample(sample) ? errorMessage() : "");
    const menu = menuButton({
      title: t("sample.menu"),
      items: () => [
        readOnly ? null : { label: t("sample.swapPrompt"), icon: "refresh", disabled: !actions.canSwap?.(index), onSelect: () => actions.swapPrompt?.(index) },
        readOnly ? null : { label: t(!sample || isFailedSample(sample) ? "sample.submit" : "sample.resample"), icon: "play", disabled: !actions.canResample?.(index), onSelect: () => actions.resample?.(index) },
        { label: t("sample.copyReply"), icon: "copy", disabled: !copyableReply(), onSelect: () => copyText(copyableReply(), { title: t("sample.copyReply") }) }
      ]
    });
    const langChip = h("span", { class: "chip lang" });
    const expected = h("span", { class: "mono small faint" });
    const promptEl = h("p", { class: "scard-prompt" });
    const expandBtn = button(t("common.expand"), { sm: true, variant: "ghost", onClick: () => {
      open = !open;
      promptEl.classList.toggle("open", open);
      expandBtn.setAttribute("aria-expanded", open ? "true" : "false");
      expandBtn.querySelector("span").textContent = open ? t("common.collapse") : t("common.expand");
    } });
    expandBtn.setAttribute("aria-expanded", "false");
    const copyBtn = button("", { icon: "copy", sm: true, variant: "ghost", title: t("sample.copyPrompt"), onClick: () => copyText(challenge?.prompt || "", { title: t("sample.copyPrompt") }) });
    const canvas = document.createElement("canvas");
    const readout = h("span", {});
    const field2 = new LineField(canvas, {
      mode: "idle",
      seed: 3 + index * 13,
      onHover: (col) => {
        if (col < 0 || field2.o.mode !== "dist") {
          readout.textContent = "";
          return;
        }
        const bins = field2.geo?.n || 71;
        const size = 355 / bins;
        const from = Math.floor(col * size) + 1;
        const to = Math.min(355, Math.floor((col + 1) * size));
        const n = (field2.o.numbers || []).filter((v) => v >= from && v <= to).length;
        readout.textContent = `x ${from}\u2013${to} \xB7 n ${n}`;
      }
    });
    const idleTag = h("div", { class: "idle-tag" }, h("span", {}));
    const axis = h("div", { class: "axis" }, h("span", { text: "1" }), readout, h("span", { text: "355" }));
    const box = h("div", { class: "field-box" }, canvas, axis, idleTag);
    const nums = h("div", { class: "scard-nums", tabIndex: 0, role: "group", "aria-label": t("sample.reply") });
    const err = h("div", { class: "scard-err", role: "alert", hidden: true });
    const warn = h("div", { class: "note warn", hidden: true }, icon("warn", 14), h("span", { text: t("sample.anomalous") }));
    const stats = h("span", { class: "grow" });
    const retry = button(t("common.retry"), { sm: true, variant: "ghost", icon: "refresh", title: t("sample.submit"), onClick: () => actions.resample?.(index) });
    const meta = h("span", { class: "mono small faint ellipsis" });
    const el = h(
      "article",
      { class: "scard", "aria-label": t("sample.title", { n: index + 1 }) },
      h("header", { class: "scard-head" }, h("h3", { text: t("sample.title", { n: index + 1 }) }), badgeSlot, retryChip, h("span", { class: "grow" }), menu),
      h(
        "div",
        { class: "scard-body" },
        h(
          "section",
          { class: "scard-sec" },
          h("div", { class: "scard-sec-head" }, h("span", { class: "label", text: t("sample.prompt") }), langChip, expected, h("span", { class: "grow" }), copyBtn, expandBtn),
          promptEl
        ),
        h(
          "section",
          { class: "scard-sec" },
          h("div", { class: "scard-sec-head" }, h("span", { class: "label", text: t("sample.reply") }), h("span", { class: "grow" }), meta),
          box,
          nums,
          err,
          warn
        )
      ),
      h("footer", { class: "scard-foot" }, stats, retry)
    );
    function paintStats() {
      stats.textContent = sample && statsLine(sample) || t("sample.noStats");
    }
    function paint() {
      const status = sampleStatus(sample);
      const live = isLiveStatus(status);
      badgeSlot.replaceChildren(statusBadge(status, t(`sample.status.${status}`)));
      const retried = Number(sample?.retries) || 0;
      retryChip.hidden = !retried;
      retryChip.textContent = retried ? t("sample.retried", { n: retried }) : "";
      const reasons = Array.isArray(sample?.retryErrors) ? sample.retryErrors : sample?.retryError ? [sample.retryError] : [];
      retryChip.title = reasons.map((reason, i) => `${i + 1}. ${reason}`).join("\n");
      langChip.textContent = challenge ? langName(challenge.lang) : "";
      langChip.hidden = !challenge;
      const want = challenge?.expected_count ?? sample?.expectedCount ?? null;
      expected.textContent = want ? t("sample.expected", { n: want }) : "";
      promptEl.textContent = challenge?.prompt || t("sample.noPrompt");
      copyBtn.disabled = !challenge?.prompt;
      expandBtn.disabled = !challenge?.prompt;
      const numbers = numbersOf(sample);
      if (!numbers.length && (status === "idle" || live)) {
        field2.set({ mode: "idle", numbers: [], live: false });
        idleTag.hidden = false;
        idleTag.firstChild.textContent = live && retried ? t("sample.retrying", { n: retried }) : status === "idle" ? t("sample.waiting") : status === "requesting" ? t("sample.requesting") : t("sample.firstToken");
        axis.hidden = true;
      } else {
        field2.set({ mode: "dist", numbers, live: status === "streaming" });
        idleTag.hidden = true;
        axis.hidden = false;
      }
      const text = sample ? sample.text ?? sample.rawText ?? "" : "";
      if (nums.textContent !== text) {
        const stick = nums.scrollTop + nums.clientHeight >= nums.scrollHeight - 24;
        nums.textContent = text;
        if (live && stick) nums.scrollTop = nums.scrollHeight;
      }
      const failed = status === "error" || status === "short";
      const message = errorMessage();
      err.hidden = !(failed && message);
      err.textContent = failed ? message : "";
      const odd = Boolean(sample?.anomalous);
      warn.hidden = !odd;
      if (odd) el.dataset.warn = "";
      else delete el.dataset.warn;
      const bits = [];
      if (sample?.responseModel) bits.push(sample.responseModel);
      if (typeof sample?.httpStatus === "number" && sample.httpStatus >= 400) bits.push(`HTTP ${sample.httpStatus}`);
      meta.textContent = bits.join(" \xB7 ");
      meta.title = sample?.responseModel ? t("sample.responseModel") : "";
      paintStats();
      clearInterval(timer);
      timer = 0;
      if (live) {
        timer = setInterval(() => {
          if (!el.isConnected) {
            clearInterval(timer);
            timer = 0;
            return;
          }
          paintStats();
        }, 200);
      }
    }
    el.update = (next = {}) => {
      if ("readOnly" in next) readOnly = next.readOnly;
      if ("challenge" in next) challenge = next.challenge || null;
      if ("sample" in next) sample = next.sample || null;
      paint();
      el.refreshActions();
    };
    el.refreshActions = () => {
      retry.hidden = readOnly || !isFailedSample(sample);
      retry.disabled = retry.hidden || !actions.canResample?.(index);
      menu.refreshDisabled?.();
    };
    paint();
    el.refreshActions();
    return el;
  }

  // ui/components/result.js
  var TOP_N = 8;
  var glide = 0;
  function scrollParent(node) {
    for (let el = node.parentElement; el; el = el.parentElement) {
      const style = getComputedStyle(el);
      if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight) return el;
    }
    return document.scrollingElement || document.documentElement;
  }
  function glideTo(target, duration = 520) {
    const box = scrollParent(target);
    const root = box === document.scrollingElement || box === document.documentElement;
    const top = root ? 0 : box.getBoundingClientRect().top;
    const from = box.scrollTop;
    const max = box.scrollHeight - box.clientHeight;
    const to = Math.max(0, Math.min(max, from + target.getBoundingClientRect().top - top - 12));
    if (Math.abs(to - from) < 2) return;
    cancelAnimationFrame(glide);
    const stop = () => {
      cancelAnimationFrame(glide);
      glide = 0;
      for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) box.removeEventListener(type, stop);
    };
    for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) box.addEventListener(type, stop, { passive: true });
    const start = performance.now();
    const ease = (x) => 1 - Math.pow(1 - x, 3);
    const step = (now) => {
      const k = Math.min(1, (now - start) / duration);
      box.scrollTop = from + (to - from) * ease(k);
      if (k < 1) glide = requestAnimationFrame(step);
      else stop();
    };
    glide = requestAnimationFrame(step);
  }
  var asVerdict = (value) => value && typeof value === "object" ? value : value ? { verdict: value } : null;
  function resultStage(run) {
    if (!run || isActive(run)) return null;
    if (run.verdict || run.analysis || run.error || run.protocolIssue) return "result";
    return run.status === "done" ? "unverified" : null;
  }
  function protocolNotice(run) {
    const issue = protocolIssueOf(run);
    if (!issue) return null;
    const provider = run.target?.providerName || run.target?.providerId || t("detect.provider");
    const preflight = issue.stage === "configuration";
    const alternatives = (issue.available || []).filter((api2) => api2 !== issue.api).map(apiLabel);
    return h(
      "div",
      { class: "protocol-notice", role: "alert" },
      icon("warn", 22),
      h(
        "div",
        { class: "stack gap-4" },
        h("h3", { text: t("result.protocolTitle", { provider, api: apiLabel(issue.api) }) }),
        h("p", { text: t(preflight ? "result.protocolNotSent" : "result.protocolRejected") }),
        preflight ? h("p", { text: alternatives.length ? t("result.protocolAvailable", { apis: alternatives.join(" / ") }) : t("result.protocolChange") }) : null
      )
    );
  }
  async function exportRuns(ids) {
    const data2 = await api.exportRuns(ids);
    const text = JSON.stringify(data2, null, 2);
    textDialog({ title: t("export.title"), text, note: t("export.note"), save: () => api.saveExport(ids) });
  }
  function rankingList(analysis, { verdict, expanded = false, onToggle } = {}) {
    const results = analysis?.results || [];
    if (!results.length) return h("p", { class: "note", text: t("result.noRanking") });
    const shown = expanded ? results : results.slice(0, TOP_N);
    const claimedRank = verdict && "claimedRank" in verdict ? verdict.claimedRank : results.findIndex((item) => item.model === verdict?.matched?.model) + 1;
    const scored = results.some((item) => typeof item.probability === "number");
    const list = h("div", { class: "rank", role: "list" });
    shown.forEach((item, index) => {
      const p = typeof item.probability === "number" ? item.probability : null;
      const row = h(
        "div",
        { class: "rank-row", role: "listitem" },
        h("span", { class: "idx", text: String(index + 1).padStart(2, "0") }),
        h("span", { class: "name ellipsis", text: item.display_name || item.model, title: item.model }),
        h("span", { class: "fam faint small ellipsis", text: item.family_name || item.family || "" }),
        scored && p !== null ? ticks(p, { count: 24 }) : h("span", {}),
        h("span", { class: "pct", text: p === null ? "\u2014" : fmtPct(p) })
      );
      if (index === 0) {
        row.dataset.top = "";
        if (verdict?.verdict) row.dataset.v = verdict.verdict;
      }
      if (index + 1 === claimedRank) row.dataset.claimed = t("result.claimedTag");
      add(list, row);
    });
    if (results.length > TOP_N) {
      add(list, button(
        expanded ? t("result.showTop", { n: TOP_N }) : t("result.showAll", { n: results.length }),
        { variant: "ghost", sm: true, cls: "rank-more", onClick: () => onToggle?.(!expanded) }
      ));
    }
    return list;
  }
  function resultPanel({ readOnly = false, onVerify, onReveal } = {}) {
    let run = null;
    let tab = "all";
    let expanded = false;
    let lastKey = "";
    const body = h("div", { class: "panel-body" });
    const headActions = h("div", { class: "row gap-4" });
    const tabSlot = h("div", {});
    const el = h(
      "section",
      { class: "panel result", "aria-label": t("result.title") },
      h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("result.title") }), h("span", { class: "grow" }), headActions),
      tabSlot,
      body
    );
    const keyOf = () => {
      if (!run) return "none";
      const samples = (run.rounds || []).map((round) => (round.samples || []).map((s) => s ? s.state : "-").join("")).join("|");
      return [run.id, run.status, tab, expanded, getLang(), run.verdict?.verdict, run.verdict?.probability, run.analysis ? 1 : 0, run.error || "", samples, run.finishedAt || "", (run.notes || []).length].join("~");
    };
    function paint() {
      const key = keyOf();
      if (key === lastKey) return;
      lastKey = key;
      headActions.replaceChildren();
      tabSlot.replaceChildren();
      body.replaceChildren();
      if (!run) {
        add(body, h("p", { class: "note", text: t("result.empty") }));
        return;
      }
      add(
        headActions,
        button(t("result.export"), { sm: true, variant: "ghost", icon: "download", onClick: () => exportRuns([run.id]) }),
        readOnly ? null : h("a", { class: "btn btn-ghost btn-sm", href: `#/history/${encodeURIComponent(run.id)}` }, icon("arrow", 14), h("span", { text: t("result.openHistory") }))
      );
      const active = isActive(run);
      const { valid, total } = validSamples(run);
      const fallback = run.apiFallback?.from && run.apiFallback?.to ? t("result.apiFallback", { from: apiLabel(run.apiFallback.from), to: apiLabel(run.apiFallback.to) }) : "";
      const issue = protocolNotice(run);
      if (issue) {
        if (fallback) add(body, h("div", { class: "banner-line" }, icon("warn", 14), h("span", { text: fallback })));
        add(body, issue);
        return;
      }
      if (active) {
        add(body, h("p", { class: "note", text: t("result.running", { valid, total }) }));
        return;
      }
      if (run.error && !run.verdict) {
        add(body, h("div", { class: "banner-line error", role: "alert" }, icon("warn", 14), h("span", { text: run.error })));
      }
      for (const note of Array.isArray(run.notes) ? run.notes : []) {
        add(body, h("div", { class: "banner-line" }, icon("warn", 14), h("span", { text: String(note) })));
      }
      const rounds = run.rounds || [];
      const multi = rounds.length > 1;
      if (multi) {
        const topModel = run.verdict?.top?.model ?? run.analysis?.prediction ?? null;
        const agree = Number.isFinite(run.analysis?.agreement) ? Math.round(run.analysis.agreement * rounds.length) : run.analysis?.aggregated?.agree ?? rounds.filter((round2) => round2.analysis && round2.analysis.prediction === topModel).length;
        add(tabSlot, h(
          "div",
          { class: "row", style: "padding:0 14px" },
          tabs({
            label: t("result.rounds"),
            value: tab,
            items: [{ id: "all", label: t("result.round.all") }, ...rounds.map((round2, i) => ({ id: i, label: t("result.round.n", { n: i + 1 }) }))],
            onChange: (next) => {
              tab = next;
              expanded = false;
              paint();
            }
          }),
          h("span", { class: "right small muted nowrap", text: topModel ? t("result.agreement", { k: agree, n: rounds.length, pct: Math.round(agree / rounds.length * 100) }) : "" })
        ));
      } else tab = "all";
      const round = tab === "all" ? null : rounds[tab];
      const analysis = round ? round.analysis : run.analysis;
      const verdict = asVerdict(round ? round.verdict : run.verdict);
      if (!verdict && !analysis) {
        const done = valid > 0;
        add(body, h(
          "div",
          { class: "row wrap" },
          h("p", { class: "note grow", text: done ? t("result.unverified") : t("result.noSamples") }),
          done && !readOnly && onVerify ? button(t("result.verify"), { variant: "primary", onClick: () => onVerify(run) }) : null
        ));
        return;
      }
      const v = verdict?.verdict || "none";
      const top = verdict?.top || (analysis?.results?.[0] ? { model: analysis.results[0].model, display_name: analysis.results[0].display_name, family: analysis.results[0].family } : null);
      const probability = verdict?.probability ?? analysis?.probability ?? null;
      const numbers = round ? (round.samples || []).flatMap((s) => numbersOf(s)) : poolNumbers(run);
      const topName = top?.display_name || top?.model || t("result.noTop");
      add(body, h(
        "div",
        { class: "verdict-banner", dataset: { v } },
        h(
          "div",
          { class: "lead" },
          verdictBadge(v, verdict?.label),
          h("div", { class: "verdict-name", text: topName })
        ),
        h(
          "p",
          { class: "verdict-reason" },
          h("span", { text: verdictReason(verdict) || t(`verdict.reason.${v}`) }),
          fallback ? h("span", { class: "verdict-fallback", text: fallback }) : null
        ),
        h(
          "div",
          { class: "verdict-field" },
          h("div", { class: "scan" }, lineField({ mode: "dist", numbers, ink: `--verdict-${v === "none" ? "unlisted" : v}`, bins: 48, pad: 4 })),
          h("div", { class: "cap" }, h("span", { text: t("result.pooled") }), h("span", { text: `n ${numbers.length}` }))
        )
      ));
      const matched = verdict?.matched;
      const facts2 = h(
        "div",
        { class: "facts" },
        fact2(t("result.claimed"), run.target?.model || "\u2014", true, matched ? matched.display_name : v === "unlisted" ? t("result.claimed.unlisted") : ""),
        fact2(t("result.detected"), top?.display_name || top?.model || "\u2014", false, top?.model && top?.display_name ? top.model : ""),
        fact2(
          t("result.confidence"),
          probability === null ? t("result.rankOnly") : fmtPct(probability),
          true,
          probability !== null && probability < 0.75 ? t("result.lowConfidence") : ""
        ),
        fact2(t("result.validSamples"), round ? `${(round.samples || []).filter((s) => s && (s.state === "done" || s.state === "capped")).length}/${(round.samples || []).length || 3}` : `${valid}/${total}`, true),
        fact2(
          t("result.route"),
          `${apiLabel(run.api || run.config?.api)} \xB7 ${clientLabel(run.client || run.config?.client)}`,
          false,
          run.target?.route === "gateway" ? [t("kind.gateway"), run.routeCheck ? t(`result.routeCheck.${run.routeCheck.status}`) : ""].filter(Boolean).join(" \xB7 ") : run.target?.route === "direct" ? t("kind.key") : ""
        ),
        fact2(t("result.bank"), run.bank?.builtAt ? fmtDate(run.bank.builtAt) : "\u2014", true, run.bank?.sdkVersion ? `SDK ${run.bank.sdkVersion}` : "")
      );
      add(body, facts2);
      if (probability !== null && probability < 0.75 && verdict?.cause !== "route-mismatch") {
        add(body, h("div", { class: "note warn" }, icon("warn", 14), h("span", { text: t("result.lowConfidence.note") })));
      }
      const original = run.routeCheck?.status === "mismatch" ? run.routeCheck.original : null;
      if (original) {
        add(body, h("div", { class: "note warn" }, icon("warn", 14), h("span", { text: t("result.routeCheck.original", {
          top: original.top || "\u2014",
          pct: original.probability === null || original.probability === void 0 ? "\u2014" : fmtPct(original.probability)
        }) })));
      }
      add(body, rankingList(analysis, { verdict, expanded, onToggle: (next) => {
        expanded = next;
        paint();
      } }));
      add(body, h("p", { class: "disclaimer", text: t("result.disclaimer") }));
    }
    function fact2(label, value, mono, sub) {
      return h("div", { class: "fact" }, h("span", { class: "label", text: label }), h("b", { class: mono ? "mono" : "", text: value }), sub ? h("span", { class: "small faint", text: sub }) : null);
    }
    el.update = (next, { revealNew = false } = {}) => {
      const changedRun = next?.id !== run?.id;
      const stage = resultStage(next);
      const reveal = stage && (changedRun ? revealNew : stage !== resultStage(run));
      if (changedRun) {
        tab = "all";
        expanded = false;
      }
      run = next || null;
      paint();
      if (reveal) requestAnimationFrame(() => {
        if (!el.isConnected || run?.id !== next.id || resultStage(run) !== stage) return;
        glideTo(el);
        onReveal?.(run);
      });
    };
    el.refresh = () => {
      lastKey = "";
      paint();
    };
    paint();
    return el;
  }

  // ui/views/detect.js
  var draft = {
    inited: false,
    targets: [],
    presetId: "",
    config: { ...DEFAULT_CONFIG },
    challenges: [],
    promptEdits: /* @__PURE__ */ new Map(),
    loadingPrompts: false,
    dispatching: false,
    pendingSlots: /* @__PURE__ */ new Set(),
    batch: null,
    // { batchId, runIds, revealSelected, revealed: Set<runId> 已经滚到过结果的检测 }
    // 从看板发起的体检：[{ batchId, name, n, runIds }]，按发起先后。体检还在跑时再发起一个，接在同一张目标表的后面；
    // 每个体检在目标表上方各有一条提示。此时“开始检测”重测这些体检目标，全部退出后才回到上面的检测目标。
    checkups: [],
    sharePrompts: true,
    // 多个目标时是否共用同一组提示词
    dismissed: /* @__PURE__ */ new Set(),
    // 退出体检时丢下的批次：它们停下来之前还算“在跑”，不要再接回来
    scrollToActions: false,
    // 从看板 / 定时交过来时：进入检测页后滚到操作栏
    skipped: [],
    // 上一次开始时被跳过的路由组成员：[{ groupId, ref, reason }]
    selected: null,
    round: null,
    // null = 跟随最新一轮
    folded: false
    // 配置面板是否收起
  };
  var findProvider = (id) => state.providers.find((p) => p.id === id || id && p.magpieId === id) || null;
  function defaultTarget(providerId, model) {
    const provider = findProvider(providerId) || state.providers.find((p) => !p.off) || state.providers[0] || null;
    return { providerId: provider?.id || "", keyId: "", model: model ?? provider?.models?.[0]?.id ?? "" };
  }
  var isGroupTarget = (target) => target?.kind === "group";
  function defaultGroupTarget(groupId, onlyRef) {
    const group = groupById(groupId) || state.groups.find((item) => !item.off) || state.groups[0] || null;
    const refs = (group?.members || []).filter((member) => memberUsable(member) && (onlyRef ? member.ref === onlyRef : !member.off)).map((member) => member.ref);
    return { kind: "group", groupId: group?.id || "", refs };
  }
  function initDraft() {
    if (draft.inited) return;
    draft.inited = true;
    const preset = presetById(state.settings.defaultPresetId) || state.presets[0] || null;
    draft.presetId = preset?.id || "";
    draft.config = normalizeConfig(preset?.config);
    draft.targets = [defaultTarget(state.params.provider)];
    adoptActive();
  }
  function adoptActive() {
    if (draft.batch) return;
    const active = [...state.runs.values()].filter((run) => isActive(run) && !draft.dismissed.has(run.batchId || run.id));
    if (!active.length) return;
    const batchOf = (run) => run.batchId || run.id;
    const newest = active.reduce((a, b) => (b.createdAt || 0) > (a.createdAt || 0) ? b : a);
    const members = (id) => active.filter((run) => batchOf(run) === id);
    const first = members(batchOf(newest));
    const checkup = checkupOf(first, batchOf(newest));
    if (!checkup) {
      draft.batch = { batchId: batchOf(newest), runIds: first.map((run) => run.id), revealed: /* @__PURE__ */ new Set() };
      draft.checkups = [];
    } else {
      const ids = [...new Set(active.map(batchOf))];
      const checkups = ids.map((id) => checkupOf(members(id), id)).filter(Boolean).sort((a, b) => a.createdAt - b.createdAt);
      draft.checkups = checkups;
      draft.batch = { batchId: checkups[0].batchId, runIds: checkups.flatMap((item) => item.runIds), revealed: /* @__PURE__ */ new Set() };
    }
    draft.selected = draft.batch.runIds[0];
    draft.round = null;
  }
  function checkupOf(runs, batchId) {
    if (!runs.length || !runs.every((run) => run.origin === "checkup")) return null;
    const first = runs[0];
    const name = first.group?.name || groupById(first.group?.id)?.name || first.target?.providerName || providerById(first.target?.providerId)?.name || "";
    return {
      batchId: batchId || first.batchId || first.id,
      name,
      n: runs.length,
      runIds: runs.map((run) => run.id),
      createdAt: Math.min(...runs.map((run) => Number(run.createdAt) || 0))
    };
  }
  function adoptBatch(runs, batchId, { openDetect = false, append: append2 } = {}) {
    const list = (runs || []).filter((run) => run && run.id);
    if (!list.length) return;
    for (const run of list) if (!state.runs.has(run.id)) setRun(run);
    const id = batchId || list[0].batchId || list[0].id;
    const checkup = checkupOf(list, id);
    const stillRunning = () => draft.checkups.some((item) => item.runIds.some((runId) => isActive(state.runs.get(runId))));
    const join = Boolean(checkup) && Boolean(draft.batch) && draft.checkups.length > 0 && (append2 ?? stillRunning());
    if (join) {
      draft.checkups = [...draft.checkups.filter((item) => item.batchId !== id), checkup];
      draft.batch.runIds = [...draft.batch.runIds.filter((runId) => !checkup.runIds.includes(runId)), ...checkup.runIds];
    } else {
      draft.batch = { batchId: id, runIds: list.map((run) => run.id), revealSelected: true, revealed: /* @__PURE__ */ new Set() };
      draft.checkups = checkup ? [checkup] : [];
      draft.promptEdits = /* @__PURE__ */ new Map();
      draft.selected = list[0].id;
      draft.round = null;
    }
    if (openDetect) {
      draft.scrollToActions = true;
      location.hash = "#/detect";
    }
  }
  function prefillTarget(providerId, model, keyId) {
    initDraft();
    draft.targets = [defaultTarget(providerId, model || void 0)];
    if (keyId) draft.targets[0].keyId = keyId;
    draft.selected = null;
    draft.batch = null;
    draft.checkups = [];
  }
  function prefillGroup(groupId, memberRef) {
    initDraft();
    if (!groupById(groupId)) return;
    draft.targets = [defaultGroupTarget(groupId, memberRef || void 0)];
    draft.selected = null;
    draft.batch = null;
    draft.checkups = [];
  }
  function diff(config, base) {
    const out = {};
    for (const key of Object.keys(config)) if (config[key] !== base[key]) out[key] = config[key];
    return out;
  }
  function configPatch() {
    const preset = presetById(draft.presetId);
    if (!preset) return { ...draft.config };
    return diff(draft.config, { ...DEFAULT_CONFIG, effort: "", ...preset.config });
  }
  var isDirty = () => {
    const preset = presetById(draft.presetId);
    return Boolean(preset) && Object.keys(diff(draft.config, normalizeConfig(preset.config))).length > 0;
  };
  function currentRound(run) {
    const rounds = run?.rounds || [];
    let at = 0;
    rounds.forEach((round, index) => {
      if ((round.samples || []).some(Boolean)) at = index;
    });
    return at;
  }
  function mount2(root, route2) {
    initDraft();
    const wantProvider = route2.query.get("provider");
    const wantGroup = route2.query.get("group");
    if (wantGroup) {
      prefillGroup(wantGroup, route2.query.get("member") || void 0);
      history.replaceState(null, "", "#/detect");
    } else if (wantProvider) {
      prefillTarget(wantProvider, route2.query.get("model") || void 0, route2.query.get("key") || void 0);
      history.replaceState(null, "", "#/detect");
    }
    adoptActive();
    const offs = [];
    const run = () => draft.selected ? state.runs.get(draft.selected) || null : null;
    const batchRuns = () => draft.batch ? draft.batch.runIds.map((id) => state.runs.get(id)).filter(Boolean) : [];
    const running = () => batchRuns().some(isActive);
    const roundOf = (current2) => draft.round ?? currentRound(current2);
    const promptKey = (current2, round) => `${current2.id}:${round}`;
    const slotKey = (current2, round, index) => `${current2?.id || "draft"}:${round}:${index}`;
    const processing = (current2, round, index) => Boolean(isActive(current2) && (!current2.rounds?.[round] || isLiveStatus(sampleStatus(current2.rounds[round].samples?.[index]))));
    const slots = [0, 1, 2];
    function canEdit(index = null, current2 = run(), round = roundOf(current2)) {
      return !draft.dispatching && !draft.loadingPrompts && !state.engineError && (index === null ? slots : [index]).every((slot) => !processing(current2, round, slot) && !draft.pendingSlots.has(slotKey(current2, round, slot)));
    }
    function shownPrompts(current2, round) {
      const originals = current2?.rounds?.[round]?.challenges || draft.challenges;
      const edits = current2 && draft.promptEdits.get(promptKey(current2, round));
      return [0, 1, 2].map((index) => edits?.[index] ?? originals[index] ?? null);
    }
    const targetRows = h("div", { class: "stack" });
    const targetNote = h("div", {});
    const syncInfo = h("span", { class: "small faint" });
    const syncBtn = button(t("detect.sync"), { icon: "refresh", sm: true, onClick: async () => {
      const result2 = await api.syncProviders();
      if (!applyProviders(result2)) emit("providers");
      toast(t("detect.synced", { a: result2?.added ?? 0, u: result2?.updated ?? 0, r: result2?.removed ?? 0 }), "ok");
    } });
    const addBtn = button(t("detect.addTarget"), { icon: "plus", sm: true, variant: "ghost", onClick: () => {
      const last = draft.targets[draft.targets.length - 1];
      draft.targets.push(defaultTarget(last?.providerId));
      renderTargets();
    } });
    const shareToggle = toggle({ label: t("detect.sharePrompts"), hint: t("detect.sharePrompts.hint"), checked: draft.sharePrompts, onChange: (value) => {
      draft.sharePrompts = value;
    } });
    shareToggle.classList.add("share-toggle");
    const targetCount2 = () => draft.targets.reduce((n, target) => n + (isGroupTarget(target) ? target.refs.length : target.keyId === KEY_EACH ? (providerById(target.providerId)?.keys || []).filter((key) => key.account).length : 1), 0);
    const paintShare = () => {
      shareToggle.hidden = targetCount2() < 2;
    };
    const targetPanel2 = h(
      "section",
      { class: "panel", "aria-label": t("detect.target") },
      h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("detect.target") }), h("span", { class: "grow" }), syncInfo, syncBtn),
      h("div", { class: "panel-body" }, targetRows, h("div", { class: "row wrap" }, addBtn), shareToggle, targetNote)
    );
    let groupEstimates = [];
    const targetModels = () => draft.targets.flatMap((target) => {
      if (!isGroupTarget(target)) return target.model ? [target.model] : [];
      return (groupById(target.groupId)?.members || []).filter((member) => target.refs.includes(member.ref)).map((member) => member.model).filter(Boolean);
    });
    let formReady = false;
    const refreshEffort = () => {
      if (formReady) form.refresh();
    };
    function renderTargets() {
      const stamps = state.providers.map((p) => p.syncedAt).filter(Boolean);
      syncInfo.textContent = stamps.length ? t("detect.lastSync", { when: relTime(Math.max(...stamps.map(Number).filter(Number.isFinite), 0) || stamps[0]) }) : "";
      groupEstimates = [];
      if (!state.providers.length && !state.groups.length) {
        mount(targetRows, empty(t("detect.noProviders"), h(
          "div",
          { class: "row" },
          h("a", { class: "btn", href: "#/settings/providers" }, h("span", { text: t("detect.addProvider") }))
        )));
        addBtn.hidden = true;
        targetNote.replaceChildren();
        paintActions();
        return;
      }
      addBtn.hidden = false;
      draft.targets = draft.targets.map((target) => {
        if (isGroupTarget(target)) {
          const group = groupById(target.groupId);
          if (!group) return state.groups.length ? defaultGroupTarget() : defaultTarget();
          const usable = new Set(group.members.filter(memberUsable).map((member) => member.ref));
          target.refs = target.refs.filter((ref) => usable.has(ref));
          return target;
        }
        return providerById(target.providerId) ? target : state.providers.length ? defaultTarget() : defaultGroupTarget();
      });
      mount(targetRows, draft.targets.map((target, index) => targetBlock(target, index)));
      refreshEffort();
      const hits = draft.targets.reduce((n, target) => n + (isGroupTarget(target) ? 0 : overridesFor(state.overrides, target.providerId, target.model).length), 0);
      mount(targetNote, hits ? h("p", { class: "note" }, t("detect.overrideNote", { n: hits }), " ", h("a", { href: "#/settings/presets", text: t("detect.overrideLink") })) : null);
      paintShare();
      paintActions();
    }
    function targetBlock(target, index) {
      const group = isGroupTarget(target);
      const typeField = state.groups.length && state.providers.length ? field(t("detect.targetType"), segmented({
        value: group ? "group" : "provider",
        options: [{ value: "provider", label: t("detect.provider") }, { value: "group", label: t("group.term") }],
        onChange: (value) => {
          draft.targets[index] = value === "group" ? defaultGroupTarget() : defaultTarget();
          renderTargets();
        }
      })) : null;
      typeField?.classList.add("type");
      const removeBtn = draft.targets.length > 1 ? button("", { icon: "x", sm: true, variant: "ghost", title: t("detect.removeTarget"), onClick: () => {
        draft.targets.splice(index, 1);
        renderTargets();
      } }) : null;
      return group ? groupBlock(target, index, typeField, removeBtn) : providerBlock(target, typeField, removeBtn);
    }
    function providerBlock(target, typeField, removeBtn) {
      const provider = providerById(target.providerId);
      const gateway = provider?.kind === "gateway";
      const keyBox = keyControl({ provider, value: target.keyId, each: true, onChange: (id) => {
        target.keyId = id;
        paintShare();
      } });
      const providerBox = combobox({
        value: target.providerId,
        placeholder: t("detect.pickProvider"),
        emptyText: t("detect.noMatch"),
        options: () => [...state.providers.map((p) => ({
          value: p.id,
          label: p.name || p.id,
          sub: t("detect.modelCount", { n: p.models?.length || 0 }),
          // “已停用”只可能是手动添加的供应商自己的开关：magpie 里停用的供应商服务端已经不列出来了。
          chips: [{ text: t(p.kind === "gateway" ? "kind.gateway" : "kind.key"), cls: p.kind === "gateway" ? "" : "accent" }, p.off && p.source === "manual" ? { text: t("common.off"), cls: "off" } : null].filter(Boolean)
        })), ...grayOffProviders().map((p) => ({
          value: p.id,
          label: p.name || p.id,
          sub: t("detect.modelCount", { n: p.models?.length || 0 }),
          disabled: true,
          chips: [{ text: t("provider.hidden"), cls: "off" }]
        }))],
        onChange: (id) => {
          const next = providerById(id);
          target.providerId = id;
          target.keyId = "";
          target.model = next?.models?.[0]?.id || "";
          renderTargets();
        }
      });
      const modelBox = combobox({
        value: target.model,
        free: true,
        mono: true,
        placeholder: t("detect.pickModel"),
        emptyText: t("detect.noModels"),
        options: () => (providerById(target.providerId)?.models || []).map((m) => ({ value: m.id, label: m.id, sub: m.name && m.name !== m.id ? m.name : "" })),
        onChange: (id) => {
          target.model = id;
          renderTargets();
        }
      });
      const modelField = field(t("detect.model"), modelBox, gateway ? t("detect.gatewayHint") : "");
      modelField.classList.add("wide");
      return h("div", { class: "target" }, h(
        "div",
        { class: "target-row" },
        typeField,
        field(t("detect.provider"), providerBox),
        keyBox.el ? field(t(gateway ? "detect.account" : "detect.key"), keyBox.el) : null,
        modelField,
        removeBtn
      ));
    }
    function groupBlock(target, index, typeField, removeBtn) {
      const group = groupById(target.groupId);
      const picker = select({
        aria: t("group.pick"),
        value: target.groupId,
        options: state.groups.map((item) => ({ value: item.id, label: item.off ? `${groupLabel(item)}\uFF08${t("group.off")}\uFF09` : groupLabel(item) })),
        onChange: (id) => {
          draft.targets[index] = defaultGroupTarget(id);
          renderTargets();
        }
      });
      const pickerField = field(t("group.term"), picker);
      pickerField.classList.add("wide");
      const estimate = h("p", { class: "note mono" });
      const paintEstimate = () => {
        const rounds = draft.config.rounds || 1;
        estimate.textContent = target.refs.length ? t("group.estimate", { n: target.refs.length, rounds, total: target.refs.length * rounds * 3 }) : t("group.needMember");
      };
      groupEstimates.push(paintEstimate);
      const members = h("div", { class: "member-list", role: "group", "aria-label": t("group.members") }, (group?.members || []).map((member) => {
        const usable = memberUsable(member);
        const box = h("input", { type: "checkbox", class: "check", checked: usable && target.refs.includes(member.ref), disabled: !usable });
        box.addEventListener("change", () => {
          target.refs = box.checked ? [.../* @__PURE__ */ new Set([...target.refs, member.ref])] : target.refs.filter((ref) => ref !== member.ref);
          paintEstimate();
          paintShare();
          paintActions();
          refreshEffort();
        });
        return h(
          "label",
          { class: `member-row${member.off ? " off" : ""}${usable ? "" : " disabled"}` },
          box,
          h("span", { class: "name ellipsis", text: member.providerName || member.providerId || "?" }),
          h("span", { class: "mono ellipsis grow", text: member.model }),
          h("span", { class: "mono faint nowrap", text: member.keyHint || t("group.keyAuto") }),
          member.off ? h("span", { class: "chip off", text: t("group.memberOff") }) : null,
          usable ? null : h("span", { class: "chip off", text: memberWhyNot(member) })
        );
      }));
      paintEstimate();
      return h(
        "div",
        { class: "target" },
        h("div", { class: "target-row" }, typeField, pickerField, removeBtn),
        h("div", { class: "target-extra" }, members, h("p", { class: "note", text: t("group.explain") }), estimate)
      );
    }
    const dirtyChip = h("span", { class: "chip", text: t("detect.modified"), hidden: true });
    const presetSlot = h("div", { class: "grow" });
    const form = configForm({
      value: draft.config,
      models: targetModels,
      onChange: (next) => {
        draft.config = next;
        dirtyChip.hidden = !isDirty();
        paintFold();
        for (const repaint of groupEstimates) repaint();
      }
    });
    formReady = true;
    function renderPresetPicker() {
      const options = state.presets.map((p) => ({ value: p.id, label: presetName(p.name) }));
      if (!presetById(draft.presetId)) options.unshift({ value: "", label: t("detect.customConfig") });
      mount(presetSlot, select({
        aria: t("detect.preset"),
        value: presetById(draft.presetId) ? draft.presetId : "",
        options,
        onChange: (id) => {
          const preset = presetById(id);
          if (!preset) return;
          draft.presetId = id;
          draft.config = normalizeConfig(preset.config);
          form.set(draft.config);
          dirtyChip.hidden = true;
          renderPresetPicker();
          paintFold();
        }
      }));
      dirtyChip.hidden = !isDirty();
    }
    const saveAsBtn = button(t("detect.saveAs"), { sm: true, variant: "ghost", onClick: async () => {
      const name = await promptDialog({ title: t("detect.saveAs"), label: t("preset.name"), placeholder: t("preset.name.placeholder") });
      if (!name) return;
      const created = await api.createPreset({ name, config: draft.config });
      const preset = created?.preset || created;
      if (preset?.id) {
        upsert(state.presets, preset);
        draft.presetId = preset.id;
        emit("presets");
        toast(t("preset.saved"), "ok");
      }
    } });
    const configBody2 = h("div", { class: "panel-body" }, form);
    const configSummaryEl = h("div", { class: "cfg-summary" });
    const foldBtn = button(t("common.collapse"), { sm: true, variant: "ghost", icon: "down", cls: "fold", onClick: () => {
      draft.folded = !draft.folded;
      paintFold();
    } });
    function paintFold() {
      configBody2.hidden = draft.folded;
      configSummaryEl.hidden = !draft.folded;
      configSummaryEl.textContent = configSummary(draft.config);
      foldBtn.setAttribute("aria-expanded", draft.folded ? "false" : "true");
      foldBtn.querySelector("span").textContent = draft.folded ? t("common.expand") : t("common.collapse");
    }
    presetSlot.className = "";
    const configPanel2 = h(
      "section",
      { class: "panel", "aria-label": t("detect.config") },
      h(
        "div",
        { class: "panel-head wrap" },
        h("h2", { class: "panel-title", text: t("detect.config") }),
        presetSlot,
        dirtyChip,
        h("span", { class: "grow" }),
        saveAsBtn,
        h("a", { class: "btn btn-ghost btn-sm", href: "#/settings/presets", text: t("detect.managePresets") }),
        foldBtn
      ),
      configSummaryEl,
      configBody2
    );
    const progress = h("span", { class: "progress", role: "status" });
    const startBtn = button(t("detect.start"), { variant: "primary", icon: "play", onClick: () => start() });
    const shuffleBtn = button(t("detect.shuffle"), { icon: "refresh", onClick: () => replacePrompts() });
    const stoppedRuns = () => running() ? [] : batchRuns().filter((item) => item.status === "cancelled");
    let stopMode = "";
    const stopBtn = button(t("detect.stop"), { icon: "stop", onClick: async () => {
      const resume = stopMode === "resume";
      const list = resume ? stoppedRuns() : batchRuns().filter(isActive);
      if (resume && draft.batch) draft.batch.revealSelected = !draft.batch.revealed?.has(draft.selected);
      const results = await Promise.allSettled(list.map((item) => resume ? api.resumeRun(item.id) : api.cancelRun(item.id)));
      for (const [index, result2] of results.entries()) {
        if (result2.status === "fulfilled" && result2.value?.id && state.runs.get(result2.value.id) === list[index]) setRun(result2.value);
        else if (result2.status === "rejected") toastError(result2.reason);
      }
      paintActions();
    } });
    function paintStop() {
      const mode = !running() && stoppedRuns().length ? "resume" : "stop";
      stopBtn.disabled = mode === "stop" && !running();
      if (mode === stopMode) return;
      stopMode = mode;
      stopBtn.replaceChildren(icon(mode === "resume" ? "play" : "stop", 16), h("span", { text: t(mode === "resume" ? "detect.resume" : "detect.stop") }));
    }
    const actionbar = h("div", { class: "actionbar" }, startBtn, shuffleBtn, stopBtn, progress);
    async function exitCheckup(batchId) {
      const checkup = draft.checkups.find((item) => item.batchId === batchId);
      if (!checkup) return;
      const active = checkup.runIds.map((id) => state.runs.get(id)).filter((item) => item && isActive(item));
      const results = await Promise.allSettled(active.map((item) => api.cancelRun(item.id)));
      for (const result2 of results) if (result2.status === "rejected") toastError(result2.reason);
      draft.dismissed.add(batchId);
      draft.checkups = draft.checkups.filter((item) => item.batchId !== batchId);
      if (draft.checkups.length && draft.batch) {
        draft.batch.runIds = draft.batch.runIds.filter((id) => !checkup.runIds.includes(id));
        if (!draft.batch.runIds.includes(draft.selected)) {
          draft.selected = draft.batch.runIds[0] || null;
          draft.round = null;
        }
        paintAll();
        return;
      }
      draft.batch = null;
      draft.selected = null;
      draft.round = null;
      draft.promptEdits = /* @__PURE__ */ new Map();
      paintCheckup();
      paintAll();
      if (!state.engineError) replacePrompts();
    }
    const checkupStrips = h("div", { class: "checkup-strips", hidden: true });
    const stripEls = /* @__PURE__ */ new Map();
    function paintCheckup() {
      const list = draft.checkups;
      checkupStrips.hidden = !list.length;
      for (const id of [...stripEls.keys()]) if (!list.some((item) => item.batchId === id)) stripEls.delete(id);
      const els = list.map((item) => {
        let strip = stripEls.get(item.batchId);
        if (!strip) {
          const text = h("span", { class: "grow" });
          const el = h(
            "div",
            { class: "banner-line checkup-strip", role: "status" },
            icon("board", 14),
            text,
            button(t("checkup.exit"), { sm: true, variant: "ghost", cls: "text-btn", onClick: () => exitCheckup(item.batchId) })
          );
          strip = { el, text, key: "" };
          stripEls.set(item.batchId, strip);
        }
        const key = `${item.n}~${item.name}`;
        if (strip.key !== key) {
          strip.key = key;
          strip.text.replaceChildren(
            h("span", { text: t("checkup.active", { n: item.n }) }),
            item.name ? h("span", { class: "faint", text: ` \xB7 ${item.name}` }) : null
          );
        }
        return strip.el;
      });
      const current2 = [...checkupStrips.children];
      if (current2.length !== els.length || current2.some((el, index) => el !== els[index])) checkupStrips.replaceChildren(...els);
    }
    const engineBanner = state.engineError ? h("div", { class: "banner-line error", role: "alert" }, icon("warn", 14), h("span", { class: "grow" }, t("detect.engineDown"), " ", h("span", { class: "mono small", text: state.engineError }))) : null;
    function paintActions() {
      const busy = running();
      const ready = draft.targets.length > 0 && draft.targets.every((target) => isGroupTarget(target) ? target.groupId && target.refs.length > 0 : target.providerId && target.model);
      startBtn.disabled = !ready || !canEdit() || batchRuns().some((item) => isActive(item) && item.id !== draft.selected);
      shuffleBtn.disabled = !canEdit();
      paintStop();
      paintCheckup();
      for (const card of cards) card.refreshActions();
      const list = batchRuns();
      const current2 = run();
      if (!current2) {
        progress.textContent = "";
      } else if (list.length > 1) {
        const done = list.filter((item) => !isActive(item) && item.status !== "cancelled").length;
        const text = t("detect.progress.batch", { done, n: list.length });
        progress.textContent = stoppedRuns().length ? `${t("run.status.cancelled")} \xB7 ${text}` : text;
      } else if (isActive(current2)) {
        const { valid, total } = validSamples(current2);
        const rounds = current2.config?.rounds || current2.rounds?.length || 1;
        progress.textContent = t("detect.progress.run", { r: currentRound(current2) + 1, n: rounds, valid, total: Math.max(total, rounds * 3) });
      } else {
        progress.textContent = t(`run.status.${current2.status}`);
      }
    }
    async function restartCheckup() {
      const plans = draft.checkups.map((checkup) => {
        const list = checkup.runIds.map((id) => state.runs.get(id)).filter(Boolean);
        return {
          name: checkup.name,
          targets: list.map((item) => ({ providerId: item.target.providerId, model: item.target.model, ...item.target.keyId ? { keyId: item.target.keyId } : {} })),
          presetId: list.find((item) => item.presetId)?.presetId
        };
      }).filter((plan) => plan.targets.length);
      draft.dispatching = true;
      paintActions();
      try {
        let started = 0;
        for (const plan of plans) {
          const result2 = await api.startRuns({ targets: plan.targets, origin: "checkup", ...plan.presetId ? { presetId: plan.presetId } : {} });
          const runs = result2?.runs || [];
          if (!runs.length) continue;
          adoptBatch(runs, result2.batchId, { append: started > 0 });
          const added = draft.checkups[draft.checkups.length - 1];
          if (added && plan.name) added.name = plan.name;
          started++;
        }
        if (!started) throw new Error(t("detect.startFailed"));
      } finally {
        draft.dispatching = false;
        emit("prompts");
      }
      paintAll();
    }
    async function start(sampleIndex = null) {
      if (!canEdit(sampleIndex)) return;
      if (draft.checkups.length && sampleIndex === null && batchRuns().length) return restartCheckup();
      const targets = [];
      for (const target of draft.targets) {
        if (isGroupTarget(target)) {
          if (!target.groupId || !target.refs.length) continue;
          const includeOff = (groupById(target.groupId)?.members || []).some((member) => member.off && target.refs.includes(member.ref));
          targets.push({ groupId: target.groupId, members: [...target.refs], ...includeOff ? { includeOff: true } : {} });
        } else if (target.providerId && target.model) {
          if (target.keyId === KEY_EACH) {
            for (const key of (providerById(target.providerId)?.keys || []).filter((item) => item.account)) targets.push({ providerId: target.providerId, model: target.model, keyId: key.id });
          } else targets.push({ providerId: target.providerId, model: target.model, ...target.keyId ? { keyId: target.keyId } : {} });
        }
      }
      if (!targets.length) {
        toast(t("detect.needTarget"), "error");
        return;
      }
      const body = { targets, config: configPatch(), origin: "manual" };
      if (!draft.sharePrompts && targetCount2() > 1) body.sharePrompts = false;
      if (sampleIndex !== null) body.sampleIndex = sampleIndex;
      if (presetById(draft.presetId)) body.presetId = draft.presetId;
      else body.config = { ...draft.config };
      const prompts = shownPrompts(run(), roundOf(run()));
      if (prompts.every(Boolean)) body.challenges = prompts;
      draft.dispatching = true;
      paintActions();
      try {
        const result2 = await api.startRuns(body);
        const runs = result2?.runs || [];
        draft.skipped = Array.isArray(result2?.skipped) ? result2.skipped : [];
        paintSkipped();
        if (!runs.length) throw new Error(t("detect.startFailed"));
        draft.challenges = body.challenges || [];
        adoptBatch(runs, result2.batchId);
      } finally {
        draft.dispatching = false;
        emit("prompts");
      }
      draft.folded = true;
      paintFold();
      paintAll();
      if (isActive(run())) cardsEl.scrollIntoView({ block: "nearest", behavior: "auto" });
    }
    const batchBody = h("tbody", {});
    const batchPanel = h(
      "section",
      { class: "table-wrap batch", hidden: true, "aria-label": t("detect.batch") },
      h(
        "table",
        { class: "tbl" },
        h("thead", {}, h("tr", {}, h("th", { text: t("col.target") }), h("th", { text: t("col.status") }), h("th", { class: "num", text: t("col.validSamples") }), h("th", { text: t("col.verdict") }), h("th", { text: t("col.top") }))),
        batchBody
      )
    );
    const skipNotice = h("div", {});
    function paintSkipped() {
      if (!draft.skipped.length) {
        skipNotice.replaceChildren();
        return;
      }
      const lines = draft.skipped.map((item) => {
        const group = groupById(item.groupId);
        const member = group?.members.find((entry) => entry.ref === item.ref);
        return `${group?.name || item.groupId} \xB7 ${member ? memberLabel(member) : item.ref}\uFF08${skipReason(item.reason)}\uFF09`;
      });
      mount(skipNotice, h(
        "div",
        { class: "banner-line", role: "status", style: "align-items:flex-start" },
        icon("warn", 14),
        h(
          "div",
          { class: "grow stack gap-4" },
          h("span", { text: t("group.skipped", { n: draft.skipped.length }) }),
          lines.map((line) => h("span", { class: "mono small muted", text: line }))
        ),
        button("", { icon: "x", sm: true, variant: "ghost", title: t("common.close"), onClick: () => {
          draft.skipped = [];
          paintSkipped();
        } })
      ));
    }
    const batchRows = /* @__PURE__ */ new Map();
    let batchLayout = "";
    function paintBatch() {
      const arrange = (runs) => [...runs.filter((item) => !item.group?.id), ...runs.filter((item) => item.group?.id)];
      const all = batchRuns();
      const list = draft.checkups.length > 1 ? draft.checkups.flatMap((checkup) => arrange(checkup.runIds.map((id) => state.runs.get(id)).filter(Boolean))) : arrange(all);
      batchPanel.hidden = list.length < 2;
      if (list.length < 2) {
        batchRows.clear();
        batchLayout = "";
        batchBody.replaceChildren();
        return;
      }
      const layout = list.map((item) => `${item.group?.id || ""}/${item.id}`).join("|");
      for (const item of list) {
        let row = batchRows.get(item.id);
        if (!row) batchRows.set(item.id, row = batchRow(item.id));
        row.update(item);
      }
      if (layout === batchLayout) return;
      batchLayout = layout;
      const keep = new Set(list.map((item) => item.id));
      for (const id of [...batchRows.keys()]) if (!keep.has(id)) batchRows.delete(id);
      let lastGroup = null;
      mount(batchBody, list.flatMap((item) => {
        const out = [];
        const groupId = item.group?.id || null;
        if (groupId && groupId !== lastGroup) {
          const group = groupById(groupId);
          out.push(h("tr", { class: "batch-group" }, h("td", { colSpan: 5, text: [t("group.heading", { name: item.group.name || group?.name || groupId }), routingLabel(group?.routing)].filter(Boolean).join(" \xB7 ") })));
        }
        lastGroup = groupId;
        out.push(batchRows.get(item.id).el);
        return out;
      }));
    }
    function batchRow(id) {
      const cells = [0, 1, 2, 3, 4].map((index) => h("td", index === 2 ? { class: "num" } : {}));
      const el = h("tr", { class: "clickable", tabIndex: 0, "aria-selected": "false" }, cells);
      const last = ["", "", "", "", ""];
      const set = (index, key, build) => {
        if (last[index] === key) return;
        last[index] = key;
        const next = build();
        if (typeof next === "string") cells[index].textContent = next;
        else cells[index].replaceChildren(next);
      };
      const update = (item) => {
        el.setAttribute("aria-selected", item.id === draft.selected ? "true" : "false");
        const { valid, total } = validSamples(item);
        const liveCount = (item.rounds || []).flatMap((r) => r.samples || []).filter((s) => s && isLiveStatus(sampleStatus(s))).reduce((n, s) => n + (s.count || 0), 0);
        const keyLabel2 = runKeyLabel(item) || (item.group ? t("group.keyAuto") : "");
        set(0, [item.target?.providerName, item.target?.model, keyLabel2].join("~"), () => h(
          "span",
          {},
          h("span", { text: item.target?.providerName || "" }),
          h("span", { class: "faint", text: " \xB7 " }),
          h("span", { class: "mono", text: item.target?.model || "" }),
          keyLabel2 ? h("span", { class: "mono small faint", text: `  ${keyLabel2}` }) : null
        ));
        set(1, item.status, () => statusBadge(item.status, t(`run.status.${item.status}`)));
        set(2, `${valid}/${total}${liveCount ? ` \xB7 ${liveCount}` : ""}`, () => `${valid}/${total}${liveCount ? ` \xB7 ${liveCount}` : ""}`);
        const issue = Boolean(protocolIssueOf(item));
        set(3, [item.verdict?.verdict, item.verdict?.label, issue].join("~"), () => item.verdict?.verdict ? verdictBadge(item.verdict.verdict, issue ? t("result.protocolBadge") : item.verdict.label) : h("span", { class: "faint", text: "\u2014" }));
        const top = item.verdict?.top;
        const pct2 = item.verdict?.probability !== null && item.verdict?.probability !== void 0 ? `  ${fmtPct(item.verdict.probability)}` : "";
        set(4, top ? `${top.display_name || top.model}~${pct2}` : "-", () => top ? h("span", {}, top.display_name || top.model, h("span", { class: "mono faint", text: pct2 })) : h("span", { class: "faint", text: "\u2014" }));
      };
      const pick = () => {
        if (draft.selected === id) return;
        draft.selected = id;
        draft.batch.revealSelected = !draft.batch.revealed?.has(id);
        draft.round = null;
        paintAll();
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          pick();
        } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          const rows = [...batchBody.querySelectorAll("tr.clickable")];
          const next = rows[rows.indexOf(el) + (event.key === "ArrowDown" ? 1 : -1)];
          if (!next) return;
          event.preventDefault();
          next.focus({ preventScroll: false });
          next.click();
        }
      });
      return { el, update };
    }
    const roundSlot = h("div", {});
    let roundCount = 0;
    const actions = {
      canSwap: (index) => canEdit(index) && shownPrompts(run(), roundOf(run())).every(Boolean),
      canResample: (index) => canEdit(index) && (Boolean(run()?.rounds?.[roundOf(run())]) || !startBtn.disabled && shownPrompts(run(), roundOf(run())).every(Boolean)),
      swapPrompt: (index) => replacePrompts(index),
      resample: async (index) => {
        const current2 = run();
        if (!actions.canResample(index)) return;
        const round = roundOf(current2);
        if (!current2?.rounds?.[round]) return start(index);
        const edits = draft.promptEdits.get(promptKey(current2, round));
        const challenge = edits?.[index];
        const key = slotKey(current2, round, index);
        draft.pendingSlots.add(key);
        paintActions();
        try {
          const updated = await api.resample(current2.id, { round, index, ...challenge ? { challenge } : {} });
          if (updated?.id && state.runs.get(current2.id) === current2) setRun(updated);
        } finally {
          draft.pendingSlots.delete(key);
          emit("prompts");
        }
      }
    };
    const wrap = (fn) => (index) => fn(index).catch(toastError);
    actions.swapPrompt = wrap(actions.swapPrompt);
    actions.resample = wrap(actions.resample);
    const cards = [0, 1, 2].map((index) => sampleCard({ index, actions }));
    const cardsEl = h("div", { class: "cards" }, cards);
    const challengeError = h("div", {});
    const result = resultPanel({
      onReveal: (item) => draft.batch?.revealed?.add(item.id),
      onVerify: async (item) => {
        const updated = await api.verify(item.id);
        if (updated?.id) setRun(updated);
      }
    });
    function paintRun() {
      const current2 = run();
      const rounds = current2?.rounds || [];
      const count = current2 ? Math.max(rounds.length, 1) : 0;
      const at = current2 ? Math.min(draft.round ?? currentRound(current2), Math.max(0, rounds.length - 1)) : 0;
      if (count > 1) {
        if (count !== roundCount) {
          mount(roundSlot, tabs({
            label: t("result.rounds"),
            value: at,
            items: rounds.map((_, i) => ({ id: i, label: t("result.round.n", { n: i + 1 }) })),
            onChange: (next) => {
              draft.round = next;
              paintRun();
              paintActions();
            }
          }));
        } else roundSlot.firstChild?.set?.(at);
      } else roundSlot.replaceChildren();
      roundCount = count;
      const round = rounds[at];
      const shown = shownPrompts(current2, at);
      const edits = current2 && draft.promptEdits.get(promptKey(current2, at));
      const unsent = (index) => Boolean(edits?.[index]);
      cards.forEach((card, index) => {
        if (edits?.[index] && edits[index].id === round?.challenges?.[index]?.id) delete edits[index];
        card.update({ challenge: shown[index], sample: unsent(index) ? null : round?.samples?.[index] || null });
      });
      const visible = slots.some(unsent) ? null : current2;
      result.update(visible, { revealNew: draft.batch?.revealSelected });
      if (visible && draft.batch) draft.batch.revealSelected = false;
    }
    async function replacePrompts(index = null, current2 = run()) {
      if (!canEdit(index, current2) || index !== null && !actions.canSwap(index)) return;
      const round = current2 ? roundOf(current2) : 0;
      const edits = draft.promptEdits;
      const shown = shownPrompts(current2, round);
      const key = slotKey(current2, round, index);
      if (index === null) draft.loadingPrompts = true;
      else draft.pendingSlots.add(key);
      paintActions();
      try {
        const list = await requestPrompts(shown, index);
        const latest = current2 ? state.runs.get(current2.id) : run();
        if ((index === null ? slots : [index]).some((slot) => processing(latest, round, slot))) return;
        if (current2) {
          const key2 = promptKey(current2, round);
          const changes = edits.get(key2) || [];
          if (index !== null) changes[index] = list[0];
          edits.set(key2, index === null ? list : changes);
        } else if (index === null) draft.challenges = list;
        else draft.challenges[index] = list[0];
        challengeError.replaceChildren();
      } catch (error) {
        mount(challengeError, h(
          "div",
          { class: "banner-line error", role: "alert" },
          icon("warn", 14),
          h("span", { class: "grow", text: `${t("detect.challengeFailed")}\uFF1A${error.message || error}` }),
          button(t("common.retry"), { sm: true, onClick: () => replacePrompts(index) })
        ));
      } finally {
        if (index === null) draft.loadingPrompts = false;
        else draft.pendingSlots.delete(key);
        emit("prompts");
      }
    }
    function paintAll() {
      paintBatch();
      paintRun();
      paintActions();
    }
    offs.push(on("run", (item) => {
      if (!draft.batch) {
        adoptActive();
        if (draft.batch) paintAll();
        return;
      }
      if (!draft.batch.runIds.includes(item.id)) {
        paintActions();
        return;
      }
      paintBatch();
      if (item.id === draft.selected) paintRun();
      paintActions();
    }));
    offs.push(on("providers", renderTargets));
    offs.push(on("prompts", paintAll));
    offs.push(on("presets", renderPresetPicker));
    offs.push(on("overrides", renderTargets));
    if (engineBanner) add(root, engineBanner);
    add(
      root,
      h("div", { class: "detect-top" }, targetPanel2, configPanel2),
      actionbar,
      checkupStrips,
      challengeError,
      skipNotice,
      batchPanel,
      roundSlot,
      cardsEl,
      result
    );
    renderTargets();
    renderPresetPicker();
    paintFold();
    paintSkipped();
    paintAll();
    if (!state.engineError && !run() && !shownPrompts(null, 0).every(Boolean)) replacePrompts();
    if (draft.scrollToActions) {
      draft.scrollToActions = false;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (actionbar.isConnected) glideTo(actionbar);
      }));
    }
    return () => {
      for (const off of offs) off();
    };
  }

  // ui/views/caps.js
  var caps_exports = {};
  __export(caps_exports, {
    bankName: () => bankName,
    mount: () => mount3
  });

  // ui/components/sortlist.js
  function sortable({ ids, move, live }) {
    let drag = null;
    const announce = (text) => {
      if (live) live.textContent = text;
    };
    function moveTo(id, to) {
      const list = ids();
      const from = list.indexOf(id);
      const target = Math.max(0, Math.min(list.length - 1, to));
      if (from < 0 || from === target) return;
      list.splice(target, 0, list.splice(from, 1)[0]);
      move(list, t("prov.order.moved", { n: target + 1 }));
    }
    function place() {
      const d = drag;
      if (!d) return;
      const rect = d.listEl.getBoundingClientRect();
      const last = d.rows.length - 1;
      const min = -d.tops[d.index];
      const max = d.tops[last] + d.heights[last] - (d.tops[d.index] + d.heights[d.index]);
      const offset = Math.max(min, Math.min(max, d.clientY - rect.top - d.grab - d.tops[d.index]));
      d.row.style.transform = `translateY(${offset}px)`;
      const top = d.tops[d.index] + offset;
      const bottom = top + d.heights[d.index];
      let target = d.index;
      for (let i = 0; i < d.rows.length; i++) {
        if (i === d.index) continue;
        const mid = d.tops[i] + d.heights[i] / 2;
        if (i < d.index && top < mid) target = Math.min(target, i);
        if (i > d.index && bottom > mid) target = Math.max(target, i);
      }
      d.target = target;
      d.marker.hidden = target === d.index;
      if (target !== d.index) d.marker.style.top = `${(target < d.index ? d.tops[target] : d.tops[target] + d.heights[target]) - 0.5}px`;
    }
    function tick() {
      const d = drag;
      if (!d) return;
      if (d.scroller) {
        const box = d.scroller.getBoundingClientRect();
        const edge = 56;
        const before = d.scroller.scrollTop;
        if (d.clientY < box.top + edge) d.scroller.scrollTop -= Math.ceil((box.top + edge - d.clientY) / 5);
        else if (d.clientY > box.bottom - edge) d.scroller.scrollTop += Math.ceil((d.clientY - (box.bottom - edge)) / 5);
        if (d.scroller.scrollTop !== before) place();
      }
      d.raf = requestAnimationFrame(tick);
    }
    function endDrag(apply) {
      const d = drag;
      if (!d) return;
      drag = null;
      cancelAnimationFrame(d.raf);
      document.removeEventListener("keydown", d.onKey, true);
      d.row.classList.remove("dragging");
      d.row.style.transform = "";
      d.marker.remove();
      try {
        d.handle.releasePointerCapture(d.pointerId);
      } catch {
      }
      if (apply && d.target !== d.index) {
        const order = [...d.ids];
        order.splice(d.target, 0, order.splice(d.index, 1)[0]);
        const have = new Set(ids());
        const final = order.filter((id) => have.has(id));
        for (const id of have) if (!final.includes(id)) final.push(id);
        move(final, t("prov.order.moved", { n: final.indexOf(d.id) + 1 }));
      } else if (!apply) announce(t("prov.order.cancelled"));
    }
    function startDrag(event, row, handle2, id) {
      if (drag || event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      const listEl = row.parentElement;
      const rows = [...listEl.children].filter((el) => el.classList.contains("list-row"));
      const index = rows.indexOf(row);
      const tops = rows.map((el) => el.offsetTop);
      const marker = h("div", { class: "drop-line", hidden: true });
      listEl.append(marker);
      const onKey = (keyEvent) => {
        if (keyEvent.key !== "Escape") return;
        keyEvent.preventDefault();
        keyEvent.stopPropagation();
        endDrag(false);
      };
      drag = {
        id,
        row,
        handle: handle2,
        index,
        target: index,
        rows,
        tops,
        ids: rows.map((el) => el.dataset.id),
        heights: rows.map((el) => el.offsetHeight),
        marker,
        listEl,
        grab: event.clientY - listEl.getBoundingClientRect().top - tops[index],
        clientY: event.clientY,
        scroller: listEl.closest(".view"),
        pointerId: event.pointerId,
        onKey,
        raf: 0
      };
      row.classList.add("dragging");
      try {
        handle2.setPointerCapture(event.pointerId);
      } catch {
      }
      document.addEventListener("keydown", onKey, true);
      handle2.focus();
      drag.raf = requestAnimationFrame(tick);
    }
    function handle(id, row, label) {
      const list = ids();
      const button2 = h("button", {
        type: "button",
        class: "btn btn-ghost btn-icon btn-sm drag-handle",
        dataset: { role: "handle" },
        title: t("prov.order.handle.tip"),
        "aria-label": t("prov.order.handle", { name: label, n: list.indexOf(id) + 1, total: list.length })
      }, icon("grip", 14));
      button2.addEventListener("pointerdown", (event) => startDrag(event, row, button2, id));
      button2.addEventListener("pointermove", (event) => {
        if (!drag || event.pointerId !== drag.pointerId) return;
        drag.clientY = event.clientY;
        place();
      });
      button2.addEventListener("pointerup", (event) => {
        if (drag && event.pointerId === drag.pointerId) endDrag(true);
      });
      button2.addEventListener("pointercancel", () => endDrag(false));
      button2.addEventListener("keydown", (event) => {
        if (drag) return;
        const now = ids();
        const at = now.indexOf(id);
        const to = event.key === "ArrowUp" ? at - 1 : event.key === "ArrowDown" ? at + 1 : event.key === "Home" ? 0 : event.key === "End" ? now.length - 1 : null;
        if (to === null) return;
        event.preventDefault();
        moveTo(id, to);
      });
      return button2;
    }
    function menu(id, label) {
      const el = menuButton({
        title: t("prov.order.menu", { name: label }),
        items: () => {
          const now = ids();
          const index = now.indexOf(id);
          const last = now.length - 1;
          return [
            { label: t("prov.order.up"), icon: "up", disabled: index === 0, onSelect: () => moveTo(id, index - 1) },
            { label: t("prov.order.down"), icon: "down", disabled: index === last, onSelect: () => moveTo(id, index + 1) },
            "sep",
            { label: t("prov.order.top"), disabled: index === 0, onSelect: () => moveTo(id, 0) },
            { label: t("prov.order.bottom"), disabled: index === last, onSelect: () => moveTo(id, last) }
          ];
        }
      });
      el.dataset.role = "menu";
      return el;
    }
    return { handle, menu, busy: () => Boolean(drag) };
  }

  // ui/components/daterange.js
  var PRESETS = ["today", "24h", "7d", "30d", "all"];
  var HOUR = 36e5;
  var DAY = 24 * HOUR;
  var pad2 = (n) => String(n).padStart(2, "0");
  var isoOf = (date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  var dateOf = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  var startOfDay = (ms2) => {
    const date = new Date(ms2);
    date.setHours(0, 0, 0, 0);
    return date.getTime();
  };
  var minutesOf = (hhmm) => {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || "").trim());
    if (!m) return null;
    const total = Number(m[1]) * 60 + Number(m[2]);
    return Number(m[2]) < 60 && total <= 24 * 60 ? total : null;
  };
  var atTime = (iso, hhmm) => {
    const date = dateOf(iso);
    date.setMinutes(minutesOf(hhmm) ?? 0);
    return date.getTime();
  };
  function rangeBounds(value, now = Date.now()) {
    const kind = value?.kind || "all";
    if (kind === "today") return { from: startOfDay(now) };
    if (kind === "24h") return { from: now - DAY };
    if (kind === "7d") return { from: now - 7 * DAY };
    if (kind === "30d") return { from: now - 30 * DAY };
    if (kind !== "custom" || !value.spec) return {};
    const spec = value.spec;
    if (spec.mode === "hours") return { from: now - spec.n * HOUR };
    if (spec.mode === "lastDays") return { from: now - spec.n * DAY };
    if (spec.mode === "days") return { from: atTime(spec.a, spec.t1 || "00:00"), to: atTime(spec.b, spec.t2 || "24:00") };
    return {};
  }
  var rangeIsAll = (value) => !value || value.kind === "all";
  function chipSpec(name, now = Date.now()) {
    const today = new Date(startOfDay(now));
    if (name === "yesterday") {
      const day = isoOf(new Date(today.getTime() - DAY / 2));
      return { mode: "days", a: day, b: day, t1: "00:00", t2: "24:00" };
    }
    if (name === "thisMonth") return { mode: "days", a: isoOf(new Date(today.getFullYear(), today.getMonth(), 1)), b: isoOf(today), t1: "00:00", t2: "24:00" };
    if (name === "lastMonth") {
      const first = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      const last = new Date(today.getFullYear(), today.getMonth(), 0);
      return { mode: "days", a: isoOf(first), b: isoOf(last), t1: "00:00", t2: "24:00" };
    }
    return { mode: "lastDays", n: 90 };
  }
  var sameSpec = (x, y) => Boolean(x && y) && JSON.stringify(x) === JSON.stringify(y);
  function dayLabel(iso, withYear) {
    const date = dateOf(iso);
    if (getLang() === "en") {
      const text = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return withYear ? `${text}, ${date.getFullYear()}` : text;
    }
    return `${withYear ? `${date.getFullYear()}\u5E74` : ""}${date.getMonth() + 1}\u6708${date.getDate()}\u65E5`;
  }
  function customLabel(spec) {
    if (!spec) return t("range.custom");
    if (spec.mode === "hours") return t("range.lastHours", { n: spec.n });
    if (spec.mode === "lastDays") return t("range.lastDays", { n: spec.n });
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const withYear = dateOf(spec.a).getFullYear() !== year || dateOf(spec.b).getFullYear() !== year;
    const t1 = spec.t1 && spec.t1 !== "00:00" ? ` ${spec.t1}` : "";
    const t2 = spec.t2 && spec.t2 !== "24:00" ? ` ${spec.t2}` : "";
    if (spec.a === spec.b && !t1 && !t2) return dayLabel(spec.a, withYear);
    return `${dayLabel(spec.a, withYear)}${t1} \u2013 ${dayLabel(spec.b, withYear)}${t2}`;
  }
  function monthTitle(year, month) {
    if (getLang() === "en") return new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
    return `${year}\u5E74${month + 1}\u6708`;
  }
  function dateRange({ value = { kind: "all" }, onChange }) {
    let current2 = value;
    let lastCustom = value.kind === "custom" ? value.spec : null;
    let handle = null;
    const el = h("div", { class: "seg range", role: "radiogroup", "aria-label": t("range.label") });
    const presetBtns = PRESETS.map((kind) => h("button", { type: "button", class: "seg-opt", role: "radio", text: t(`range.${kind}`), dataset: { value: kind } }));
    const customText = h("span", {});
    const customBtn = h("button", { type: "button", class: "seg-opt range-custom", role: "radio", "aria-haspopup": "dialog", "aria-expanded": "false" }, icon("calendar", 13), customText);
    const customWrap = h("span", { class: "range-custom-wrap" }, customBtn);
    const paint = () => {
      presetBtns.forEach((btn) => {
        const on2 = btn.dataset.value === current2.kind;
        btn.setAttribute("aria-checked", on2 ? "true" : "false");
        btn.tabIndex = on2 ? 0 : -1;
      });
      const custom = current2.kind === "custom";
      customBtn.setAttribute("aria-checked", custom ? "true" : "false");
      customBtn.tabIndex = custom ? 0 : -1;
      customText.textContent = custom ? customLabel(current2.spec) : t("range.custom");
    };
    const set = (next) => {
      current2 = next;
      if (next.kind === "custom") lastCustom = next.spec;
      paint();
      onChange?.(next);
    };
    presetBtns.forEach((btn) => btn.addEventListener("click", () => {
      handle?.close();
      if (current2.kind !== btn.dataset.value) set({ kind: btn.dataset.value });
    }));
    customBtn.addEventListener("click", () => handle ? handle.close() : open());
    const all = [...presetBtns, customBtn];
    all.forEach((btn, index) => btn.addEventListener("keydown", (event) => {
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      all[(index + step + all.length) % all.length].focus();
    }));
    function open() {
      const now = Date.now();
      const todayIso = isoOf(new Date(now));
      let spec = lastCustom;
      let anchor = null;
      let hover = null;
      const focusDay = spec?.mode === "days" ? dateOf(spec.b) : new Date(now);
      let year = focusDay.getFullYear();
      let month = focusDay.getMonth();
      const hint = h("div", { class: "rp-hint" });
      const hours = h("input", { class: "input rp-hours mono", type: "text", inputMode: "numeric", value: spec?.mode === "hours" ? String(spec.n) : "24", "aria-label": t("range.hoursAria") });
      const hoursRow = h("div", { class: "rp-row" }, h("span", { class: "rp-ico" }, icon("clock", 14)), hours, h("span", { class: "rp-unit", text: t("range.hoursUnit") }));
      const chips = ["yesterday", "thisMonth", "lastMonth", "90d"].map((name) => h("button", { type: "button", class: "rp-chip", text: t(`range.chip.${name}`), dataset: { name } }));
      const prev = h("button", { type: "button", class: "rp-nav", "aria-label": t("range.prevMonth") }, icon("left", 15));
      const next = h("button", { type: "button", class: "rp-nav", "aria-label": t("range.nextMonth") }, icon("right", 15));
      const title = h("div", { class: "rp-title" });
      const grid = h("div", { class: "rp-grid", role: "grid" });
      const t1 = h("input", { class: "input rp-time mono", type: "text", inputMode: "numeric", value: spec?.mode === "days" ? spec.t1 : "00:00", "aria-label": t("range.timeFrom") });
      const t2 = h("input", { class: "input rp-time mono", type: "text", inputMode: "numeric", value: spec?.mode === "days" ? spec.t2 : "24:00", "aria-label": t("range.timeTo") });
      const pop = h(
        "div",
        { class: "pop range-pop", role: "dialog", "aria-label": t("range.custom") },
        hint,
        hoursRow,
        h("div", { class: "rp-chips" }, chips),
        h("div", { class: "rp-cal" }, h("div", { class: "rp-head" }, prev, title, next), grid),
        h("div", { class: "rp-row rp-times" }, h("span", { class: "rp-ico" }, icon("clock", 14)), t1, h("span", { class: "rp-dash", text: "\u2013" }), t2)
      );
      const apply = (nextSpec) => {
        spec = nextSpec;
        anchor = null;
        set({ kind: "custom", spec: nextSpec });
        render();
      };
      const range = () => {
        if (anchor) {
          const other = hover || anchor;
          return anchor <= other ? [anchor, other] : [other, anchor];
        }
        return spec?.mode === "days" ? [spec.a, spec.b] : null;
      };
      function render() {
        hint.textContent = anchor ? t("range.hintLast") : t("range.hintFirst");
        chips.forEach((chip) => chip.setAttribute("aria-pressed", sameSpec(spec, chipSpec(chip.dataset.name, now)) ? "true" : "false"));
        title.textContent = monthTitle(year, month);
        next.disabled = year > new Date(now).getFullYear() || year === new Date(now).getFullYear() && month >= new Date(now).getMonth();
        const weekdays = t("range.weekdays").split(",");
        const first = new Date(year, month, 1);
        const lead = (first.getDay() + 6) % 7;
        const days = new Date(year, month + 1, 0).getDate();
        const span = range();
        const cells = weekdays.map((name) => h("div", { class: "rp-wd", role: "columnheader", text: name }));
        for (let i = 0; i < lead; i++) cells.push(h("div", { class: "rp-day is-blank" }));
        for (let d = 1; d <= days; d++) {
          const iso = `${year}-${pad2(month + 1)}-${pad2(d)}`;
          const future = iso > todayIso;
          const inSpan = span && iso >= span[0] && iso <= span[1];
          const cls = ["rp-day"];
          if (iso === todayIso) cls.push("is-today");
          if (inSpan) cls.push("in-range");
          if (span && iso === span[0]) cls.push("is-start");
          if (span && iso === span[1]) cls.push("is-end");
          const cell = h("button", { type: "button", class: cls.join(" "), text: String(d), disabled: future, "aria-label": dayLabel(iso, true), "aria-selected": inSpan ? "true" : "false", dataset: { iso } });
          cells.push(cell);
        }
        mount(grid, cells);
      }
      grid.addEventListener("click", (event) => {
        const cell = event.target.closest(".rp-day[data-iso]");
        if (!cell || cell.disabled) return;
        const iso = cell.dataset.iso;
        if (!anchor) {
          anchor = iso;
          hover = iso;
          render();
          return;
        }
        const [a, b] = anchor <= iso ? [anchor, iso] : [iso, anchor];
        apply({ mode: "days", a, b, t1: minutesOf(t1.value) !== null ? t1.value.trim() : "00:00", t2: minutesOf(t2.value) !== null ? t2.value.trim() : "24:00" });
      });
      grid.addEventListener("pointerover", (event) => {
        const cell = event.target.closest(".rp-day[data-iso]");
        if (!anchor || !cell || cell.disabled || cell.dataset.iso === hover) return;
        hover = cell.dataset.iso;
        render();
      });
      prev.addEventListener("click", () => {
        month -= 1;
        if (month < 0) {
          month = 11;
          year -= 1;
        }
        render();
      });
      next.addEventListener("click", () => {
        month += 1;
        if (month > 11) {
          month = 0;
          year += 1;
        }
        render();
      });
      chips.forEach((chip) => chip.addEventListener("click", () => {
        const nextSpec = chipSpec(chip.dataset.name, now);
        if (nextSpec.mode === "days") {
          const end = dateOf(nextSpec.b);
          year = end.getFullYear();
          month = end.getMonth();
          t1.value = "00:00";
          t2.value = "24:00";
        }
        apply(nextSpec);
      }));
      const commitHours = () => {
        const n = Number(hours.value.trim());
        if (!Number.isInteger(n) || n < 1 || n > 24 * 365) {
          hours.setAttribute("aria-invalid", "true");
          return;
        }
        hours.removeAttribute("aria-invalid");
        apply({ mode: "hours", n });
      };
      hours.addEventListener("keydown", (event) => {
        if (event.key === "Enter") commitHours();
      });
      hours.addEventListener("change", commitHours);
      const commitTime = (input) => {
        if (minutesOf(input.value) === null) {
          input.setAttribute("aria-invalid", "true");
          return;
        }
        input.removeAttribute("aria-invalid");
        const [hh, mm] = input.value.trim().split(":");
        input.value = `${pad2(Number(hh))}:${mm}`;
        if (spec?.mode !== "days") return;
        const nextSpec = { ...spec, t1: minutesOf(t1.value) !== null ? t1.value : spec.t1, t2: minutesOf(t2.value) !== null ? t2.value : spec.t2 };
        if (atTime(nextSpec.a, nextSpec.t1) >= atTime(nextSpec.b, nextSpec.t2)) {
          input.setAttribute("aria-invalid", "true");
          return;
        }
        apply(nextSpec);
      };
      for (const input of [t1, t2]) {
        input.addEventListener("change", () => commitTime(input));
        input.addEventListener("keydown", (event) => {
          if (event.key === "Enter") commitTime(input);
        });
      }
      pop.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        event.stopPropagation();
        handle?.close();
        customBtn.focus();
      });
      handle = openPop(customBtn, pop, { matchWidth: false, align: "left", fit: false, inside: customWrap, onClose: () => {
        handle = null;
        customBtn.setAttribute("aria-expanded", "false");
      } });
      customBtn.setAttribute("aria-expanded", "true");
      render();
      handle.place();
    }
    add2(el);
    paint();
    el.set = (next) => {
      current2 = next;
      paint();
    };
    return el;
    function add2(root) {
      root.append(...presetBtns, customWrap);
    }
  }

  // ui/components/targets.js
  var findProvider2 = (id) => state.providers.find((p) => p.id === id || id && p.magpieId === id) || null;
  var isGroupTarget2 = (target) => target?.kind === "group";
  function defaultTarget2(providerId, model) {
    const provider = findProvider2(providerId) || state.providers.find((p) => !p.off) || state.providers[0] || null;
    return { providerId: provider?.id || "", keyId: "", model: model ?? provider?.models?.[0]?.id ?? "" };
  }
  function defaultGroupTarget2(groupId, onlyRef) {
    const group = groupById(groupId) || state.groups.find((item) => !item.off) || state.groups[0] || null;
    const refs = (group?.members || []).filter((member) => memberUsable(member) && (onlyRef ? member.ref === onlyRef : !member.off)).map((member) => member.ref);
    return { kind: "group", groupId: group?.id || "", refs };
  }
  function initTargetDraft(draft3) {
    if (draft3.targetsInited) return;
    draft3.targetsInited = true;
    const preset = presetById(state.settings.defaultPresetId) || state.presets[0] || null;
    draft3.presetId = preset?.id || "";
    draft3.config = normalizeConfig(preset?.config);
    draft3.targets = [defaultTarget2(state.params.provider)];
    draft3.folded = false;
  }
  function targetsBody(draft3) {
    const out = [];
    for (const target of draft3.targets) {
      if (isGroupTarget2(target)) {
        if (!target.groupId || !target.refs.length) continue;
        const includeOff = (groupById(target.groupId)?.members || []).some((member) => member.off && target.refs.includes(member.ref));
        out.push({ groupId: target.groupId, members: [...target.refs], ...includeOff ? { includeOff: true } : {} });
      } else if (target.providerId && target.model) {
        if (target.keyId === KEY_EACH) {
          for (const key of (providerById(target.providerId)?.keys || []).filter((item) => item.account)) out.push({ providerId: target.providerId, model: target.model, keyId: key.id });
        } else out.push({ providerId: target.providerId, model: target.model.trim(), ...target.keyId ? { keyId: target.keyId } : {} });
      }
    }
    return out;
  }
  var targetsReady = (draft3) => draft3.targets.length > 0 && draft3.targets.every((target) => isGroupTarget2(target) ? target.groupId && target.refs.length > 0 : target.providerId && target.model?.trim());
  var diff2 = (config, base) => {
    const out = {};
    for (const key of Object.keys(config)) if (config[key] !== base[key]) out[key] = config[key];
    return out;
  };
  function configBody(draft3) {
    const preset = presetById(draft3.presetId);
    if (!preset) return { config: { ...draft3.config } };
    return { presetId: preset.id, config: diff2(draft3.config, { ...DEFAULT_CONFIG, effort: "", ...preset.config }) };
  }
  function targetPanel(draft3, { onChange = () => {
  } } = {}) {
    const rows = h("div", { class: "stack" });
    const note = h("div", {});
    const syncInfo = h("span", { class: "small faint" });
    const syncBtn = button(t("detect.sync"), { icon: "refresh", sm: true, onClick: async () => {
      const result = await api.syncProviders();
      if (!applyProviders(result)) emit("providers");
      toast(t("detect.synced", { a: result?.added ?? 0, u: result?.updated ?? 0, r: result?.removed ?? 0 }), "ok");
    } });
    const addBtn = button(t("detect.addTarget"), { icon: "plus", sm: true, variant: "ghost", onClick: () => {
      const last = draft3.targets[draft3.targets.length - 1];
      draft3.targets.push(defaultTarget2(last?.providerId));
      render();
    } });
    const el = h(
      "section",
      { class: "panel", "aria-label": t("detect.target") },
      h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("detect.target") }), h("span", { class: "grow" }), syncInfo, syncBtn),
      h("div", { class: "panel-body" }, rows, h("div", { class: "row wrap" }, addBtn), note)
    );
    function render() {
      const stamps = state.providers.map((p) => p.syncedAt).filter(Boolean);
      syncInfo.textContent = stamps.length ? t("detect.lastSync", { when: relTime(Math.max(...stamps.map(Number).filter(Number.isFinite), 0) || stamps[0]) }) : "";
      if (!state.providers.length && !state.groups.length) {
        mount(rows, empty(t("detect.noProviders"), h(
          "div",
          { class: "row" },
          h("a", { class: "btn", href: "#/settings/providers" }, h("span", { text: t("detect.addProvider") }))
        )));
        addBtn.hidden = true;
        note.replaceChildren();
        onChange();
        return;
      }
      addBtn.hidden = false;
      draft3.targets = draft3.targets.map((target) => {
        if (isGroupTarget2(target)) {
          const group = groupById(target.groupId);
          if (!group) return state.groups.length ? defaultGroupTarget2() : defaultTarget2();
          const usable = new Set(group.members.filter(memberUsable).map((member) => member.ref));
          target.refs = target.refs.filter((ref) => usable.has(ref));
          return target;
        }
        return providerById(target.providerId) ? target : state.providers.length ? defaultTarget2() : defaultGroupTarget2();
      });
      mount(rows, draft3.targets.map((target, index) => block(target, index)));
      const hits = draft3.targets.reduce((n, target) => n + (isGroupTarget2(target) ? 0 : overridesFor(state.overrides, target.providerId, target.model).length), 0);
      mount(note, hits ? h("p", { class: "note" }, t("detect.overrideNote", { n: hits }), " ", h("a", { href: "#/settings/presets", text: t("detect.overrideLink") })) : null);
      onChange();
    }
    function block(target, index) {
      const group = isGroupTarget2(target);
      const typeField = state.groups.length && state.providers.length ? field(t("detect.targetType"), segmented({
        value: group ? "group" : "provider",
        options: [{ value: "provider", label: t("detect.provider") }, { value: "group", label: t("group.term") }],
        onChange: (value) => {
          draft3.targets[index] = value === "group" ? defaultGroupTarget2() : defaultTarget2();
          render();
        }
      })) : null;
      typeField?.classList.add("type");
      const removeBtn = draft3.targets.length > 1 ? button("", { icon: "x", sm: true, variant: "ghost", title: t("detect.removeTarget"), onClick: () => {
        draft3.targets.splice(index, 1);
        render();
      } }) : null;
      return group ? groupBlock(target, index, typeField, removeBtn) : providerBlock(target, typeField, removeBtn);
    }
    function providerBlock(target, typeField, removeBtn) {
      const provider = providerById(target.providerId);
      const gateway = provider?.kind === "gateway";
      const keyBox = keyControl({ provider, value: target.keyId, each: true, onChange: (id) => {
        target.keyId = id;
        onChange();
      } });
      const providerBox = combobox({
        value: target.providerId,
        placeholder: t("detect.pickProvider"),
        emptyText: t("detect.noMatch"),
        options: () => [...state.providers.map((p) => ({
          value: p.id,
          label: p.name || p.id,
          sub: t("detect.modelCount", { n: p.models?.length || 0 }),
          chips: [{ text: t(p.kind === "gateway" ? "kind.gateway" : "kind.key"), cls: p.kind === "gateway" ? "" : "accent" }, p.off && p.source === "manual" ? { text: t("common.off"), cls: "off" } : null].filter(Boolean)
        })), ...grayOffProviders().map((p) => ({
          value: p.id,
          label: p.name || p.id,
          sub: t("detect.modelCount", { n: p.models?.length || 0 }),
          disabled: true,
          chips: [{ text: t("provider.hidden"), cls: "off" }]
        }))],
        onChange: (id) => {
          const next = providerById(id);
          target.providerId = id;
          target.keyId = "";
          target.model = next?.models?.[0]?.id || "";
          render();
        }
      });
      const modelBox = combobox({
        value: target.model,
        free: true,
        mono: true,
        placeholder: t("detect.pickModel"),
        emptyText: t("detect.noModels"),
        options: () => (providerById(target.providerId)?.models || []).map((m) => ({ value: m.id, label: m.id, sub: m.name && m.name !== m.id ? m.name : "" })),
        onChange: (id) => {
          target.model = id;
          render();
        }
      });
      const modelField = field(t("detect.model"), modelBox, gateway ? t("detect.gatewayHint") : "");
      modelField.classList.add("wide");
      return h("div", { class: "target" }, h(
        "div",
        { class: "target-row" },
        typeField,
        field(t("detect.provider"), providerBox),
        keyBox.el ? field(t(gateway ? "detect.account" : "detect.key"), keyBox.el) : null,
        modelField,
        removeBtn
      ));
    }
    function groupBlock(target, index, typeField, removeBtn) {
      const group = groupById(target.groupId);
      const picker = select({
        aria: t("group.pick"),
        value: target.groupId,
        options: state.groups.map((item) => ({ value: item.id, label: item.off ? `${groupLabel(item)}\uFF08${t("group.off")}\uFF09` : groupLabel(item) })),
        onChange: (id) => {
          draft3.targets[index] = defaultGroupTarget2(id);
          render();
        }
      });
      const pickerField = field(t("group.term"), picker);
      pickerField.classList.add("wide");
      const members = h("div", { class: "member-list", role: "group", "aria-label": t("group.members") }, (group?.members || []).map((member) => {
        const usable = memberUsable(member);
        const box = h("input", { type: "checkbox", class: "check", checked: usable && target.refs.includes(member.ref), disabled: !usable });
        box.addEventListener("change", () => {
          target.refs = box.checked ? [.../* @__PURE__ */ new Set([...target.refs, member.ref])] : target.refs.filter((ref) => ref !== member.ref);
          onChange();
        });
        return h(
          "label",
          { class: `member-row${member.off ? " off" : ""}${usable ? "" : " disabled"}` },
          box,
          h("span", { class: "name ellipsis", text: member.providerName || member.providerId || "?" }),
          h("span", { class: "mono ellipsis grow", text: member.model }),
          h("span", { class: "mono faint nowrap", text: member.keyHint || t("group.keyAuto") }),
          member.off ? h("span", { class: "chip off", text: t("group.memberOff") }) : null,
          usable ? null : h("span", { class: "chip off", text: memberWhyNot(member) })
        );
      }));
      return h(
        "div",
        { class: "target" },
        h("div", { class: "target-row" }, typeField, pickerField, removeBtn),
        h("div", { class: "target-extra" }, members, h("p", { class: "note", text: t("group.explain") }))
      );
    }
    const models = () => draft3.targets.flatMap((target) => {
      if (!isGroupTarget2(target)) return target.model ? [target.model] : [];
      return (groupById(target.groupId)?.members || []).filter((member) => target.refs.includes(member.ref)).map((member) => member.model).filter(Boolean);
    });
    render();
    return { el, render, models };
  }
  function configPanel(draft3, { models, onChange = () => {
  } } = {}) {
    const isDirty2 = () => {
      const preset = presetById(draft3.presetId);
      return Boolean(preset) && Object.keys(diff2(draft3.config, normalizeConfig(preset.config))).length > 0;
    };
    const dirtyChip = h("span", { class: "chip", text: t("detect.modified"), hidden: true });
    const presetSlot = h("div", {});
    const form = configForm({
      value: draft3.config,
      models,
      caps: true,
      onChange: (next) => {
        draft3.config = next;
        dirtyChip.hidden = !isDirty2();
        paintFold();
        onChange();
      }
    });
    function renderPresetPicker() {
      const options = state.presets.map((p) => ({ value: p.id, label: presetName(p.name) }));
      if (!presetById(draft3.presetId)) options.unshift({ value: "", label: t("detect.customConfig") });
      mount(presetSlot, select({
        aria: t("detect.preset"),
        value: presetById(draft3.presetId) ? draft3.presetId : "",
        options,
        onChange: (id) => {
          const preset = presetById(id);
          if (!preset) return;
          draft3.presetId = id;
          draft3.config = normalizeConfig(preset.config);
          form.set(draft3.config);
          dirtyChip.hidden = true;
          renderPresetPicker();
          paintFold();
          onChange();
        }
      }));
      dirtyChip.hidden = !isDirty2();
    }
    const saveAsBtn = button(t("detect.saveAs"), { sm: true, variant: "ghost", onClick: async () => {
      const name = await promptDialog({ title: t("detect.saveAs"), label: t("preset.name"), placeholder: t("preset.name.placeholder") });
      if (!name) return;
      const created = await api.createPreset({ name, config: draft3.config });
      const preset = created?.preset || created;
      if (preset?.id) {
        upsert(state.presets, preset);
        draft3.presetId = preset.id;
        emit("presets");
        toast(t("preset.saved"), "ok");
      }
    } });
    const body = h("div", { class: "panel-body" }, form);
    const summary = h("div", { class: "cfg-summary" });
    const foldBtn = button(t("common.collapse"), { sm: true, variant: "ghost", icon: "down", cls: "fold", onClick: () => {
      draft3.folded = !draft3.folded;
      paintFold();
    } });
    function paintFold() {
      body.hidden = draft3.folded;
      summary.hidden = !draft3.folded;
      summary.textContent = configSummary(draft3.config, { caps: true });
      foldBtn.setAttribute("aria-expanded", draft3.folded ? "false" : "true");
      foldBtn.querySelector("span").textContent = draft3.folded ? t("common.expand") : t("common.collapse");
    }
    const el = h(
      "section",
      { class: "panel", "aria-label": t("detect.config") },
      h(
        "div",
        { class: "panel-head wrap" },
        h("h2", { class: "panel-title", text: t("detect.config") }),
        presetSlot,
        dirtyChip,
        h("span", { class: "grow" }),
        saveAsBtn,
        h("a", { class: "btn btn-ghost btn-sm", href: "#/settings/presets", text: t("detect.managePresets") }),
        foldBtn
      ),
      summary,
      body
    );
    renderPresetPicker();
    paintFold();
    return {
      el,
      refresh: () => form.refresh(),
      // 预设列表变了（别处新建 / 删除）：选中的预设没了就显示“自定义”。
      presets: () => renderPresetPicker(),
      fold: (value) => {
        draft3.folded = value;
        paintFold();
      }
    };
  }

  // ui/views/caps.js
  var TESTS = ["tool", "stream", "vision", "maxout", "qa", "draw", "context", "needle"];
  var COST = { tool: "low", stream: "low", vision: "low", maxout: "mid", qa: "mid", draw: "mid", context: "high", needle: "high" };
  var MAX_TOKENS = [4096, 8192, 16384, 32768, 65536, 128e3];
  var CONTEXT_LIMITS = [65536, 131072, 262144, 524288, 1048576];
  var CONTEXT_BUDGETS = [1e6, 2e6, 5e6, 1e7];
  var NEEDLE_LENGTHS = [32768, 65536, 131072, 262144, 524288, 1e6];
  var NEEDLE_MIN_K = 1;
  var NEEDLE_MAX_K = 2048;
  var MATCHES = ["number", "exact", "contains", "regex", "manual"];
  var draft2 = {
    inited: false,
    // 目标和配置：targets / presetId / config / folded（由 components/targets.js 初始化，和检测页的互不影响）
    tests: /* @__PURE__ */ new Set(["tool", "stream", "vision", "qa"]),
    options: { maxTokens: 8192, contextLimit: 262144, contextBudget: 2e6, needleLength: 32768, questions: ["candy"], prompts: ["pelican"] },
    tab: "run",
    selected: null,
    // 正在看的实测 id
    batch: [],
    // 最近一次“开始实测”建的那几条
    records: { range: { kind: "all" }, providerId: "", model: "", groupId: "", origin: "", test: "", result: "", open: null },
    // 记录页的筛选和正在看的那条
    gallery: { range: { kind: "all" }, providerId: "", model: "", groupId: "", origin: "", promptId: "" }
    // 画廊的筛选
  };
  var data = { loaded: false, loading: null, runs: [], bank: { prompts: [], questions: [] }, full: /* @__PURE__ */ new Map() };
  var bankName = (item) => item?.builtin && hasKey(`caps.builtin.${item.id}`) ? t(`caps.builtin.${item.id}`) : item?.name || item?.title || "";
  var nameOf = (id, fallback) => hasKey(`caps.builtin.${id}`) ? t(`caps.builtin.${id}`) : fallback;
  var ktok = (n) => n >= 1e6 && n % 1e6 === 0 ? `${n / 1e6}M` : n >= 1048576 && n % 1048576 === 0 ? `${n / 1048576}M` : n >= 1e3 ? `${Math.round(n / 1024)}K` : String(n);
  var num = (n) => typeof n === "number" && Number.isFinite(n) ? n.toLocaleString() : "\u2014";
  var ms = (n) => typeof n === "number" ? n >= 1e4 ? `${(n / 1e3).toFixed(1)} s` : `${n} ms` : "\u2014";
  var artUrl = (artId) => new URL(`art/${artId}.html`, document.baseURI).href;
  var isLive = (status) => status === "queued" || status === "running";
  var STATUS_TONE = { pass: "done", warn: "short", fail: "error", error: "error", manual: "capped", running: "running", queued: "queued", skipped: "stopped", stopped: "stopped", interrupted: "interrupted", done: "done", failed: "error" };
  var badge = (status) => statusBadge(STATUS_TONE[status] || "stopped", t(`caps.status.${status}`));
  var dots = (run) => h("div", { class: "cap-dots" }, run.tests.map((test) => h("span", { class: "cap-dot", dataset: { s: STATUS_TONE[test.status] || "stopped" }, title: `${t(`caps.test.${test.id}`)}\uFF1A${t(`caps.status.${test.status}`)}` })));
  function overallOf(run) {
    if (isLive(run.status)) return run.status;
    if (run.status !== "done") return run.status;
    const list = run.tests.map((test) => test.status);
    if (list.some((s) => s === "fail" || s === "error")) return "fail";
    if (list.some((s) => s === "warn" || s === "manual")) return "warn";
    return "pass";
  }
  async function load(force = false) {
    if (data.loaded && !force) return;
    if (!data.loading) {
      data.loading = api.caps().then((reply) => {
        data.runs = reply?.runs || [];
        data.bank = reply?.bank || { prompts: [], questions: [] };
        data.loaded = true;
      }).finally(() => {
        data.loading = null;
      });
    }
    await data.loading;
  }
  async function fullRun(id, force = false) {
    if (!force && data.full.has(id)) return data.full.get(id);
    const run = await api.capRun(id);
    data.full.set(id, run);
    return run;
  }
  function initDraft2() {
    if (draft2.inited) return;
    draft2.inited = true;
    initTargetDraft(draft2);
  }
  function facts(...cells) {
    const list = cells.flat().filter(Boolean);
    const n = list.length;
    const cols = n <= 6 ? n : Math.ceil(n / 2);
    return h("div", { class: "facts cap-facts", style: { "--cols": String(Math.max(1, cols)) } }, list);
  }
  var fact = (label, value, cls = "") => h("div", { class: "fact" }, h("span", { class: "label", text: label }), h("b", { class: cls, text: value }));
  var yes = (value) => value === null || value === void 0 ? t("caps.na") : value ? t("caps.yes") : t("caps.no");
  var noteLine = (text, kind = "warn") => h("p", { class: `note ${kind === "warn" ? "warn" : kind === "ok" ? "note-ok" : ""}` }, kind === "warn" ? icon("warn", 14) : null, h("span", { text }));
  var errorLine = (text) => h("div", { class: "scard-err", text });
  var ART_W = 1200;
  var artFrames = /* @__PURE__ */ new Set();
  var artListening = false;
  function listenArt() {
    if (artListening) return;
    artListening = true;
    window.addEventListener("message", (event) => {
      const msg = event.data;
      if (!msg || msg.fplArt !== 1) return;
      for (const st of [...artFrames]) {
        if (!st.iframe.isConnected) {
          st.ro?.disconnect();
          artFrames.delete(st);
          continue;
        }
        if (st.iframe.contentWindow !== event.source) continue;
        const w = Math.max(320, Math.min(4e3, Number(msg.w) || ART_W));
        const hgt = Math.max(120, Math.min(ART_W * 3, Number(msg.h) || st.h));
        if ((Math.abs(hgt - st.h) > 4 || Math.abs(w - st.w) > 4) && st.tries < 4) {
          st.tries += 1;
          st.w = w;
          st.h = hgt;
          st.iframe.style.width = `${w}px`;
          st.iframe.style.height = `${hgt}px`;
        }
        st.ready = true;
        st.layout();
      }
    });
  }
  function frame2(artId, title, mode = "tile") {
    listenArt();
    const st = { w: ART_W, h: Math.round(ART_W * 0.75), tries: 0, ready: false };
    const iframe = h("iframe", {
      class: "cap-art-frame",
      src: artUrl(artId),
      title,
      sandbox: "allow-scripts",
      loading: mode === "tile" ? "lazy" : "eager",
      referrerpolicy: "no-referrer",
      style: { width: `${st.w}px`, height: `${st.h}px` }
    });
    const box = h("div", { class: `cap-art cap-art-${mode}` }, iframe);
    st.iframe = iframe;
    st.layout = () => {
      let bw = mode === "tile" ? box.clientWidth : box.parentElement?.clientWidth || box.clientWidth;
      if (!bw) return;
      let s;
      let bh;
      if (mode === "tile") {
        bh = box.clientHeight;
        s = Math.min(bw / st.w, bh / st.h);
      } else {
        const cap = mode === "big" ? Math.min(window.innerHeight * 0.78, 1200) : Math.min(window.innerHeight * 0.7, 900);
        s = Math.min(bw / st.w, cap / st.h);
        bh = Math.round(st.h * s);
        box.style.height = `${bh}px`;
        const narrow = st.w * s < bw - 1;
        box.style.width = narrow ? `${Math.round(st.w * s)}px` : "";
        if (narrow) bw = Math.round(st.w * s);
      }
      const x = Math.max(0, (bw - st.w * s) / 2);
      const y = Math.max(0, (bh - st.h * s) / 2);
      iframe.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
      box.classList.toggle("ready", st.ready);
    };
    if (typeof ResizeObserver === "function") {
      st.ro = new ResizeObserver(() => st.layout());
      st.ro.observe(box);
    }
    artFrames.add(st);
    requestAnimationFrame(() => st.layout());
    setTimeout(() => {
      if (st.ready) return;
      st.ready = true;
      st.layout();
    }, 3e3);
    return box;
  }
  function openArt(raw, run) {
    const item = { ...raw, name: nameOf(raw.promptId, raw.name) };
    dialog({
      title: `${item.name} \xB7 ${run.target.providerName} / ${run.target.model}`,
      cls: "wide art",
      body: h(
        "div",
        { class: "stack gap-8" },
        frame2(item.artId, item.name, "big"),
        item.file ? h("p", { class: "note mono", text: t("caps.draw.saved", { file: item.file }) }) : null
      )
    });
  }
  var RENDER = {
    tool(result) {
      const c = result.checks || {};
      return [
        facts(
          fact(t("caps.tool.called"), yes(c.called)),
          fact(t("caps.tool.args"), yes(c.argsOk)),
          fact(t("caps.tool.roundtrip"), yes(c.roundtrip)),
          fact(t("caps.tool.parallel"), yes(c.parallel))
        ),
        result.note === "fake-call" ? noteLine(t("caps.tool.fake")) : null,
        result.note === "no-call" ? noteLine(t("caps.tool.noCall")) : null,
        result.args ? h("div", { class: "stack gap-2" }, h("span", { class: "label", text: t("caps.tool.argsLabel") }), h("code", { class: "cap-code", text: result.args })) : null,
        result.expectTemp && !c.roundtrip ? noteLine(t("caps.tool.lost", { temp: result.expectTemp })) : null,
        result.answer ? h("div", { class: "stack gap-2" }, h("span", { class: "label", text: t("caps.answer") }), h("p", { class: "cap-text", text: result.answer })) : null,
        result.roundtripError ? errorLine(result.roundtripError) : null
      ];
    },
    stream(result) {
      const m = result.metrics || {};
      const flags = result.flags || [];
      return [
        facts(
          fact(t("caps.stream.ttft"), ms(m.ttftMs), "mono"),
          fact(t("caps.stream.tps"), m.tps ? `${m.tps} tok/s` : "\u2014", "mono"),
          fact(t("caps.stream.output"), num(m.outputTokens), "mono"),
          fact(t("caps.stream.total"), ms(m.totalMs), "mono"),
          fact(t("caps.stream.events"), num(m.events), "mono"),
          fact(t("caps.stream.finish"), m.finish || "\u2014", "mono")
        ),
        ...flags.map((flag) => noteLine(t(`caps.stream.flag.${flag}`)))
      ];
    },
    vision(result) {
      return [
        facts(fact(t("caps.vision.expected"), result.expected || "\u2014", "mono"), fact(t("caps.vision.answer"), result.answer || "\u2014", "mono")),
        result.note === "image-rejected" ? noteLine(t("caps.vision.rejected")) : null
      ];
    },
    maxout(result) {
      const flags = result.flags || [];
      return [
        facts(
          fact(t("caps.maxout.requested"), num(result.requested), "mono"),
          fact(t("caps.maxout.output"), `${num(result.outputTokens)}${result.estimated ? ` (${t("caps.estimated")})` : ""}`, "mono"),
          fact(t("caps.maxout.finish"), result.finish || "\u2014", "mono"),
          fact(t("caps.maxout.last"), result.target ? `${num(result.lastNumber)} / ${num(result.target)}` : num(result.lastNumber), "mono")
        ),
        flags.includes("capped") ? noteLine(t("caps.maxout.capped", { n: num(result.outputTokens) })) : null,
        flags.includes("early-stop") ? noteLine(t("caps.maxout.early"), "") : null,
        result.note === "rejected" ? noteLine(t("caps.maxout.rejected")) : null
      ];
    },
    qa(result) {
      return [h("div", { class: "stack gap-8" }, (result.items || []).map((item) => {
        const tone = { correct: "pass", wrong: "fail", manual: "manual", error: "error" }[item.outcome] || "error";
        const reply = h("p", { class: "cap-text cap-reply", text: item.reply || "", hidden: true });
        const toggleBtn = item.reply ? button(t("caps.qa.reply"), { sm: true, variant: "ghost", onClick: () => {
          reply.hidden = !reply.hidden;
        } }) : null;
        return h(
          "div",
          { class: "cap-qa" },
          h("div", { class: "row gap-8" }, h("b", { class: "grow ellipsis", text: nameOf(item.id, item.title) }), badge(tone), toggleBtn),
          facts(fact(t("caps.qa.expected"), item.expected || "\u2014", "mono"), fact(t("caps.answer"), item.answer || "\u2014", "mono")),
          item.error ? errorLine(item.error) : null,
          reply
        );
      }))];
    },
    draw(result, run) {
      return [h("div", { class: "cap-gallery cap-draws" }, (result.items || []).map((raw) => ({ ...raw, name: nameOf(raw.promptId, raw.name) })).map((item) => item.artId ? h(
        "button",
        { type: "button", class: "cap-tile", title: t("caps.draw.open"), onclick: () => openArt(item, run) },
        frame2(item.artId, item.name, "natural"),
        h("span", { class: "cap-tile-cap" }, h("b", { text: item.name }), h("span", { class: "mono faint", text: `${item.kind?.toUpperCase() || ""} \xB7 ${ms(item.ms)}` }))
      ) : h("div", { class: "cap-tile empty-tile" }, h("b", { text: item.name }), item.artDeleted ? h("span", { class: "muted small", text: t("caps.draw.deleted") }) : errorLine(item.error || ""))))];
    },
    context(result) {
      const best = result.maxAccepted;
      return [
        facts(
          fact(t("caps.context.accepted"), best ? `${num(best.reported ?? best.tokens)}${best.reported ? "" : ` (${t("caps.estimated")})`}` : "\u2014", "mono"),
          fact(t("caps.context.rejected"), result.firstRejected ? `\u2248 ${num(result.firstRejected.tokens)}` : t("caps.context.none"), "mono"),
          fact(t("caps.context.limit"), ktok(result.limit || 0), "mono"),
          fact(t("caps.context.used"), num(result.used), "mono")
        ),
        result.outcome === "test-limit" ? noteLine(t("caps.context.testLimit"), "") : null,
        result.outcome === "budget" ? noteLine(t("caps.context.budget"), "") : null,
        result.outcome === "inconclusive" ? noteLine(t("caps.context.inconclusive")) : null,
        result.truncated ? noteLine(t("caps.context.truncated", { sent: num(result.truncated.sent), got: num(result.truncated.reported) })) : null,
        result.firstRejected?.error ? h("p", { class: "note mono", text: result.firstRejected.error }) : null
      ];
    },
    needle(result) {
      return [
        facts((result.items || []).map((item) => fact(t("caps.needle.depth", { n: item.depth }), t(`caps.needle.${item.outcome}`), item.outcome === "hit" ? "" : "mono"))),
        h("p", { class: "note", text: t("caps.needle.about", { n: ktok(result.length || 0) }) }),
        ...(result.items || []).filter((item) => item.error).slice(0, 1).map((item) => errorLine(item.error))
      ];
    }
  };
  function testCard(test, run) {
    const result = test.result || {};
    const body = isLive(test.status) || test.status === "skipped" || test.status === "stopped" ? [h("p", { class: "note", text: t(`caps.state.${test.status}`) })] : [...RENDER[test.id]?.(result, run) || [], result.error ? errorLine(result.error) : null];
    return h(
      "section",
      { class: "scard", "aria-label": t(`caps.test.${test.id}`), dataset: test.status === "warn" ? { warn: "", test: test.id } : { test: test.id } },
      h("div", { class: "scard-head" }, h("h3", { class: "grow", text: t(`caps.test.${test.id}`) }), badge(test.status)),
      h("div", { class: "scard-sec" }, body)
    );
  }
  function runResult(run, title = t("caps.result")) {
    const meta = [
      `${run.target.providerName} / ${run.target.model}`,
      run.target.keyHint || null,
      apiLabel(run.api),
      run.client && run.client !== "standard" ? run.client : null,
      run.presetName ? presetName(run.presetName) : null,
      fmtFull(run.createdAt)
    ].filter(Boolean).join(" \xB7 ");
    return h(
      "div",
      { class: "stack gap-12" },
      h("div", { class: "row gap-8 wrap" }, h("h2", { class: "sub-title grow", text: title }), badge(run.status), h("span", { class: "small muted mono", text: meta })),
      run.error ? errorLine(run.error) : null,
      (run.notes || []).map((text) => noteLine(text, "")),
      // 先一行总览（每项的结论，点一下跳到那一项），下面每项一张通栏卡片。
      run.tests.length > 1 ? h("div", { class: "cap-overview" }, run.tests.map((test) => {
        const cell = h(
          "button",
          { type: "button", class: "cap-ov", dataset: { s: STATUS_TONE[test.status] || "stopped" } },
          h("span", { class: "cap-ov-name", text: t(`caps.test.${test.id}`) }),
          badge(test.status)
        );
        cell.addEventListener("click", () => cell.closest(".stack")?.querySelector(`[data-test="${test.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
        return cell;
      })) : null,
      h("div", { class: "cap-cards" }, run.tests.map((test) => testCard(test, run)))
    );
  }
  function runTab(root, offs) {
    const testsBox = h("div", { class: "check-list cap-tests" });
    const optionsBox = h("div", { class: "form-grid" });
    const resultBox = h("div", { class: "stack gap-12" });
    const recentBox = h("div", {});
    let config = null;
    let ready = false;
    const targets = targetPanel(draft2, { onChange: () => {
      if (!ready) return;
      config?.refresh();
      paintActions();
    } });
    config = configPanel(draft2, { models: targets.models });
    function paintTests() {
      mount(testsBox, TESTS.map((id) => {
        const box = h("input", { type: "checkbox", class: "check", checked: draft2.tests.has(id) });
        box.addEventListener("change", () => {
          if (box.checked) draft2.tests.add(id);
          else draft2.tests.delete(id);
          paintOptions();
          paintActions();
        });
        return h(
          "label",
          { class: "check-row" },
          box,
          h("span", { class: "stack gap-2 grow" }, h("b", { text: t(`caps.test.${id}`) }), h("span", { class: "small muted", text: t(`caps.test.${id}.hint`) }))
        );
      }));
    }
    function multiCheck(list, current2, label, onChange) {
      return h("div", { class: "check-list inline", role: "group", "aria-label": label }, list.map((item) => {
        const box = h("input", { type: "checkbox", class: "check", checked: current2().includes(item.id) });
        box.addEventListener("change", () => {
          const now = current2();
          const next = box.checked ? [.../* @__PURE__ */ new Set([...now, item.id])] : now.filter((id) => id !== item.id);
          onChange(next);
        });
        return h("label", { class: "check-row" }, box, h("span", { text: bankName(item) }), item.builtin ? h("span", { class: "chip", text: t("caps.builtin") }) : null);
      }));
    }
    function paintOptions() {
      const o = draft2.options;
      const pickNumber = (key, values, format) => select({
        value: String(o[key]),
        options: values.map((value) => ({ value: String(value), label: format(value) })),
        onChange: (value) => {
          o[key] = Number(value);
        }
      });
      const parts = [];
      if (draft2.tests.has("maxout")) parts.push(field(t("caps.opt.maxTokens"), pickNumber("maxTokens", MAX_TOKENS, (n) => num(n)), t("caps.opt.maxTokens.hint")));
      if (draft2.tests.has("context")) {
        parts.push(field(t("caps.opt.contextLimit"), pickNumber("contextLimit", CONTEXT_LIMITS, ktok), t("caps.opt.contextLimit.hint")));
        parts.push(field(t("caps.opt.contextBudget"), pickNumber("contextBudget", CONTEXT_BUDGETS, (n) => `${n / 1e6}M tokens`), t("caps.opt.contextBudget.hint")));
      }
      if (draft2.tests.has("needle")) {
        const custom = !NEEDLE_LENGTHS.includes(o.needleLength);
        const kInput = h("input", {
          class: "input input-num mono",
          type: "number",
          min: NEEDLE_MIN_K,
          max: NEEDLE_MAX_K,
          step: 1,
          value: String(Math.round(o.needleLength / 1024)),
          "aria-label": t("caps.opt.needleCustom")
        });
        kInput.addEventListener("change", () => {
          const k = Math.min(NEEDLE_MAX_K, Math.max(NEEDLE_MIN_K, Math.round(Number(kInput.value) || 32)));
          kInput.value = String(k);
          o.needleLength = k * 1024;
        });
        const kBox = h("div", { class: "row gap-8", hidden: !custom }, kInput, h("span", { class: "muted small", text: "K tokens" }));
        const pick = select({
          value: custom ? "custom" : String(o.needleLength),
          options: [...NEEDLE_LENGTHS.map((value) => ({ value: String(value), label: ktok(value) })), { value: "custom", label: t("caps.opt.needleCustom") }],
          onChange: (value) => {
            if (value === "custom") {
              kBox.hidden = false;
              kInput.focus();
              return;
            }
            kBox.hidden = true;
            o.needleLength = Number(value);
            kInput.value = String(Math.round(o.needleLength / 1024));
          }
        });
        parts.push(field(t("caps.opt.needleLength"), h("div", { class: "row gap-8 wrap" }, pick, kBox), t("caps.opt.needleLength.hint")));
      }
      if (draft2.tests.has("qa")) {
        const valid = data.bank.questions.map((q) => q.id);
        o.questions = o.questions.filter((id) => valid.includes(id));
        if (!o.questions.length && valid.length) o.questions = [valid[0]];
        const el = field(t("caps.opt.questions"), multiCheck(data.bank.questions, () => o.questions, t("caps.opt.questions"), (next) => {
          o.questions = next;
          paintActions();
        }), t("caps.opt.questions.hint"));
        el.classList.add("full");
        parts.push(el);
      }
      if (draft2.tests.has("draw")) {
        const valid = data.bank.prompts.map((p) => p.id);
        o.prompts = o.prompts.filter((id) => valid.includes(id));
        if (!o.prompts.length && valid.length) o.prompts = [valid[0]];
        const el = field(t("caps.opt.prompts"), multiCheck(data.bank.prompts, () => o.prompts, t("caps.opt.prompts"), (next) => {
          o.prompts = next;
          paintActions();
        }), t("caps.opt.prompts.hint"));
        el.classList.add("full");
        parts.push(el);
      }
      mount(optionsBox, parts);
      optionsPanel.hidden = !parts.length;
    }
    const startBtn = button(t("caps.start"), { variant: "primary", icon: "play", onClick: async () => {
      const list = targetsBody(draft2);
      if (!list.length) {
        toast(t("caps.needTarget"), "error");
        return;
      }
      const heavy = [...draft2.tests].filter((id) => COST[id] === "high");
      if (heavy.length && !await confirmDialog({ title: t("caps.heavy.title"), message: t("caps.heavy.body"), confirm: t("caps.start") })) return;
      const reply = await api.startCaps({ targets: list, ...configBody(draft2), tests: [...draft2.tests], options: draft2.options });
      const runs = reply?.runs || [];
      for (const run of [...runs].reverse()) upsertRun(run);
      if (reply?.skipped?.length) toast(t("caps.skipped", { n: reply.skipped.length }), "error");
      if (!runs.length) return;
      draft2.selected = runs[0].id;
      draft2.batch = runs.map((run) => run.id);
      config.fold(true);
      await showSelected(true);
      paintRecent();
    } });
    const stopBtn = button(t("caps.stop"), { icon: "stop", onClick: async () => {
      if (draft2.selected) upsertRun(await api.cancelCaps(draft2.selected));
    } });
    const progress = h("span", { class: "progress" });
    function paintActions() {
      const qaEmpty = draft2.tests.has("qa") && !draft2.options.questions.length;
      const drawEmpty = draft2.tests.has("draw") && !draft2.options.prompts.length;
      startBtn.disabled = !draft2.tests.size || qaEmpty || drawEmpty || !targetsReady(draft2);
      const run = data.runs.find((item) => item.id === draft2.selected);
      stopBtn.hidden = !run || !isLive(run.status);
      progress.textContent = run && isLive(run.status) ? t("caps.progress", { done: run.tests.filter((test) => !isLive(test.status)).length, n: run.tests.length, current: run.current ? t(`caps.test.${run.current}`) : "\u2026" }) : "";
    }
    async function showSelected(force = false) {
      const summary = data.runs.find((item) => item.id === draft2.selected);
      if (!summary) {
        mount(resultBox);
        return;
      }
      let run;
      try {
        run = await fullRun(summary.id, force || isLive(summary.status));
      } catch (error) {
        mount(resultBox, errorState(t("err.view"), error, () => showSelected(true)));
        return;
      }
      mount(resultBox, runResult(run));
    }
    function paintRecent() {
      const batch = draft2.batch.map((id) => data.runs.find((run) => run.id === id)).filter(Boolean);
      const allLink = button(t("caps.records.all"), { sm: true, variant: "ghost", onClick: () => switchTab("records") });
      if (batch.length < 2) {
        mount(recentBox, data.runs.length ? h("div", { class: "row" }, h("span", { class: "grow" }), allLink) : null);
        return;
      }
      mount(recentBox, h(
        "div",
        { class: "stack gap-8" },
        h("div", { class: "row" }, h("h2", { class: "sub-title grow", text: t("caps.batch", { n: batch.length }) }), allLink),
        h("div", { class: "list" }, batch.map((run) => {
          const row = h(
            "div",
            { class: `list-row clickable${run.id === draft2.selected ? " selected" : ""}`, tabIndex: 0, role: "button" },
            h(
              "div",
              { class: "main" },
              h("b", {}, `${run.target.providerName} / ${run.target.model}`, run.group ? h("span", { class: "chip", text: run.group.name || run.group.id }) : null),
              h("span", { class: "mono", text: apiLabel(run.api) })
            ),
            dots(run),
            badge(run.status)
          );
          const open = () => {
            draft2.selected = run.id;
            paintRecent();
            showSelected();
            paintActions();
          };
          row.addEventListener("click", open);
          row.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              open();
            }
          });
          return row;
        }))
      ));
    }
    const optionsPanel = h(
      "section",
      { class: "panel", "aria-label": t("caps.options") },
      h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("caps.options") })),
      h("div", { class: "panel-body" }, optionsBox)
    );
    add(
      root,
      targets.el,
      config.el,
      h(
        "section",
        { class: "panel", "aria-label": t("caps.tests") },
        h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("caps.tests") })),
        h("div", { class: "panel-body" }, testsBox)
      ),
      optionsPanel,
      h("div", { class: "actionbar" }, startBtn, stopBtn, progress),
      resultBox,
      recentBox
    );
    ready = true;
    paintTests();
    paintOptions();
    paintActions();
    paintRecent();
    showSelected();
    let refetch = 0;
    offs.push(on("caps", (event) => {
      if (event?.deleted) return;
      const run = event?.run;
      if (!run?.id) return;
      upsertRun(run);
      paintRecent();
      paintActions();
      if (run.id === draft2.selected) {
        clearTimeout(refetch);
        refetch = setTimeout(() => showSelected(true), event.done ? 0 : 400);
      }
    }));
    offs.push(on("providers", () => targets.render()));
    offs.push(on("presets", () => config.presets()));
    offs.push(on("overrides", () => targets.render()));
    offs.push(() => clearTimeout(refetch));
  }
  function upsertRun(run) {
    const index = data.runs.findIndex((item) => item.id === run.id);
    if (index >= 0) data.runs[index] = { ...data.runs[index], ...run };
    else data.runs.unshift(run);
    data.full.delete(run.id);
  }
  var RESULTS = ["pass", "warn", "fail", "running", "stopped"];
  function recordsTab(root, offs) {
    const r = draft2.records;
    const rangeSlot = h("div", { class: "range-row" });
    const filters = h("div", { class: "filters" });
    const tableSlot = h("div", {});
    const pager = h("div", { class: "pager" });
    const selected = /* @__PURE__ */ new Set();
    const deleteBtn = button(t("common.delete"), { sm: true, icon: "trash", variant: "danger", onClick: async () => {
      const ids = [...selected].filter((id) => !isLive(data.runs.find((run) => run.id === id)?.status));
      if (!ids.length) {
        toast(t("caps.cantDeleteLive"), "error");
        return;
      }
      const ok = await confirmDialog({ title: t("history.delete.title"), message: t("caps.records.delete", { n: ids.length }), confirm: t("common.delete"), danger: true });
      if (!ok) return;
      await api.deleteCaps(ids);
      const gone = new Set(ids);
      data.runs = data.runs.filter((run) => !gone.has(run.id));
      for (const id of ids) data.full.delete(id);
      draft2.batch = draft2.batch.filter((id) => !gone.has(id));
      if (gone.has(draft2.selected)) draft2.selected = null;
      selected.clear();
      toast(t("history.deleted", { n: ids.length }), "ok");
      paintTable();
    } });
    const matches = (run) => {
      const { from, to } = rangeBounds(r.range);
      if (from && run.createdAt < from) return false;
      if (to && run.createdAt >= to) return false;
      if (r.providerId && run.target.providerId !== r.providerId) return false;
      if (r.model && run.target.model !== r.model) return false;
      if (r.groupId && run.group?.id !== r.groupId) return false;
      if (r.origin && run.origin !== r.origin) return false;
      if (r.test && !run.tests.some((test) => test.id === r.test)) return false;
      if (r.result) {
        const overall = overallOf(run);
        const bucket = isLive(overall) ? "running" : ["stopped", "interrupted", "failed"].includes(overall) ? "stopped" : overall;
        if (bucket !== r.result) return false;
      }
      return true;
    };
    const filtered = () => r.providerId || r.model || r.groupId || r.origin || r.test || r.result || !rangeIsAll(r.range);
    function paintFilters() {
      mount(rangeSlot, dateRange({ value: r.range, onChange: (next) => {
        r.range = next;
        changed();
      } }));
      const modelBox = combobox({
        value: r.model,
        free: true,
        placeholder: t("filter.model"),
        aria: t("filter.model"),
        options: () => [{ value: "", label: t("filter.allModels") }, ...(providerById(r.providerId)?.models || []).map((m) => ({ value: m.id, label: m.id }))],
        onChange: (v) => {
          r.model = v;
          changed();
        }
      });
      const pick = (key, aria, all, options) => select({ aria, value: r[key], options: [{ value: "", label: all }, ...options], onChange: (v) => {
        r[key] = v;
        changed();
      } });
      mount(
        filters,
        pick("providerId", t("col.provider"), t("filter.allProviders"), state.providers.map((p) => ({ value: p.id, label: p.name }))),
        modelBox,
        state.groups.length ? pick("groupId", t("group.term"), t("group.all"), state.groups.map((group) => ({ value: group.id, label: group.name || group.id }))) : null,
        pick("result", t("caps.records.result"), t("caps.records.allResults"), RESULTS.map((v) => ({ value: v, label: t(`caps.records.r.${v}`) }))),
        pick("test", t("caps.tests"), t("caps.records.allTests"), TESTS.map((id) => ({ value: id, label: t(`caps.test.${id}`) }))),
        pick("origin", t("col.origin"), t("filter.allOrigins"), ["manual", "schedule"].map((v) => ({ value: v, label: t(`origin.${v}`) }))),
        h("span", { class: "grow" }),
        h("span", { class: "toolbar-actions" }, deleteBtn)
      );
    }
    function changed() {
      selected.clear();
      paintTable();
    }
    function paintSelection() {
      const n = selected.size;
      deleteBtn.disabled = n === 0;
      deleteBtn.querySelector("span").textContent = n ? `${t("common.delete")} (${n})` : t("common.delete");
    }
    function paintTable() {
      if (r.open) return paintDetail();
      rangeSlot.hidden = filters.hidden = false;
      const rows = data.runs.filter(matches);
      for (const id of [...selected]) if (!rows.some((run) => run.id === id)) selected.delete(id);
      paintSelection();
      mount(pager, rows.length ? h("span", { class: "mono", text: t("history.count", { n: rows.length, total: data.runs.length }) }) : null);
      if (!rows.length) {
        mount(tableSlot, empty(
          filtered() ? t("history.noMatch") : t("caps.records.empty"),
          filtered() ? button(t("filter.clear"), { onClick: () => {
            Object.assign(r, { range: { kind: "all" }, providerId: "", model: "", groupId: "", origin: "", test: "", result: "" });
            paintFilters();
            changed();
          } }) : null
        ));
        return;
      }
      const allBox = h("input", { type: "checkbox", class: "check", "aria-label": t("history.selectAll") });
      allBox.checked = rows.every((run) => selected.has(run.id));
      allBox.indeterminate = !allBox.checked && rows.some((run) => selected.has(run.id));
      allBox.addEventListener("change", () => {
        if (allBox.checked) for (const run of rows) selected.add(run.id);
        else selected.clear();
        paintTable();
      });
      mount(tableSlot, h("div", { class: "table-wrap" }, h(
        "table",
        { class: "tbl tbl-runs" },
        h("thead", {}, h(
          "tr",
          {},
          h("th", { class: "tight" }, h("span", { class: "check-hit" }, allBox)),
          h("th", { text: t("col.time") }),
          h("th", { text: t("col.provider") }),
          h("th", { text: t("col.model") }),
          h("th", { text: t("col.apiClient") }),
          h("th", { text: t("caps.tests") }),
          h("th", { text: t("caps.records.result") }),
          h("th", { class: "num", text: t("col.duration") }),
          h("th", { text: t("col.origin") })
        )),
        h("tbody", {}, rows.map((run) => rowEl(run, allBox, rows)))
      )));
    }
    function rowEl(run, allBox, rows) {
      const box = h("input", { type: "checkbox", class: "check", checked: selected.has(run.id), "aria-label": t("history.selectRow", { model: run.target.model }) });
      box.addEventListener("change", () => {
        if (box.checked) selected.add(run.id);
        else selected.delete(run.id);
        allBox.checked = rows.every((item) => selected.has(item.id));
        allBox.indeterminate = !allBox.checked && rows.some((item) => selected.has(item.id));
        tr.setAttribute("aria-selected", box.checked ? "true" : "false");
        paintSelection();
      });
      const tr = h(
        "tr",
        { class: "clickable", "aria-selected": selected.has(run.id) ? "true" : "false" },
        h("td", { class: "tight" }, h("label", { class: "check-hit" }, box)),
        h("td", { class: "mono", text: fmtTime(run.createdAt), title: fmtTime(run.createdAt, { seconds: true }) }),
        h(
          "td",
          {},
          run.group ? [h("span", { class: "chip", text: run.group.name || run.group.id }), " "] : null,
          run.target.providerName || run.target.providerId || "\u2014",
          run.target.keyHint ? h("div", { class: "small faint mono ellipsis", style: "max-width:300px", text: run.target.keyHint }) : null
        ),
        h("td", { class: "mono", text: run.target.model, title: run.target.model }),
        h("td", { class: "muted", text: `${apiShort(run.api)} \xB7 ${clientLabel(run.client)}` }),
        h("td", {}, dots(run)),
        h("td", {}, badge(overallOf(run))),
        h("td", { class: "num", text: run.finishedAt ? fmtDuration(run.finishedAt - run.createdAt) : "\u2014" }),
        h("td", { class: "muted", text: t(`origin.${run.origin || "manual"}`) })
      );
      tr.addEventListener("click", (event) => {
        if (event.target.closest("input,label,a,button")) return;
        r.open = run.id;
        paintTable();
      });
      return tr;
    }
    async function paintDetail() {
      rangeSlot.hidden = filters.hidden = true;
      mount(pager);
      const back = button(t("caps.records.back"), { sm: true, variant: "ghost", icon: "left", onClick: () => {
        r.open = null;
        paintTable();
      } });
      mount(tableSlot, h("div", { class: "stack gap-12" }, h("div", {}, back), skeleton?.(3) || null));
      let run;
      try {
        run = await fullRun(r.open, isLive(data.runs.find((item) => item.id === r.open)?.status));
      } catch (error) {
        mount(tableSlot, h("div", { class: "stack gap-12" }, h("div", {}, back), errorState(t("err.view"), error, () => paintDetail())));
        return;
      }
      if (!r.open || r.open !== run.id) return;
      mount(tableSlot, h("div", { class: "stack gap-12" }, h("div", {}, back), runResult(run, `${run.target.providerName} / ${run.target.model}`)));
    }
    add(root, rangeSlot, filters, tableSlot, pager);
    paintFilters();
    paintTable();
    let timer = 0;
    offs.push(on("caps", (event) => {
      const run = event?.run;
      if (!run?.id || event?.deleted) return;
      upsertRun(run);
      clearTimeout(timer);
      timer = setTimeout(() => r.open ? r.open === run.id ? paintDetail() : null : paintTable(), r.open ? 400 : 300);
    }));
    offs.push(on("providers", paintFilters));
    offs.push(() => clearTimeout(timer));
  }
  function galleryTab(root) {
    const g = draft2.gallery;
    const rangeSlot = h("div", { class: "range-row" });
    const filters = h("div", { class: "filters" });
    const grid = h("div", {});
    const selected = /* @__PURE__ */ new Set();
    let items = [];
    let token = 0;
    const deleteBtn = button(t("common.delete"), { sm: true, icon: "trash", variant: "danger", onClick: async () => {
      const ids = [...selected];
      const ok = await confirmDialog({ title: t("caps.gallery.delete.title"), message: t("caps.gallery.delete.message", { n: ids.length }), confirm: t("common.delete"), danger: true });
      if (!ok) return;
      const reply = await api.deleteCapsArt(ids);
      for (const id of reply?.runIds || []) data.full.delete(id);
      selected.clear();
      toast(t("caps.gallery.deleted", { n: reply?.deleted?.length ?? ids.length }), "ok");
      paint();
    } });
    const allBtn = button(t("caps.gallery.selectAll"), { sm: true, variant: "ghost", onClick: () => {
      const every = items.length > 0 && items.every((item) => selected.has(item.artId));
      if (every) selected.clear();
      else for (const item of items) selected.add(item.artId);
      for (const tile of grid.querySelectorAll(".cap-tile[data-art]")) {
        const on2 = selected.has(tile.dataset.art);
        tile.classList.toggle("selected", on2);
        tile.querySelector(".cap-pick")?.setAttribute("aria-pressed", String(on2));
      }
      paintSelection();
    } });
    function paintSelection() {
      const n = selected.size;
      grid.querySelector(".cap-gallery")?.classList.toggle("selecting", n > 0);
      deleteBtn.disabled = n === 0;
      deleteBtn.querySelector("span").textContent = n ? `${t("common.delete")} (${n})` : t("common.delete");
      allBtn.hidden = !items.length;
      allBtn.querySelector("span").textContent = items.length && items.every((item) => selected.has(item.artId)) ? t("caps.gallery.selectNone") : t("caps.gallery.selectAll");
    }
    function paintFilters() {
      mount(rangeSlot, dateRange({ value: g.range, onChange: (next) => {
        g.range = next;
        changed();
      } }));
      const modelBox = combobox({
        value: g.model,
        free: true,
        placeholder: t("filter.model"),
        aria: t("filter.model"),
        options: () => [{ value: "", label: t("filter.allModels") }, ...(providerById(g.providerId)?.models || []).map((m) => ({ value: m.id, label: m.id }))],
        onChange: (v) => {
          g.model = v;
          changed();
        }
      });
      mount(
        filters,
        select({ aria: t("col.provider"), value: g.providerId, options: [{ value: "", label: t("filter.allProviders") }, ...state.providers.map((p) => ({ value: p.id, label: p.name }))], onChange: (v) => {
          g.providerId = v;
          changed();
        } }),
        modelBox,
        state.groups.length ? select({ aria: t("group.term"), value: g.groupId, options: [{ value: "", label: t("group.all") }, ...state.groups.map((group) => ({ value: group.id, label: group.name || group.id }))], onChange: (v) => {
          g.groupId = v;
          changed();
        } }) : null,
        select({ aria: t("col.origin"), value: g.origin, options: [{ value: "", label: t("filter.allOrigins") }, ...["manual", "schedule"].map((v) => ({ value: v, label: t(`origin.${v}`) }))], onChange: (v) => {
          g.origin = v;
          changed();
        } }),
        select({ aria: t("caps.gallery.filter"), value: g.promptId, options: [{ value: "", label: t("caps.gallery.all") }, ...data.bank.prompts.map((p) => ({ value: p.id, label: bankName(p) }))], onChange: (v) => {
          g.promptId = v;
          changed();
        } }),
        h("span", { class: "grow" }),
        h("span", { class: "toolbar-actions" }, allBtn, deleteBtn)
      );
    }
    function changed() {
      selected.clear();
      paint();
    }
    function paintTiles() {
      paintSelection();
      if (!items.length) {
        const filtered = g.providerId || g.model || g.groupId || g.origin || g.promptId || !rangeIsAll(g.range);
        mount(grid, empty(t(filtered ? "caps.gallery.noMatch" : "caps.gallery.empty")));
        return;
      }
      mount(grid, h("div", { class: `cap-gallery wide${selected.size ? " selecting" : ""}` }, items.map((item) => {
        const name = nameOf(item.promptId, item.name);
        const toggle2 = () => {
          const on2 = !selected.has(item.artId);
          if (on2) selected.add(item.artId);
          else selected.delete(item.artId);
          tile.classList.toggle("selected", on2);
          pick.setAttribute("aria-pressed", String(on2));
          paintSelection();
        };
        const pick = h("button", { type: "button", class: "cap-pick", "aria-label": t("caps.gallery.select"), "aria-pressed": String(selected.has(item.artId)), title: t("caps.gallery.select") }, icon("check", 14));
        pick.addEventListener("click", (event) => {
          event.stopPropagation();
          toggle2();
        });
        const tile = h(
          "div",
          { class: `cap-tile${selected.has(item.artId) ? " selected" : ""}`, "data-art": item.artId, role: "button", tabIndex: 0, title: t("caps.draw.open") },
          pick,
          item.missing ? h("div", { class: "cap-art cap-art-missing" }, h("span", { text: t("caps.gallery.missing") })) : frame2(item.artId, name),
          h(
            "span",
            { class: "cap-tile-cap" },
            h("b", { class: "ellipsis", text: `${item.target.providerName} / ${item.target.model}` }),
            h("span", { class: "mono faint", text: `${name} \xB7 ${relTime(item.createdAt)}` })
          )
        );
        const open = () => selected.size ? toggle2() : openArt(item, item);
        tile.addEventListener("click", open);
        tile.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            open();
          }
        });
        return tile;
      })));
    }
    async function paint() {
      const mine = ++token;
      mount(grid, skeleton?.(3) || null);
      const { from, to } = rangeBounds(g.range);
      let reply;
      try {
        reply = await api.capsGallery({ providerId: g.providerId, model: g.model, groupId: g.groupId, origin: g.origin, promptId: g.promptId, ...from ? { from } : {}, ...to ? { to } : {} });
      } catch (error) {
        if (mine === token) mount(grid, errorState(t("err.view"), error, () => paint()));
        return;
      }
      if (mine !== token) return;
      items = reply?.items || [];
      for (const id of [...selected]) if (!items.some((item) => item.artId === id)) selected.delete(id);
      paintTiles();
    }
    add(root, h("p", { class: "note", text: t("caps.gallery.intro") }), rangeSlot, filters, grid);
    paintFilters();
    paint();
  }
  function bankTab(root, rerender) {
    const strip = (item) => {
      const { builtin, ...rest } = item;
      return builtin ? { ...rest, builtin: true } : rest;
    };
    const current2 = () => ({ prompts: data.bank.prompts.map(strip), questions: data.bank.questions.map(strip) });
    let chain = Promise.resolve();
    const save2 = (next, quiet = false) => {
      data.bank = { prompts: next.prompts, questions: next.questions };
      rerender();
      chain = chain.then(async () => {
        try {
          data.bank = await api.saveCapsBank(next);
          if (!quiet) toast(t("common.saved"), "ok");
        } catch (error) {
          toast(String(error?.message || error), "error");
          await load(true).catch(() => {
          });
        }
        rerender();
      });
      return chain;
    };
    const live = h("div", { class: "sr", role: "status", "aria-live": "polite" });
    function editPrompt(existing) {
      const shownName = existing ? bankName(existing) : "";
      const name = h("input", { class: "input", type: "text", maxLength: 80, value: shownName, placeholder: t("caps.bank.promptName.placeholder") });
      const text = h("textarea", { class: "textarea mono", rows: 6, spellcheck: false, value: existing?.text || "", placeholder: t("caps.bank.promptText.placeholder") });
      const dlg = dialog({
        title: t(existing ? "caps.bank.editPrompt" : "caps.bank.addPrompt"),
        body: h("div", { class: "stack gap-12" }, field(t("caps.bank.promptName"), name), field(t("caps.bank.promptText"), text, t("caps.bank.promptText.hint"))),
        footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: async () => {
          if (!name.value.trim() || !text.value.trim()) {
            toast(t("caps.bank.required"), "error");
            return;
          }
          const next = current2();
          const untouched = existing?.builtin && name.value.trim() === shownName && text.value === existing.text;
          const item = untouched ? strip(existing) : { id: existing?.id || `cp_${Date.now().toString(36)}`, name: name.value.trim(), text: text.value };
          next.prompts = existing ? next.prompts.map((p) => p.id === existing.id ? item : p) : [...next.prompts, item];
          dlg.close();
          await save2(next);
        } })]
      });
      name.focus();
    }
    function editQuestion(existing) {
      const shownTitle = existing ? bankName(existing) : "";
      const title = h("input", { class: "input", type: "text", maxLength: 80, value: shownTitle, placeholder: t("caps.bank.qTitle.placeholder") });
      const prompt = h("textarea", { class: "textarea", rows: 8, value: existing?.prompt || "", placeholder: t("caps.bank.qPrompt.placeholder") });
      const answer = h("input", { class: "input mono", type: "text", maxLength: 2e3, value: existing?.answer || "" });
      const match = select({ aria: t("caps.bank.qMatch"), value: existing?.match || "contains", options: MATCHES.map((m) => ({ value: m, label: t(`caps.match.${m}`) })) });
      const dlg = dialog({
        title: t(existing ? "caps.bank.editQuestion" : "caps.bank.addQuestion"),
        cls: "wide",
        body: h(
          "div",
          { class: "stack gap-12" },
          field(t("caps.bank.qTitle"), title),
          field(t("caps.bank.qPrompt"), prompt, t("caps.bank.qPrompt.hint")),
          h("div", { class: "form-grid" }, field(t("caps.bank.qAnswer"), answer), field(t("caps.bank.qMatch"), match, t("caps.bank.qMatch.hint")))
        ),
        footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: async () => {
          if (!title.value.trim() || !prompt.value.trim() || match.value !== "manual" && !answer.value.trim()) {
            toast(t("caps.bank.required"), "error");
            return;
          }
          const next = current2();
          const untouched = existing?.builtin && title.value.trim() === shownTitle && prompt.value === existing.prompt && answer.value.trim() === existing.answer && match.value === existing.match;
          const item = untouched ? strip(existing) : { id: existing?.id || `cq_${Date.now().toString(36)}`, title: title.value.trim(), prompt: prompt.value, answer: answer.value.trim(), match: match.value };
          next.questions = existing ? next.questions.map((q) => q.id === existing.id ? item : q) : [...next.questions, item];
          dlg.close();
          await save2(next);
        } })]
      });
      title.focus();
    }
    function section(key, label, addLabel, onAdd, subOf, onEdit) {
      const items = data.bank[key];
      const sorter = sortable({
        ids: () => data.bank[key].map((item) => item.id),
        live,
        move: (order, announce) => {
          const next = current2();
          const byId = new Map(next[key].map((item) => [item.id, item]));
          next[key] = order.map((id) => byId.get(id)).filter(Boolean);
          live.textContent = announce;
          save2(next, true);
        }
      });
      const many = items.length > 1;
      const rows = items.map((item) => {
        const name = bankName(item);
        const row = h("div", { class: "list-row", dataset: { id: item.id } });
        add(
          row,
          many ? sorter.handle(item.id, row, name) : null,
          h(
            "div",
            { class: "main" },
            h("b", {}, name, item.builtin ? h("span", { class: "chip", text: t("caps.builtin") }) : null),
            h("span", { class: "cap-clamp", text: subOf(item) })
          ),
          h(
            "div",
            { class: "acts" },
            button("", { sm: true, variant: "ghost", icon: "edit", title: t("common.edit"), onClick: () => onEdit(item) }),
            button("", { sm: true, variant: "ghost", icon: "trash", title: t("common.delete"), onClick: async () => {
              const ok = await confirmDialog({
                title: t("caps.bank.delete.title"),
                message: t(item.builtin ? "caps.bank.delete.builtin" : "caps.bank.delete.message", { name }),
                confirm: t("common.delete"),
                danger: true
              });
              if (!ok) return;
              const next = current2();
              next[key] = next[key].filter((other) => other.id !== item.id);
              await save2(next);
            } }),
            many ? sorter.menu(item.id, name) : null
          )
        );
        return row;
      });
      return h(
        "section",
        { class: "stack gap-8", "aria-label": label },
        h("div", { class: "row" }, h("h2", { class: "sub-title grow", text: label }), button(addLabel, { sm: true, icon: "plus", onClick: onAdd })),
        items.length ? h("div", { class: `list${many ? " sortable" : ""}` }, rows) : empty(t("caps.bank.empty")),
        many ? h("p", { class: "note", text: t("caps.bank.orderHint") }) : null
      );
    }
    add(
      root,
      section("prompts", t("caps.bank.prompts"), t("caps.bank.addPrompt"), () => editPrompt(null), (item) => item.text, editPrompt),
      h("hr", { class: "divider" }),
      section(
        "questions",
        t("caps.bank.questions"),
        t("caps.bank.addQuestion"),
        () => editQuestion(null),
        (item) => `${t("caps.bank.answerIs", { answer: item.answer || "\u2014", match: t(`caps.match.${item.match}`) })} \xB7 ${item.prompt.replace(/\s+/g, " ").slice(0, 120)}`,
        editQuestion
      ),
      live
    );
  }
  var switchTab = () => {
  };
  function mount3(root) {
    initDraft2();
    const offs = [];
    const tabBar = tabs({
      label: t("nav.caps"),
      value: draft2.tab,
      items: ["run", "records", "gallery", "bank"].map((id) => ({ id, label: t(`caps.tab.${id}`) })),
      onChange: (id) => {
        draft2.tab = id;
        render();
      }
    });
    const body = h("div", { class: "stack gap-12 cap-page" });
    add(root, h("div", { class: "stack gap-16" }, tabBar, body));
    let inner = [];
    function render() {
      for (const off of inner) off?.();
      inner = [];
      mount(body);
      if (!data.loaded) {
        mount(body, skeleton?.(4) || null);
        load().then(render).catch((error) => mount(body, errorState(t("err.view"), error, () => load(true).then(render))));
        return;
      }
      if (draft2.tab === "gallery") galleryTab(body);
      else if (draft2.tab === "records") recordsTab(body, inner);
      else if (draft2.tab === "bank") bankTab(body, render);
      else runTab(body, inner);
    }
    switchTab = (id) => {
      draft2.tab = id;
      tabBar.set?.(id);
      render();
    };
    render();
    offs.push(on("capsBank", (event) => {
      if (event?.bank) data.bank = event.bank;
    }));
    return () => {
      for (const off of [...inner, ...offs]) off?.();
    };
  }

  // ui/views/board.js
  var board_exports = {};
  __export(board_exports, {
    mount: () => mount4
  });
  function loadCollapsed() {
    try {
      const list = JSON.parse(local.get("board.collapsed") || "[]");
      return new Set(Array.isArray(list) ? list.filter((item) => typeof item === "string") : []);
    } catch {
      return /* @__PURE__ */ new Set();
    }
  }
  var ui = { abnormal: false, providerId: "", q: "", stat: "", collapsed: loadCollapsed() };
  var STAT_OF = { match: "match", weak: "doubt", family: "doubt", mismatch: "mismatch", unlisted: "other", failed: "other" };
  var statOf = (item) => item?.last?.verdict ? STAT_OF[item.last.verdict] || "other" : "never";
  function statOk(item) {
    if (!ui.stat) return true;
    if (item.delisted) return false;
    const kind = statOf(item);
    return ui.stat === "checked" ? kind !== "never" : kind === ui.stat;
  }
  var saveCollapsed = () => local.set("board.collapsed", JSON.stringify([...ui.collapsed]));
  var heads = [];
  function paintHead(head) {
    const anyOpen = head.keys.some((key) => !ui.collapsed.has(key));
    head.btn.replaceChildren(icon(anyOpen ? "up" : "down", 14), h("span", { text: t(anyOpen ? "board.collapseAll" : "board.expandAll") }));
    head.btn.setAttribute("aria-label", `${head.label} \xB7 ${t(anyOpen ? "board.collapseAll" : "board.expandAll")}`);
    head.btn.dataset.open = anyOpen ? "1" : "0";
  }
  var syncHeads = () => heads.forEach(paintHead);
  function stripColumns(cell) {
    let recent = Array.isArray(cell.recent) ? cell.recent.filter(Boolean) : [];
    const last = cell.last?.verdict;
    if (recent.length > 1 && last && recent[0] === last && recent[recent.length - 1] !== last) recent = [...recent].reverse();
    return recent.slice(-12).map((verdict) => ({
      level: SEVERITY[verdict] || 1,
      tall: verdict === "unlisted" || verdict === "failed" ? 0.5 : 1
    }));
  }
  function openCheckup(provider) {
    const models = provider.models || [];
    const chosen = new Set(models.map((m) => m.id));
    let presetId = presetById(state.settings.defaultPresetId)?.id || state.presets[0]?.id || "";
    const estimate = h("p", { class: "note mono" });
    const paint = () => {
      const rounds = presetById(presetId)?.config?.rounds || DEFAULT_CONFIG.rounds;
      const times = accounts && pickedKeys.size > 1 ? pickedKeys.size : 1;
      const n = chosen.size * times * rounds;
      estimate.textContent = times > 1 ? t("checkup.estimateAccts", { n, models: chosen.size, accts: times, rounds, total: n * 3 }) : t("checkup.estimate", { n, models: chosen.size, rounds, total: n * 3 });
      startBtn.disabled = chosen.size === 0;
    };
    const list = h("div", { class: "model-list", style: "max-height:240px" }, models.map((model) => {
      const box = h("input", { type: "checkbox", class: "check", checked: true });
      box.addEventListener("change", () => {
        if (box.checked) chosen.add(model.id);
        else chosen.delete(model.id);
        paint();
      });
      return h("label", { class: "list-row", style: "cursor:pointer" }, box, h("span", { class: "mono small ellipsis", text: model.id }));
    }));
    const setAll = (value) => {
      for (const box of list.querySelectorAll("input")) box.checked = value;
      chosen.clear();
      if (value) for (const model of models) chosen.add(model.id);
      paint();
    };
    const accounts = provider.kind === "gateway";
    const allKeys = accounts ? (provider.keys || []).filter((key) => key.account) : provider.keys || [];
    const pickedKeys = /* @__PURE__ */ new Set();
    const keyHint = h("p", { class: "note" });
    const paintKeys = () => {
      keyHint.textContent = accounts ? pickedKeys.size === 0 ? t("checkup.accts.auto") : pickedKeys.size === 1 ? t("checkup.accts.one") : t("checkup.accts.each", { n: pickedKeys.size }) : pickedKeys.size === 0 ? t("checkup.keys.auto") : pickedKeys.size === 1 ? t("checkup.keys.one") : t("checkup.keys.spread", { n: pickedKeys.size });
      if (ready) paint();
    };
    let ready = false;
    const keyList = allKeys.length >= 2 ? h("div", { class: "member-list", role: "group", "aria-label": t("detect.key") }, allKeys.map((key) => {
      const box = h("input", { type: "checkbox", class: "check", disabled: Boolean(key.off) });
      box.addEventListener("change", () => {
        if (box.checked) pickedKeys.add(key.id);
        else pickedKeys.delete(key.id);
        paintKeys();
      });
      return h(
        "label",
        { class: `member-row${key.off ? " disabled off" : ""}` },
        box,
        h("span", { class: `name ellipsis${accounts ? " mono grow" : ""}`, text: key.name || t("detect.keyUnnamed"), title: accounts ? key.name : void 0 }),
        h("span", { class: `mono faint ellipsis${accounts ? "" : " grow"}`, text: accounts ? key.plan || "" : key.hint || "\u2026" }),
        key.off ? h("span", { class: "chip off", text: t("checkup.keys.off") }) : key.concurrency ? h("span", { class: "small faint", text: t("detect.keyCap", { n: key.concurrency }) }) : null
      );
    })) : null;
    paintKeys();
    const startBtn = button(t("checkup.start"), { variant: "primary", icon: "play", onClick: async () => {
      const body = { providerId: provider.id };
      if (presetId) body.presetId = presetId;
      if (chosen.size !== models.length) body.models = [...chosen];
      const keyIds = allKeys.filter((key) => pickedKeys.has(key.id) && !key.off).map((key) => key.id);
      if (keyIds.length === 1) body.keyId = keyIds[0];
      else if (keyIds.length > 1) body.keyIds = keyIds;
      if (accounts && keyIds.length > 1) body.eachKey = true;
      const result = await api.checkup(body);
      adoptBatch(result?.runs || [], result?.batchId, { openDetect: dlg.el.open });
      toast(t("checkup.started", { n: result?.runs?.length ?? chosen.size }), "ok");
      dlg.close();
    } });
    const dlg = dialog({
      title: t("checkup.title", { name: provider.name }),
      body: [
        field(t("detect.preset"), select({
          value: presetId,
          options: state.presets.length ? state.presets.map((p) => ({ value: p.id, label: presetName(p.name) })) : [{ value: "", label: t("checkup.defaultPreset") }],
          onChange: (id) => {
            presetId = id;
            paint();
          }
        })),
        keyList ? h("div", { class: "stack gap-6" }, h("span", { class: "field-label", text: t(accounts ? "checkup.accts" : "checkup.keys") }), keyList, keyHint) : null,
        h(
          "div",
          { class: "stack" },
          h(
            "div",
            { class: "row" },
            h("span", { class: "field-label grow", text: t("checkup.models", { n: models.length }) }),
            button(t("common.all"), { sm: true, variant: "ghost", onClick: () => setAll(true) }),
            button(t("common.none"), { sm: true, variant: "ghost", onClick: () => setAll(false) })
          ),
          models.length ? list : h("p", { class: "note", text: t("detect.noModels") })
        ),
        estimate,
        h("p", { class: "note", text: t("checkup.note") })
      ],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), startBtn]
    });
    ready = true;
    paint();
  }
  function openGroupCheckup(group) {
    const members = group.members || [];
    const chosen = new Set(members.filter((member) => memberUsable(member) && !member.off).map((member) => member.ref));
    let presetId = presetById(state.settings.defaultPresetId)?.id || state.presets[0]?.id || "";
    const estimate = h("p", { class: "note mono" });
    const paint = () => {
      const rounds = presetById(presetId)?.config?.rounds || DEFAULT_CONFIG.rounds;
      estimate.textContent = chosen.size ? t("group.estimate", { n: chosen.size, rounds, total: chosen.size * rounds * 3 }) : t("group.needMember");
      startBtn.disabled = chosen.size === 0;
    };
    const list = h("div", { class: "member-list", role: "group", "aria-label": t("group.members") }, members.map((member) => {
      const usable = memberUsable(member);
      const box = h("input", { type: "checkbox", class: "check", checked: chosen.has(member.ref), disabled: !usable });
      box.addEventListener("change", () => {
        if (box.checked) chosen.add(member.ref);
        else chosen.delete(member.ref);
        paint();
      });
      return h(
        "label",
        { class: `member-row${member.off ? " off" : ""}${usable ? "" : " disabled"}` },
        box,
        h("span", { class: "name ellipsis", text: member.providerName || member.providerId || "?" }),
        h("span", { class: "mono ellipsis grow", text: member.model }),
        h("span", { class: "mono faint nowrap", text: member.keyHint || t("group.keyAuto") }),
        member.off ? h("span", { class: "chip off", text: t("group.memberOff") }) : null,
        usable ? null : h("span", { class: "chip off", text: memberWhyNot(member) })
      );
    }));
    const startBtn = button(t("checkup.start"), { variant: "primary", icon: "play", onClick: async () => {
      const result = await api.checkup({ groupId: group.id, ...presetId ? { presetId } : {}, members: [...chosen] });
      adoptBatch(result?.runs || [], result?.batchId, { openDetect: dlg.el.open });
      const skipped = Array.isArray(result?.skipped) ? result.skipped.length : 0;
      toast(t("checkup.started", { n: result?.runs?.length ?? chosen.size }) + (skipped ? ` \xB7 ${t("group.skipped", { n: skipped }).replace(/[:：]$/, "")}` : ""), "ok");
      dlg.close();
    } });
    const dlg = dialog({
      title: t("group.checkup.title", { name: group.name || group.id }),
      body: [
        field(t("detect.preset"), select({
          value: presetId,
          options: state.presets.length ? state.presets.map((p) => ({ value: p.id, label: presetName(p.name) })) : [{ value: "", label: t("checkup.defaultPreset") }],
          onChange: (id) => {
            presetId = id;
            paint();
          }
        })),
        h("div", { class: "stack" }, h("span", { class: "field-label", text: t("group.membersN", { n: members.length }) }), list),
        estimate,
        h("p", { class: "note", text: t("group.explain") })
      ],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), startBtn]
    });
    paint();
  }
  function mount4(root) {
    let data2 = null;
    let error = null;
    let loading = true;
    let reloadTimer = 0;
    const offs = [];
    const summary = h("div", {});
    const toolbar = h("div", { class: "filters" });
    const body = h("div", { class: "stack gap-12" });
    add(root, summary, toolbar, body);
    const abnormalBtn = button(t("board.onlyAbnormal"), { sm: true, onClick: () => {
      ui.abnormal = !ui.abnormal;
      if (ui.abnormal) ui.stat = "";
      abnormalBtn.setAttribute("aria-pressed", ui.abnormal ? "true" : "false");
      abnormalBtn.classList.toggle("btn-primary", ui.abnormal);
      render();
    } });
    abnormalBtn.setAttribute("aria-pressed", ui.abnormal ? "true" : "false");
    abnormalBtn.classList.toggle("btn-primary", ui.abnormal);
    const search = h("input", { class: "input search", type: "search", placeholder: t("board.search"), "aria-label": t("board.search"), value: ui.q });
    search.addEventListener("input", () => {
      ui.q = search.value;
      render();
    });
    const providerSlot = h("span", {});
    const updated = h("span", { class: "small faint mono right" });
    const refreshBtn = button("", { icon: "refresh", sm: true, variant: "ghost", title: t("common.refresh"), onClick: () => load2(false) });
    add(toolbar, abnormalBtn, providerSlot, search, updated, refreshBtn);
    function paintProviderFilter() {
      mount(providerSlot, select({
        aria: t("col.provider"),
        value: ui.providerId,
        options: [
          { value: "", label: t("filter.allProviders") },
          ...state.providers.map((p) => ({ value: p.id, label: presetName(p.name) })),
          ...grayOffProviders().map((p) => ({ value: p.id, label: `${presetName(p.name)}\uFF08${t("provider.hidden")}\uFF09` }))
        ],
        onChange: (id) => {
          ui.providerId = id;
          render();
        }
      }));
    }
    async function load2(quiet) {
      if (!quiet) {
        loading = !data2;
        error = null;
        render();
      }
      try {
        data2 = await api.board();
        error = null;
      } catch (err) {
        if (!quiet || !data2) error = err;
      }
      loading = false;
      render();
    }
    function allCells() {
      const cells = [...data2?.cells || []];
      const seen = new Set(cells.map((cell) => `${cell.providerId}\0${cell.model}`));
      for (const provider of state.providers) {
        for (const model of provider.models || []) {
          const key = `${provider.id}\0${model.id}`;
          if (seen.has(key)) continue;
          seen.add(key);
          cells.push({ providerId: provider.id, providerName: provider.name, model: model.id, last: null, counts: {}, recent: [] });
        }
      }
      return cells;
    }
    function render() {
      if (loading) {
        mount(summary, null);
        mount(body, skeleton(8, [22, 14, 30, 12]));
        return;
      }
      if (error && !data2) {
        mount(summary, null);
        mount(body, errorState(t("board.loadFailed"), error, () => load2(false)));
        return;
      }
      const cells = allCells();
      const counted = cells.filter((cell) => !cell.delisted && !cell.offInMagpie);
      const checked = counted.filter((cell) => cell.last && cell.last.verdict);
      const count = (set) => checked.filter((cell) => set.includes(cell.last.verdict)).length;
      const other = count(["unlisted", "failed"]);
      mount(summary, h(
        "div",
        { class: "summary", role: "group", "aria-label": t("board.statFilter") },
        stat(t("board.sum.checked"), checked.length, "", "checked"),
        stat(t("board.sum.match"), count(["match"]), "match", "match"),
        stat(t("board.sum.doubt"), count(["weak", "family"]), "weak", "doubt"),
        stat(t("board.sum.mismatch"), count(["mismatch"]), "mismatch", "mismatch"),
        other || ui.stat === "other" ? stat(t("board.sum.other"), other, "unlisted", "other") : null,
        stat(t("board.sum.never"), counted.length - checked.length, "none", "never")
      ));
      updated.textContent = data2?.updatedAt ? t("board.updatedAt", { when: fmtTime(data2.updatedAt) }) : "";
      const groupList = Array.isArray(data2?.groups) ? data2.groups : state.groups.map((group) => ({ ...group, members: (group.members || []).map((member) => ({ ...member, last: null, counts: {}, recent: [] })) }));
      if (!cells.length && !groupList.length) {
        mount(body, empty(t("board.empty"), h("a", { class: "btn", href: "#/settings/providers", text: t("detect.addProvider") }), "board"));
        return;
      }
      const q = ui.q.trim().toLowerCase();
      const visible = cells.filter((cell) => {
        if (ui.providerId && cell.providerId !== ui.providerId) return false;
        if (cell.offInMagpie && (ui.abnormal || ui.stat)) return false;
        if (ui.abnormal && !isAbnormal(cell)) return false;
        if (!statOk(cell)) return false;
        if (q && !`${cell.model} ${cell.providerName} ${cell.account || ""} ${cell.last?.topName || ""}`.toLowerCase().includes(q)) return false;
        return true;
      });
      const memberOk = (group, member) => {
        if (ui.providerId && member.providerId !== ui.providerId) return false;
        if (ui.abnormal && !isAbnormal(member)) return false;
        if (!statOk(member)) return false;
        if (q && !`${member.model} ${member.providerName || member.providerId} ${group.name} ${member.last?.topName || ""}`.toLowerCase().includes(q)) return false;
        return true;
      };
      const routeBlocks = groupList.map((group) => [group, (group.members || []).filter((member) => memberOk(group, member))]).filter(([, members]) => members.length);
      if (!visible.length && !routeBlocks.length) {
        mount(body, empty(
          ui.abnormal && !q && !ui.providerId ? t("board.noAbnormal") : t("board.noMatch"),
          button(t("filter.clear"), { onClick: () => {
            ui.abnormal = false;
            ui.stat = "";
            ui.q = "";
            ui.providerId = "";
            search.value = "";
            abnormalBtn.setAttribute("aria-pressed", "false");
            abnormalBtn.classList.remove("btn-primary");
            paintProviderFilter();
            render();
          } }),
          "board"
        ));
        return;
      }
      const groups = /* @__PURE__ */ new Map();
      for (const provider of state.providers) groups.set(provider.id, []);
      for (const cell of visible) {
        if (!groups.has(cell.providerId)) groups.set(cell.providerId, []);
        groups.get(cell.providerId).push(cell);
      }
      const providerBlocks = [...groups.entries()].filter(([, list]) => list.length).map(([providerId, list]) => groupEl(providerId, list));
      heads = [];
      const heading = (label, keys) => {
        const btn = h("button", { type: "button", class: "btn btn-ghost btn-sm board-fold" });
        const head = { btn, keys, label };
        btn.addEventListener("click", () => {
          const collapse = head.keys.some((key) => !ui.collapsed.has(key));
          for (const key of head.keys) {
            if (collapse) ui.collapsed.add(key);
            else ui.collapsed.delete(key);
          }
          saveCollapsed();
          render();
        });
        heads.push(head);
        paintHead(head);
        return h(
          "div",
          { class: "board-heading-row" },
          h("h2", { class: "board-heading" }, h("span", { text: label }), h("span", { class: "faint mono", text: ` \xB7 ${keys.length}` })),
          btn
        );
      };
      const providerKeys = [...groups.entries()].filter(([, list]) => list.length).map(([providerId]) => providerId);
      mount(
        body,
        routeBlocks.length ? heading(t("group.term"), routeBlocks.map(([group]) => `group:${group.id}`)) : null,
        routeBlocks.map(([group, members]) => routeGroupEl(group, members)),
        providerBlocks.length ? heading(t("board.providers"), providerKeys) : null,
        providerBlocks
      );
    }
    function memberCell(group, member) {
      const usable = memberUsable(member);
      const viaGateway = Boolean(member.keyId) && providerById(member.providerId)?.kind === "gateway" && !String(member.keyId).startsWith("acct:");
      const query = `group=${encodeURIComponent(group.id)}&member=${encodeURIComponent(member.ref)}`;
      return {
        ...member,
        providerName: member.providerName || member.providerId,
        groupId: group.id,
        memberRef: member.ref,
        title: memberLabel(member, { model: false }),
        sub: member.model,
        tag: member.off ? t("group.memberOff") : usable ? "" : memberWhyNot(member),
        note: viaGateway && !member.last ? t("group.gatewayKey") : "",
        dim: Boolean(member.off) || !usable,
        detectHref: usable ? `#/detect?${query}` : null,
        trendHref: `#/history?${query}&trend=1`
      };
    }
    function routeGroupEl(group, members) {
      const key = `group:${group.id}`;
      const open = !ui.collapsed.has(key);
      const all = group.members || [];
      const checked = group.summary?.checked ?? all.filter((member) => member.last?.verdict).length;
      const bad = all.filter((member) => isAbnormal(member)).length;
      const cells = () => members.map((member) => cellEl(memberCell(group, member)));
      const grid = h("div", { class: "group-grid", hidden: !open }, open ? cells() : null);
      const toggleBtn = h(
        "button",
        { type: "button", class: "group-toggle", "aria-expanded": open ? "true" : "false" },
        icon("right", 14),
        h("span", { class: "ellipsis", text: group.name || group.id }),
        group.routing ? h("span", { class: "chip", text: routingLabel(group.routing) }) : null,
        group.off ? h("span", { class: "chip off", text: t("common.off") }) : null,
        h("span", { class: "small faint mono", text: `${t("group.membersN", { n: group.summary?.members ?? all.length })} \xB7 ${t("group.summary", { checked, members: group.summary?.members ?? all.length })}` }),
        bad ? h("span", { class: "verdict", dataset: { v: "mismatch" } }, icon("warn", 12), h("span", { text: t("board.groupBad", { n: bad }) })) : null
      );
      toggleBtn.addEventListener("click", () => {
        const now = toggleBtn.getAttribute("aria-expanded") !== "true";
        toggleBtn.setAttribute("aria-expanded", now ? "true" : "false");
        if (now) {
          ui.collapsed.delete(key);
          if (!grid.childElementCount) mount(grid, cells());
        } else ui.collapsed.add(key);
        saveCollapsed();
        syncHeads();
        grid.hidden = !now;
      });
      return h(
        "section",
        { class: "group", "aria-label": group.name || group.id },
        h(
          "div",
          { class: "group-head" },
          toggleBtn,
          button(t("board.checkup"), { sm: true, icon: "detect", disabled: !all.some(memberUsable), onClick: () => openGroupCheckup(group) })
        ),
        grid
      );
    }
    function stat(label, n, v, key) {
      const on2 = ui.stat === key;
      const el = h(
        "button",
        {
          type: "button",
          class: "cellx",
          dataset: v ? { v } : {},
          "aria-pressed": on2 ? "true" : "false",
          title: t(on2 ? "board.statClear" : "board.statOnly", { what: label })
        },
        h("span", { class: "n", text: String(n) }),
        h("span", { class: "label row gap-4" }, v && v !== "none" ? icon(`v-${v}`, 12) : null, h("span", { text: label }))
      );
      el.addEventListener("click", () => {
        ui.stat = on2 ? "" : key;
        if (ui.stat && ui.abnormal) {
          ui.abnormal = false;
          abnormalBtn.setAttribute("aria-pressed", "false");
          abnormalBtn.classList.remove("btn-primary");
        }
        render();
      });
      return el;
    }
    function groupCountText(cells) {
      const models = new Set(cells.map((cell) => cell.model)).size;
      const accts = new Set(cells.filter((cell) => cell.account).map((cell) => cell.account)).size;
      return accts ? t("board.groupCountAccts", { n: models, k: accts }) : t("board.groupCount", { n: cells.length });
    }
    function groupEl(providerId, cells) {
      const provider = providerById(providerId);
      const offMagpie = !provider && cells.some((cell) => cell.offInMagpie);
      const offInfo = offMagpie ? hiddenProvider(providerId) : null;
      const name = provider?.name || offInfo?.name || cells[0]?.providerName || providerId;
      const kind = provider?.kind || offInfo?.kind || "";
      const open = !ui.collapsed.has(providerId);
      const bad = offMagpie ? 0 : cells.filter((cell) => isAbnormal(cell)).length;
      const grid = h("div", { class: "group-grid", hidden: !open }, open ? cells.map(cellEl) : null);
      const toggleBtn = h(
        "button",
        { type: "button", class: "group-toggle", "aria-expanded": open ? "true" : "false" },
        icon("right", 14),
        h("span", { class: "ellipsis", text: name }),
        kind ? h("span", { class: `chip ${kind === "gateway" ? "" : "accent"}`, text: t(kind === "gateway" ? "kind.gateway" : "kind.key") }) : null,
        provider?.off && provider.source === "manual" ? h("span", { class: "chip off", text: t("common.off") }) : null,
        offMagpie ? h("span", { class: "chip off", text: t("provider.hidden") }) : null,
        h("span", { class: "small faint mono", text: groupCountText(cells) }),
        bad ? h("span", { class: "verdict", dataset: { v: "mismatch" } }, icon("warn", 12), h("span", { text: t("board.groupBad", { n: bad }) })) : null
      );
      toggleBtn.addEventListener("click", () => {
        const now = toggleBtn.getAttribute("aria-expanded") !== "true";
        toggleBtn.setAttribute("aria-expanded", now ? "true" : "false");
        if (now) {
          ui.collapsed.delete(providerId);
          if (!grid.childElementCount) mount(grid, cells.map(cellEl));
        } else ui.collapsed.add(providerId);
        saveCollapsed();
        syncHeads();
        grid.hidden = !now;
      });
      return h(
        "section",
        { class: `group${offMagpie ? " off-magpie" : ""}`, "aria-label": name, title: offMagpie ? t("board.offMagpieHint") : void 0 },
        h(
          "div",
          { class: "group-head" },
          toggleBtn,
          provider ? button(t("board.checkup"), { sm: true, icon: "detect", disabled: !(provider.models || []).length, onClick: () => openCheckup(provider) }) : null
        ),
        grid
      );
    }
    function autoOffFor(cell) {
      const ref = (entry) => entry.level === "account" ? `acct:${entry.ref}` : entry.ref;
      return (state.autoOff?.entries || []).find((entry) => entry.providerId === cell.providerId && entry.model === cell.model && (entry.level === "provider" || !cell.keyId || ref(entry) === cell.keyId));
    }
    function cellEl(cell) {
      const last = cell.last;
      const v = last?.verdict || "none";
      const isMember = Boolean(cell.memberRef);
      const active = [...state.runs.values()].some((run) => isActive(run) && (isMember ? run.group?.id === cell.groupId && run.group?.ref === cell.memberRef : !run.group && run.target?.providerId === cell.providerId && run.target?.model === cell.model && (!cell.keyId || run.target?.keyId === cell.keyId)));
      const keyQuery = cell.keyId ? `&key=${encodeURIComponent(cell.keyId)}` : "";
      if (cell.account && !cell.sub) cell = { ...cell, sub: cell.account };
      const detectHref = cell.detectHref === void 0 ? `#/detect?provider=${encodeURIComponent(cell.providerId)}&model=${encodeURIComponent(cell.model)}${keyQuery}` : cell.detectHref;
      const trendHref = cell.trendHref || `#/history?provider=${encodeURIComponent(cell.providerId)}&model=${encodeURIComponent(cell.model)}${keyQuery}&trend=1`;
      const title = cell.title || cell.model;
      const detectAction = () => cell.delisted || cell.offInMagpie ? h("button", { type: "button", class: "btn btn-ghost btn-sm", disabled: true, title: t(cell.offInMagpie ? "board.offMagpieHint" : "board.delistedNoDetect"), text: t("board.detect") }) : detectHref ? h("a", { class: "btn btn-ghost btn-sm", href: detectHref, text: t("board.detect") }) : null;
      if (cell.offInMagpie) cell = { ...cell, dim: true };
      else if (cell.delisted) cell = { ...cell, dim: true, tag: t("board.delisted") };
      else if (last?.cause === "model-gone" && !cell.tag) cell = { ...cell, tag: t("board.modelGone") };
      else if (last?.cause === "route-mismatch" && !cell.tag) cell = { ...cell, tag: t("board.routeMismatch") };
      else if (!cell.tag && autoOffFor(cell)) cell = { ...cell, tag: t("board.autoOff") };
      const el = h("article", { class: `cell${cell.dim ? " dim" : ""}`, dataset: { v }, "aria-label": title, title: cell.delisted ? t("board.delistedHint") : last?.cause === "model-gone" ? t("board.modelGoneHint") : void 0 });
      add(el, h(
        "div",
        { class: "cell-top" },
        h("span", { class: `${isMember ? "" : "cell-model "}ellipsis grow`, text: title, title }),
        active ? statusBadge("running", t("run.status.running")) : last ? verdictBadge(v, t(`verdict.${v}`)) : cell.note ? null : h("span", { class: "small faint", text: t("board.never") })
      ));
      if (cell.note) add(el, h("p", { class: "small faint", text: cell.note }));
      if (cell.sub || cell.tag) {
        add(el, h(
          "div",
          { class: "cell-meta faint" },
          h("span", { class: "cell-model ellipsis grow", text: cell.sub || "", title: cell.sub || "" }),
          cell.tag ? h("span", { class: "chip off", text: cell.tag }) : null
        ));
      }
      if (!last) {
        el.dataset.empty = "";
        add(
          el,
          lineField({ mode: "strip", slots: 12, columns: [] }),
          h("div", { class: "cell-actions" }, detectAction())
        );
        return el;
      }
      const total = Object.values(cell.counts || {}).reduce((a, b) => a + (Number(b) || 0), 0);
      const badCount = (cell.counts?.mismatch || 0) + (cell.counts?.family || 0);
      add(
        el,
        lineField({ mode: "strip", slots: 12, columns: stripColumns(cell), ink: `--verdict-${v === "none" ? "unlisted" : v}` }),
        h(
          "div",
          { class: "cell-meta" },
          h("span", { class: "ellipsis grow", text: last.topName || last.top || t("result.noTop"), title: last.top || "" }),
          h("span", { class: "mono", text: last.probability === null || last.probability === void 0 ? "\u2014" : fmtPct(last.probability) })
        ),
        h(
          "div",
          { class: "cell-meta faint" },
          h("span", { class: "grow ellipsis", text: relTime(last.createdAt), title: fmtTime(last.createdAt, { seconds: true }) }),
          total ? h("span", { class: "mono small", text: badCount ? t("board.cellCounts.bad", { n: total, k: badCount }) : t("board.cellCounts", { n: total }) }) : null
        ),
        h(
          "div",
          { class: "cell-actions" },
          detectAction(),
          h("a", { class: "btn btn-ghost btn-sm", href: trendHref, text: t("board.trend") }),
          h("a", { class: "btn btn-ghost btn-sm", href: `#/history/${encodeURIComponent(last.id)}`, text: t("board.lastRun") })
        )
      );
      return el;
    }
    const queueReload = () => {
      clearTimeout(reloadTimer);
      reloadTimer = setTimeout(() => load2(true), 1200);
    };
    offs.push(on("row", queueReload));
    offs.push(on("autoOff", () => render()));
    offs.push(on("providers", () => {
      paintProviderFilter();
      render();
    }));
    paintProviderFilter();
    render();
    load2(false);
    return () => {
      clearTimeout(reloadTimer);
      for (const off of offs) off();
    };
  }

  // ui/views/history.js
  var history_exports = {};
  __export(history_exports, {
    mount: () => mount5
  });
  var PAGE = 100;
  var ui2 = { providerId: "", keyId: "", model: "", groupId: "", memberRef: "", verdict: "", origin: "", range: { kind: "all" }, trend: false, selected: /* @__PURE__ */ new Set() };
  var navigate = (hash2) => {
    location.hash = hash2;
  };
  function trendPanel({ providerId = "", keyId = "", model = "", groupId = "", memberRef = "" }) {
    const group = groupId ? groupById(groupId) : null;
    const member = group?.members.find((item) => item.ref === memberRef) || null;
    const caption = groupId ? `${t("group.heading", { name: group?.name || groupId })} \xB7 ${member ? memberLabel(member) : memberRef}` : `${providerById(providerId)?.name || providerId}${keyId.startsWith("acct:") ? ` \xB7 ${keyId.slice(5)}` : ""} \xB7 ${model}`;
    const trendQuery = groupId ? { groupId, memberRef } : { providerId, model, ...keyId ? { keyId } : {} };
    const detectHref = groupId ? `#/detect?group=${encodeURIComponent(groupId)}&member=${encodeURIComponent(memberRef)}` : `#/detect?provider=${encodeURIComponent(providerId)}&model=${encodeURIComponent(model)}${keyId ? `&key=${encodeURIComponent(keyId)}` : ""}`;
    const body = h("div", { class: "panel-body" }, skeleton(3, [40, 20, 14]));
    const days = { value: 30 };
    const head = h(
      "div",
      { class: "panel-head" },
      h("h2", { class: "panel-title", text: t("trend.title") }),
      h("span", { class: "mono small faint ellipsis", text: caption }),
      h("span", { class: "grow" }),
      select({ aria: t("trend.range"), value: "30", cls: "input-sm", options: [7, 30, 90].map((n) => ({ value: n, label: t("trend.days", { n }) })), onChange: (v) => {
        days.value = Number(v);
        load2();
      } })
    );
    head.querySelector("select").style.width = "auto";
    const el = h("section", { class: "panel", "aria-label": t("trend.title") }, head, body);
    async function load2() {
      mount(body, skeleton(3, [40, 20, 14]));
      let data2;
      try {
        data2 = await api.trends({ ...trendQuery, days: days.value });
      } catch (error) {
        mount(body, errorState(t("trend.loadFailed"), error, load2));
        return;
      }
      const points = data2?.points || [];
      const hours = data2?.hours || [];
      const summary = data2?.summary || { total: points.length, bad: 0, badRate: 0 };
      if (!points.length) {
        mount(body, empty(t("trend.empty"), h("a", { class: "btn", href: detectHref, text: t("board.detect") })));
        return;
      }
      const readout = h("div", { class: "field-readout", text: t("trend.hoverHint") });
      const timeline = lineField({
        mode: "timeline",
        points: points.map((p) => ({ p: p.probability, ink: `--verdict-${VERDICTS.includes(p.verdict) ? p.verdict : "unlisted"}`, level: SEVERITY[p.verdict] || 1 })),
        onHover: (col) => {
          const field2 = timeline.field;
          const index = col < 0 ? -1 : col - (field2.geo?.shift || 0) + (field2.shownOffset || 0);
          const p = points[index];
          readout.textContent = p ? `${fmtTime(p.t)} \xB7 ${t(`verdict.${p.verdict || "none"}`)} \xB7 ${p.topName || p.top || "\u2014"} \xB7 ${fmtPct(p.probability)}` : t("trend.hoverHint");
        },
        onPick: (col) => {
          const field2 = timeline.field;
          const p = points[col - (field2.geo?.shift || 0) + (field2.shownOffset || 0)];
          if (p?.runId) navigate(`#/history/${encodeURIComponent(p.runId)}`);
        }
      }, { role: "img", "aria-label": t("trend.timeline.aria", { n: points.length }) });
      const hourReadout = h("div", { class: "field-readout", text: t("trend.hours.hint") });
      const heat = lineField({
        mode: "hours",
        hours,
        onHover: (col) => {
          const item = hours[col];
          hourReadout.textContent = col >= 0 && item ? t("trend.hours.readout", { h: String(col).padStart(2, "0"), total: item.total || 0, bad: item.bad || 0 }) : t("trend.hours.hint");
        }
      }, { role: "img", "aria-label": t("trend.hours") });
      const rate = summary.total ? summary.bad / summary.total : 0;
      mount(
        body,
        h(
          "p",
          { class: summary.bad ? "verdict" : "muted", dataset: summary.bad ? { v: "mismatch" } : {}, style: "font-size:13px;white-space:normal" },
          summary.bad ? icon("warn", 14) : null,
          h("span", { text: t("trend.summary", { n: summary.total, k: summary.bad, pct: (rate * 100).toFixed(rate && rate < 0.1 ? 1 : 0) }) + (summary.lastBadAt ? ` \xB7 ${t("trend.lastBad", { when: relTime(summary.lastBadAt) })}` : "") })
        ),
        h(
          "div",
          { class: "trend-grid" },
          h(
            "div",
            { class: "stack" },
            h("span", { class: "label", text: t("trend.timeline") }),
            h("div", { class: "field-box" }, timeline, h("div", { class: "axis" }, h("span", { text: fmtDate(points[0].t) }), h("span", { text: "0.75 \u25B8" }), h("span", { text: fmtDate(points[points.length - 1].t) }))),
            readout
          ),
          h(
            "div",
            { class: "stack" },
            h("span", { class: "label", text: t("trend.hours") }),
            h("div", { class: "field-box" }, heat, h("div", { class: "axis" }, h("span", { text: "00" }), h("span", { text: "06" }), h("span", { text: "12" }), h("span", { text: "18" }), h("span", { text: "23" }))),
            hourReadout
          )
        ),
        h(
          "div",
          { class: "legend" },
          VERDICTS.map((v) => h("span", { class: "verdict", dataset: { v } }, icon(`v-${v}`, 12), h("span", { text: t(`verdict.${v}`) }))),
          h("span", { class: "faint", text: t("trend.legend") })
        )
      );
    }
    load2();
    return el;
  }
  function listView(root, route2) {
    if (route2.query.get("group")) {
      Object.assign(ui2, { groupId: route2.query.get("group"), memberRef: route2.query.get("member") || "", providerId: "", keyId: "", model: "", trend: route2.query.get("trend") === "1" });
      history.replaceState(null, "", "#/history");
    } else if (route2.query.get("provider")) {
      Object.assign(ui2, { providerId: route2.query.get("provider"), keyId: route2.query.get("key") || "", model: route2.query.get("model") || "", groupId: "", memberRef: "", trend: route2.query.get("trend") === "1" });
      history.replaceState(null, "", "#/history");
    }
    let rows = [];
    let total = 0;
    let loading = true;
    let more = false;
    let error = null;
    let aborter = null;
    let timer = 0;
    const offs = [];
    const rangeSlot = h("div", { class: "range-row" });
    const filters = h("div", { class: "filters" });
    const trendSlot = h("div", {});
    const tableSlot = h("div", {});
    const pager = h("div", { class: "pager" });
    add(root, rangeSlot, filters, trendSlot, tableSlot, pager);
    const compareBtn = button(t("history.compare"), { sm: true, icon: "compare", onClick: () => {
      const ids = [...ui2.selected];
      navigate(`#/history?compare=${ids.map(encodeURIComponent).join(",")}`);
    } });
    const deleteBtn = button(t("common.delete"), { sm: true, icon: "trash", variant: "danger", onClick: async () => {
      const ids = [...ui2.selected];
      const ok = await confirmDialog({ title: t("history.delete.title"), message: t("history.delete.message", { n: ids.length }), confirm: t("common.delete"), danger: true });
      if (!ok) return;
      const result = await api.deleteRuns(ids);
      ui2.selected.clear();
      toast(t("history.deleted", { n: result?.deleted ?? ids.length }), "ok");
      load2(true);
    } });
    const exportBtn = button(t("result.export"), { sm: true, icon: "download", onClick: () => exportRuns([...ui2.selected]) });
    const tipWrap = (btn, align) => h("span", { class: "tip-wrap", dataset: { side: align === "center" ? "center" : "right" }, onMouseenter: align === "center" ? (event) => {
      const el = event.currentTarget;
      const rect = el.getBoundingClientRect();
      const half = (el.dataset.tip || "").length * 6.5 + 12;
      const mid = rect.left + rect.width / 2;
      el.dataset.side = mid - half < 8 ? "right" : mid + half > window.innerWidth - 8 ? "left" : "center";
    } : null }, btn);
    const trendBtn = button(t("history.trend"), { sm: true, icon: "trend", onClick: () => {
      ui2.trend = !ui2.trend;
      paintTrend();
    } });
    const trendTip = tipWrap(trendBtn, "start");
    const compareTip = tipWrap(compareBtn, "center");
    function paintFilters() {
      const modelBox = combobox({
        value: ui2.model,
        free: true,
        placeholder: t("filter.model"),
        aria: t("filter.model"),
        options: () => [{ value: "", label: t("filter.allModels") }, ...(providerById(ui2.providerId)?.models || []).map((m) => ({ value: m.id, label: m.id }))],
        onChange: (v) => {
          ui2.model = v;
          changed();
        }
      });
      mount(rangeSlot, dateRange({ value: ui2.range, onChange: (next) => {
        ui2.range = next;
        changed();
      } }));
      mount(
        filters,
        // 在 magpie 里停用的供应商还有旧记录：也列在筛选里，名字后面注明。
        select({ aria: t("col.provider"), value: ui2.providerId, options: [
          { value: "", label: t("filter.allProviders") },
          ...state.providers.map((p) => ({ value: p.id, label: p.name })),
          ...(state.hiddenProviders || []).map((p) => ({ value: p.id, label: providerRefText(p.id) })),
          ...ui2.providerId && providerRef(ui2.providerId).status === "gone" ? [{ value: ui2.providerId, label: providerRefText(ui2.providerId) }] : []
        ], onChange: (v) => {
          ui2.providerId = v;
          ui2.keyId = "";
          paintFilters();
          changed();
        } }),
        // 订阅供应商：可以再筛到某个账号（趋势也按这个账号看）。
        accountsOf(ui2.providerId).length ? select({ aria: t("detect.account"), value: ui2.keyId, options: [{ value: "", label: t("filter.allAccounts") }, ...accountsOf(ui2.providerId).map((key) => ({ value: key.id, label: key.name }))], onChange: (v) => {
          ui2.keyId = v;
          changed();
        } }) : null,
        modelBox,
        // 路由组筛选：有路由组时才出现；选了组以后可以再筛到某个成员（趋势按成员看）。
        state.groups.length ? select({ aria: t("group.term"), value: ui2.groupId, options: [{ value: "", label: t("group.all") }, ...state.groups.map((group) => ({ value: group.id, label: group.name || group.id }))], onChange: (v) => {
          ui2.groupId = v;
          ui2.memberRef = "";
          paintFilters();
          changed();
        } }) : null,
        ui2.groupId && groupById(ui2.groupId) ? select({ aria: t("group.members"), value: ui2.memberRef, options: [{ value: "", label: t("group.allMembers") }, ...groupById(ui2.groupId).members.map((member) => ({ value: member.ref, label: memberLabel(member) }))], onChange: (v) => {
          ui2.memberRef = v;
          paintTrend();
          paintTable();
          paintPager();
        } }) : null,
        select({ aria: t("col.verdict"), value: ui2.verdict, options: [{ value: "", label: t("filter.allVerdicts") }, ...VERDICTS.map((v) => ({ value: v, label: t(`verdict.${v}`) }))], onChange: (v) => {
          ui2.verdict = v;
          changed();
        } }),
        select({ aria: t("col.origin"), value: ui2.origin, options: [{ value: "", label: t("filter.allOrigins") }, ...["manual", "schedule", "checkup", "recheck"].map((v) => ({ value: v, label: t(`origin.${v}`) }))], onChange: (v) => {
          ui2.origin = v;
          changed();
        } }),
        h("span", { class: "grow" }),
        h("span", { class: "toolbar-actions" }, trendTip, compareTip, exportBtn, deleteBtn)
      );
    }
    function accountsOf(providerId) {
      const provider = providerById(providerId);
      const keys = provider?.kind === "gateway" ? (provider.keys || []).filter((key) => key.account) : [];
      if (ui2.keyId && providerId === ui2.providerId && !keys.some((key) => key.id === ui2.keyId) && ui2.keyId.startsWith("acct:")) keys.push({ id: ui2.keyId, name: ui2.keyId.slice(5), account: true });
      return keys;
    }
    function changed() {
      ui2.selected.clear();
      paintTrend();
      load2(true);
    }
    function paintTrend() {
      const byMember = Boolean(ui2.groupId && ui2.memberRef);
      const can = byMember || Boolean(ui2.providerId && ui2.model);
      trendBtn.disabled = !can;
      trendTip.dataset.tip = can ? "" : t("history.trend.hint");
      trendBtn.setAttribute("aria-pressed", ui2.trend && can ? "true" : "false");
      mount(trendSlot, ui2.trend && can ? trendPanel(byMember ? { groupId: ui2.groupId, memberRef: ui2.memberRef } : { providerId: ui2.providerId, model: ui2.model, ...ui2.keyId ? { keyId: ui2.keyId } : {} }) : null);
    }
    function paintSelection() {
      const n = ui2.selected.size;
      const empty2 = [...ui2.selected].some((id) => {
        const row = rows.find((item) => item.id === id);
        return row && !row.top;
      });
      compareBtn.disabled = n !== 2 || empty2;
      compareTip.dataset.tip = empty2 ? t("history.compare.noResult") : n === 2 ? "" : t("history.compare.need");
      deleteBtn.disabled = n === 0;
      exportBtn.disabled = n === 0;
      deleteBtn.querySelector("span").textContent = n ? `${t("common.delete")} (${n})` : t("common.delete");
    }
    const query = (before) => {
      const out = { providerId: ui2.providerId, ...ui2.keyId ? { keyId: ui2.keyId } : {}, model: ui2.model, groupId: ui2.groupId, verdict: ui2.verdict, origin: ui2.origin, limit: PAGE };
      if (before !== void 0 && before !== null) out.before = before;
      const { from, to } = rangeBounds(ui2.range);
      if (from) out.from = from;
      if (to) out.to = to;
      return out;
    };
    async function load2(reset) {
      aborter?.abort();
      aborter = new AbortController();
      const signal = aborter.signal;
      if (reset) {
        loading = true;
        error = null;
        paintTable();
      } else more = true;
      paintPager();
      try {
        const before = reset ? void 0 : rows[rows.length - 1]?.createdAt;
        const data2 = await api.listRuns(query(before), signal);
        const list = data2?.rows || [];
        rows = reset ? list : [...rows, ...list.filter((row) => !rows.some((r) => r.id === row.id))];
        total = typeof data2?.total === "number" ? data2.total : rows.length;
        error = null;
      } catch (err) {
        if (err?.name === "AbortError") return;
        if (reset) error = err;
        else toast(`${t("history.loadFailed")}\uFF1A${err.message || err}`, "error");
      }
      loading = false;
      more = false;
      paintTable();
      paintPager();
    }
    function paintPager() {
      if (loading || error || !rows.length) {
        pager.replaceChildren();
        return;
      }
      const moreBtn = rows.length < total ? button(t("history.more"), { sm: true, onClick: () => load2(false) }) : null;
      if (moreBtn && more) moreBtn.classList.add("is-busy");
      mount(pager, h("span", { class: "mono", text: t("history.count", { n: rows.length, total }) }), moreBtn);
    }
    function paintTable() {
      paintSelection();
      if (loading) {
        mount(tableSlot, skeleton(10, [12, 14, 22, 10, 12, 16]));
        return;
      }
      if (error) {
        mount(tableSlot, errorState(t("history.loadFailed"), error, () => load2(true)));
        return;
      }
      if (!rows.length) {
        const filtered = ui2.providerId || ui2.keyId || ui2.model || ui2.groupId || ui2.verdict || ui2.origin || !rangeIsAll(ui2.range);
        mount(tableSlot, empty(
          filtered ? t("history.noMatch") : t("history.empty"),
          filtered ? button(t("filter.clear"), { onClick: () => {
            Object.assign(ui2, { providerId: "", model: "", groupId: "", memberRef: "", verdict: "", origin: "", range: { kind: "all" } });
            paintFilters();
            changed();
          } }) : h("a", { class: "btn btn-primary", href: "#/detect", text: t("history.goDetect") }),
          "history"
        ));
        return;
      }
      const allBox = h("input", { type: "checkbox", class: "check", "aria-label": t("history.selectAll") });
      allBox.checked = rows.every((row) => ui2.selected.has(row.id));
      allBox.indeterminate = !allBox.checked && rows.some((row) => ui2.selected.has(row.id));
      allBox.addEventListener("change", () => {
        if (allBox.checked) for (const row of rows) ui2.selected.add(row.id);
        else ui2.selected.clear();
        paintTable();
      });
      const shown = ui2.memberRef ? rows.filter((row) => row.memberRef === ui2.memberRef) : rows;
      const body = h("tbody", {}, shown.map((row) => rowEl(row, allBox)));
      mount(tableSlot, h("div", { class: "table-wrap" }, h(
        "table",
        { class: "tbl tbl-runs" },
        h("thead", {}, h(
          "tr",
          {},
          h("th", { class: "tight" }, h("span", { class: "check-hit" }, allBox)),
          h("th", { text: t("col.time") }),
          h("th", { text: t("col.provider") }),
          h("th", { text: t("col.model") }),
          h("th", { text: t("col.apiClient") }),
          h("th", { text: t("col.verdict") }),
          h("th", { text: t("col.top") }),
          h("th", { text: t("col.confidence") }),
          h("th", { class: "num", text: t("col.validSamples") }),
          h("th", { class: "num", text: t("col.duration") }),
          h("th", { text: t("col.origin") })
        )),
        body
      )));
    }
    function rowEl(row, allBox) {
      const box = h("input", { type: "checkbox", class: "check", checked: ui2.selected.has(row.id), "aria-label": t("history.selectRow", { model: row.model }) });
      box.addEventListener("change", () => {
        if (box.checked) ui2.selected.add(row.id);
        else ui2.selected.delete(row.id);
        allBox.checked = rows.every((r) => ui2.selected.has(r.id));
        allBox.indeterminate = !allBox.checked && rows.some((r) => ui2.selected.has(r.id));
        tr.setAttribute("aria-selected", box.checked ? "true" : "false");
        paintSelection();
      });
      const active = row.status === "running" || row.status === "queued";
      const samplesTotal = (row.rounds || 1) * 3;
      const tr = h(
        "tr",
        { class: "clickable", "aria-selected": ui2.selected.has(row.id) ? "true" : "false" },
        h("td", { class: "tight" }, h("label", { class: "check-hit" }, box)),
        h("td", { class: "mono" }, h("a", { href: `#/history/${encodeURIComponent(row.id)}`, text: fmtTime(row.createdAt), title: fmtTime(row.createdAt, { seconds: true }), style: "color:inherit" })),
        h(
          "td",
          {},
          row.groupId ? [h("span", { class: "chip", text: row.groupName || row.groupId, title: t("group.heading", { name: row.groupName || row.groupId }) }), " "] : null,
          row.providerName || row.providerId || "\u2014",
          // 订阅账号：供应商下面再写一行账号。
          typeof row.keyId === "string" && row.keyId.startsWith("acct:") ? h("div", { class: "small faint mono ellipsis", style: "max-width:300px", text: row.keyId.slice(5), title: row.keyId.slice(5) }) : null
        ),
        h("td", { class: "mono", text: row.model, title: row.model }),
        h("td", { class: "muted", text: `${apiShort(row.api)} \xB7 ${clientLabel(row.client)}` }),
        h("td", {}, active ? statusBadge(row.status, t(`run.status.${row.status}`)) : row.verdict ? verdictBadge(row.verdict, protocolIssueOf(row) ? t("result.protocolBadge") : null) : statusBadge(row.status, t(`run.status.${row.status}`))),
        h("td", { text: row.topName || row.top || "\u2014", title: row.top || "" }),
        h("td", {}, row.probability === null || row.probability === void 0 ? h("span", { class: "faint", text: "\u2014" }) : [ticks(row.probability, { count: 12, height: 10, pitch: 4 }), h("span", { class: "mono", text: fmtPct(row.probability) })]),
        h("td", { class: "num", text: `${row.validSamples ?? 0}/${samplesTotal}` }),
        h("td", { class: "num", text: fmtDuration(row.elapsedMs) }),
        h("td", { class: "muted", text: t(`origin.${row.origin || "manual"}`) })
      );
      tr.addEventListener("click", (event) => {
        if (event.target.closest("input,label,a,button")) return;
        navigate(`#/history/${encodeURIComponent(row.id)}`);
      });
      return tr;
    }
    offs.push(on("row", (row) => {
      if (!row || !row.id) return;
      const at = rows.findIndex((r) => r.id === row.id);
      if (row.deleted) {
        if (at < 0) return;
        rows.splice(at, 1);
        ui2.selected.delete(row.id);
        total = Math.max(0, total - 1);
      } else if (at >= 0) rows[at] = row;
      else {
        if (ui2.providerId && row.providerId !== ui2.providerId) return;
        if (ui2.model && row.model !== ui2.model) return;
        if (ui2.groupId && row.groupId !== ui2.groupId) return;
        if (ui2.verdict && row.verdict !== ui2.verdict) return;
        if (ui2.origin && row.origin !== ui2.origin) return;
        const { from, to } = rangeBounds(ui2.range);
        if (from && toMs(row.createdAt) < from || to && toMs(row.createdAt) >= to) return;
        rows.unshift(row);
        total += 1;
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!loading && !error) {
          paintTable();
          paintPager();
        }
      }, 300);
    }));
    offs.push(on("providers", paintFilters));
    paintFilters();
    paintTrend();
    paintTable();
    load2(true);
    return () => {
      aborter?.abort();
      clearTimeout(timer);
      for (const off of offs) off();
    };
  }
  function detailView(root, id) {
    let run = null;
    let roundAt = 0;
    const offs = [];
    const head = h("div", {});
    const body = h("div", { class: "stack gap-16" }, skeleton(6));
    add(root, h("div", {}, h("a", { class: "btn btn-ghost btn-sm", href: "#/history" }, icon("left", 14), h("span", { text: t("history.back") }))), head, body);
    const result = resultPanel({ readOnly: true });
    const edits = /* @__PURE__ */ new Map();
    const pending = /* @__PURE__ */ new Set();
    const slotKey = (at, index) => `${at}:${index}`;
    function failedAttempt(at, index) {
      const round = run?.rounds?.[at];
      const sample = round?.samples?.[index];
      const challenge = round?.challenges?.[index];
      return challenge?.prompt && isFailedSample(sample) ? `${challenge.id}:${sample.startedAt}` : null;
    }
    function replacement(at, index) {
      const edit = edits.get(slotKey(at, index));
      return edit && edit.attempt === failedAttempt(at, index) ? edit.challenge : null;
    }
    const canEdit = (index) => !state.engineError && !pending.has(slotKey(roundAt, index)) && Boolean(failedAttempt(roundAt, index));
    const actions = {
      canSwap: canEdit,
      canResample: (index) => canEdit(index) && Boolean(providerById(run.target?.providerId)),
      swapPrompt: (index) => editSample(index, true),
      resample: (index) => editSample(index, false)
    };
    const cards = [0, 1, 2].map((index) => sampleCard({ index, readOnly: true, actions }));
    const roundSlot = h("div", {});
    const requestSlot = h("div", {});
    let built = false;
    let roundCount = -1;
    async function editSample(index, swap) {
      if (!(swap ? actions.canSwap(index) : actions.canResample(index))) return;
      const at = roundAt;
      const round = run.rounds[at];
      const key = slotKey(at, index);
      const attempt = failedAttempt(at, index);
      pending.add(key);
      cards[index].refreshActions();
      try {
        if (swap) {
          const shown = round.challenges.map((challenge2, slot) => replacement(at, slot) || challenge2);
          const [challenge] = await requestPrompts(shown, index);
          if (failedAttempt(at, index) === attempt) edits.set(key, { attempt, challenge });
        } else {
          const challenge = replacement(at, index);
          const previous = state.runs.get(id);
          const updated = await api.resample(id, { round: round.index ?? at, index, ...challenge ? { challenge } : {} });
          if (updated?.id && state.runs.get(id) === previous) setRun(updated);
        }
      } finally {
        pending.delete(key);
        paintCards();
      }
    }
    function paintCards() {
      const round = run?.rounds?.[roundAt];
      cards.forEach((card, index) => {
        const edit = replacement(roundAt, index);
        const sample = round?.samples?.[index];
        card.update({
          challenge: edit || round?.challenges?.[index],
          sample: edit ? null : sample,
          readOnly: !isFailedSample(sample) && !isLiveStatus(sampleStatus(sample))
        });
      });
    }
    function paint() {
      if (!run) return;
      const active = isActive(run);
      mount(head, h(
        "div",
        { class: "detail-head" },
        h(
          "div",
          { class: "stack gap-4 grow" },
          h("h2", {}, h("span", { text: run.target?.providerName || "\u2014" }), h("span", { class: "faint", text: " \xB7 " }), h("span", { text: run.target?.model || "\u2014" })),
          h(
            "div",
            { class: "row wrap small muted" },
            statusBadge(run.status, t(`run.status.${run.status}`)),
            h("span", { class: "mono", text: fmtTime(run.createdAt, { seconds: true }) }),
            h("span", { text: t(`origin.${run.origin || "manual"}`) }),
            run.presetName ? h("span", { text: t("history.detail.preset", { name: presetName(run.presetName) }) }) : null,
            run.group ? h("span", { text: t("group.detail", { name: run.group.name || run.group.id, provider: run.target?.providerName || "\u2014", key: runKeyLabel(run) || t("group.keyAuto") }) }) : runKeyLabel(run) ? h("span", {}, t(String(run.target?.keyId || "").startsWith("acct:") ? "history.detail.account" : "history.detail.key"), h("span", { class: "mono", text: runKeyLabel(run) })) : null,
            run.finishedAt && run.createdAt ? h("span", { class: "mono", text: fmtDuration(toMs(run.finishedAt) - toMs(run.startedAt ?? run.createdAt)) }) : null
          )
        ),
        h(
          "div",
          { class: "row wrap" },
          h("a", { class: "btn btn-sm", href: `#/detect?provider=${encodeURIComponent(run.target?.providerId || "")}&model=${encodeURIComponent(run.target?.model || "")}` }, icon("play", 14), h("span", { text: t("history.detail.again") })),
          h("a", { class: "btn btn-sm", href: `#/history?provider=${encodeURIComponent(run.target?.providerId || "")}&model=${encodeURIComponent(run.target?.model || "")}&trend=1` }, icon("trend", 14), h("span", { text: t("history.trend") })),
          active ? button(t("detect.stop"), { sm: true, icon: "stop", onClick: async () => {
            const updated = await api.cancelRun(run.id);
            if (updated?.id) setRun(updated);
          } }) : null,
          button(t("common.delete"), { sm: true, icon: "trash", variant: "danger", disabled: active, onClick: async () => {
            const ok = await confirmDialog({ title: t("history.delete.title"), message: t("history.delete.message", { n: 1 }), confirm: t("common.delete"), danger: true });
            if (!ok) return;
            await api.deleteRuns([run.id]);
            state.runs.delete(run.id);
            toast(t("history.deleted", { n: 1 }), "ok");
            navigate("#/history");
          } })
        )
      ));
      if (!built) {
        built = true;
        mount(body, result, roundSlot, h("div", { class: "cards" }, cards), requestSlot);
      }
      result.update(run);
      const rounds = run.rounds || [];
      roundAt = Math.min(roundAt, Math.max(0, rounds.length - 1));
      if (rounds.length !== roundCount) {
        roundCount = rounds.length;
        mount(roundSlot, rounds.length > 1 ? tabs({
          label: t("result.rounds"),
          value: roundAt,
          items: rounds.map((_, i) => ({ id: i, label: t("result.round.n", { n: i + 1 }) })),
          onChange: (next) => {
            roundAt = next;
            paint();
          }
        }) : null);
      }
      const round = rounds[roundAt];
      paintCards();
      paintRequest(round);
    }
    function paintRequest(round) {
      const samples = (round?.samples || []).filter(Boolean);
      const request2 = samples.find((s) => s.request)?.request || null;
      const names = [...new Set(samples.flatMap((s) => s.request?.headerNames || []))];
      const usageOf = (s) => s.usage ? [s.usage.input, s.usage.output, s.usage.reasoning].map((n) => typeof n === "number" ? n : "\u2014").join(" / ") : "\u2014";
      mount(requestSlot, h(
        "section",
        { class: "panel", "aria-label": t("history.request") },
        h("div", { class: "panel-head" }, h("h2", { class: "panel-title", text: t("history.request") })),
        h(
          "div",
          { class: "panel-body" },
          h(
            "dl",
            { class: "kv" },
            h("dt", { text: t("cfg.api") }),
            h("dd", { text: apiLabel(request2?.api || run.api) }),
            h("dt", { text: t("cfg.client") }),
            h("dd", { text: `${clientLabel(request2?.client || run.client)}${(request2?.client || run.client) !== "standard" ? ` \xB7 ${request2?.clientMode || run.config?.clientMode || ""}` : ""}${request2?.clientNote ? `\uFF08${request2.clientNote}\uFF09` : ""}` }),
            h("dt", { text: t("history.request.route") }),
            h("dd", { text: run.target?.route === "gateway" ? t("kind.gateway") : t("kind.key") }),
            request2?.url ? [h("dt", { text: "URL" }), h("dd", { class: "mono", text: request2.url })] : null,
            h("dt", { text: t("history.request.headers") }),
            h("dd", { class: "mono", text: names.length ? names.join(", ") : "\u2014" }),
            h("dt", { text: t("detect.config") }),
            h("dd", { text: configSummary(run.config) })
          ),
          samples.length ? h("div", { class: "table-wrap", style: "background:none" }, h(
            "table",
            { class: "tbl" },
            h("thead", {}, h("tr", {}, h("th", { text: t("history.request.sample") }), h("th", { text: t("col.status") }), h("th", { class: "num", text: "HTTP" }), h("th", { text: "finish" }), h("th", { text: t("sample.responseModel") }), h("th", { class: "num", text: t("history.request.usage") }), h("th", { text: "response id" }))),
            h("tbody", {}, (round?.samples || []).map((s, i) => s ? h(
              "tr",
              {},
              h("td", { class: "mono", text: `#${i + 1}` }),
              h("td", {}, statusBadge(sampleStatus(s), t(`sample.status.${sampleStatus(s)}`))),
              h("td", { class: "num", text: s.httpStatus ?? "\u2014" }),
              h("td", { class: "mono", text: s.finishReason || "\u2014" }),
              h("td", { class: "mono", text: s.responseModel || "\u2014" }),
              h("td", { class: "num", text: usageOf(s) }),
              h("td", { class: "mono", text: s.responseId || "\u2014", title: s.responseId || "" })
            ) : null))
          )) : null
        )
      ));
    }
    async function load2() {
      mount(body, skeleton(6));
      built = false;
      roundCount = -1;
      try {
        const data2 = await api.getRun(id);
        run = data2;
        if (isActive(run)) setRun(run);
        paint();
      } catch (error) {
        mount(head, null);
        mount(body, error.status === 404 ? empty(t("history.notFound"), h("a", { class: "btn", href: "#/history", text: t("history.back") })) : errorState(t("history.detail.loadFailed"), error, load2));
      }
    }
    offs.push(on("run", (item) => {
      if (item.id !== id) return;
      run = item;
      paint();
    }));
    load2();
    return () => {
      for (const off of offs) off();
    };
  }
  function compareView(root, ids) {
    const body = h("div", { class: "stack gap-16" }, skeleton(6));
    add(root, h("div", {}, h("a", { class: "btn btn-ghost btn-sm", href: "#/history" }, icon("left", 14), h("span", { text: t("history.back") }))), body);
    async function load2() {
      mount(body, skeleton(6));
      let runs;
      try {
        runs = await Promise.all(ids.slice(0, 2).map((id) => api.getRun(id)));
      } catch (error) {
        mount(body, errorState(t("history.compare.loadFailed"), error, load2));
        return;
      }
      const [a, b] = runs;
      const na = poolNumbers(a);
      const nb = poolNumbers(b);
      const bins = 71;
      const ca = binCounts(na, bins);
      const cb = binCounts(nb, bins);
      const sa = na.length || 1;
      const sb = nb.length || 1;
      const overlap = ca.reduce((sum, v, i) => sum + Math.min(v / sa, cb[i] / sb), 0);
      const readout = h("div", { class: "field-readout", text: t("compare.hoverHint") });
      const canvas = lineField({
        mode: "compare",
        a: na,
        b: nb,
        onHover: (col) => {
          if (col < 0) {
            readout.textContent = t("compare.hoverHint");
            return;
          }
          const n = canvas.field.geo?.n || bins;
          const size = 355 / n;
          const from = Math.floor(col * size) + 1;
          const to = Math.min(355, Math.floor((col + 1) * size));
          const inA = na.filter((v) => v >= from && v <= to).length;
          const inB = nb.filter((v) => v >= from && v <= to).length;
          readout.textContent = `x ${from}\u2013${to} \xB7 A ${(inA / sa * 100).toFixed(1)}% (n ${inA}) \xB7 B ${(inB / sb * 100).toFixed(1)}% (n ${inB})`;
        }
      }, { role: "img", "aria-label": t("compare.aria") });
      const label = (run, tag, cls) => h(
        "span",
        {},
        h("i", { class: cls }),
        h("b", { text: `${tag} ` }),
        h("a", { href: `#/history/${encodeURIComponent(run.id)}`, text: `${run.target?.providerName || ""} \xB7 ${run.target?.model || ""}` }),
        h("span", { class: "mono faint", text: `  ${fmtTime(run.createdAt)} \xB7 n ${run === a ? na.length : nb.length}` })
      );
      const side = (run, tag) => h(
        "section",
        { class: "panel" },
        h(
          "div",
          { class: "panel-head" },
          h("h3", { class: "panel-title", text: `${tag} \xB7 ${run.target?.model || ""}` }),
          h("span", { class: "grow" }),
          run.verdict?.verdict ? verdictBadge(run.verdict.verdict, run.verdict.label) : null
        ),
        h("div", { class: "panel-body" }, protocolNotice(run) || [
          h("div", { class: "serif", style: "font-size:24px;line-height:1.1", text: run.verdict?.top?.display_name || run.analysis?.prediction_name || t("result.noTop") }),
          rankingList(run.analysis, { verdict: run.verdict })
        ])
      );
      mount(
        body,
        h("h2", { class: "section-title", text: t("compare.title") }),
        h(
          "section",
          { class: "panel" },
          h(
            "div",
            { class: "panel-body" },
            h("div", { class: "legend" }, label(a, "A", ""), label(b, "B", "b")),
            h("div", { class: "field-box compare-field" }, canvas, h("div", { class: "axis" }, h("span", { text: "1" }), h("span", { text: t("compare.axis") }), h("span", { text: "355" }))),
            readout,
            h("p", { class: "note" }, t("compare.overlap"), " ", h("b", { class: "mono", text: fmtPct(overlap) }), " \xB7 ", t("compare.overlap.note"))
          )
        ),
        h("div", { class: "compare-grid" }, side(a, "A"), side(b, "B")),
        h("p", { class: "disclaimer", text: t("result.disclaimer") })
      );
    }
    if (ids.length < 2) mount(body, empty(t("history.compare.need"), h("a", { class: "btn", href: "#/history", text: t("history.back") })));
    else load2();
    return () => {
    };
  }
  function mount5(root, route2) {
    if (route2.path[1]) return detailView(root, route2.path[1]);
    const compare = route2.query.get("compare");
    if (compare) return compareView(root, compare.split(",").filter(Boolean));
    return listView(root, route2);
  }

  // ui/views/schedules.js
  var schedules_exports = {};
  __export(schedules_exports, {
    mount: () => mount6
  });
  var CAP_TESTS = ["tool", "stream", "vision", "maxout", "qa", "draw"];
  var CAP_MAX_TOKENS = [4096, 8192, 16384, 32768, 65536, 128e3];
  var capsBank = null;
  var loadCapsBank = () => capsBank ? Promise.resolve(capsBank) : api.caps().then((reply) => capsBank = reply?.bank || { prompts: [], questions: [] });
  var INTERVALS = [30, 60, 180, 360, 720, 1440];
  var pad3 = (n) => String(n).padStart(2, "0");
  function targetCount(targets) {
    return (targets || []).reduce((n, target) => {
      if (target.groupId) return n + enabledMembers(groupById(target.groupId)).length;
      return n + (target.model === "*" ? Math.max(1, providerById(target.providerId)?.models?.length || 0) : 1);
    }, 0);
  }
  function isDelisted(target) {
    if (!target || target.groupId || target.model === "*") return false;
    const models = providerById(target.providerId)?.models || [];
    return models.length > 0 && !models.some((model) => model.id === target.model);
  }
  function targetsSummary(targets) {
    const list = targets || [];
    if (!list.length) return [t("sched.noTargets")];
    const out = [];
    list.slice(0, 3).forEach((target, index) => {
      if (index) out.push("\uFF0C");
      if (target.groupId) {
        const group = groupById(target.groupId);
        out.push(group ? t("group.sched.summary", { name: group.name || group.id, n: enabledMembers(group).length }) : t("group.heading", { name: target.groupId }));
        if (!group) out.push(" ", goneTag());
        return;
      }
      const ref = providerRef(target.providerId);
      out.push(`${ref.name} \xB7 ${target.model === "*" ? t("sched.allModels") : target.model}`);
      if (ref.status !== "ok") out.push(" ", goneTag(ref.status));
      else if (isDelisted(target)) out.push(" ", h("span", { class: "chip off", title: t("sched.delistedHint"), text: t("board.delisted") }));
    });
    if (list.length > 3) out.push("\uFF0C", t("sched.moreTargets", { n: list.length - 3 }));
    return out;
  }
  function openEditor(existing) {
    const draft3 = existing ? clone(existing) : {
      name: "",
      enabled: true,
      targets: [],
      presetId: presetById(state.settings.defaultPresetId)?.id || state.presets[0]?.id || "",
      everyMinutes: 360,
      jitterPct: 10,
      dailyMax: 8
    };
    draft3.kind = draft3.kind === "caps" ? "caps" : "detect";
    draft3.capTests = Array.isArray(draft3.capTests) && draft3.capTests.length ? [...draft3.capTests] : ["tool", "stream", "vision", "qa"];
    draft3.capOptions = { maxTokens: 8192, questions: [], prompts: [], ...draft3.capOptions || {} };
    if (!draft3.targets.length) {
      const first = state.providers.find((p) => !p.off) || state.providers[0];
      if (first) draft3.targets.push({ providerId: first.id, model: "*" });
      else if (state.groups[0]) draft3.targets.push({ groupId: state.groups[0].id });
    }
    let custom = !INTERVALS.includes(draft3.everyMinutes);
    let limitHours = Array.isArray(draft3.activeHours) && draft3.activeHours.length === 2;
    let hours = limitHours ? [...draft3.activeHours] : [9, 18];
    const name = h("input", { class: "input", type: "text", value: draft3.name || "", maxLength: 60, placeholder: t("sched.name.placeholder") });
    const targetRows = h("div", { class: "stack" });
    const cost = h("p", { class: "note mono" });
    const paintCost = () => {
      if (draft3.kind === "caps") {
        const n2 = targetCount(draft3.targets);
        const perDay2 = Math.floor(1440 / Math.max(1, draft3.everyMinutes));
        const runsPerDay2 = Math.max(1, draft3.dailyMax > 0 ? Math.min(perDay2, draft3.dailyMax) : perDay2);
        cost.textContent = t("sched.caps.cost", { targets: n2, tests: draft3.capTests.length, perDay: runsPerDay2 * n2 });
        return;
      }
      const rounds = presetById(draft3.presetId)?.config?.rounds || DEFAULT_CONFIG.rounds;
      const n = targetCount(draft3.targets);
      const perDay = Math.floor(1440 / Math.max(1, draft3.everyMinutes));
      const runsPerDay = draft3.dailyMax > 0 ? Math.min(perDay, draft3.dailyMax) : perDay;
      cost.textContent = t("sched.cost", { targets: n, rounds, total: n * rounds * 3, perDay: Math.max(1, runsPerDay) * n * rounds * 3 }) + (draft3.targets.some((target) => target.groupId) ? ` ${t("group.sched.note")}` : "");
    };
    const paintTargets = () => {
      const typed = state.groups.length > 0 && draft3.kind !== "caps";
      mount(targetRows, draft3.targets.map((target, index) => {
        const isGroup = Boolean(target.groupId);
        const typeSelect = typed ? select({
          aria: t("sched.targetType"),
          value: isGroup ? "group" : "provider",
          cls: "input-sm",
          options: [{ value: "provider", label: t("col.provider"), disabled: !state.providers.length }, { value: "group", label: t("group.term") }],
          onChange: (value) => {
            const first = state.providers.find((p) => !p.off) || state.providers[0];
            draft3.targets[index] = value === "group" ? { groupId: state.groups[0].id } : { providerId: first?.id || "", model: "*" };
            paintTargets();
          }
        }) : null;
        const removeBtn = button("", { icon: "x", sm: true, variant: "ghost", title: t("common.remove"), disabled: draft3.targets.length < 2, onClick: () => {
          draft3.targets.splice(index, 1);
          paintTargets();
        } });
        if (isGroup) {
          const known = groupById(target.groupId);
          const groupSelect = select({
            aria: t("group.term"),
            value: target.groupId,
            cls: "input-sm",
            options: [
              ...state.groups.map((group) => ({ value: group.id, label: t("group.sched.target", { name: group.name || group.id }) })),
              ...known ? [] : [{ value: target.groupId, label: `${target.groupId}\uFF08${t("provider.gone")}\uFF09` }]
            ],
            onChange: (id) => {
              draft3.targets[index] = { groupId: id };
              paintTargets();
            }
          });
          return h("div", { class: "kvrow", style: `grid-template-columns:${typed ? "auto " : ""}minmax(0,1fr) 28px` }, typeSelect, groupSelect, removeBtn);
        }
        const provider = providerById(target.providerId);
        const keyBox = keyControl({ provider, value: target.keyId, cls: "input-sm", onChange: (id) => {
          if (id) target.keyId = id;
          else delete target.keyId;
        } });
        const withKey = keyBox.mode === "select";
        return h(
          "div",
          { class: "kvrow", style: `grid-template-columns:${typed ? "auto " : ""}minmax(0,1fr) minmax(0,1.2fr)${withKey ? " minmax(0,1fr)" : ""} 28px` },
          typeSelect,
          select({
            aria: t("col.provider"),
            value: target.providerId,
            cls: "input-sm",
            // 存下来的供应商已经不在列表里：保留它这一项，别在打开编辑时悄悄换成别家。
            options: [
              ...state.providers.map((p) => ({ value: p.id, label: p.name })),
              ...target.providerId && !provider ? [{ value: target.providerId, label: providerRefText(target.providerId) }] : []
            ],
            onChange: (id) => {
              target.providerId = id;
              target.model = "*";
              delete target.keyId;
              paintTargets();
            }
          }),
          select({
            aria: t("col.model"),
            value: target.model,
            cls: "input-sm",
            options: [
              { value: "*", label: t("sched.allModelsN", { n: provider?.models?.length || 0 }) },
              ...(provider?.models || []).map((m) => ({ value: m.id, label: m.id })),
              ...target.model !== "*" && !(provider?.models || []).some((m) => m.id === target.model) ? [{ value: target.model, label: isDelisted(target) ? `${target.model}\uFF08${t("board.delisted")}\uFF09` : target.model }] : []
            ],
            onChange: (id) => {
              target.model = id;
              paintCost();
            }
          }),
          withKey ? keyBox.el : null,
          removeBtn
        );
      }));
      const delisted = draft3.targets.filter(isDelisted);
      if (delisted.length) add(targetRows, h("p", { class: "note", style: "color:var(--verdict-weak)", text: t("sched.delistedNote", { list: delisted.map((target) => `${providerById(target.providerId)?.name || target.providerId} \xB7 ${target.model}`).join("\uFF0C") }) }));
      paintCost();
    };
    const customInput = h("input", { class: "input input-num mono", type: "number", min: 5, max: 10080, step: 5, value: String(draft3.everyMinutes), "aria-label": t("sched.customMinutes") });
    customInput.addEventListener("change", () => {
      const n = Math.round(Number(customInput.value));
      if (Number.isFinite(n) && n >= 5) draft3.everyMinutes = n;
      else customInput.value = String(draft3.everyMinutes);
      paintCost();
    });
    const customWrap = h("span", { class: "row gap-4", hidden: !custom }, customInput, h("span", { class: "small muted", text: t("unit.minute") }));
    const interval2 = segmented({
      value: custom ? "custom" : draft3.everyMinutes,
      options: [...INTERVALS.map((n) => ({ value: n, label: fmtInterval(n) })), { value: "custom", label: t("sched.custom") }],
      onChange: (v) => {
        custom = v === "custom";
        customWrap.hidden = !custom;
        if (!custom) draft3.everyMinutes = v;
        else customInput.focus();
        paintCost();
      }
    });
    const jitterOut = h("span", { class: "mono small", text: `${draft3.jitterPct ?? 0}%` });
    const jitter = h("input", { type: "range", min: 0, max: 50, step: 5, value: String(draft3.jitterPct ?? 0), style: "flex:1;accent-color:var(--accent);min-height:28px" });
    jitter.addEventListener("input", () => {
      draft3.jitterPct = Number(jitter.value);
      jitterOut.textContent = `${draft3.jitterPct}%`;
    });
    const hourSelect = (at) => select({
      aria: t(at === 0 ? "sched.hours.from" : "sched.hours.to"),
      value: hours[at],
      cls: "input-sm",
      options: Array.from({ length: at === 0 ? 24 : 25 }, (_, i) => ({ value: i, label: `${pad3(i)}:00` })).slice(at === 0 ? 0 : 1),
      onChange: (v) => {
        hours[at] = Number(v);
      }
    });
    const hoursWrap = h("div", { class: "row", hidden: !limitHours }, hourSelect(0), h("span", { class: "muted", text: "\u2013" }), hourSelect(1));
    for (const el of hoursWrap.querySelectorAll("select")) el.style.width = "96px";
    const hoursToggle = toggle({ label: t("sched.limitHours"), hint: t("sched.limitHours.hint"), checked: limitHours, onChange: (v) => {
      limitHours = v;
      hoursWrap.hidden = !v;
    } });
    const daily = h("input", { class: "input input-num mono", type: "number", min: 0, max: 500, step: 1, value: String(draft3.dailyMax ?? 0) });
    daily.addEventListener("change", () => {
      const n = Math.round(Number(daily.value));
      draft3.dailyMax = Number.isFinite(n) && n >= 0 ? n : 0;
      daily.value = String(draft3.dailyMax);
      paintCost();
    });
    const capsBox = h("div", { class: "stack gap-12", hidden: draft3.kind !== "caps" });
    const presetField = h("div", {});
    const paintCaps = () => {
      const testBoxes = h("div", { class: "check-list cap-tests" }, CAP_TESTS.map((id) => {
        const box = h("input", { type: "checkbox", class: "check", checked: draft3.capTests.includes(id) });
        box.addEventListener("change", () => {
          draft3.capTests = box.checked ? [.../* @__PURE__ */ new Set([...draft3.capTests, id])] : draft3.capTests.filter((item) => item !== id);
          paintCaps();
          paintCost();
        });
        return h("label", { class: "check-row" }, box, h("span", { class: "stack gap-2" }, h("b", { text: t(`caps.test.${id}`) })));
      }));
      const extra = [];
      if (draft3.capTests.includes("maxout")) {
        extra.push(field(t("caps.opt.maxTokens"), select({
          value: String(draft3.capOptions.maxTokens || 8192),
          options: CAP_MAX_TOKENS.map((n) => ({ value: String(n), label: n.toLocaleString() })),
          onChange: (value) => {
            draft3.capOptions.maxTokens = Number(value);
          }
        })));
      }
      const picks = (key, list, label) => {
        const chosen = draft3.capOptions[key].length ? draft3.capOptions[key] : [list[0]?.id].filter(Boolean);
        draft3.capOptions[key] = chosen;
        return field(label, h("div", { class: "check-list inline" }, list.map((item) => {
          const box = h("input", { type: "checkbox", class: "check", checked: chosen.includes(item.id) });
          box.addEventListener("change", () => {
            const next = box.checked ? [.../* @__PURE__ */ new Set([...draft3.capOptions[key], item.id])] : draft3.capOptions[key].filter((id) => id !== item.id);
            draft3.capOptions[key] = next.length ? next : draft3.capOptions[key];
            if (!next.length) box.checked = true;
          });
          return h("label", { class: "check-row" }, box, h("span", { text: bankName(item) }));
        })));
      };
      if (capsBank && draft3.capTests.includes("qa") && capsBank.questions.length) extra.push(picks("questions", capsBank.questions, t("caps.opt.questions")));
      if (capsBank && draft3.capTests.includes("draw") && capsBank.prompts.length) extra.push(picks("prompts", capsBank.prompts, t("caps.opt.prompts")));
      mount(capsBox, field(t("caps.tests"), testBoxes, t("sched.caps.hint")), extra);
    };
    const kindSeg = segmented({
      value: draft3.kind,
      options: [{ value: "detect", label: t("sched.kind.detect") }, { value: "caps", label: t("sched.kind.caps") }],
      onChange: (value) => {
        draft3.kind = value;
        if (value === "caps") {
          const first = state.providers.find((p) => !p.off) || state.providers[0];
          draft3.targets = draft3.targets.filter((target) => !target.groupId);
          if (!draft3.targets.length && first) draft3.targets.push({ providerId: first.id, model: first.models?.[0]?.id || "*" });
        }
        capsBox.hidden = value !== "caps";
        paintTargets();
        paintCaps();
      }
    });
    kindSeg.setAttribute("aria-label", t("sched.kind"));
    loadCapsBank().then(() => paintCaps()).catch(() => {
    });
    const save2 = async () => {
      draft3.name = name.value.trim();
      if (!draft3.name) {
        name.setAttribute("aria-invalid", "true");
        name.focus();
        return;
      }
      if (!draft3.targets.length) {
        toast(t("sched.needTarget"), "error");
        return;
      }
      if (draft3.kind === "caps" && !draft3.capTests.length) {
        toast(t("caps.needTest"), "error");
        return;
      }
      const body = {
        name: draft3.name,
        enabled: draft3.enabled !== false,
        targets: draft3.targets.map((target) => target.groupId ? { groupId: target.groupId, ...target.includeOff ? { includeOff: true } : {} } : { providerId: target.providerId, model: target.model, ...target.keyId ? { keyId: target.keyId } : {} }),
        presetId: draft3.presetId,
        everyMinutes: draft3.everyMinutes,
        jitterPct: draft3.jitterPct ?? 0,
        dailyMax: draft3.dailyMax ?? 0,
        activeHours: limitHours ? [hours[0], hours[1]] : null,
        kind: draft3.kind,
        ...draft3.kind === "caps" ? { capTests: draft3.capTests, capOptions: draft3.capOptions } : {}
      };
      const saved = existing ? await api.updateSchedule(existing.id, body) : await api.createSchedule(body);
      applyItem("schedules", saved, "schedule");
      toast(t("common.saved"), "ok");
      dlg.close();
    };
    const dlg = dialog({
      title: existing ? t("sched.edit") : t("sched.create"),
      body: [
        field(t("sched.name"), name),
        field(t("sched.kind"), kindSeg),
        h(
          "div",
          { class: "field" },
          h("span", { class: "field-label", text: t("sched.targets") }),
          targetRows,
          h("div", {}, button(t("detect.addTarget"), { icon: "plus", sm: true, variant: "ghost", disabled: !state.providers.length && !state.groups.length, onClick: () => {
            const first = state.providers.find((p) => !p.off) || state.providers[0];
            draft3.targets.push(first ? { providerId: first.id, model: "*" } : { groupId: state.groups[0].id });
            paintTargets();
          } }))
        ),
        capsBox,
        field(t("detect.preset"), select({
          value: draft3.presetId,
          options: state.presets.map((p) => ({ value: p.id, label: presetName(p.name) })),
          onChange: (id) => {
            draft3.presetId = id;
            paintCost();
          }
        })),
        field(t("sched.interval"), h("div", { class: "row wrap" }, interval2, customWrap)),
        field(t("sched.jitter"), h("div", { class: "row" }, jitter, jitterOut), t("sched.jitter.hint")),
        hoursToggle,
        hoursWrap,
        field(t("sched.dailyMax"), daily, t("sched.dailyMax.hint")),
        h("hr", { class: "divider" }),
        cost,
        h("p", { class: "note", text: t("sched.onlyWhileOpen") })
      ],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: save2 })]
    });
    interval2.setAttribute("aria-label", t("sched.interval"));
    paintTargets();
    name.focus();
  }
  function mount6(root) {
    const offs = [];
    let loading = !state.ready;
    let error = null;
    const toolbar = h(
      "div",
      { class: "toolbar" },
      h("p", { class: "note grow", text: t("sched.onlyWhileOpen") }),
      button(t("sched.create"), { variant: "primary", icon: "plus", onClick: () => {
        if (!state.providers.length && !state.groups.length) {
          toast(t("detect.noProviders"), "error");
          return;
        }
        openEditor(null);
      } })
    );
    const body = h("div", {});
    add(root, toolbar, body);
    function statusEl(schedule) {
      const s = schedule.lastStatus;
      if (!s) return null;
      const raw = typeof s === "object" ? s.verdict || s.status || "" : String(s);
      const value = raw.split(";")[0].trim();
      if (VERDICTS.includes(value)) return verdictBadge(value);
      if (value === "ok") return verdictBadge("match", t("sched.status.ok"));
      if (value === "bad") return verdictBadge("mismatch", t("sched.status.bad"));
      if (value === "failed") return verdictBadge("failed", t("sched.status.failed"));
      if (value === "gone") return verdictBadge("unlisted", t("sched.status.gone"));
      if (value === "running") return statusBadge("running", t("sched.status.running"));
      if (value === "cancelled") return h("span", { class: "small muted", text: t("sched.status.cancelled") });
      return h("span", { class: "small", style: "color:var(--danger)", text: value });
    }
    function skippedEl(schedule) {
      const gone = Number(schedule.lastGone) > 0 && String(schedule.lastStatus || "").split(";")[0].trim() !== "gone" ? h("span", { class: "small muted", text: `\xB7 ${t("sched.gone", { n: schedule.lastGone })}` }) : null;
      return [skippedList(schedule), gone].filter(Boolean);
    }
    function skippedList(schedule) {
      const list = Array.isArray(schedule.lastSkipped) ? schedule.lastSkipped : [];
      if (list.length) {
        const names = list.map((item) => {
          let who;
          if (item.groupId) {
            const group = groupById(item.groupId);
            const member = item.ref ? group?.members.find((entry) => entry.ref === item.ref) : null;
            who = [t("group.heading", { name: group?.name || item.groupId }), member ? memberLabel(member) : item.ref || ""].filter(Boolean).join(" \xB7 ");
          } else {
            who = [providerRef(item.providerId).name, item.model && item.model !== "*" ? item.model : ""].filter(Boolean).join(" \xB7 ");
          }
          return `${who}\uFF08${skipReason(item.reason)}\uFF09`;
        });
        return h("span", { class: "small muted", title: names.join("\n"), text: `\xB7 ${t("sched.skipped", { n: list.length })}${names.slice(0, 3).join("\uFF0C")}${names.length > 3 ? " \u2026" : ""}` });
      }
      const raw = typeof schedule.lastStatus === "string" ? schedule.lastStatus : "";
      const rest = raw.includes(";") ? raw.slice(raw.indexOf(";") + 1).trim() : "";
      return rest ? h("span", { class: "small muted", text: `\xB7 ${rest}` }) : null;
    }
    function render() {
      if (loading) {
        mount(body, skeleton(4, [24, 40, 16]));
        return;
      }
      if (error) {
        mount(body, errorState(t("sched.loadFailed"), error, load2));
        return;
      }
      if (!state.schedules.length) {
        mount(body, empty(t("sched.empty"), button(t("sched.create"), { icon: "plus", onClick: () => openEditor(null) }), "schedules"));
        return;
      }
      mount(body, h("div", { class: "list" }, state.schedules.map((schedule) => {
        const preset = presetById(schedule.presetId);
        const bits = [t("sched.every", { v: fmtInterval(schedule.everyMinutes) })];
        if (schedule.jitterPct) bits.push(t("sched.jitterN", { n: schedule.jitterPct }));
        if (Array.isArray(schedule.activeHours) && schedule.activeHours.length === 2) bits.push(`${pad3(schedule.activeHours[0])}:00\u2013${pad3(schedule.activeHours[1])}:00`);
        bits.push(schedule.dailyMax > 0 ? t("sched.dailyN", { n: schedule.dailyMax }) : t("sched.dailyUnlimited"));
        const enable = toggle({ label: schedule.name || t("sched.unnamed"), checked: schedule.enabled, onChange: async (value) => {
          try {
            const saved = await api.updateSchedule(schedule.id, { enabled: value });
            applyItem("schedules", saved, "schedule");
          } catch (err) {
            enable.set(!value);
            toast(String(err.message || err), "error");
          }
        } });
        return h(
          "div",
          { class: "list-row", style: "align-items:flex-start" },
          h(
            "div",
            { class: "main" },
            enable,
            h("span", {}, targetsSummary(schedule.targets)),
            h(
              "span",
              {},
              schedule.kind === "caps" ? [h("span", { class: "chip accent", text: t("sched.kind.caps") }), " "] : null,
              h("span", { class: "chip", text: preset ? presetName(preset.name) : t("sched.presetGone") }),
              " ",
              h("span", { class: "mono", text: bits.join(" \xB7 ") })
            ),
            schedule.kind === "caps" ? h("span", { text: (schedule.capTests || []).map((id) => t(`caps.test.${id}`)).join("\u3001") }) : null,
            h(
              "span",
              { class: "row wrap" },
              h("span", { text: `${t("sched.last")} ${schedule.lastRunAt ? relTime(schedule.lastRunAt) : t("sched.never")}`, title: schedule.lastRunAt ? fmtTime(schedule.lastRunAt, { seconds: true }) : "" }),
              statusEl(schedule),
              skippedEl(schedule),
              h("span", { text: `\xB7 ${t("sched.next")} ${schedule.enabled ? schedule.nextRunAt ? relTime(schedule.nextRunAt) : "\u2014" : t("sched.paused")}`, title: schedule.nextRunAt ? fmtTime(schedule.nextRunAt, { seconds: true }) : "" })
            )
          ),
          h(
            "div",
            { class: "acts" },
            button(t("sched.runNow"), { sm: true, icon: "play", onClick: async () => {
              const result = await api.runSchedule(schedule.id);
              if (schedule.kind === "caps") {
                toast(t("sched.caps.started", { n: result?.caps?.length || 0 }), "ok");
                return;
              }
              const runs = result?.runs || [];
              if (runs.length) adoptBatch(runs, result.batchId);
              toast(t("sched.started", { n: runs.length || targetCount(schedule.targets) }), "ok");
            } }),
            button("", { sm: true, icon: "edit", variant: "ghost", title: t("common.edit"), onClick: () => openEditor(schedule) }),
            button("", { sm: true, icon: "trash", variant: "ghost", title: t("common.delete"), onClick: async () => {
              const ok = await confirmDialog({ title: t("sched.delete.title"), message: t("sched.delete.message", { name: schedule.name }), confirm: t("common.delete"), danger: true });
              if (!ok) return;
              await api.deleteSchedule(schedule.id);
              removeItem("schedules", schedule.id);
            } })
          )
        );
      })));
    }
    async function load2() {
      error = null;
      try {
        const data2 = await api.listSchedules();
        setList("schedules", data2);
      } catch (err) {
        if (!state.schedules.length) error = err;
      }
      loading = false;
      render();
    }
    offs.push(on("schedules", render));
    offs.push(on("providers", render));
    offs.push(on("presets", render));
    render();
    load2();
    return () => {
      for (const off of offs) off();
    };
  }

  // ui/views/settings.js
  var settings_exports = {};
  __export(settings_exports, {
    mount: () => mount7
  });

  // ui/views/notify.js
  var CHANNEL_TYPES = ["desktop", "browser", "webhook", "qq", "wecom", "dingtalk", "feishu", "telegram"];
  var EVENTS = ["result", "abnormal", "failed", "gone", "recovered"];
  var SOURCES = ["schedule", "manual", "checkup", "caps"];
  var SECRET_FIELDS = { webhook: ["url", "headers"], qq: ["accessToken", "appSecret"], wecom: ["url"], dingtalk: ["url", "secret"], feishu: ["url", "secret"], telegram: ["botToken"] };
  function browserNotifyAvailable() {
    let topLevel = false;
    try {
      topLevel = window.top === window.self;
    } catch {
      topLevel = false;
    }
    return topLevel && typeof Notification !== "undefined" && ["127.0.0.1", "localhost"].includes(location.hostname);
  }
  function showPopup(data2) {
    if (!browserNotifyAvailable() || Notification.permission !== "granted" || !data2?.title) return;
    try {
      const note = new Notification(data2.title, { body: data2.body || "", tag: data2.test ? "fplab-test" : void 0 });
      note.onclick = () => {
        window.focus();
        if (data2.href) location.hash = data2.href;
        note.close();
      };
    } catch {
    }
  }
  var notifyState = () => state.notify || { enabled: false, sources: { schedule: true, manual: false, checkup: false }, dedupeHours: 6, channels: [] };
  var typeLabel = (type) => t(`notify.type.${type}`);
  var channelTitle = (channel) => channel.name || typeLabel(channel.type);
  async function persist(next, patchSecrets) {
    const body = {
      enabled: next.enabled,
      sources: next.sources,
      dedupeHours: next.dedupeHours,
      lang: getLang(),
      channels: next.channels.map((channel) => ({
        id: channel.id,
        type: channel.type,
        name: channel.name,
        enabled: channel.enabled,
        events: channel.events,
        config: { ...channel.config, ...patchSecrets && patchSecrets.id === channel.id ? patchSecrets.values : {} }
      }))
    };
    const saved = await api.saveNotify(body);
    state.notify = saved;
    emit("notify");
    return saved;
  }
  function eventsSummary(channel) {
    const on2 = EVENTS.filter((name) => channel.events?.[name]);
    return on2.length ? on2.map((name) => t(`notify.event.${name}.short`)).join(" \xB7 ") : t("notify.events.none");
  }
  function openChannelEditor(existing, type) {
    const kind = existing?.type || type;
    const config = { ...existing?.config || {} };
    const saved = existing?.saved || {};
    const events = { result: false, abnormal: true, failed: false, gone: false, recovered: false, ...existing?.events || {} };
    const errorEl = h("div", { class: "field-error", role: "alert", hidden: true });
    const name = h("input", { class: "input", type: "text", value: existing?.name || "", maxLength: 60, placeholder: typeLabel(kind) });
    const inputs = {};
    const text = (key, { placeholder = "", mono = true } = {}) => {
      const el = h("input", { class: `input${mono ? " mono" : ""}`, type: "text", value: config[key] || "", placeholder, spellcheck: false, autocomplete: "off" });
      inputs[key] = () => el.value.trim();
      return el;
    };
    const secret = (key, { placeholder = "" } = {}) => {
      const el = passwordInput({ placeholder: saved[key] ? t("notify.secret.saved") : placeholder });
      inputs[key] = () => el.input.value.trim();
      return el;
    };
    const area = (key, { secretField = false, placeholder = "", rows = 4 } = {}) => {
      const el = h("textarea", { class: "textarea mono", rows, spellcheck: false, placeholder: secretField && saved[key] ? t("notify.secret.savedArea") : placeholder, value: secretField ? "" : config[key] || "" });
      inputs[key] = () => el.value.trim();
      return el;
    };
    const parts = [];
    if (kind === "desktop") parts.push(h("p", { class: "note", text: t("notify.desktop.note") }));
    if (kind === "browser") {
      const status = h("span", { class: "small muted" });
      const allow = button(t("notify.browser.allow"), { sm: true, onClick: async () => {
        if (typeof Notification === "undefined") return;
        await Notification.requestPermission();
        paintStatus();
      } });
      const paintStatus = () => {
        const ok = browserNotifyAvailable();
        const perm = typeof Notification === "undefined" ? "unsupported" : Notification.permission;
        status.textContent = !ok ? t("notify.browser.embedded") : t(`notify.browser.perm.${perm}`);
        allow.hidden = !ok || perm !== "default";
      };
      paintStatus();
      parts.push(h("p", { class: "note", text: t("notify.browser.note") }), h("div", { class: "row gap-8" }, status, allow));
    }
    if (kind === "webhook") {
      const method = select({ value: config.method || "POST", options: [{ value: "POST", label: "POST" }, { value: "PUT", label: "PUT" }], aria: t("notify.f.method") });
      inputs.method = () => method.value;
      parts.push(
        h(
          "div",
          { class: "row gap-8 align-end" },
          h("div", { style: "flex:0 0 96px" }, field(t("notify.f.method"), method)),
          h("div", { class: "grow" }, field(t("notify.f.url"), secret("url", { placeholder: "https://example.com/hook" })))
        ),
        field(t("notify.f.headers"), area("headers", { secretField: true, placeholder: "Authorization: Bearer \u2026", rows: 2 }), t("notify.f.headers.hint")),
        field(t("notify.f.template"), area("template", { placeholder: '{\n  "title": "{{title}}",\n  "text": "{{text}}"\n}', rows: 6 }), t("notify.f.template.hint"))
      );
    }
    if (kind === "qq") {
      const modeBox = h("div", { class: "stack gap-12" });
      let mode = config.mode || "onebot";
      let target = config.target || "private";
      const targetSeg = segmented({ value: target, onChange: (v) => {
        target = v;
        paintMode();
      }, options: [{ value: "private", label: t("notify.qq.private") }, { value: "group", label: t("notify.qq.group") }] });
      const modeSeg = segmented({ value: mode, onChange: (v) => {
        mode = v;
        paintMode();
      }, options: [{ value: "onebot", label: "OneBot v11" }, { value: "official", label: t("notify.qq.official") }] });
      inputs.mode = () => mode;
      inputs.target = () => target;
      const baseUrl = text("baseUrl", { placeholder: "http://127.0.0.1:3000" });
      const token = secret("accessToken", { placeholder: t("notify.optional") });
      const appId = text("appId", { placeholder: "102xxxxxx" });
      const appSecret = secret("appSecret");
      const sandbox = toggle({ label: t("notify.qq.sandbox"), checked: config.sandbox === true });
      inputs.sandbox = () => sandbox.input.checked;
      const targetId = text("targetId");
      let waiting = null;
      const fetchStatus = h("p", { class: "note", hidden: true });
      const fetchBtn = button(t("notify.qq.fetch"), { sm: true, icon: "search" });
      const fetchLabel = (key) => {
        fetchBtn.querySelector("span").textContent = t(key);
      };
      fetchBtn.addEventListener("click", async () => {
        if (waiting) {
          waiting.abort();
          return;
        }
        const id = inputs.appId();
        const secretValue = inputs.appSecret();
        if (!id || !secretValue && !saved.appSecret) {
          fetchStatus.hidden = false;
          fetchStatus.className = "note field-error";
          fetchStatus.textContent = t("notify.qq.fetch.need");
          return;
        }
        waiting = new AbortController();
        fetchLabel("common.cancel");
        fetchStatus.hidden = false;
        fetchStatus.className = "note";
        fetchStatus.textContent = t("notify.qq.fetch.waiting");
        try {
          const result = await api.qqOpenid({ id: existing?.id, appId: id, appSecret: secretValue, sandbox: sandbox.input.checked }, waiting.signal);
          if (result?.ok) {
            target = result.target;
            targetSeg.set(target);
            targetId.value = result.openid;
            paintMode();
            fetchStatus.className = "note note-ok";
            fetchStatus.textContent = t(result.target === "group" ? "notify.qq.fetch.gotGroup" : "notify.qq.fetch.gotPrivate", { text: result.content || "\u2026" });
          } else {
            fetchStatus.className = "note field-error";
            fetchStatus.textContent = t("notify.qq.fetch.failed", { reason: result?.error || "?" });
          }
        } catch (error) {
          if (error?.name === "AbortError") fetchStatus.hidden = true;
          else {
            fetchStatus.className = "note field-error";
            fetchStatus.textContent = t("notify.qq.fetch.failed", { reason: error?.message || "?" });
          }
        } finally {
          waiting = null;
          fetchLabel("notify.qq.fetch");
        }
      });
      const targetRow = h("div", { class: "row gap-8 align-end" }, h("div", { class: "grow" }, targetId), fetchBtn);
      const targetField = field(t("notify.qq.targetId.private"), targetRow);
      const targetWrap = h("div", { class: "stack gap-6" }, targetField, fetchStatus);
      const paintMode = () => {
        targetField.querySelector(".field-label").textContent = t(`notify.qq.targetId.${mode === "official" ? "o" : ""}${target}`);
        targetId.placeholder = mode === "official" ? "E3A1\u2026" : target === "group" ? "123456789" : "10001";
        fetchBtn.hidden = mode !== "official";
        if (mode !== "official") {
          waiting?.abort();
          fetchStatus.hidden = true;
        }
        mount(modeBox, mode === "onebot" ? [field(t("notify.qq.baseUrl"), baseUrl, t("notify.qq.baseUrl.hint")), field(t("notify.qq.token"), token)] : [
          h("div", { class: "row gap-8" }, h("div", { class: "grow" }, field("AppID", appId)), h("div", { class: "grow" }, field("AppSecret", appSecret))),
          sandbox,
          h("p", { class: "note", text: t("notify.qq.official.note") })
        ]);
      };
      paintMode();
      parts.push(field(t("notify.qq.mode"), modeSeg), modeBox, field(t("notify.qq.target"), targetSeg), targetWrap);
    }
    if (kind === "wecom") parts.push(field(t("notify.f.webhook"), secret("url", { placeholder: "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=\u2026" })));
    if (kind === "dingtalk") {
      parts.push(
        field(t("notify.f.webhook"), secret("url", { placeholder: "https://oapi.dingtalk.com/robot/send?access_token=\u2026" })),
        field(t("notify.dingtalk.secret"), secret("secret", { placeholder: "SEC\u2026" }), t("notify.dingtalk.secret.hint"))
      );
    }
    if (kind === "feishu") {
      parts.push(
        field(t("notify.f.webhook"), secret("url", { placeholder: "https://open.feishu.cn/open-apis/bot/v2/hook/\u2026" })),
        field(t("notify.feishu.secret"), secret("secret", { placeholder: t("notify.optional") }), t("notify.feishu.secret.hint"))
      );
    }
    if (kind === "telegram") {
      parts.push(
        field("Bot Token", secret("botToken", { placeholder: "123456:ABC\u2026" })),
        field("Chat ID", text("chatId", { placeholder: "123456789 / -100\u2026" }), t("notify.telegram.chat.hint")),
        field(t("notify.telegram.api"), text("apiBase", { placeholder: "https://api.telegram.org" }), t("notify.telegram.api.hint"))
      );
    }
    const eventBoxes = EVENTS.map((name2) => {
      const box = h("input", { type: "checkbox", class: "check", checked: Boolean(events[name2]) });
      box.addEventListener("change", () => {
        events[name2] = box.checked;
      });
      return h("label", { class: "check-row" }, box, h("span", { class: "stack gap-2" }, h("b", { text: t(`notify.event.${name2}`) }), h("span", { class: "small muted", text: t(`notify.event.${name2}.hint`) })));
    });
    const collect = () => {
      const plain = {};
      const secrets = {};
      for (const [key, read] of Object.entries(inputs)) {
        const value = read();
        if ((SECRET_FIELDS[kind] || []).includes(key)) {
          if (value) secrets[key] = value;
        } else plain[key] = value;
      }
      return { id: existing?.id, type: kind, name: name.value.trim(), enabled: existing ? existing.enabled !== false : true, events: { ...events }, config: plain, secrets };
    };
    const testBtn = button(t("notify.test"), { icon: "play", onClick: async () => {
      const draft3 = collect();
      if (kind === "browser") {
        if (!browserNotifyAvailable()) return toast(t("notify.browser.embedded"), "error");
        if (Notification.permission !== "granted") await Notification.requestPermission();
        if (Notification.permission !== "granted") return toast(t("notify.browser.perm.denied"), "error");
      }
      const result = await api.testNotify({ ...draft3, config: { ...draft3.config, ...draft3.secrets } });
      if (result?.ok) toast(t("notify.test.ok"), "ok");
      else toast(t("notify.test.failed", { reason: result?.error || "?" }), "error", { timeout: 8e3 });
    } });
    const save2 = button(t("common.save"), { variant: "primary", onClick: async () => {
      errorEl.hidden = true;
      const draft3 = collect();
      const current2 = notifyState();
      const channels = existing ? current2.channels.map((channel) => channel.id === existing.id ? { ...channel, name: draft3.name, events: draft3.events, config: draft3.config } : channel) : [...current2.channels, { type: kind, name: draft3.name, enabled: true, events: draft3.events, config: { ...draft3.config, ...draft3.secrets } }];
      try {
        await persist({ ...current2, channels }, existing ? { id: existing.id, values: draft3.secrets } : null);
        dlg.close(true);
        toast(t("common.saved"), "ok");
      } catch (error) {
        errorEl.textContent = String(error?.message || error);
        errorEl.hidden = false;
      }
    } });
    const dlg = dialog({
      title: existing ? t("notify.edit", { name: channelTitle(existing) }) : t("notify.add.title", { type: typeLabel(kind) }),
      body: h(
        "div",
        { class: "stack gap-12" },
        field(t("notify.f.name"), name),
        ...parts,
        h("div", { class: "stack gap-8" }, h("span", { class: "field-label", text: t("notify.events") }), h("div", { class: "check-list" }, eventBoxes)),
        errorEl
      ),
      footer: [testBtn, h("span", { class: "grow" }), button(t("common.cancel"), { onClick: () => dlg.close(false) }), save2]
    });
    return dlg.closed;
  }
  function notifyTab(root) {
    const head = h("div", { class: "stack gap-12", style: "max-width:760px" });
    const list = h("div", { class: "stack gap-12" });
    add(root, h("div", { class: "stack gap-16" }, head, h("hr", { class: "divider" }), list));
    const update = async (patch2) => {
      try {
        await persist({ ...notifyState(), ...patch2 });
      } catch (error) {
        toastError(error);
        paint();
      }
    };
    function paintHead2() {
      const notify = notifyState();
      const master = toggle({ label: t("notify.enabled"), hint: t("notify.enabled.hint"), checked: notify.enabled, onChange: (v) => update({ enabled: v }) });
      const sources = h("div", { class: "check-list inline" }, SOURCES.map((name) => {
        const box = h("input", { type: "checkbox", class: "check", checked: Boolean(notify.sources?.[name]) });
        box.addEventListener("change", () => update({ sources: { ...notifyState().sources, [name]: box.checked } }));
        return h("label", { class: "check-row" }, box, h("span", { text: t(`notify.source.${name}`) }));
      }));
      const dedupe = h("input", { class: "input input-num mono", type: "number", min: 0, max: 168, step: 1, value: String(notify.dedupeHours ?? 6) });
      dedupe.addEventListener("change", () => {
        const n = Number(dedupe.value);
        if (Number.isFinite(n) && n >= 0 && n <= 168) update({ dedupeHours: n });
        else dedupe.value = String(notifyState().dedupeHours);
      });
      mount(
        head,
        h("h2", { class: "sub-title", text: t("notify.title") }),
        master,
        h(
          "div",
          { class: "stack gap-12", style: notify.enabled ? "" : "opacity:.55" },
          field(t("notify.sources"), sources, t("notify.sources.hint")),
          field(t("notify.dedupe"), h("div", { class: "row gap-8" }, dedupe, h("span", { class: "small muted", text: t("notify.hours") })), t("notify.dedupe.hint"))
        )
      );
    }
    function paintList() {
      const notify = notifyState();
      const addBtn = menuButton({
        label: t("notify.add"),
        icon: "plus",
        variant: "",
        sm: true,
        title: t("notify.add"),
        items: () => CHANNEL_TYPES.map((type) => ({ label: typeLabel(type), onSelect: () => openChannelEditor(null, type) }))
      });
      const header = h("div", { class: "row gap-8" }, h("h2", { class: "sub-title grow", text: t("notify.channels") }), addBtn);
      if (!notify.channels.length) {
        mount(list, header, empty(t("notify.empty"), null, "notify"));
        return;
      }
      mount(list, header, h("div", { class: "list" }, notify.channels.map((channel) => {
        const status = channel.lastError ? h("span", { class: "verdict", dataset: { v: "mismatch" }, title: `${fmtFull(channel.lastError.at)} \xB7 ${channel.lastError.message}` }, icon("warn", 12), h("span", { class: "ellipsis", text: t("notify.lastFail", { when: relTime(channel.lastError.at), reason: channel.lastError.message }) })) : channel.lastOkAt ? h("span", { class: "small faint", text: t("notify.lastOk", { when: relTime(channel.lastOkAt) }) }) : null;
        const sw = toggle({ label: "", checked: channel.enabled, onChange: (v) => update({ channels: notifyState().channels.map((item) => item.id === channel.id ? { ...item, enabled: v } : item) }) });
        sw.input.setAttribute("aria-label", t("notify.channelOn", { name: channelTitle(channel) }));
        return h(
          "div",
          { class: `list-row${channel.enabled ? "" : " dim"}`, dataset: { id: channel.id } },
          h(
            "div",
            { class: "main" },
            h("b", {}, h("span", { text: channelTitle(channel) }), channel.name ? h("span", { class: "chip", text: typeLabel(channel.type) }) : null),
            h("span", { text: eventsSummary(channel) }),
            status
          ),
          h(
            "div",
            { class: "acts" },
            button(t("notify.test"), { sm: true, variant: "ghost", icon: "play", onClick: async () => {
              if (channel.type === "browser") {
                if (!browserNotifyAvailable()) return toast(t("notify.browser.embedded"), "error");
                if (Notification.permission !== "granted") await Notification.requestPermission();
                if (Notification.permission !== "granted") return toast(t("notify.browser.perm.denied"), "error");
              }
              const result = await api.testNotify(channel);
              if (result?.ok) toast(t("notify.test.ok"), "ok");
              else toast(t("notify.test.failed", { reason: result?.error || "?" }), "error", { timeout: 8e3 });
            } }),
            button("", { sm: true, variant: "ghost", icon: "edit", title: t("common.edit"), onClick: () => openChannelEditor(channel) }),
            button("", { sm: true, variant: "ghost", icon: "trash", title: t("common.delete"), onClick: async () => {
              const ok = await confirmDialog({ title: t("notify.delete.title"), message: t("notify.delete.msg", { name: channelTitle(channel) }), confirm: t("common.delete"), danger: true });
              if (ok) update({ channels: notifyState().channels.filter((item) => item.id !== channel.id) });
            } }),
            sw
          )
        );
      })));
    }
    const paint = () => {
      paintHead2();
      paintList();
    };
    paint();
    api.getNotify().then((data2) => {
      state.notify = data2;
      paint();
    }).catch(() => {
    });
    return [on("notify", paint)];
  }

  // ui/views/autooff.js
  var SOURCES2 = ["schedule", "checkup", "manual"];
  var DEFAULTS = {
    enabled: false,
    threshold: 50,
    restoreAt: 75,
    strikes: 2,
    mode: "recover",
    hours: 6,
    maxHours: 24,
    recheckMinutes: 60,
    passes: 2,
    sources: { schedule: true, checkup: true, manual: false },
    protectLast: true,
    wholeProvider: false,
    notify: true,
    scope: "model",
    entries: [],
    keySaved: false,
    keyHint: ""
  };
  var current = () => ({ ...DEFAULTS, ...state.autoOff || {} });
  var pct = (value) => typeof value === "number" && Number.isFinite(value) ? `${Math.round(value * 100)}%` : "\u2014";
  async function save(patch2) {
    const saved = await api.saveAutoOff(patch2);
    state.autoOff = saved;
    emit("autoOff");
    return saved;
  }
  function autoOffTab(root) {
    const head = h("div", { class: "stack gap-12", style: "max-width:760px" });
    const keyBox = h("section", { class: "stack gap-12", style: "max-width:640px", "aria-label": t("autooff.key") });
    const rules = h("section", { class: "stack gap-12", style: "max-width:760px", "aria-label": t("autooff.rules") });
    const list = h("div", { class: "stack gap-12" });
    let ruleBody = null;
    const syncDim = () => {
      if (ruleBody) ruleBody.classList.toggle("is-off", !current().enabled);
    };
    add(root, h("div", { class: "stack gap-16" }, head, h("hr", { class: "divider" }), keyBox, h("hr", { class: "divider" }), rules, h("hr", { class: "divider" }), list));
    const update = (patch2) => save(patch2).then(() => toast(t("common.saved"), "ok")).catch((error) => {
      toastError(error);
      paint();
    });
    function paintHead2() {
      const s = current();
      const master = toggle({ label: t("autooff.enabled"), hint: t("autooff.enabled.hint"), checked: s.enabled, onChange: (v) => {
        if (v && !current().keySaved) toast(t("autooff.needKey"), "error", { timeout: 6e3 });
        update({ enabled: v });
      } });
      mount(head, h("h2", { class: "sub-title", text: t("autooff.title") }), master);
    }
    function paintKey() {
      const s = current();
      const secret = passwordInput({ placeholder: s.keySaved ? t("autooff.key.saved", { hint: s.keyHint }) : t("autooff.key.placeholder"), aria: t("autooff.key") });
      const result = h("p", { class: "note mono", role: "status" });
      const show = (reply) => {
        result.className = reply.ok ? "note mono note-ok" : "note mono warn";
        result.textContent = reply.ok ? t("autooff.test.ok") : t(`autooff.test.${reply.reason || "error"}`, { error: reply.error || "" });
      };
      const saveBtn = button(t("common.save"), { sm: true, onClick: async () => {
        const value = secret.input.value.trim();
        if (!value) return toast(t("autooff.key.empty"), "error");
        const reply = await api.testAutoOff(value).catch((e) => ({ ok: false, reason: "error", error: String(e.message || e) }));
        show(reply);
        if (!reply.ok) return;
        await save({ adminKey: value }).then(() => {
          toast(t("common.saved"), "ok");
          paintKey();
          paintHead2();
        }).catch(toastError);
      } });
      const testBtn = button(t("autooff.test"), { sm: true, variant: "ghost", icon: "link", onClick: async () => {
        result.className = "note mono";
        result.textContent = t("autooff.testing");
        show(await api.testAutoOff(secret.input.value.trim()).catch((e) => ({ ok: false, reason: "error", error: String(e.message || e) })));
      } });
      const clearBtn = s.keySaved ? button(t("autooff.key.clear"), { sm: true, variant: "ghost", icon: "trash", onClick: async () => {
        const ok = await confirmDialog({ title: t("autooff.key.clear"), message: t("autooff.key.clear.msg"), confirm: t("common.delete"), danger: true });
        if (ok) save({ clearKey: true, enabled: false }).then(() => {
          toast(t("common.saved"), "ok");
          paintKey();
          paintRules();
        }).catch(toastError);
      } }) : null;
      mount(
        keyBox,
        h("h2", { class: "sub-title", text: t("autooff.key") }),
        field(t("autooff.key.label"), secret, t("autooff.key.hint")),
        h("div", { class: "row gap-8" }, saveBtn, testBtn, clearBtn),
        result
      );
    }
    function paintRules() {
      const s = current();
      const number = (key, min, max, step = 1) => {
        const input = h("input", { class: "input input-num mono", type: "number", min, max, step, value: String(s[key]) });
        input.addEventListener("change", () => {
          const n = Number(input.value);
          if (Number.isFinite(n) && n >= min && n <= max) update({ [key]: n });
          else input.value = String(current()[key]);
        });
        return input;
      };
      const inline = (...parts) => h("div", { class: "row gap-8 wrap" }, ...parts.map((part) => typeof part === "string" ? h("span", { class: "small", text: part }) : part));
      const check = (key, label, hint) => {
        const box = h("input", { type: "checkbox", class: "check", checked: Boolean(s[key]) });
        box.addEventListener("change", () => update({ [key]: box.checked }));
        return h("label", { class: "check-row" }, box, h("span", { class: "stack gap-2" }, h("span", { text: label }), hint ? h("span", { class: "small muted", text: hint }) : null));
      };
      const sources = h("div", { class: "check-list inline" }, SOURCES2.map((name) => {
        const box = h("input", { type: "checkbox", class: "check", checked: Boolean(s.sources?.[name]) });
        box.addEventListener("change", () => update({ sources: { ...current().sources, [name]: box.checked } }));
        return h("label", { class: "check-row" }, box, h("span", { text: t(`autooff.source.${name}`) }));
      }));
      const recover = h(
        "div",
        { class: "stack gap-8" },
        inline(t("autooff.recover.every"), number("recheckMinutes", 10, 1440), t("autooff.recover.minutes")),
        inline(t("autooff.recover.reach"), number("restoreAt", 1, 100), t("autooff.recover.times"), number("passes", 1, 5), t("autooff.recover.restore")),
        inline(t("autooff.recover.max"), number("maxHours", 1, 720), t("autooff.recover.maxUnit"))
      );
      const timed = h(
        "div",
        { class: "stack gap-8" },
        inline(t("autooff.timed.for"), number("hours", 0.25, 720, 0.25), t("autooff.timed.unit")),
        h("p", { class: "note", text: t("autooff.timed.note", { restore: s.restoreAt }) })
      );
      recover.hidden = s.mode !== "recover";
      timed.hidden = s.mode !== "timed";
      const mode = segmented({
        value: s.mode,
        label: t("autooff.mode"),
        options: ["recover", "timed"].map((value) => ({ value, label: t(`autooff.mode.${value}`) })),
        onChange: (value) => {
          recover.hidden = value !== "recover";
          timed.hidden = value !== "timed";
          update({ mode: value });
        }
      });
      const scope = segmented({
        value: s.scope === "channel" ? "channel" : "model",
        label: t("autooff.scope"),
        options: ["model", "channel"].map((value) => ({ value, label: t(`autooff.scope.${value}`) })),
        onChange: (value) => update({ scope: value })
      });
      mount(
        rules,
        h("h2", { class: "sub-title", text: t("autooff.rules") }),
        ruleBody = h(
          "div",
          { class: `stack gap-12 rules-body${s.enabled ? "" : " is-off"}` },
          field(t("autooff.sources"), sources, t("autooff.sources.hint")),
          field(t("autooff.trigger"), inline(t("autooff.trigger.below"), number("threshold", 1, 99), t("autooff.trigger.times"), number("strikes", 1, 5), t("autooff.trigger.unit")), t("autooff.trigger.hint")),
          field(t("autooff.scope"), scope, t("autooff.scope.hint")),
          field(t("autooff.mode"), mode, t("autooff.mode.hint")),
          recover,
          timed,
          h(
            "div",
            { class: "check-list" },
            check("protectLast", t("autooff.protectLast"), t("autooff.protectLast.hint")),
            check("wholeProvider", t("autooff.wholeProvider"), t("autooff.wholeProvider.hint")),
            check("notify", t("autooff.notify"), t("autooff.notify.hint"))
          )
        )
      );
    }
    function paintList() {
      const s = current();
      const header = h("div", { class: "row gap-8" }, h("h2", { class: "sub-title grow", text: t("autooff.list") }));
      if (!s.entries.length) {
        mount(list, header, empty(t("autooff.empty"), null, "notify"));
        return;
      }
      const act = (entry, action) => api.autoOffEntry(entry.id, action).then((data2) => {
        if (data2?.entries) {
          state.autoOff = data2;
          emit("autoOff");
        }
        toast(t(`autooff.done.${action}`), "ok");
      }).catch(toastError);
      mount(list, header, h("div", { class: "list" }, [...s.entries].sort((a, b) => b.at - a.at).map((entry) => {
        const name = `${entry.providerName}${entry.label ? ` \xB7 ${entry.label}` : ""}`;
        const facts2 = [t("autooff.row.conf", { pct: pct(entry.confidence) })];
        if (entry.top) facts2.push(t("autooff.row.top", { name: entry.top }));
        facts2.push(t("autooff.row.since", { when: relTime(entry.at) }));
        const until = entry.until ? t("autooff.row.until", { at: fmtFull(entry.until) }) : "";
        const check = entry.lastCheckAt ? t("autooff.row.checked", { when: relTime(entry.lastCheckAt), pct: pct(entry.lastConfidence), passes: entry.passes || 0, need: s.passes }) : entry.level === "provider" ? t("autooff.row.noCheck") : t("autooff.row.next", { at: fmtFull(entry.nextCheckAt) });
        return h(
          "div",
          { class: "list-row", dataset: { id: entry.id } },
          h(
            "div",
            { class: "main" },
            h(
              "b",
              {},
              h("span", { text: `${name} / ${entry.model}` }),
              h("span", { class: "chip", text: t(`autooff.level.${entry.level}`) }),
              entry.scope === "model" ? h("span", { class: "chip accent", text: t("autooff.level.model") }) : null
            ),
            h("span", { text: facts2.join(" \xB7 ") }),
            h("span", { class: "small faint", text: [until, check].filter(Boolean).join(" \xB7 ") })
          ),
          h(
            "div",
            { class: "acts" },
            entry.level !== "provider" ? button(t("autooff.recheck"), { sm: true, variant: "ghost", icon: "play", onClick: () => act(entry, "recheck") }) : null,
            button(t("autooff.restore"), { sm: true, onClick: async () => {
              const ok = await confirmDialog({ title: t("autooff.restore"), message: t("autooff.restore.msg", { name }), confirm: t("autooff.restore") });
              if (ok) act(entry, "restore");
            } }),
            button("", { sm: true, variant: "ghost", icon: "x", title: t("autooff.forget"), onClick: async () => {
              const ok = await confirmDialog({ title: t("autooff.forget"), message: t("autooff.forget.msg", { name }), confirm: t("autooff.forget"), danger: true });
              if (ok) act(entry, "forget");
            } })
          )
        );
      })));
    }
    const paint = () => {
      paintHead2();
      paintKey();
      paintRules();
      paintList();
    };
    const timer = setInterval(paintList, 6e4);
    paint();
    api.getAutoOff().then((data2) => {
      state.autoOff = data2;
      paint();
    }).catch(() => {
    });
    return [on("autoOff", () => {
      paintHead2();
      syncDim();
      paintList();
    }), () => clearInterval(timer)];
  }

  // ui/views/settings.js
  var TABS = ["providers", "presets", "clients", "notify", "autooff", "runtime", "bank"];
  var openClients = /* @__PURE__ */ new Set();
  var APIS = ["chat_completions", "responses", "messages", "gemini"];
  var validUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  };
  function openProviderEditor(existing) {
    const endpoints = { ...existing?.endpoints || {} };
    const name = h("input", { class: "input", type: "text", value: existing?.name || "", maxLength: 60, placeholder: t("prov.name.placeholder") });
    const urlInputs = Object.fromEntries(APIS.map((apiName) => [apiName, h("input", {
      class: "input mono",
      type: "url",
      value: endpoints[apiName] || "",
      spellcheck: false,
      autocomplete: "off",
      placeholder: apiName === "messages" ? "https://api.example.com/v1/messages" : apiName === "responses" ? "https://api.example.com/v1/responses" : apiName === "gemini" ? "https://api.example.com/v1beta" : "https://api.example.com/v1/chat/completions"
    })]));
    const defaultApi = select({ value: existing?.defaultApi || "chat_completions", options: APIS.map((a) => ({ value: a, label: apiLabel(a) })) });
    const kept = (existing?.keys || []).map((key) => ({ ...key }));
    const keptRows = h("div", { class: "stack" });
    const paintKept = () => mount(keptRows, kept.map((key, index) => h(
      "div",
      { class: "row" },
      h("span", { class: "grow ellipsis", text: key.name || t("detect.keyUnnamed") }),
      h("span", { class: "mono small muted", text: key.hint || "\u2026" }),
      button("", { icon: "x", sm: true, variant: "ghost", title: t("prov.key.remove"), onClick: () => {
        kept.splice(index, 1);
        paintKept();
      } })
    )));
    const newRows = h("div", { class: "stack" });
    const addKeyRow = () => {
      const keyName = h("input", { class: "input input-sm", type: "text", placeholder: t("prov.key.name"), "aria-label": t("prov.key.name"), maxLength: 40 });
      const secret = passwordInput({ placeholder: "sk-\u2026", aria: t("prov.key.value") });
      const row = h("div", { class: "kvrow" }, keyName, secret, button("", { icon: "x", sm: true, variant: "ghost", title: t("common.remove"), onClick: () => row.remove() }));
      add(newRows, row);
      return keyName;
    };
    if (!existing) addKeyRow();
    const models = h("textarea", { class: "textarea mono", rows: 5, spellcheck: false, placeholder: "gpt-6-astra\nclaude-opus-5.5", value: (existing?.models || []).map((m) => m.id).join("\n") });
    const headers = kvEditor(existing?.headers || {});
    const errorEl = h("div", { class: "field-error", role: "alert", hidden: true });
    const save2 = async () => {
      const body = { name: name.value.trim(), endpoints: {}, defaultApi: defaultApi.value, headers: headers.get() };
      for (const apiName of APIS) {
        const value = urlInputs[apiName].value.trim();
        urlInputs[apiName].removeAttribute("aria-invalid");
        if (!value) continue;
        if (!validUrl(value)) {
          urlInputs[apiName].setAttribute("aria-invalid", "true");
          urlInputs[apiName].focus();
          errorEl.textContent = t("prov.err.url");
          errorEl.hidden = false;
          return;
        }
        body.endpoints[apiName] = value;
      }
      if (!body.name) {
        name.setAttribute("aria-invalid", "true");
        name.focus();
        errorEl.textContent = t("prov.err.name");
        errorEl.hidden = false;
        return;
      }
      if (!Object.keys(body.endpoints).length) {
        urlInputs.chat_completions.focus();
        errorEl.textContent = t("prov.err.endpoint");
        errorEl.hidden = false;
        return;
      }
      if (!body.endpoints[body.defaultApi]) body.defaultApi = Object.keys(body.endpoints)[0];
      const fresh = [...newRows.children].map((row) => {
        const [keyName, secret] = row.querySelectorAll("input");
        return { name: keyName.value.trim() || t("prov.key.defaultName"), key: secret.value.trim() };
      }).filter((key) => key.key);
      body.keys = existing ? [...kept.map((key) => ({ id: key.id, name: key.name })), ...fresh] : fresh;
      body.models = [...new Set(models.value.split(/[\n,]/).map((line) => line.trim()).filter(Boolean))];
      const saved = existing ? await api.updateProvider(existing.id, body) : await api.createProvider(body);
      const provider = saved?.provider || saved;
      if (provider?.id) {
        upsert(state.providers, provider);
        emit("providers");
      } else await reloadBootstrap();
      toast(t("common.saved"), "ok");
      dlg.close();
    };
    const dlg = dialog({
      title: existing ? t("prov.edit") : t("prov.add"),
      cls: "wide",
      body: [
        h(
          "div",
          { class: "form-grid" },
          field(t("prov.name"), name),
          field(t("prov.defaultApi"), defaultApi, t("prov.defaultApi.hint")),
          field("Chat Completions URL", urlInputs.chat_completions, "", { full: true }),
          field("Responses URL", urlInputs.responses, "", { full: true }),
          field("Messages URL", urlInputs.messages, "", { full: true }),
          field("Gemini API URL", urlInputs.gemini, t("prov.endpoint.hint"), { full: true })
        ),
        h(
          "div",
          { class: "field" },
          h("span", { class: "field-label", text: t("prov.keys") }),
          keptRows,
          newRows,
          h("div", {}, button(t("prov.key.add"), { icon: "plus", sm: true, variant: "ghost", onClick: () => addKeyRow().focus() })),
          h("div", { class: "field-hint", text: t("prov.keys.hint") })
        ),
        field(t("prov.models"), models, t("prov.models.hint")),
        h("div", { class: "field" }, h("span", { class: "field-label", text: t("prov.headers") }), headers),
        errorEl
      ],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: save2 })]
    });
    paintKept();
    name.focus();
  }
  function providersTab(root) {
    const list = h("div", {});
    const orderLine = h("div", {});
    const live = h("div", { class: "sr", role: "status", "aria-live": "polite" });
    const auto = toggle({ label: t("prov.autoSync"), hint: t("prov.autoSync.hint"), checked: state.settings.autoSyncProviders, onChange: (v) => saveSettings({ autoSyncProviders: v }).catch((e) => toast(String(e.message || e), "error")) });
    const gateway = h("span", { class: "small muted" });
    add(
      root,
      h(
        "div",
        { class: "toolbar" },
        button(t("prov.syncNow"), { icon: "refresh", onClick: async () => {
          const result = await api.syncProviders();
          if (!applyProviders(result)) emit("providers");
          toast(t("detect.synced", { a: result?.added ?? 0, u: result?.updated ?? 0, r: result?.removed ?? 0 }), "ok");
        } }),
        button(t("prov.add"), { icon: "plus", onClick: () => openProviderEditor(null) }),
        h("span", { class: "grow" }),
        gateway
      ),
      auto,
      orderLine,
      list,
      live
    );
    const canOrder = () => state.providerOrder !== void 0;
    let drag = null;
    let pending = false;
    let token = 0;
    let stable = null;
    let chain = Promise.resolve();
    function commit(order, announce) {
      const mine = ++token;
      if (!stable) stable = { providers: state.providers, order: state.providerOrder };
      if (order) {
        const byId = new Map(state.providers.map((provider) => [provider.id, provider]));
        state.providers = order.map((id) => byId.get(id)).filter(Boolean);
      }
      state.providerOrder = order;
      emit("providers");
      if (announce) live.textContent = announce;
      chain = chain.then(async () => {
        if (mine !== token) return;
        try {
          const result = await api.setProviderOrder(order);
          if (mine !== token) return;
          stable = null;
          if (!applyProviders(result)) emit("providers");
        } catch (error) {
          if (mine !== token) return;
          state.providers = stable.providers;
          state.providerOrder = error?.status === 404 ? void 0 : stable.order;
          stable = null;
          emit("providers");
          toast(error?.status === 404 ? t("prov.order.unsupported") : `${t("prov.order.failed")}\uFF1A${error?.message || error}`, "error");
        }
      });
      return chain;
    }
    function move(id, to) {
      const ids = state.providers.map((provider) => provider.id);
      const from = ids.indexOf(id);
      const target = Math.max(0, Math.min(ids.length - 1, to));
      if (from < 0 || from === target) return;
      ids.splice(target, 0, ids.splice(from, 1)[0]);
      commit(ids, t("prov.order.moved", { n: target + 1 }));
    }
    function place() {
      const d = drag;
      if (!d) return;
      const rect = d.listEl.getBoundingClientRect();
      const last = d.rows.length - 1;
      const min = -d.tops[d.index];
      const max = d.tops[last] + d.heights[last] - (d.tops[d.index] + d.heights[d.index]);
      const offset = Math.max(min, Math.min(max, d.clientY - rect.top - d.grab - d.tops[d.index]));
      d.row.style.transform = `translateY(${offset}px)`;
      const top = d.tops[d.index] + offset;
      const bottom = top + d.heights[d.index];
      let target = d.index;
      for (let i = 0; i < d.rows.length; i++) {
        if (i === d.index) continue;
        const mid = d.tops[i] + d.heights[i] / 2;
        if (i < d.index && top < mid) target = Math.min(target, i);
        if (i > d.index && bottom > mid) target = Math.max(target, i);
      }
      d.target = target;
      d.marker.hidden = target === d.index;
      if (target !== d.index) d.marker.style.top = `${(target < d.index ? d.tops[target] : d.tops[target] + d.heights[target]) - 0.5}px`;
    }
    function tick() {
      const d = drag;
      if (!d) return;
      if (d.scroller) {
        const box = d.scroller.getBoundingClientRect();
        const edge = 56;
        const before = d.scroller.scrollTop;
        if (d.clientY < box.top + edge) d.scroller.scrollTop -= Math.ceil((box.top + edge - d.clientY) / 5);
        else if (d.clientY > box.bottom - edge) d.scroller.scrollTop += Math.ceil((d.clientY - (box.bottom - edge)) / 5);
        if (d.scroller.scrollTop !== before) place();
      }
      d.raf = requestAnimationFrame(tick);
    }
    function endDrag(apply) {
      const d = drag;
      if (!d) return;
      drag = null;
      cancelAnimationFrame(d.raf);
      document.removeEventListener("keydown", d.onKey, true);
      d.row.classList.remove("dragging");
      d.row.style.transform = "";
      d.marker.remove();
      try {
        d.handle.releasePointerCapture(d.pointerId);
      } catch {
      }
      const moved = apply && d.target !== d.index;
      if (moved) {
        const order = [...d.ids];
        order.splice(d.target, 0, order.splice(d.index, 1)[0]);
        const have = new Set(state.providers.map((provider) => provider.id));
        const final = order.filter((id) => have.has(id));
        for (const provider of state.providers) if (!final.includes(provider.id)) final.push(provider.id);
        commit(final, t("prov.order.moved", { n: final.indexOf(d.id) + 1 }));
      } else if (pending) render();
      else if (!apply) live.textContent = t("prov.order.cancelled");
      pending = false;
    }
    function startDrag(event, row, handle, id) {
      if (drag || event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      const listEl = row.parentElement;
      const rows = [...listEl.children].filter((el) => el.classList.contains("list-row"));
      const index = rows.indexOf(row);
      const tops = rows.map((el) => el.offsetTop);
      const marker = h("div", { class: "drop-line", hidden: true });
      listEl.append(marker);
      const onKey = (keyEvent) => {
        if (keyEvent.key !== "Escape") return;
        keyEvent.preventDefault();
        keyEvent.stopPropagation();
        endDrag(false);
      };
      drag = {
        id,
        row,
        handle,
        index,
        target: index,
        rows,
        tops,
        ids: rows.map((el) => el.dataset.id),
        heights: rows.map((el) => el.offsetHeight),
        marker,
        listEl,
        grab: event.clientY - listEl.getBoundingClientRect().top - tops[index],
        clientY: event.clientY,
        scroller: listEl.closest(".view"),
        pointerId: event.pointerId,
        onKey,
        raf: 0
      };
      row.classList.add("dragging");
      try {
        handle.setPointerCapture(event.pointerId);
      } catch {
      }
      document.addEventListener("keydown", onKey, true);
      handle.focus();
      drag.raf = requestAnimationFrame(tick);
    }
    function handleFor(provider, row, index, count) {
      const handle = h("button", {
        type: "button",
        class: "btn btn-ghost btn-icon btn-sm drag-handle",
        dataset: { role: "handle" },
        title: t("prov.order.handle.tip"),
        "aria-label": t("prov.order.handle", { name: provider.name || provider.id, n: index + 1, total: count })
      }, icon("grip", 14));
      handle.addEventListener("pointerdown", (event) => startDrag(event, row, handle, provider.id));
      handle.addEventListener("pointermove", (event) => {
        if (!drag || event.pointerId !== drag.pointerId) return;
        drag.clientY = event.clientY;
        place();
      });
      handle.addEventListener("pointerup", (event) => {
        if (drag && event.pointerId === drag.pointerId) endDrag(true);
      });
      handle.addEventListener("pointercancel", () => endDrag(false));
      handle.addEventListener("keydown", (event) => {
        if (drag) return;
        const at = state.providers.findIndex((item) => item.id === provider.id);
        const to = event.key === "ArrowUp" ? at - 1 : event.key === "ArrowDown" ? at + 1 : event.key === "Home" ? 0 : event.key === "End" ? state.providers.length - 1 : null;
        if (to === null) return;
        event.preventDefault();
        move(provider.id, to);
      });
      return handle;
    }
    function paintOrderLine() {
      if (!canOrder()) {
        mount(orderLine, null);
        return;
      }
      const custom = Array.isArray(state.providerOrder);
      mount(orderLine, h(
        "div",
        { class: "order-line" },
        h(
          "div",
          { class: "row wrap" },
          h("span", { class: "muted", text: t("prov.order.label") }),
          h("b", { text: t(custom ? "prov.order.custom" : "prov.order.follow") }),
          custom ? button(t("prov.order.restore"), { sm: true, variant: "ghost", icon: "refresh", onClick: async () => {
            await commit(null, t("prov.order.following"));
          } }) : null
        ),
        h("p", { class: "note", text: t("prov.order.hint") })
      ));
    }
    const render = () => {
      if (drag) {
        pending = true;
        return;
      }
      gateway.textContent = state.magpie?.gateway ? t(state.magpie.reachable ? "prov.gateway.ok" : "prov.gateway.down", { addr: state.magpie.gateway }) : "";
      paintOrderLine();
      if (!state.providers.length) {
        mount(list, empty(t("prov.empty"), button(t("prov.add"), { icon: "plus", onClick: () => openProviderEditor(null) })));
        return;
      }
      const focused = document.activeElement;
      const focusRow = focused && list.contains(focused) ? focused.closest(".list-row")?.dataset.id : null;
      const focusRole = focusRow ? focused.dataset.role : null;
      const sortable2 = canOrder();
      const count = state.providers.length;
      mount(list, h("div", { class: `list${sortable2 ? " sortable" : ""}` }, state.providers.map((provider, index) => {
        const manual = provider.source === "manual";
        const row = h("div", { class: "list-row", style: "align-items:flex-start", dataset: { id: provider.id } });
        const menu = sortable2 ? menuButton({
          title: t("prov.order.menu", { name: provider.name || provider.id }),
          items: () => [
            { label: t("prov.order.up"), icon: "up", disabled: index === 0, onSelect: () => move(provider.id, index - 1) },
            { label: t("prov.order.down"), icon: "down", disabled: index === count - 1, onSelect: () => move(provider.id, index + 1) },
            "sep",
            { label: t("prov.order.top"), disabled: index === 0, onSelect: () => move(provider.id, 0) },
            { label: t("prov.order.bottom"), disabled: index === count - 1, onSelect: () => move(provider.id, count - 1) }
          ]
        }) : null;
        if (menu) menu.dataset.role = "menu";
        add(
          row,
          sortable2 ? handleFor(provider, row, index, count) : null,
          h(
            "div",
            { class: "main" },
            h(
              "b",
              {},
              h("span", { text: provider.name || provider.id }),
              h("span", { class: `chip ${manual ? "accent" : ""}`, text: manual ? t("prov.source.manual") : "magpie" }),
              h("span", { class: "chip", text: t(provider.kind === "gateway" ? "kind.gateway" : "kind.key") }),
              provider.off && manual ? h("span", { class: "chip off", text: t("common.off") }) : null
            ),
            // 只留一行：N 个模型 · K 把密钥（网关：无需密钥）· 同步时间（手动添加的写“手动添加”）。接口地址只在编辑对话框里看。
            h("span", { text: [
              t("prov.modelsN", { n: provider.models?.length || 0 }),
              provider.kind === "gateway" ? (provider.keys || []).length ? t("prov.acctsN", { n: provider.keys.length }) : t("prov.noKeyNeeded") : t("prov.keysN", { n: (provider.keys || []).length }),
              manual ? t("prov.manualAdded") : provider.syncedAt ? t("prov.syncedAt", { when: relTime(provider.syncedAt) }) : ""
            ].filter(Boolean).join(" \xB7 ") })
          ),
          h(
            "div",
            { class: "acts" },
            button(t("prov.pullModels"), { sm: true, variant: "ghost", icon: "download", onClick: async () => {
              const result = await api.pullModels(provider.id);
              const models = result?.models || [];
              const next = providerById(provider.id);
              if (next && models.length) {
                next.models = models.map((m) => typeof m === "string" ? { id: m, apis: [], efforts: [], tiers: [] } : m);
                emit("providers");
              }
              toast(t("prov.pulled", { n: models.length }), models.length ? "ok" : "info");
            } }),
            manual ? button("", { sm: true, variant: "ghost", icon: "edit", title: t("common.edit"), onClick: () => openProviderEditor(provider) }) : null,
            manual ? button("", { sm: true, variant: "ghost", icon: "trash", title: t("common.delete"), onClick: async () => {
              const ok = await confirmDialog({ title: t("prov.delete.title"), message: t("prov.delete.message", { name: provider.name }), confirm: t("common.delete"), danger: true });
              if (!ok) return;
              await api.deleteProvider(provider.id);
              removeItem("providers", provider.id);
            } }) : null,
            menu
          )
        );
        return row;
      })));
      if (focusRow && focusRole) {
        const again = [...list.querySelectorAll(".list-row")].find((el) => el.dataset.id === focusRow)?.querySelector(`[data-role="${focusRole}"]`);
        again?.focus();
      }
    };
    render();
    return [on("providers", render), () => endDrag(false)];
  }
  function openPresetEditor(existing, seed) {
    let config = normalizeConfig(existing?.config || seed?.config);
    const name = h("input", { class: "input", type: "text", value: (existing ? presetName(existing.name) : seed?.name) || "", maxLength: 60, placeholder: t("preset.name.placeholder") });
    const form = configForm({ value: config, onChange: (next) => {
      config = next;
    } });
    const dlg = dialog({
      title: existing ? t("preset.edit") : t("preset.create"),
      cls: "wide",
      body: [field(t("preset.name"), name), form],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: async () => {
        const value = name.value.trim();
        if (!value) {
          name.setAttribute("aria-invalid", "true");
          name.focus();
          return;
        }
        const keep = existing && value === presetName(existing.name) ? existing.name : value;
        const saved = existing ? await api.updatePreset(existing.id, { name: keep, config }) : await api.createPreset({ name: value, config });
        applyItem("presets", saved, "preset");
        toast(t("preset.saved"), "ok");
        dlg.close();
      } })]
    });
    name.focus();
  }
  var PATCH_FIELDS = [
    ["api", () => [["auto", t("api.auto")], ["chat_completions", "Chat Completions"], ["responses", "Responses"], ["messages", "Messages"], ["gemini", "Gemini"]]],
    ["client", () => [["standard", t("client.standard")], ["claude-code", "Claude Code"], ["codex", "Codex"], ["antigravity", "Antigravity"], ["match", t("client.match")]]],
    ["clientMode", () => [["lite", "lite"], ["full", "full"]]],
    ["serviceTier", () => [["default", t("cfg.tier.default")], ["flex", "Flex"], ["fast", "Fast"], ["ultrafast", "Ultrafast"]]],
    ["rounds", () => [1, 2, 3, 4, 5].map((n) => [n, String(n)])],
    ["effort", () => effortOptions("standard").map((item) => [item.value, item.label])],
    ["stream", () => [[true, t("common.on")], [false, t("common.offState")]]],
    ["parallel", () => [[true, t("common.on")], [false, t("common.offState")]]],
    ["lenient", () => [[true, t("common.on")], [false, t("common.offState")]]],
    ["autoVerify", () => [[true, t("common.on")], [false, t("common.offState")]]]
  ];
  var PATCH_LABEL = {
    api: "cfg.api",
    client: "cfg.client",
    clientMode: "cfg.clientMode",
    serviceTier: "cfg.tier",
    rounds: "cfg.rounds",
    lang: "cfg.lang",
    stream: "cfg.stream",
    parallel: "cfg.parallel",
    lenient: "cfg.lenient",
    autoVerify: "cfg.autoVerify",
    effort: "cfg.effort",
    timeoutSec: "cfg.timeout",
    langs: "override.langs"
  };
  function patchSummary(patch2) {
    const parts = [];
    for (const [key, value] of Object.entries(patch2 || {})) {
      const label = t(PATCH_LABEL[key] || key);
      let shown = value;
      if (typeof value === "boolean") shown = value ? t("common.on") : t("common.offState");
      else if (key === "api") shown = apiLabel(value);
      else if (key === "client") shown = clientLabel(value);
      else if (key === "lang") shown = langName(value);
      else if (key === "langs") shown = (Array.isArray(value) ? value : []).map(langName).join(" / ");
      else if (key === "effort" && value === "") shown = t("override.effort.empty");
      parts.push(`${label} = ${shown}`);
    }
    return parts.length ? parts.join(" \xB7 ") : t("override.noPatch");
  }
  function openOverrideEditor(existing) {
    const draft3 = existing ? clone(existing) : { providerId: state.providers[0]?.id || "", model: "", patch: {}, note: "" };
    const provider = select({ value: draft3.providerId, options: [
      ...state.providers.map((p) => ({ value: p.id, label: p.name })),
      ...draft3.providerId && !providerById(draft3.providerId) ? [{ value: draft3.providerId, label: providerRefText(draft3.providerId) }] : []
    ] });
    let scope = draft3.model ? "model" : "all";
    const glob = h("input", { class: "input mono", type: "text", value: draft3.model || "", placeholder: "gpt-5*", spellcheck: false, autocomplete: "off", "aria-label": t("override.glob") });
    const globWrap = h("div", { hidden: scope !== "model" }, glob, h("div", { class: "field-hint", text: t("override.glob.hint") }));
    const scopeSeg = segmented({ value: scope, label: t("override.scope"), options: [{ value: "all", label: t("override.scope.all") }, { value: "model", label: t("override.scope.model") }], onChange: (v) => {
      scope = v;
      globWrap.hidden = v !== "model";
      if (v === "model") glob.focus();
    } });
    const controls = {};
    const fields2 = {};
    for (const [key, options] of PATCH_FIELDS) {
      const current2 = key in (draft3.patch || {}) ? String(draft3.patch[key]) : "";
      controls[key] = select({ value: current2, options: [{ value: "", label: t("override.keep") }, ...options().map(([value, label]) => ({ value: String(value), label }))] });
      fields2[key] = field(t(PATCH_LABEL[key]), controls[key]);
    }
    const timeout = h("input", { class: "input mono", type: "number", min: 5, max: 3600, value: draft3.patch?.timeoutSec ?? "", placeholder: t("override.keep") });
    const grid = h(
      "div",
      { class: "stack gap-16" },
      h(
        "div",
        { class: "cfg-cols" },
        h("div", { class: "cfg-col" }, fields2.api, fields2.client, fields2.clientMode, fields2.effort),
        h("div", { class: "cfg-col" }, fields2.serviceTier, fields2.rounds, field(t("cfg.timeout"), timeout))
      ),
      h("div", { class: "form-grid" }, fields2.stream, fields2.parallel, fields2.lenient, fields2.autoVerify)
    );
    const langCodes = state.langs.length ? state.langs.map((item) => item.code) : ["zh", "en", "ja", "ko", "fr"];
    const pickedLangs = new Set(Array.isArray(draft3.patch?.langs) ? draft3.patch.langs : []);
    const langHint = h("div", { class: "field-hint" });
    const paintLangHint = () => {
      langHint.textContent = !pickedLangs.size ? t("override.langs.hint") : t(pickedLangs.size < 3 ? "override.langs.few" : "override.langs.picked", { n: pickedLangs.size });
    };
    const langBoxes = h("div", { class: "row wrap gap-12", role: "group", "aria-label": t("override.langs") }, langCodes.map((code) => {
      const box = h("input", { type: "checkbox", class: "check", checked: pickedLangs.has(code) });
      box.addEventListener("change", () => {
        if (box.checked) pickedLangs.add(code);
        else pickedLangs.delete(code);
        paintLangHint();
      });
      return h("label", { class: "row gap-4 nowrap" }, box, h("span", { text: langName(code) }));
    }));
    paintLangHint();
    const langField = field(t("override.langs"), h("div", { class: "stack gap-4" }, langBoxes, langHint));
    const note = h("input", { class: "input", type: "text", value: draft3.note || "", maxLength: 120, placeholder: t("override.note.placeholder") });
    const dlg = dialog({
      title: existing ? t("override.edit") : t("override.add"),
      cls: "wide",
      body: [
        h("div", { class: "form-grid" }, field(t("col.provider"), provider), field(t("override.scope"), h("div", { class: "stack" }, scopeSeg, globWrap))),
        h("hr", { class: "divider" }),
        h("p", { class: "note", text: t("override.patch.hint") }),
        grid,
        langField,
        field(t("override.note"), note)
      ],
      footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: async () => {
        const patch2 = {};
        for (const [key] of PATCH_FIELDS) {
          const raw = controls[key].value;
          if (raw === "") continue;
          patch2[key] = raw === "true" ? true : raw === "false" ? false : key === "rounds" ? Number(raw) : raw;
        }
        const seconds = Math.round(Number(timeout.value));
        if (timeout.value !== "" && Number.isFinite(seconds) && seconds >= 5) patch2.timeoutSec = seconds;
        if (pickedLangs.size) patch2.langs = langCodes.filter((code) => pickedLangs.has(code));
        if (scope === "model" && !glob.value.trim()) {
          glob.setAttribute("aria-invalid", "true");
          glob.focus();
          return;
        }
        if (!Object.keys(patch2).length) {
          toast(t("override.needPatch"), "error");
          return;
        }
        const body = { providerId: provider.value, model: scope === "model" ? glob.value.trim() : "", patch: patch2, note: note.value.trim() };
        const saved = existing ? await api.updateOverride(existing.id, body) : await api.createOverride(body);
        applyItem("overrides", saved, "override");
        if (!existing) setList("overrides", await api.listOverrides().catch(() => null));
        toast(t("common.saved"), "ok");
        dlg.close();
      } })]
    });
  }
  function presetsTab(root) {
    const presetList = h("div", {});
    const overrideList = h("div", {});
    const overrideLive = h("div", { class: "sr", role: "status", "aria-live": "polite" });
    add(
      root,
      h(
        "div",
        { class: "toolbar" },
        h("h2", { class: "sub-title grow", text: t("preset.title") }),
        button(t("preset.restore"), { sm: true, variant: "ghost", icon: "refresh", onClick: async () => {
          const saved = await api.restorePresets();
          if (!setList("presets", saved)) await reloadBootstrap();
          toast(t("preset.restored"), "ok");
        } }),
        button(t("preset.create"), { sm: true, icon: "plus", onClick: () => openPresetEditor(null) })
      ),
      presetList,
      h(
        "div",
        { class: "toolbar", style: "margin-top:8px" },
        h("div", { class: "stack gap-4 grow" }, h("h2", { class: "sub-title", text: t("override.title") }), h("p", { class: "note", text: t("override.intro") }), h("p", { class: "note", text: t("override.order.hint") })),
        button(t("override.add"), { sm: true, icon: "plus", disabled: !state.providers.length, onClick: () => openOverrideEditor(null) })
      ),
      overrideList
    );
    const renderPresets = () => {
      if (!state.presets.length) {
        mount(presetList, empty(t("preset.empty"), button(t("preset.restore"), { icon: "refresh", onClick: async () => {
          const saved = await api.restorePresets();
          if (!setList("presets", saved)) await reloadBootstrap();
        } })));
        return;
      }
      mount(presetList, h("div", { class: "list" }, state.presets.map((preset) => {
        const isDefault = state.settings.defaultPresetId === preset.id;
        return h(
          "div",
          { class: "list-row" },
          h(
            "div",
            { class: "main" },
            h("b", {}, h("span", { text: presetName(preset.name) }), preset.builtin ? h("span", { class: "chip", text: t("preset.builtin") }) : null, isDefault ? h("span", { class: "chip accent", text: t("preset.default") }) : null),
            h("span", { text: configSummary(preset.config) })
          ),
          h(
            "div",
            { class: "acts" },
            isDefault ? null : button(t("preset.setDefault"), { sm: true, variant: "ghost", onClick: async () => {
              await saveSettings({ defaultPresetId: preset.id });
              renderPresets();
            } }),
            button("", { sm: true, variant: "ghost", icon: "edit", title: t("common.edit"), onClick: () => openPresetEditor(preset) }),
            button("", { sm: true, variant: "ghost", icon: "copy", title: t("preset.duplicate"), onClick: () => openPresetEditor(null, { name: t("preset.copyOf", { name: presetName(preset.name) }), config: preset.config }) }),
            button("", { sm: true, variant: "ghost", icon: "trash", title: t("common.delete"), onClick: async () => {
              const ok = await confirmDialog({ title: t("preset.delete.title"), message: t(preset.builtin ? "preset.delete.builtin" : "preset.delete.message", { name: presetName(preset.name) }), confirm: t("common.delete"), danger: true });
              if (!ok) return;
              const result = await api.deletePreset(preset.id);
              if (result?.settings) Object.assign(state.settings, result.settings);
              removeItem("presets", preset.id);
            } })
          )
        );
      })));
    };
    let ruleDrag = null;
    let ruleChain = Promise.resolve();
    function commitRules(order, announce) {
      const before = state.overrides;
      const byId = new Map(before.map((rule) => [rule.id, rule]));
      state.overrides = order.map((id) => byId.get(id)).filter(Boolean);
      emit("overrides");
      if (announce) overrideLive.textContent = announce;
      ruleChain = ruleChain.then(async () => {
        try {
          const result = await api.setOverrideOrder(order);
          if (Array.isArray(result?.overrides)) setList("overrides", result);
        } catch (error) {
          state.overrides = before;
          emit("overrides");
          toast(`${t("prov.order.failed")}\uFF1A${error?.message || error}`, "error");
        }
      });
    }
    function moveRule(id, to) {
      const ids = state.overrides.map((rule) => rule.id);
      const from = ids.indexOf(id);
      const target = Math.max(0, Math.min(ids.length - 1, to));
      if (from < 0 || from === target) return;
      ids.splice(target, 0, ids.splice(from, 1)[0]);
      commitRules(ids, t("prov.order.moved", { n: target + 1 }));
    }
    function placeRule() {
      const d = ruleDrag;
      if (!d) return;
      const last = d.rows.length - 1;
      const min = -d.tops[d.index];
      const max = d.tops[last] + d.heights[last] - (d.tops[d.index] + d.heights[d.index]);
      const offset = Math.max(min, Math.min(max, d.clientY - d.startY));
      d.row.style.transform = `translateY(${offset}px)`;
      const top = d.tops[d.index] + offset;
      const bottom = top + d.heights[d.index];
      let target = d.index;
      for (let i = 0; i < d.rows.length; i++) {
        if (i === d.index) continue;
        const mid = d.tops[i] + d.heights[i] / 2;
        if (i < d.index && top < mid) target = Math.min(target, i);
        if (i > d.index && bottom > mid) target = Math.max(target, i);
      }
      d.target = target;
      d.marker.hidden = target === d.index;
      if (target !== d.index) d.marker.style.top = `${(target < d.index ? d.tops[target] : d.tops[target] + d.heights[target]) - 0.5}px`;
    }
    function endRuleDrag(apply) {
      const d = ruleDrag;
      if (!d) return;
      ruleDrag = null;
      document.removeEventListener("keydown", d.onKey, true);
      d.row.classList.remove("dragging");
      d.row.style.transform = "";
      d.marker.remove();
      try {
        d.handle.releasePointerCapture(d.pointerId);
      } catch {
      }
      if (apply && d.target !== d.index) {
        const order = [...d.ids];
        order.splice(d.target, 0, order.splice(d.index, 1)[0]);
        commitRules(order, t("prov.order.moved", { n: d.target + 1 }));
      } else if (!apply) overrideLive.textContent = t("prov.order.cancelled");
    }
    function ruleHandle(rule, row, index, count) {
      const handle = h("button", {
        type: "button",
        class: "btn btn-ghost btn-icon btn-sm drag-handle",
        title: t("prov.order.handle.tip"),
        "aria-label": t("override.order.handle", { n: index + 1, total: count })
      }, icon("grip", 14));
      handle.addEventListener("pointerdown", (event) => {
        if (ruleDrag || event.pointerType === "mouse" && event.button !== 0) return;
        event.preventDefault();
        const body = row.parentElement;
        const wrapEl = body.closest(".table-wrap");
        const rows = [...body.children];
        const base = wrapEl.getBoundingClientRect().top - wrapEl.scrollTop;
        const tops = rows.map((el) => el.getBoundingClientRect().top - base);
        const marker = h("div", { class: "drop-line", hidden: true });
        wrapEl.append(marker);
        const onKey = (keyEvent) => {
          if (keyEvent.key !== "Escape") return;
          keyEvent.preventDefault();
          keyEvent.stopPropagation();
          endRuleDrag(false);
        };
        ruleDrag = {
          row,
          handle,
          index: rows.indexOf(row),
          target: rows.indexOf(row),
          rows,
          tops,
          heights: rows.map((el) => el.getBoundingClientRect().height),
          ids: rows.map((el) => el.dataset.id),
          marker,
          startY: event.clientY,
          clientY: event.clientY,
          pointerId: event.pointerId,
          onKey
        };
        row.classList.add("dragging");
        try {
          handle.setPointerCapture(event.pointerId);
        } catch {
        }
        document.addEventListener("keydown", onKey, true);
        handle.focus();
      });
      handle.addEventListener("pointermove", (event) => {
        if (!ruleDrag || event.pointerId !== ruleDrag.pointerId) return;
        ruleDrag.clientY = event.clientY;
        placeRule();
      });
      handle.addEventListener("pointerup", (event) => {
        if (ruleDrag && event.pointerId === ruleDrag.pointerId) endRuleDrag(true);
      });
      handle.addEventListener("pointercancel", () => endRuleDrag(false));
      handle.addEventListener("keydown", (event) => {
        if (ruleDrag) return;
        const at = state.overrides.findIndex((item) => item.id === rule.id);
        const to = event.key === "ArrowUp" ? at - 1 : event.key === "ArrowDown" ? at + 1 : event.key === "Home" ? 0 : event.key === "End" ? state.overrides.length - 1 : null;
        if (to === null) return;
        event.preventDefault();
        moveRule(rule.id, to);
        requestAnimationFrame(() => overrideList.querySelector(`tr[data-id="${CSS.escape(rule.id)}"] .drag-handle`)?.focus());
      });
      return handle;
    }
    const renderOverrides = () => {
      if (ruleDrag) return;
      if (!state.overrides.length) {
        mount(overrideList, empty(t("override.empty"), state.providers.length ? button(t("override.add"), { icon: "plus", onClick: () => openOverrideEditor(null) }) : null, "overrides"));
        return;
      }
      const count = state.overrides.length;
      mount(overrideList, h("div", { class: "table-wrap", style: "position:relative" }, h(
        "table",
        { class: "tbl" },
        h("thead", {}, h("tr", {}, h("th", { class: "tight" }, h("span", { class: "sr", text: t("override.order") })), h("th", { text: t("col.provider") }), h("th", { text: t("override.scope") }), h("th", { text: t("override.patch") }), h("th", { text: t("override.note") }), h("th", { class: "tight" }, h("span", { class: "sr", text: t("common.actions") })))),
        h("tbody", {}, state.overrides.map((rule, index) => {
          const row = h("tr", { dataset: { id: rule.id } });
          add(
            row,
            h("td", { class: "tight" }, ruleHandle(rule, row, index, count)),
            h("td", {}, h("span", { text: providerRef(rule.providerId).name }), providerRef(rule.providerId).status === "ok" ? null : [" ", goneTag(providerRef(rule.providerId).status)]),
            h("td", { class: rule.model ? "mono" : "", text: rule.model || t("override.scope.all") }),
            h("td", { class: "wrap", text: patchSummary(rule.patch) }),
            h("td", { class: "muted wrap", text: rule.note || "" }),
            h("td", { class: "tight" }, h(
              "div",
              { class: "row gap-4", style: "padding-right:6px" },
              button("", { sm: true, variant: "ghost", icon: "edit", title: t("common.edit"), onClick: () => openOverrideEditor(rule) }),
              button("", { sm: true, variant: "ghost", icon: "trash", title: t("common.delete"), onClick: async () => {
                const ok = await confirmDialog({ title: t("override.delete.title"), message: t("override.delete.message"), confirm: t("common.delete"), danger: true });
                if (!ok) return;
                await api.deleteOverride(rule.id);
                removeItem("overrides", rule.id);
              } })
            ))
          );
          return row;
        }))
      )), overrideLive);
    };
    renderPresets();
    renderOverrides();
    return [on("presets", renderPresets), on("settings", renderPresets), on("overrides", renderOverrides), on("providers", renderOverrides)];
  }
  function clientsTab(root) {
    const list = h("div", { class: "stack gap-12" });
    const apply = async (data2) => {
      if (!setList("clients", data2)) {
        if (data2 && data2.id) applyItem("clients", data2);
        else await reloadBootstrap();
      }
    };
    add(
      root,
      h(
        "div",
        { class: "toolbar" },
        button(t("clients.sync"), { icon: "refresh", onClick: async () => {
          await apply(await api.syncClients());
          toast(t("clients.synced"), "ok");
        } }),
        button(t("clients.reset"), { variant: "ghost", onClick: async () => {
          const ok = await confirmDialog({ title: t("clients.reset.title"), message: t("clients.reset.message"), confirm: t("clients.reset"), danger: true });
          if (!ok) return;
          await apply(await api.resetClients());
          toast(t("clients.resetDone"), "ok");
        } })
      ),
      h("p", { class: "note", text: t("clients.note") }),
      list
    );
    const editHeaders = (client) => {
      const editor = kvEditor(client.headers || {});
      const dlg = dialog({
        title: t("clients.editTitle", { name: client.name || client.id }),
        cls: "wide",
        body: [h("p", { class: "note", text: t("clients.edit.hint") }), editor],
        footer: [button(t("common.cancel"), { onClick: () => dlg.close() }), button(t("common.save"), { variant: "primary", onClick: async () => {
          await apply(await api.updateClient(client.id, { headers: editor.get() }));
          toast(t("common.saved"), "ok");
          dlg.close();
        } })]
      });
    };
    const render = () => {
      if (!state.clients.length) {
        mount(list, empty(t("clients.empty"), null));
        return;
      }
      mount(list, state.clients.map((client) => {
        const headers = Object.entries(client.headers || {});
        const bodyKeys = (mode) => Object.keys(client.body?.[mode] || {});
        const name = client.name || client.id;
        const open = openClients.has(client.id);
        const body = h(
          "div",
          { class: "panel-body", hidden: !open },
          headers.length ? h("dl", { class: "headers-view" }, headers.flatMap(([key, value]) => [h("dt", { text: key }), h("dd", { text: String(value) })])) : h("p", { class: "note", text: t("clients.noHeaders") }),
          (client.removeHeaders || []).length ? h("p", { class: "note" }, t("clients.removes"), " ", h("span", { class: "mono", text: client.removeHeaders.join(", ") })) : null,
          Object.keys(client.query || {}).length ? h("p", { class: "note" }, t("clients.query"), " ", h("span", { class: "mono", text: Object.entries(client.query).map(([k, v]) => `${k}=${v}`).join("&") })) : null,
          bodyKeys("lite").length || bodyKeys("full").length ? h(
            "p",
            { class: "note" },
            t("clients.body"),
            " ",
            h("span", { class: "mono", text: `lite: ${bodyKeys("lite").join(", ") || "\u2014"}  \xB7  full: ${bodyKeys("full").join(", ") || "\u2014"}` })
          ) : null
        );
        const toggleBtn = h(
          "button",
          { type: "button", class: "group-toggle", "aria-expanded": open ? "true" : "false" },
          icon("right", 14),
          h("span", { class: "ellipsis", text: name }),
          client.builtin ? h("span", { class: "chip", text: t("preset.builtin") }) : null,
          (client.applies || []).map((a) => h("span", { class: "chip", text: apiLabel(a) })),
          h("span", { class: "small faint mono", text: t("clients.headersN", { n: headers.length }) }),
          client.syncedAt ? h("span", { class: "small faint", text: t("clients.syncedAt", { when: relTime(client.syncedAt) }) }) : null
        );
        toggleBtn.addEventListener("click", () => {
          const now = toggleBtn.getAttribute("aria-expanded") !== "true";
          toggleBtn.setAttribute("aria-expanded", now ? "true" : "false");
          if (now) openClients.add(client.id);
          else openClients.delete(client.id);
          body.hidden = !now;
        });
        return h(
          "section",
          { class: "group", "aria-label": name },
          h(
            "div",
            { class: "group-head" },
            toggleBtn,
            button(t("clients.edit"), { sm: true, variant: "ghost", icon: "edit", onClick: () => editHeaders(client) })
          ),
          body
        );
      }));
    };
    render();
    return [on("clients", render)];
  }
  function bankTab2(root) {
    const info = h("div", {});
    const models = h("div", {});
    let q = "";
    const search = h("input", { class: "input search", type: "search", placeholder: t("bank.search"), "aria-label": t("bank.search"), style: "max-width:320px" });
    search.addEventListener("input", () => {
      q = search.value.trim().toLowerCase();
      renderModels();
    });
    const hoursInput = h("input", { class: "input input-num mono", type: "number", min: 1, max: 720, step: 1, value: String(state.settings.bankCheckHours ?? 6) });
    hoursInput.addEventListener("change", () => {
      const n = Number(hoursInput.value);
      if (Number.isFinite(n) && n >= 1 && n <= 720) saveSettings({ bankCheckHours: n }).catch((e) => toast(String(e.message || e), "error"));
      else hoursInput.value = String(state.settings.bankCheckHours);
    });
    const fail = (e) => toast(String(e.message || e), "error");
    async function runCheck() {
      const result = await checkBank(true);
      const bits = [result.changed ? t("bank.updated") : t("bank.upToDate")];
      if (result.sdk) bits.push(result.sdk.updated ? t("bank.sdkUpdated", { v: result.sdk.latest || result.sdk.current }) : t("bank.sdkCurrent", { v: result.sdk.current || "\u2014" }));
      if (result.sdk?.restartNeeded) bits.push(t("bank.restart"));
      if (result.bank?.error || result.error) toast(String(result.bank?.error || result.error), "error");
      else toast(bits.join(" \xB7 "), "ok");
    }
    function channelError(item) {
      const full = String(item.error || "");
      let hosts;
      let reasons;
      if (Array.isArray(item.tried) && item.tried.length) {
        hosts = item.tried.map((entry) => entry?.host).filter(Boolean);
        reasons = item.tried.map((entry) => entry?.reason).filter(Boolean);
      } else {
        hosts = [...full.matchAll(/https?:\/\/([^/\s)（）,，;；]+)/g)].map((match) => match[1]);
        reasons = [...full.matchAll(/\(([^()]+)\)/g)].map((match) => match[1]);
      }
      hosts = [...new Set(hosts)];
      reasons = [...new Set(reasons.map((reason) => String(reason).trim()))].filter((reason) => reason && !/^fetch failed$/i.test(reason));
      const parts = [t("bank.ch.failed")];
      if (hosts.length) parts.push(hosts.join(t("list.sep")));
      if (reasons.length) parts.push(reasons.join("; "));
      else if (!hosts.length && full) parts.push(full.length > 90 ? `${full.slice(0, 88)}\u2026` : full);
      return h(
        "div",
        { class: "ch-error" },
        h("span", { class: "ch-error-text", title: full, text: parts.join(" \xB7 ") }),
        button(t("common.retry"), { sm: true, variant: "ghost", icon: "refresh", onClick: () => runCheck() })
      );
    }
    add(
      root,
      info,
      h("div", { class: "toolbar" }, button(t("bank.checkNow"), { icon: "refresh", variant: "primary", onClick: () => runCheck() })),
      h(
        "div",
        { class: "cfg-toggles" },
        toggle({ label: t("bank.auto"), hint: t("bank.auto.hint"), checked: state.settings.bankAutoUpdate, onChange: (v) => saveSettings({ bankAutoUpdate: v }).catch(fail) }),
        toggle({ label: t("bank.sdkAuto"), hint: t("bank.sdkAuto.hint"), checked: state.settings.sdkAutoUpdate, onChange: (v) => saveSettings({ sdkAutoUpdate: v }).catch(fail) })
      ),
      field(t("bank.interval"), h("div", { class: "row" }, hoursInput, h("span", { class: "small muted", text: t("unit.hour") }))),
      h("hr", { class: "divider" }),
      h("div", { class: "toolbar" }, h("h2", { class: "sub-title grow", text: t("bank.models") }), search),
      models
    );
    const flowCanvas = h("canvas", { class: "lf" });
    const flowBox = h("div", { class: "field-box bank-field large" }, flowCanvas);
    const flowNote = h("span", { class: "mono small muted", style: "min-height:18px;display:block" });
    const flow = mountBankField(flowCanvas, {
      getBank: () => state.bank,
      getTheme: () => document.documentElement.dataset.theme,
      getStyle: () => state.settings.bankField,
      onHover: (text) => {
        flowNote.textContent = text || "";
      }
    });
    flow.setBusy(state.bankBusy);
    const stylePick = field(t("bank.style"), segmented({
      value: ["index", "moire", "fall"].includes(state.settings.bankField) ? state.settings.bankField : "index",
      options: [{ value: "index", label: t("bank.style.index") }, { value: "moire", label: t("bank.style.moire") }, { value: "fall", label: t("bank.style.fall") }],
      // 说明只讲当前选中的这一种，切换时跟着换。
      onChange: (v) => {
        stylePick.setHint(t(`bank.style.hint.${v}`));
        saveSettings({ bankField: v }).then(() => flow.refresh()).catch(fail);
      }
    }), t(`bank.style.hint.${["index", "moire", "fall"].includes(state.settings.bankField) ? state.settings.bankField : "index"}`));
    const renderInfo = () => {
      const bank = state.bank || {};
      const loaded = Boolean(bank.builtAt && (bank.loaded || bank.cached || bank.models?.length));
      const channels = Array.isArray(bank.channels) ? bank.channels : [];
      const current2 = channels.find((item) => item.id === bank.channel) || bank.channel || null;
      flow.setBank(state.bank);
      mount(info, h("section", { class: "panel" }, h(
        "div",
        { class: "panel-body" },
        flowBox,
        flowNote,
        stylePick,
        bank.error ? h("div", { class: "banner-line error", role: "alert" }, icon("warn", 14), h("span", { text: String(bank.error) })) : null,
        h("p", { style: "font-weight:500", text: !loaded ? t("bank.notLoaded.long") : current2 ? t("bank.from", { name: channelName(current2), date: fmtFull(bank.builtAt) }) : t("bank.fromUnknown", { date: fmtFull(bank.builtAt) }) }),
        // 更新渠道：旧引擎不带 channels，就不画这张表。
        channels.length ? h(
          "div",
          { class: "stack" },
          h("span", { class: "label", text: t("bank.channels") }),
          h(
            "div",
            { class: "table-wrap", style: "background:none" },
            h(
              "table",
              { class: "tbl" },
              h("thead", {}, h("tr", {}, h("th", { text: t("bank.ch.name") }), h("th", { text: t("bank.ch.built") }), h("th", { text: t("bank.ch.checked") }), h("th", { text: t("bank.ch.status") }))),
              h("tbody", {}, channels.map((item) => h(
                "tr",
                {},
                h(
                  "td",
                  {},
                  h("span", { text: channelName(item) }),
                  item.id === bank.channel ? h("span", { class: "chip accent", style: "margin-left:8px", text: t("bank.ch.installed") }) : null,
                  item.url ? h("div", { class: "mono small faint ellipsis", text: item.url, title: item.url }) : null
                ),
                h("td", { class: "mono", text: item.builtAt ? fmtFull(item.builtAt) : "\u2014" }),
                h("td", { text: item.checkedAt ? relTime(item.checkedAt) : t("bank.ch.never"), title: item.checkedAt ? fmtFull(item.checkedAt) : "" }),
                h("td", { class: "wrap" }, item.error ? channelError(item) : item.newest ? h("span", { class: "verdict", dataset: { v: "match" } }, icon("check", 14), h("span", { text: t("bank.ch.newest") })) : h("span", { class: "muted", text: item.builtAt ? t("bank.ch.older") : "\u2014" }))
              )))
            )
          ),
          h("p", { class: "note", text: t("bank.channels.note") })
        ) : null,
        h(
          "dl",
          { class: "kv" },
          h("dt", { text: t("bank.builtAt") }),
          h("dd", { class: "mono", text: loaded ? fmtFull(bank.builtAt) : t("bank.notLoaded") }),
          h("dt", { text: t("bank.modelCount") }),
          h("dd", { class: "mono", text: String(bank.models?.length ?? 0) }),
          h("dt", { text: t("bank.source") }),
          h("dd", { class: "mono", text: bank.source || "\u2014" }),
          h("dt", { text: "SHA-256" }),
          h("dd", { class: "mono", text: bank.sha256 ? `${String(bank.sha256).slice(0, 16)}\u2026` : "\u2014", title: bank.sha256 || "" }),
          h("dt", { text: "SDK" }),
          h("dd", { class: "mono", text: `${state.sdk?.current || bank.sdkVersion || "\u2014"}${["vendor", "downloaded"].includes(state.sdk?.source) ? ` (${t(`bank.sdkSource.${state.sdk.source}`)})` : ""}` }),
          h("dt", { text: t("bank.checkedAt") }),
          h("dd", { text: bank.checkedAt ? `${relTime(bank.checkedAt)} \xB7 ${fmtTime(bank.checkedAt)}` : "\u2014" }),
          h("dt", { text: t("bank.updatedAt") }),
          h("dd", { text: bank.updatedAt ? `${relTime(bank.updatedAt)} \xB7 ${fmtTime(bank.updatedAt)}` : "\u2014" })
        )
      )));
    };
    const renderModels = () => {
      const all = state.bank?.models || [];
      const shown = all.filter((m) => !q || `${m.display_name} ${m.model} ${m.family_name} ${m.family}`.toLowerCase().includes(q));
      if (!all.length) {
        mount(models, empty(t("bank.empty"), null));
        return;
      }
      if (!shown.length) {
        mount(models, h("p", { class: "note", text: t("bank.noMatch") }));
        return;
      }
      mount(
        models,
        h("div", { class: "model-list" }, shown.map((m) => h(
          "div",
          { class: "list-row" },
          h("span", { class: "grow ellipsis", text: m.display_name || m.model }),
          h("span", { class: "mono small muted ellipsis", style: "flex:0 1 240px", text: m.model }),
          h("span", { class: "small faint ellipsis", style: "flex:0 0 120px;text-align:right", text: m.family_name || m.family || "" })
        ))),
        h("p", { class: "note mono", style: "margin-top:8px", text: t("bank.shown", { n: shown.length, total: all.length }) })
      );
    };
    renderInfo();
    renderModels();
    return [on("bank", () => {
      renderInfo();
      renderModels();
    }), on("bankBusy", () => flow.setBusy(state.bankBusy, { changed: state.bankChanged })), () => flow.destroy()];
  }
  function proxySection(fail) {
    const saved = () => toast(t("common.saved"), "ok");
    const mode = state.settings.proxyMode || "env";
    const url = h("input", {
      class: "input mono",
      type: "text",
      spellcheck: false,
      autocomplete: "off",
      value: state.settings.proxyUrl || "",
      placeholder: "http://127.0.0.1:7890"
    });
    const urlField = field(t("runtime.proxy.url"), url, t("runtime.proxy.url.hint"));
    urlField.hidden = mode !== "custom";
    const modes = segmented({
      value: mode,
      label: t("runtime.proxy.mode"),
      options: ["env", "custom", "off"].map((value) => ({ value, label: t(`runtime.proxy.mode.${value}`) })),
      onChange: (value) => {
        urlField.hidden = value !== "custom";
        if (value === "custom" && !validUrl(url.value.trim())) {
          url.focus();
          return;
        }
        saveSettings(value === "custom" ? { proxyMode: value, proxyUrl: url.value.trim() } : { proxyMode: value }).then(saved).catch(fail);
      }
    });
    url.addEventListener("change", () => {
      const value = url.value.trim();
      if (!validUrl(value)) {
        toast(t("runtime.proxy.invalid"), "error");
        return;
      }
      saveSettings({ proxyMode: "custom", proxyUrl: value }).then(saved).catch(fail);
    });
    const result = h("p", { class: "note mono", role: "status" });
    const test = button(t("runtime.proxy.test"), { sm: true, icon: "link", onClick: async () => {
      result.className = "note mono";
      result.textContent = t("runtime.proxy.testing");
      const current2 = state.settings.proxyMode || "env";
      const reply = await api.testProxy({ proxyMode: current2, proxyUrl: current2 === "custom" ? url.value.trim() : state.settings.proxyUrl || "" }).catch((e) => ({ ok: false, error: String(e.message || e) }));
      result.className = reply.ok ? "note mono note-ok" : "note mono warn";
      result.textContent = reply.ok ? t("runtime.proxy.ok", { status: reply.status, ms: reply.ms, via: t(`runtime.proxy.via.${reply.via}`), target: reply.target }) : t("runtime.proxy.bad", { error: reply.error || "", via: reply.via ? t(`runtime.proxy.via.${reply.via}`) : "" });
    } });
    return h(
      "section",
      { class: "stack gap-12", style: "max-width:640px", "aria-label": t("runtime.proxy") },
      h("h2", { class: "sub-title", text: t("runtime.proxy") }),
      field(t("runtime.proxy.mode"), modes, t("runtime.proxy.mode.hint")),
      urlField,
      h("div", { class: "row gap-8" }, test),
      result
    );
  }
  function runtimeTab(root) {
    const fail = (e) => toast(String(e.message || e), "error");
    const number = (key, min, max, step) => {
      const input = h("input", { class: "input input-num mono", type: "number", min, max, step, value: String(state.settings[key] ?? "") });
      input.addEventListener("change", () => {
        const n = Math.round(Number(input.value));
        if (Number.isFinite(n) && n >= min && n <= max) saveSettings({ [key]: n }).then(() => toast(t("common.saved"), "ok")).catch(fail);
        else input.value = String(state.settings[key]);
      });
      return input;
    };
    const exportDir = h("input", {
      class: "input mono",
      type: "text",
      spellcheck: false,
      autocomplete: "off",
      value: state.settings.exportDir || "",
      placeholder: state.exportDefaultDir || ""
    });
    exportDir.addEventListener("change", () => {
      const previous = state.settings.exportDir || "";
      saveSettings({ exportDir: exportDir.value.trim() }).then((settings) => {
        exportDir.value = settings.exportDir || "";
        toast(t("common.saved"), "ok");
      }).catch(() => {
        state.settings.exportDir = previous;
        exportDir.value = previous;
        toast(t("runtime.exportDir.invalid"), "error");
      });
    });
    const artDir = h("input", { class: "input mono", type: "text", spellcheck: false, autocomplete: "off", value: state.settings.artDir || "", placeholder: state.exportDefaultDir || "" });
    artDir.addEventListener("change", () => {
      const previous = state.settings.artDir || "";
      saveSettings({ artDir: artDir.value.trim() }).then((settings) => {
        artDir.value = settings.artDir || "";
        toast(t("common.saved"), "ok");
      }).catch(() => {
        state.settings.artDir = previous;
        artDir.value = previous;
        toast(t("runtime.artDir.invalid"), "error");
      });
    });
    const retries = segmented({
      value: state.settings.retries ?? 0,
      label: t("runtime.retries"),
      options: [0, 1, 2, 3].map((n) => ({ value: n, label: n ? String(n) : t("runtime.retries.off") })),
      onChange: (v) => saveSettings({ retries: v }).then(() => toast(t("common.saved"), "ok")).catch(fail)
    });
    const offProviders = segmented({
      value: state.settings.offProviders === "gray" ? "gray" : "hide",
      label: t("runtime.offProviders"),
      options: ["hide", "gray"].map((v) => ({ value: v, label: t(`runtime.offProviders.${v}`) })),
      onChange: (v) => saveSettings({ offProviders: v }).then(() => {
        emit("providers");
        toast(t("common.saved"), "ok");
      }).catch(fail)
    });
    const proxy = proxySection(fail);
    const stored = h("p", { class: "note mono", role: "status" });
    let timer = 0;
    const count = () => api.listRuns({ limit: 1 }).then((data2) => {
      stored.textContent = typeof data2?.total === "number" ? t("runtime.stored", { n: data2.total }) : "";
    }).catch(() => {
      stored.textContent = "";
    });
    add(root, h(
      "div",
      { class: "stack gap-16" },
      h(
        "section",
        { class: "stack gap-12", style: "max-width:640px", "aria-label": t("runtime.run") },
        h("h2", { class: "sub-title", text: t("runtime.run") }),
        field(t("runtime.concurrency"), number("concurrency", 1, 16, 1), t("runtime.concurrency.hint")),
        field(t("runtime.retries"), retries, t("runtime.retries.hint")),
        field(t("runtime.offProviders"), offProviders, t("runtime.offProviders.hint"))
      ),
      h("hr", { class: "divider" }),
      proxy,
      h("hr", { class: "divider" }),
      h(
        "section",
        { class: "stack gap-12", style: "max-width:560px", "aria-label": t("runtime.store") },
        h("h2", { class: "sub-title", text: t("runtime.store") }),
        field(t("runtime.keepRuns"), number("keepRuns", 10, 1e5, 10), t("runtime.keepRuns.hint")),
        stored,
        field(t("runtime.exportDir"), exportDir, t("runtime.exportDir.hint")),
        field(t("runtime.artDir"), artDir, t("runtime.artDir.hint"))
      )
    ));
    count();
    return [on("row", () => {
      clearTimeout(timer);
      timer = setTimeout(count, 1200);
    }), () => clearTimeout(timer)];
  }
  function mount7(root, route2, ctx2) {
    if (route2.path[1] === "appearance") history.replaceState(null, "", "#/settings/runtime");
    const tab = route2.path[1] === "appearance" ? "runtime" : TABS.includes(route2.path[1]) ? route2.path[1] : "providers";
    const body = h("div", { class: "stack gap-16", role: "tabpanel" });
    add(root, tabs({
      label: t("nav.settings"),
      value: tab,
      items: TABS.map((id) => ({ id, label: t(`settings.tab.${id}`) })),
      onChange: (next) => {
        location.hash = `#/settings/${next}`;
      }
    }), body);
    const builders = { providers: providersTab, presets: presetsTab, clients: clientsTab, bank: bankTab2, notify: notifyTab, autooff: autoOffTab, runtime: runtimeTab };
    const offs = builders[tab](body, ctx2) || [];
    return () => {
      for (const off of offs) off();
    };
  }

  // ui/app.js
  var VIEWS = { detect: detect_exports, caps: caps_exports, board: board_exports, history: history_exports, schedules: schedules_exports, settings: settings_exports };
  var NAV = ["detect", "caps", "board", "history", "schedules", "settings"];
  var params = new URLSearchParams(location.search);
  state.params = {
    theme: params.get("theme") === "dark" ? "dark" : params.get("theme") === "light" ? "light" : "",
    lang: params.get("lang") === "en" ? "en" : params.get("lang") === "zh" ? "zh" : "",
    embedded: params.get("embedded") === "1",
    provider: params.get("provider") || ""
  };
  var cachedTheme = local.get("theme");
  if (cachedTheme === "light" || cachedTheme === "dark") state.settings.theme = cachedTheme;
  var cachedLang = local.get("lang");
  if (cachedLang === "zh" || cachedLang === "en") state.settings.lang = cachedLang;
  applyLang();
  applyTheme();
  var app = document.getElementById("app");
  if (state.params.embedded) app.dataset.embedded = "";
  var unmount = null;
  var viewEl = null;
  var titleEl = null;
  var navEls = {};
  var connEl = null;
  var themeBtn = null;
  var bankParts = null;
  var activeCount = null;
  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [pathPart, queryPart = ""] = raw.split("?");
    const path = pathPart.split("/").filter(Boolean).map((part) => {
      try {
        return decodeURIComponent(part);
      } catch {
        return part;
      }
    });
    if (!path.length || !VIEWS[path[0]]) return { path: ["detect"], query: new URLSearchParams(queryPart) };
    return { path, query: new URLSearchParams(queryPart) };
  }
  var ctx = {
    relang() {
      applyLang();
      renderShell();
      route();
    }
  };
  function renderShell() {
    document.title = t("app.title");
    navEls = {};
    const nav = h("nav", { class: "rail-nav", "aria-label": t("nav.label") }, NAV.map((id) => {
      const count = id === "detect" ? activeCount = h("span", { class: "count", hidden: true }) : null;
      const link = h("a", { class: "nav-item", href: `#/${id}`, title: t(`nav.${id}`) }, icon(id, 16), h("span", { text: t(`nav.${id}`) }), count);
      navEls[id] = link;
      return link;
    }));
    const bankStrip = h("canvas", { class: "lf" });
    bankParts?.field.destroy();
    bankParts = {
      date: h("span", { class: "mono small" }),
      info: h("span", { class: "small faint ellipsis" }),
      field: mountBankField(bankStrip, {
        getBank: () => state.bank,
        getTheme: () => document.documentElement.dataset.theme,
        getStyle: () => state.settings.bankField,
        // 索引样式：指到哪根线，下面那行就报出它是哪个模型；移开后恢复原来的文字。
        onHover: (text) => {
          bankHover = text;
          paintBank();
        }
      })
    };
    const bankEl = h(
      "div",
      { class: "bank-status" },
      h("div", { class: "line" }, h("span", { class: "label", text: t("bank.title") }), bankParts.date),
      h("div", { class: "field-box bank-field" }, bankStrip),
      h(
        "div",
        { class: "line" },
        bankParts.info,
        button(t("bank.check"), { sm: true, variant: "ghost", onClick: async () => {
          const result = await checkBank(true);
          if (result.bank?.error || result.error) toast(String(result.bank?.error || result.error), "error");
          else toast((result.changed ? t("bank.updated") : t("bank.upToDate")) + (result.sdk?.restartNeeded ? ` \xB7 ${t("bank.restart")}` : ""), "ok");
        } })
      )
    );
    const rail = h(
      "aside",
      { class: "rail" },
      h("div", { class: "rail-mark" }, brandMark(22), h("div", {}, h("b", { text: "Fingerprint Lab" }), h("span", { text: t("app.subtitle") }))),
      nav,
      h("div", { class: "rail-foot" }, bankEl, h("div", { class: "rail-ver", text: state.version ? `v${state.version}` : "" }))
    );
    titleEl = h("h1", { class: "topbar-title" });
    connEl = h("span", { class: "conn", dataset: { s: state.conn }, role: "status" }, h("i", {}), h("span", {}));
    themeBtn = menuButton({
      icon: THEME_ICONS[themeMode()],
      sm: false,
      title: t("top.theme"),
      items: () => ["light", "dark", "auto"].map((mode) => ({
        label: t(`theme.${mode}`),
        icon: THEME_ICONS[mode],
        checked: themeMode() === mode,
        onSelect: () => saveSettings({ theme: mode })
      }))
    });
    const langBtn = h(
      "button",
      { type: "button", class: "btn btn-ghost", style: "min-width:38px;padding:0 8px", title: t("top.lang"), "aria-label": t("top.lang") },
      h("span", { class: "small", text: resolveLang() === "zh" ? "EN" : "\u4E2D\u6587" })
    );
    langBtn.addEventListener("click", () => {
      const next = resolveLang() === "zh" ? "en" : "zh";
      const saving = saveSettings({ lang: next });
      ctx.relang();
      saving.catch(toastError);
    });
    viewEl = h("main", { class: "view", id: "view", tabIndex: -1 });
    mount(app, rail, h(
      "div",
      { class: "main" },
      h("header", { class: "topbar" }, titleEl, h("div", { class: "topbar-actions" }, connEl, langBtn, themeBtn)),
      viewEl
    ));
    paintConn();
    paintTheme();
    paintBank();
    paintActive();
  }
  function paintConn() {
    if (!connEl) return;
    connEl.dataset.s = state.conn;
    connEl.lastChild.textContent = t(`conn.${state.conn}`);
    connEl.title = t(`conn.${state.conn}`);
  }
  var THEME_ICONS = { auto: "monitor", light: "sun", dark: "moon" };
  var themeMode = () => ["light", "dark"].includes(state.settings.theme) ? state.settings.theme : "auto";
  function paintTheme() {
    if (!themeBtn) return;
    const mode = themeMode();
    const label = t("top.theme.current", { mode: t(`theme.${mode}`) });
    themeBtn.setIcon(THEME_ICONS[mode]);
    themeBtn.title = label;
    themeBtn.setAttribute("aria-label", label);
  }
  var bankHover = null;
  function paintBank() {
    if (!bankParts) return;
    const bank = state.bank;
    bankParts.field.setBank(bank);
    bankParts.field.setBusy(state.bankBusy, { changed: state.bankChanged });
    if (!bank) {
      mount(bankParts.date, h("span", { class: "skel", style: "width:64px" }));
      mount(bankParts.info, h("span", { class: "skel", style: "width:56px" }));
      bankParts.date.title = "";
      bankParts.info.title = "";
      return;
    }
    const loaded = Boolean(bank.builtAt && (bank.loaded || bank.cached || bank.models?.length));
    const from = (bank.channels || []).find((item) => item.id === bank.channel) || bank.channel;
    bankParts.date.textContent = loaded ? fmtDate(bank.builtAt) : t("bank.notLoaded");
    bankParts.date.title = loaded ? [from ? t("bank.rail.channel", { name: channelName(from) }) : "", t("bank.rail.built", { date: fmtFull(bank.builtAt) })].filter(Boolean).join(" \xB7 ") : "";
    bankParts.info.textContent = bankHover || (bank.error ? t("bank.error") : loaded ? t("bank.modelsN", { n: bank.models?.length ?? 0 }) : t("bank.waiting"));
    bankParts.info.classList.toggle("mono", Boolean(bankHover));
    bankParts.info.title = bank.error || (bank.checkedAt ? t("bank.checkedRel", { when: relTime(bank.checkedAt) }) : "");
  }
  function paintActive() {
    if (!activeCount) return;
    let n = 0;
    for (const run of state.runs.values()) if (isActive(run)) n += 1;
    activeCount.hidden = n === 0;
    activeCount.textContent = String(n);
    activeCount.title = t("nav.activeRuns", { n });
  }
  function route() {
    if (!viewEl) return;
    const current2 = parseRoute();
    const id = current2.path[0];
    if (unmount) {
      try {
        unmount();
      } catch (error) {
        console.error("[fplab] unmount", error);
      }
      unmount = null;
    }
    for (const [name, link] of Object.entries(navEls)) {
      if (name === id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    titleEl.textContent = t(`nav.${id}`);
    const inner = h("div", { class: "view-inner" });
    mount(viewEl, inner);
    viewEl.scrollTop = 0;
    try {
      unmount = VIEWS[id].mount(inner, current2, ctx) || null;
    } catch (error) {
      console.error("[fplab] view", error);
      mount(inner, errorState(t("err.view"), error, route));
    }
    sweepLineFields();
    sweepEmptyArt();
  }
  async function boot() {
    renderShell();
    titleEl.textContent = t("app.title");
    mount(viewEl, h("div", { class: "view-inner" }, skeleton(8)));
    try {
      applyBootstrap(await api.bootstrap());
    } catch (error) {
      mount(viewEl, h("div", { class: "view-inner" }, errorState(t("err.bootstrap"), error, boot)));
      return;
    }
    local.set("theme", state.settings.theme || "auto");
    local.set("lang", state.settings.lang || "auto");
    applyLang();
    applyTheme();
    renderShell();
    route();
    startEvents();
  }
  var stopEvents = null;
  function startEvents() {
    stopEvents?.();
    stopEvents = connectEvents((name, data2) => {
      if (name === "run") {
        if (data2?.id) setRun(data2);
      } else if (name === "row") {
        emit("row", data2);
      } else if (name === "caps") {
        emit("caps", data2);
      } else if (name === "capsBank") {
        emit("capsBank", data2);
      } else if (name === "providers") {
        if (!applyProviders(data2)) reloadBootstrap().catch(() => {
        });
      } else if (name === "bank") {
        setBank(data2);
      } else if (name === "popup") {
        showPopup(data2);
      } else if (name === "notifySettings") {
        if (data2?.settings) state.notify = data2.settings;
        emit("notify");
      } else if (name === "autoOff") {
        if (data2?.autoOff) state.autoOff = data2.autoOff;
        emit("autoOff");
      } else if (name === "notifyStatus") {
        const list = Array.isArray(data2?.channels) ? data2.channels : [];
        if (state.notify) {
          state.notify = { ...state.notify, channels: state.notify.channels.map((channel) => {
            const fresh = list.find((item) => item.id === channel.id);
            if (!fresh) return channel;
            const next = { ...channel, lastOkAt: fresh.lastOkAt };
            if (fresh.lastError) next.lastError = fresh.lastError;
            else delete next.lastError;
            return next;
          }) };
          emit("notify");
        }
      } else if (name === "schedule") {
        if (!setList("schedules", data2)) {
          if (data2?.schedule?.id || data2?.id) applyItem("schedules", data2, "schedule");
          else api.listSchedules().then((list) => setList("schedules", list)).catch(() => {
          });
        }
      }
    }, (status, info) => {
      if (status === "open") {
        state.conn = "open";
        if (info && !info.first) resync();
        else reloadBootstrap().catch(() => {
        });
      } else if (status === "retry") state.conn = "retry";
      paintConn();
    });
  }
  async function resync() {
    const pending = [...state.runs.values()].filter(isActive).map((run) => run.id);
    try {
      await reloadBootstrap();
    } catch {
    }
    for (const id of pending) {
      try {
        const run = await api.getRun(id);
        if (run?.id) setRun(run);
      } catch {
      }
    }
    for (const run of state.runs.values()) if (isActive(run)) emit("run", run);
    emit("row", null);
  }
  setInterval(() => {
    if (document.hidden) return;
    const now = Date.now();
    for (const run of state.runs.values()) {
      if (!isActive(run) || now - (runSeenAt.get(run.id) || 0) < 6e3) continue;
      runSeenAt.set(run.id, now);
      api.getRun(run.id).then((fresh) => {
        if (fresh?.id) setRun(fresh);
      }).catch((error) => {
        if (error?.status === 404) state.runs.delete(run.id);
      });
    }
  }, 3e3);
  on("theme", paintTheme);
  on("settings", paintTheme);
  on("settings", () => bankParts?.field.refresh());
  on("bank", paintBank);
  on("bankBusy", paintBank);
  on("run", paintActive);
  window.addEventListener("hashchange", route);
  boot();
})();
