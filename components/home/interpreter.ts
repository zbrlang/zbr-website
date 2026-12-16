
export type Message = {
  text: string;
  title?: string;
  description?: string;
  color?: string;
  footer?: string;
  fields: { name: string; value: string; inline: boolean }[];
  buttons: { label: string; style: string }[];
  unknown: string[];
};

const USER = "you";

function closing(src: string, open: number) {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    if (src[i] === "{") depth++;
    else if (src[i] === "}" && --depth === 0) return i;
  }
  return -1;
}

function splitArgs(src: string) {
  const out: string[] = [];
  let depth = 0, cur = "";
  for (const c of src) {
    if (c === "{") depth++;
    if (c === "}") depth--;
    if (c === ";" && depth === 0) {
      out.push(cur);
      cur = "";
    } else cur += c;
  }
  out.push(cur);
  return out.map((a) => a.trim());
}

export function run(code: string, input: string): Message {
  const msg: Message = { text: "", fields: [], buttons: [], unknown: [] };
  const vars: Record<string, string> = {};

  const call = (name: string, a: string[]): string | null => {
    switch (name) {
      case "Zusername": return USER;
      case "ZserverName": return "Frost Cabin";
      case "Zping": return "24";
      case "Zoption": return input;
      case "Zmessage": return input;
      case "Zuppercase": return (a[0] ?? "").toUpperCase();
      case "Zsum": return String(a.reduce((n, v) => n + (Number(v) || 0), 0));
      case "Zrandom": {
        const min = Number(a[0]) || 0, max = Number(a[1]) || 0;
        return String(Math.floor(Math.random() * (max - min + 1)) + min);
      }
      case "ZrandomText": return a[Math.floor(Math.random() * a.length)] ?? "";
      case "Zvar":
        if (a.length > 1) { vars[a[0]] = a[1]; return ""; }
        return vars[a[0]] ?? "";
      case "Ztitle": msg.title = a[0]; return "";
      case "Zdescription": msg.description = a[0]; return "";
      case "Zcolor": msg.color = a[0]; return "";
      case "Zfooter": msg.footer = a[0]; return "";
      case "ZaddField":
        msg.fields.push({ name: a[0] ?? "", value: a[1] ?? "", inline: a[2] === "true" });
        return "";
      case "ZaddButton":
        msg.buttons.push({ label: a[2] ?? "", style: a[3] || "secondary" });
        return "";
      case "Zreply":
      case "Zephemeral": return "";
      default: return null;
    }
  };

  const evaluate = (src: string, depth = 0): string => {
    let out = "", i = 0;
    while (i < src.length) {
      const m = /^Z[A-Za-z0-9]+/.exec(src.slice(i));
      if (!m || depth > 20) { out += src[i++]; continue; }
      let name = m[0], end = i + name.length, args: string[] = [];
      if (src[end] === "{") {
        const close = closing(src, end);
        if (close === -1) { out += src.slice(i); break; }
        args = splitArgs(src.slice(end + 1, close)).map((x) => evaluate(x, depth + 1));
        end = close + 1;
      }
      const result = call(name, args);
      if (result === null) {
        if (!msg.unknown.includes(name)) msg.unknown.push(name);
        out += src.slice(i, end);
      } else out += result;
      i = end;
    }
    return out;
  };

  const lines: string[] = [];
  let pending = "", depth = 0;
  for (const raw of code.split("\n")) {
    if (depth === 0 && /^\s*(#|\/\/|$)/.test(raw)) continue;
    pending += (pending ? "\n" : "") + raw.trim();
    for (const c of raw) depth += c === "{" ? 1 : c === "}" ? -1 : 0;
    if (depth <= 0) {
      const out = evaluate(pending);
      if (out.trim()) lines.push(out);
      pending = "";
      depth = 0;
    }
  }
  if (pending) lines.push(pending);
  msg.text = lines.join("\n");
  return msg;
}
