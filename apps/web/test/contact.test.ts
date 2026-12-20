import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PARENT } from "../src/config/site";
import handler from "../../../api/contact.js";

// The contact form's function (api/contact.js). Without RESEND_API_KEY in this project's Vercel (as in production since
// 20 December 2026) it forwards a checked message to The Mantiqi's contact function, which mails it with its own key
// and names The Nahwi by `site: "nahwi"` (decisions 2026-12-20); with a key it mails it itself through Resend.

type Sent = { url: string; init: RequestInit; body: Record<string, unknown> };
type Reply = { code: number; body: unknown; headers: Record<string, string>; status: (c: number) => Reply; json: (j: unknown) => Reply; setHeader: (k: string, v: string) => void };

const reply = () => {
  const r = { code: 0, body: undefined, headers: {} } as Reply;
  r.status = (c) => ((r.code = c), r);
  r.json = (j) => ((r.body = j), r);
  r.setHeader = (k, v) => void (r.headers[k] = v);
  return r;
};
const opened = Date.now() - 10_000;
const message = (extra: Record<string, unknown> = {}) => ({
  name: " Amina ",
  email: "amina@example.org",
  topic: "question",
  page: "/en/terms/fiil/",
  message: "A question about the lesson.",
  locale: "en",
  website: "",
  t: opened,
  ...extra,
});

let sent: Sent[];
/** Makes the next fetch answer with this status and body, or throw when `answer` is an Error. */
const answer = (status: number, body: unknown) =>
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    sent.push({ url, init, body: JSON.parse(String(init.body)) });
    if (body instanceof Error) throw body;
    return new Response(typeof body === "string" ? body : JSON.stringify(body), { status });
  });

const post = async (body: unknown) => {
  const res = reply();
  await handler({ method: "POST", body }, res);
  return res;
};

beforeEach(() => {
  sent = [];
  vi.stubEnv("RESEND_API_KEY", "");
  answer(200, { ok: true });
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("without a mail key: forwarded to The Mantiqi", () => {
  it("posts the checked message to The Mantiqi's contact function, with site nahwi and the page's own t", async () => {
    const res = await post(message());
    expect(res.code).toBe(200);
    expect(res.body).toEqual({ ok: true });
    expect(sent).toHaveLength(1);
    expect(sent[0].url).toBe(`${PARENT.url}/api/contact/`);
    expect(sent[0].init.method).toBe("POST");
    expect((sent[0].init.headers as Record<string, string>)["Content-Type"]).toBe("application/json");
    expect(sent[0].body).toEqual({
      name: "Amina",
      email: "amina@example.org",
      topic: "question",
      page: "/en/terms/fiil/",
      message: "A question about the lesson.",
      locale: "en",
      t: opened,
      site: "nahwi",
    });
    expect(sent[0].body).not.toHaveProperty("website");
  });

  it("also takes the body as a string, as Vercel may give it", async () => {
    await post(JSON.stringify(message({ topic: "other" })));
    expect(sent[0].body).toMatchObject({ topic: "other", site: "nahwi", t: opened });
  });

  it("drops robots and refuses bad messages before anything is forwarded", async () => {
    expect((await post(message({ website: "http://spam.example" }))).body).toEqual({ ok: true });
    expect((await post(message({ t: Date.now() - 1000 }))).body).toEqual({ ok: true });
    expect((await post(message({ email: "not an address" }))).code).toBe(400);
    expect((await post(message({ topic: "spam" }))).code).toBe(400);
    expect((await post(message({ message: "x".repeat(5001) }))).body).toEqual({ ok: false, error: "long" });
    expect(sent).toHaveLength(0);
  });

  it("gives the browser The Mantiqi's status and answer", async () => {
    answer(400, { ok: false, error: "invalid" });
    let res = await post(message());
    expect([res.code, res.body]).toEqual([400, { ok: false, error: "invalid" }]);
    answer(503, { ok: false, error: "unconfigured" });
    res = await post(message());
    expect([res.code, res.body]).toEqual([503, { ok: false, error: "unconfigured" }]);
    answer(502, { ok: false, error: "send" });
    res = await post(message());
    expect([res.code, res.body]).toEqual([502, { ok: false, error: "send" }]);
  });

  it("answers 502 when The Mantiqi cannot be reached or answers no JSON", async () => {
    answer(0, new TypeError("fetch failed"));
    let res = await post(message());
    expect([res.code, res.body]).toEqual([502, { ok: false, error: "send" }]);
    answer(500, "<html>An error occurred</html>");
    res = await post(message());
    expect([res.code, res.body]).toEqual([502, { ok: false, error: "send" }]);
  });
});

describe("with a mail key: mailed from here", () => {
  it("sends through Resend as The Nahwi, not through The Mantiqi", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    const res = await post(message({ topic: "correction" }));
    expect(res.code).toBe(200);
    expect(sent).toHaveLength(1);
    expect(sent[0].url).toBe("https://api.resend.com/emails");
    expect(sent[0].body).toMatchObject({ to: ["info@themantiqi.com"], reply_to: "amina@example.org", subject: "[The Nahwi · correction] Amina" });
  });
});
