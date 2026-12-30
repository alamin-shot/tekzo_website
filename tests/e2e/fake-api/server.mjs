// A small stand-in for the Laravel API, started by Playwright (port 4100).
// Tests read what it received at GET /__calls, and change how it behaves with
// POST /__mode: { orders: "ok" | "broken", down: true | false, banner: a picture for New Arrivals,
// gone: where a switched-off /product/test-charger sends the visitor, points: what the order earned,
// elite: true makes the customer a Bronze member with 9,000 points }.
import http from "node:http";
import { featuredAnswer } from "./featured.mjs";
import { flashSaleAnswer } from "./flashSale.mjs";
import { newArrivalsAnswer } from "./newArrivals.mjs";
import { usedDevicesAnswer } from "./usedDevices.mjs";
import { PASSWORD, order, publicData, user } from "./fixtures.mjs";

const PORT = Number(process.env.FAKE_API_PORT || 4100);
const NORMAL = { orders: "ok", down: false, banner: null, gone: null, points: null, elite: false };
/** One product, outlet, post, ...: unknown ones answer 404, as the real API does. */
const DETAIL = /^\/(product|category|brand|offer|outlets|blogs|blog-tags|careers|pre-owneds)\/./;
const [bronze, silver] = [{ id: 1, status_name: "Bronze", point: 8000 }, { id: 2, status_name: "Silver", point: 15000 }];
const eliteAnswers = {
  "/elite": [bronze, silver],
  "/customer/profile": { ...user, total_points: 9000, elite: bronze, elite_history: [{ elite: { ...bronze, benefits: [] } }] },
  "/customer/dashboard": { elite_progress: { points: 9000, current: bronze, next: silver, points_to_next: 6000, progress_percent: 14 } },
};
let calls = [];
let mode = { ...NORMAL };

const readBody = async (request) => {
  let text = "";
  for await (const chunk of request) text += chunk;
  try { return JSON.parse(text); } catch { return text; }
};

function answer(method, path, body, signedIn, query) {
  const flashSale = method === "GET" && flashSaleAnswer(path, query);
  if (flashSale) return [200, flashSale];
  const arrivals = method === "GET" && newArrivalsAnswer(path, query);
  if (arrivals) return [200, arrivals];
  const featured = method === "GET" && featuredAnswer(path);
  if (featured) return [200, featured];
  const used = method === "GET" && usedDevicesAnswer(path);
  if (used) return [200, used];
  if (mode.gone && path === "/product/test-charger") return [404, { message: "Product not found", data: { redirect_to: mode.gone } }];
  if (path === "/product/old-phone") return [404, { message: "Product not found", data: { redirect_to: "/used-device/test-phone-15" } }];
  if (path === "/sliders" && mode.banner) return [200, { data: { newFeatureBanner: { image: mode.banner } } }];
  if (path === "/auth/login") {
    return body?.password === PASSWORD ? [200, { data: { access_token: "test-token" } }] : [401, { message: "Wrong phone number or password." }];
  }
  if (mode.elite && signedIn && path in eliteAnswers) return [200, { data: eliteAnswers[path] }];
  if (path === "/customer/profile") return signedIn ? [200, { data: user }] : [401, { message: "Unauthenticated." }];
  if (path === "/customer/gust-buy-now" || path === "/customer/checkouts") {
    // What a proxy in front of the API sends when the API crashes or restarts.
    return mode.orders === "broken" ? [502, "<html>502 Bad Gateway</html>"] : [200, { data: order }];
  }
  if (path === "/customer/recent-order" && mode.points) return [200, { data: { ...publicData[path], ...mode.points } }];
  if (method === "GET" && path in publicData) return [200, { data: publicData[path] }];
  if (DETAIL.test(path) && !path.endsWith("/reviews")) return [404, { message: "Not found" }];
  return [200, { data: [] }];
}

http.createServer(async (request, response) => {
  const url = new URL(request.url, "http://localhost");
  const send = (status, body) => {
    const isText = typeof body === "string";
    response.writeHead(status, {
      "content-type": isText ? "text/html" : "application/json",
      "access-control-allow-origin": "*",
      "access-control-allow-headers": "*",
      "access-control-allow-methods": "*",
    });
    response.end(isText ? body : JSON.stringify(body));
  };

  const body = await readBody(request);
  if (request.method === "OPTIONS") return send(204, "");
  if (url.pathname === "/__calls") return send(200, calls);
  if (url.pathname === "/__mode") {
    calls = [];
    mode = { ...NORMAL, ...body };
    return send(200, mode);
  }
  if (mode.down) return request.socket.destroy();

  const path = url.pathname.replace(/^.*\/api\/v1/, "");
  calls.push({ method: request.method, path, body });
  const [status, data] = answer(request.method, path, body, Boolean(request.headers.authorization), url.searchParams);
  // Slow enough that a double click lands while the first order is on its way.
  setTimeout(() => send(status, data), request.method === "GET" ? 0 : 400);
}).listen(PORT, () => console.log(`fake API on ${PORT}`));
