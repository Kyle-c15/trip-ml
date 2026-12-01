const places = [
  { id: "r01", city: "penang", category: "restaurant", name: "RASA SAYANG NYONYA CUISINE", area: "Pulau Tikus", type: "娘惹菜", rating: 4.9, reviews: 4200 },
  { id: "r02", city: "penang", category: "restaurant", name: "Ivy's Nyonya Cuisine", area: "乔治市", type: "娘惹菜", rating: 4.7, reviews: 4200 },
  { id: "r03", city: "penang", category: "restaurant", name: "Lhong Tou Dim Sum", area: "Pulau Tikus", type: "点心", rating: 4.8, reviews: 4900 },
  { id: "r04", city: "penang", category: "restaurant", name: "Firewood Penang", area: "乔治市", type: "正餐", rating: 4.9, reviews: 4500 },
  { id: "r05", city: "penang", category: "restaurant", name: "Spice & Spicy Nasi Lemak", area: "乔治市", type: "椰浆饭", rating: 4.9, reviews: 3600 },
  { id: "r06", city: "penang", category: "restaurant", name: "888 Hokkien Mee", area: "Presgrave Street", type: "福建虾面", rating: 4.2, reviews: 3400 },
  { id: "r07", city: "penang", category: "restaurant", name: "Siam Road Charcoal Char Kuey Teow", area: "乔治市", type: "炒粿条", rating: 4.1, reviews: 2400 },
  { id: "r08", city: "penang", category: "restaurant", name: "Laksalicious", area: "Hutton Lane", type: "叻沙", rating: 4.5, reviews: 1500 },
  { id: "r09", city: "penang", category: "restaurant", name: "Auntie Gaik Lean's Old School Eatery", area: "乔治市", type: "娘惹菜", rating: 4.2, reviews: 2300 },
  { id: "r10", city: "penang", category: "restaurant", name: "Ali Nasi Lemak Daun Pisang", area: "Sri Weld Food Court", type: "椰浆饭", rating: 4.2, reviews: 1700 },
  { id: "r11", city: "kl", category: "restaurant", name: "De.Wan 1958 by Chef Wan at The LINC", area: "The LINC", type: "马来西亚菜", rating: 4.8, reviews: 10600 },
  { id: "r12", city: "kl", category: "restaurant", name: "White & Black Kampong", area: "Chow Kit", type: "马来西亚菜", rating: 4.8, reviews: 6100 },
  { id: "r13", city: "kl", category: "restaurant", name: "Serai", area: "Suria KLCC", type: "马来西亚菜", rating: 4.8, reviews: 5100, mapQuery: "Serai Suria KLCC Kuala Lumpur" },
  { id: "r14", city: "kl", category: "restaurant", name: "My Humble Bowl @ Bukit Tunku", area: "Bukit Tunku", type: "米饭料理", rating: 4.9, reviews: 6100 },
  { id: "r15", city: "kl", category: "restaurant", name: "Indian Empire", area: "Bukit Bintang", type: "印度菜", rating: 4.9, reviews: 6800 },
  { id: "r16", city: "kl", category: "restaurant", name: "Ombak Kitchen Bangsar", area: "Bangsar", type: "海鲜", rating: 4.8, reviews: 4000 },
  { id: "r17", city: "kl", category: "restaurant", name: "The Roomah Restaurant", area: "Bukit Tunku", type: "马来西亚菜", rating: 4.8, reviews: 2000 },
  { id: "r18", city: "kl", category: "restaurant", name: "Nalé · The Nasi Lemak Company", area: "Mid Valley", type: "椰浆饭", rating: 4.8, reviews: 6800, mapQuery: "Nale The Nasi Lemak Company Mid Valley Kuala Lumpur" },
  { id: "r19", city: "kl", category: "restaurant", name: "Canton Boy", area: "MyTOWN", type: "点心", rating: 4.8, reviews: 4700, mapQuery: "Canton Boy MyTOWN Kuala Lumpur" },
  { id: "r20", city: "kl", category: "restaurant", name: "ZENZERO Restaurant & Wine Bar", area: "KLCC 一带", type: "意大利菜", rating: 4.8, reviews: 3300 },

  { id: "c01", city: "penang", category: "cafe", name: "N.419 Senses Coffee", area: "乔治市", type: "咖啡", rating: 4.9, reviews: 935 },
  { id: "c02", city: "penang", category: "cafe", name: "PINWHEEL RESTO CAFE", area: "Chulia Street", type: "餐饮咖啡", rating: 4.8, reviews: 6700 },
  { id: "c03", city: "penang", category: "cafe", name: "Reggae Cafe Penang", area: "Beach Street", type: "咖啡", rating: 4.8, reviews: 5700 },
  { id: "c04", city: "penang", category: "cafe", name: "The Alley, 5 Stewart Lane", area: "乔治市老城", type: "咖啡", rating: 4.8, reviews: 2300 },
  { id: "c05", city: "penang", category: "cafe", name: "Utoo Boho Cafe & Patisserie", area: "乔治市", type: "甜点", rating: 4.8, reviews: 2300 },
  { id: "c06", city: "penang", category: "cafe", name: "Wheeler's", area: "Love Lane", type: "咖啡", rating: 4.6, reviews: 4300 },
  { id: "c07", city: "penang", category: "cafe", name: "Ome by Spacebar Coffee", area: "乔治市", type: "精品咖啡", rating: 4.6, reviews: 1300 },
  { id: "c08", city: "penang", category: "cafe", name: "The Mugshot Cafe", area: "Chulia Street", type: "咖啡", rating: 4.5, reviews: 2600 },
  { id: "c09", city: "penang", category: "cafe", name: "Constant Gardener Coffee", area: "乔治市老城", type: "精品咖啡", rating: 4.5, reviews: 1100 },
  { id: "c10", city: "penang", category: "cafe", name: "Norm Micro Roastery", area: "乔治市", type: "咖啡烘焙", rating: 4.4, reviews: 2600 },
  { id: "c11", city: "kl", category: "cafe", name: "Yellow Brick Road @ Chinatown", area: "茨厂街", type: "咖啡", rating: 4.9, reviews: 2000 },
  { id: "c12", city: "kl", category: "cafe", name: "Listen HiFi Cafe", area: "Chow Kit", type: "咖啡", rating: 4.9, reviews: 1600 },
  { id: "c13", city: "kl", category: "cafe", name: "Seeds Origin", area: "KLCC", type: "咖啡", rating: 4.8, reviews: 3200 },
  { id: "c14", city: "kl", category: "cafe", name: "Bakehouse by KLCG, BSAS", area: "独立广场一带", type: "烘焙咖啡", rating: 4.8, reviews: 1200 },
  { id: "c15", city: "kl", category: "cafe", name: "DÔME", area: "LaLaport", type: "咖啡", rating: 4.7, reviews: 1900, mapQuery: "DOME LaLaport Kuala Lumpur" },
  { id: "c16", city: "kl", category: "cafe", name: "SOLACE Bukit Bintang", area: "Bukit Bintang", type: "咖啡", rating: 4.7, reviews: 727 },
  { id: "c17", city: "kl", category: "cafe", name: "After One KL", area: "KLCC", type: "咖啡", rating: 4.6, reviews: 3000 },
  { id: "c18", city: "kl", category: "cafe", name: "Moody Coffee · Pudu", area: "Pudu", type: "咖啡", rating: 4.8, reviews: 337 },
  { id: "c19", city: "kl", category: "cafe", name: "Ra-Ft Café / Bistro Binjai 8", area: "KLCC", type: "咖啡简餐", rating: 4.6, reviews: 2400 },
  { id: "c20", city: "kl", category: "cafe", name: "Cafe ETC", area: "老城一带", type: "咖啡", rating: 4.6, reviews: 1700 },

  { id: "m01", city: "penang", category: "mall", name: "Queensbay Mall", area: "Bayan Lepas", type: "大型商场", rating: 4.4, reviews: 25800 },
  { id: "m02", city: "penang", category: "mall", name: "Gurney Plaza", area: "Gurney", type: "购物中心", rating: 4.4, reviews: 21400 },
  { id: "m03", city: "penang", category: "mall", name: "Gurney Paragon Mall", area: "Gurney", type: "购物中心", rating: 4.3, reviews: 12000 },
  { id: "m04", city: "penang", category: "mall", name: "1st Avenue Mall", area: "乔治市", type: "购物中心", rating: 4.1, reviews: 10000 },
  { id: "m05", city: "penang", category: "mall", name: "Straits Quay Retail Marina", area: "Tanjung Tokong", type: "海滨购物", rating: 4.2, reviews: 4300 },
  { id: "m06", city: "kl", category: "mall", name: "Suria KLCC", area: "KLCC", type: "购物中心", rating: 4.6, reviews: 76000 },
  { id: "m07", city: "kl", category: "mall", name: "Pavilion Kuala Lumpur", area: "Bukit Bintang", type: "购物中心", rating: 4.6, reviews: 64100 },
  { id: "m08", city: "kl", category: "mall", name: "The Exchange TRX", area: "TRX", type: "购物中心", rating: 4.5, reviews: 8000 },
  { id: "m09", city: "kl", category: "mall", name: "Mid Valley Megamall", area: "Mid Valley", type: "大型商场", rating: 4.4, reviews: 42400 },
  { id: "m10", city: "kl", category: "mall", name: "Sunway Putra Mall", area: "Chow Kit", type: "购物中心", rating: 4.4, reviews: 22400 },
  { id: "m11", city: "kl", category: "mall", name: "The Gardens Mall", area: "Mid Valley", type: "购物中心", rating: 4.4, reviews: 18500 },
  { id: "m12", city: "kl", category: "mall", name: "Berjaya Times Square", area: "Bukit Bintang", type: "大型商场", rating: 4.3, reviews: 34300 },
  { id: "m13", city: "kl", category: "mall", name: "NU Sentral", area: "KL Sentral", type: "交通枢纽商场", rating: 4.4, reviews: 5900 },
  { id: "m14", city: "kl", category: "mall", name: "Plaza Low Yat", area: "Bukit Bintang", type: "电子产品", rating: 4.2, reviews: 29900 },
  { id: "m15", city: "kl", category: "mall", name: "MyTOWN Shopping Centre", area: "Pudu", type: "购物中心", rating: 4.3, reviews: 28800 },
  { id: "m16", city: "kl", category: "mall", name: "Avenue K Shopping Mall", area: "KLCC", type: "购物中心", rating: 4.3, reviews: 8200 },
  { id: "m17", city: "kl", category: "mall", name: "Fahrenheit88", area: "Bukit Bintang", type: "购物中心", rating: 4.2, reviews: 14000 },
  { id: "m18", city: "kl", category: "mall", name: "LaLaport Bukit Bintang City Centre", area: "Bukit Bintang", type: "购物中心", rating: 4.3, reviews: 7900 },
  { id: "m19", city: "kl", category: "mall", name: "The LINC KL", area: "KLCC 一带", type: "生活商场", rating: 4.4, reviews: 3200 },
  { id: "m20", city: "kl", category: "mall", name: "The Starhill", area: "Bukit Bintang", type: "购物中心", rating: 4.3, reviews: 3200 }
];

const days = [
  {
    city: "槟城 · 乔治市",
    short: "老城与街巷",
    title: "先走进乔治市，再用一顿娘惹菜收尾",
    summary: "抵达后住在乔治市老城区。第一天以步行为主，按到达时间删减景点，避免把交通延误带进整天行程。",
    tip: "抵达较晚：直接从下午咖啡与晚餐开始。",
    stops: [
      { time: "午餐", title: "Ali Nasi Lemak Daun Pisang", note: "先吃一份椰浆饭，再开始老城步行。", query: "Ali Nasi Lemak Daun Pisang Penang" },
      { time: "下午", title: "小印度 → 娘惹博物馆 → 亚美尼亚街", note: "按开放时间选择入馆，壁画与街巷放在同一段步行。", query: "Armenian Street George Town Penang" },
      { time: "咖啡", title: "Norm Micro Roastery", note: "把午后的休息留在乔治市。", query: "Norm Micro Roastery Penang" },
      { time: "傍晚", title: "姓氏桥", note: "沿海边散步，随后返回老城用餐。", query: "Chew Jetty George Town Penang" },
      { time: "晚餐", title: "Ivy's Nyonya Cuisine", note: "娘惹菜适合第一晚，热门时段建议预约。", query: "Ivy's Nyonya Cuisine Penang" }
    ]
  },
  {
    city: "槟城 · 山与海岸",
    short: "升旗山与美食",
    title: "上午上山，下午回到城里慢慢吃",
    summary: "升旗山与极乐寺放在同一方向。回城后吃叻沙，购物只选 Gurney 一带的一家商场。",
    tip: "天气不佳：山景时间可替换为乔治市室内景点。",
    stops: [
      { time: "早上", title: "升旗山", note: "早出发；按当日天气和缆车排队情况调整。", query: "Penang Hill Lower Station" },
      { time: "上午", title: "极乐寺", note: "与升旗山顺路安排，留意寺院开放区域。", query: "Kek Lok Si Temple Penang" },
      { time: "午餐", title: "Laksalicious", note: "回城后吃一碗叻沙。", query: "Laksalicious Penang" },
      { time: "下午", title: "Gurney Plaza 或 Gurney Paragon", note: "两家相近，按品牌和餐饮偏好选一家。", query: "Gurney Plaza Penang" },
      { time: "晚餐", title: "RASA SAYANG NYONYA CUISINE", note: "预留一顿正式的槟城晚餐。", query: "RASA SAYANG NYONYA CUISINE Penang" }
    ]
  },
  {
    city: "吉隆坡 · 老城与 KLCC",
    short: "跨城与双子塔",
    title: "从茨厂街走到双子塔的夜景",
    summary: "上午搭机转场。抵达吉隆坡后先办入住，下午只串老城与 KLCC，不为购物绕远路。",
    tip: "若航班延误：跳过老城，直接去 KLCC。",
    stops: [
      { time: "上午", title: "槟城 → 吉隆坡", note: "选上午航班；先确认抵达机场是 KLIA 还是梳邦。", query: "Penang International Airport" },
      { time: "下午", title: "茨厂街与中央艺术坊", note: "老城步行，按到达时间缩短停留。", query: "Central Market Kuala Lumpur" },
      { time: "咖啡", title: "Yellow Brick Road @ Chinatown", note: "在老城补充体力后再去 KLCC。", query: "Yellow Brick Road Chinatown Kuala Lumpur" },
      { time: "傍晚", title: "双子塔、KLCC 公园、Suria KLCC", note: "把夜景与商场放在一处。", query: "Suria KLCC Kuala Lumpur" },
      { time: "晚餐", title: "Serai 或 De.Wan 1958", note: "以酒店位置和预订情况决定。", query: "Serai Suria KLCC Kuala Lumpur" }
    ]
  },
  {
    city: "吉隆坡 · 黑风洞与商圈",
    short: "黑风洞与购物",
    title: "早看黑风洞，留出完整的返程余量",
    summary: "黑风洞放在早上。回城后围绕 Bukit Bintang 或 TRX 选择一个商圈，按航班时间结束。",
    tip: "早班返程：跳过黑风洞，直接在酒店周边活动。",
    stops: [
      { time: "早上", title: "黑风洞", note: "穿适合走台阶的鞋，注意进入宗教场所的着装。", query: "Batu Caves Kuala Lumpur" },
      { time: "午餐", title: "Bukit Bintang 一带", note: "按酒店与购物路线选择餐厅，不必横穿城区。", query: "Bukit Bintang Kuala Lumpur" },
      { time: "下午", title: "Pavilion + Fahrenheit88，或 The Exchange TRX", note: "两条购物线二选一，控制返程前的移动。", query: "Pavilion Kuala Lumpur" },
      { time: "咖啡", title: "SOLACE Bukit Bintang", note: "有空档时停留，之后回酒店取行李。", query: "SOLACE Bukit Bintang Kuala Lumpur" },
      { time: "返程", title: "酒店 → 机场", note: "根据实际机场、交通方式和航班提前规划出发时间。", query: "Kuala Lumpur International Airport" }
    ]
  }
];

const cityLabels = { penang: "槟城", kl: "吉隆坡" };
const categoryLabels = { restaurant: "餐厅", cafe: "咖啡厅", mall: "商场" };
const storageKey = "penang-kl-trip-saved-v1";
const state = { day: 0, city: "all", category: "all", search: "", sort: "recommended", savedOnly: false };
let saved = new Set();

try {
  saved = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));
} catch {
  saved = new Set();
}

function icon(name) {
  const element = document.createElement("i");
  element.setAttribute("data-lucide", name);
  element.setAttribute("aria-hidden", "true");
  return element;
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

function mapUrl(query) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
}

function renderDays() {
  const tabs = document.querySelector("[data-day-tabs]");
  tabs.replaceChildren();
  days.forEach((day, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-tab";
    button.id = "day-tab-" + index;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(state.day === index));
    button.setAttribute("tabindex", state.day === index ? "0" : "-1");
    button.setAttribute("aria-controls", "day-panel");
    const dayLabel = document.createElement("span");
    dayLabel.textContent = "DAY " + (index + 1) + " · " + (index < 2 ? "槟城" : "吉隆坡");
    const short = document.createElement("strong");
    short.textContent = day.short;
    button.append(dayLabel, short);
    button.addEventListener("click", () => selectDay(index, false));
    button.addEventListener("keydown", (event) => {
      let next = state.day;
      if (event.key === "ArrowRight") next = (state.day + 1) % days.length;
      if (event.key === "ArrowLeft") next = (state.day + days.length - 1) % days.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = days.length - 1;
      if (next !== state.day) {
        event.preventDefault();
        selectDay(next, true);
      }
    });
    tabs.append(button);
  });
  const day = days[state.day];
  const detail = document.querySelector("[data-day-detail]");
  detail.id = "day-panel";
  detail.setAttribute("aria-labelledby", "day-tab-" + state.day);
  const side = document.createElement("div");
  side.className = "day-side";
  const number = document.createElement("p");
  number.className = "day-number";
  number.append(icon(state.day < 2 ? "map-pin" : "building-2"), document.createTextNode(day.city));
  const title = document.createElement("h3");
  title.textContent = day.title;
  const summary = document.createElement("p");
  summary.textContent = day.summary;
  const tip = document.createElement("p");
  tip.className = "day-tip";
  tip.textContent = day.tip;
  side.append(number, title, summary, tip);
  const timeline = document.createElement("ol");
  timeline.className = "timeline";
  day.stops.forEach((stop) => {
    const item = document.createElement("li");
    const time = document.createElement("span");
    time.className = "timeline-time";
    time.textContent = stop.time;
    const stopTitle = document.createElement("h4");
    stopTitle.textContent = stop.title;
    const note = document.createElement("p");
    note.textContent = stop.note;
    item.append(time, stopTitle, note);
    if (stop.query) {
      const link = document.createElement("a");
      link.href = mapUrl(stop.query);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "在 Google 地图查看";
      link.append(icon("arrow-up-right"));
      item.append(link);
    }
    timeline.append(item);
  });
  detail.replaceChildren(side, timeline);
  refreshIcons();
}

function selectDay(index, focus) {
  state.day = index;
  renderDays();
  if (focus) document.getElementById("day-tab-" + index).focus();
}

function updatePressed(group, attribute, selected) {
  document.querySelectorAll(group + " [" + attribute + "]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.getAttribute(attribute) === selected));
  });
}

function updateSavedCount() {
  document.querySelector("[data-saved-count]").textContent = String(saved.size);
  document.querySelector("[data-saved-filter]").setAttribute("aria-pressed", String(state.savedOnly));
}

function persistSaved() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...saved]));
  } catch {
    // Bookmarking remains usable for the current page when storage is unavailable.
  }
}

function makePlaceRow(place) {
  const row = document.createElement("article");
  row.className = "place-row";
  const info = document.createElement("div");
  info.className = "place-info";
  const topline = document.createElement("div");
  topline.className = "place-topline";
  const category = document.createElement("span");
  category.textContent = categoryLabels[place.category];
  const city = document.createElement("span");
  city.textContent = cityLabels[place.city] + " · " + place.area;
  topline.append(category, city);
  const name = document.createElement("h3");
  name.textContent = place.name;
  const meta = document.createElement("div");
  meta.className = "place-meta";
  const rating = document.createElement("span");
  rating.className = "rating";
  rating.append(icon("star"), document.createTextNode(" " + place.rating.toFixed(1)));
  const reviews = document.createElement("span");
  reviews.textContent = "约 " + new Intl.NumberFormat("zh-CN").format(place.reviews) + " 条 Google 评价";
  const type = document.createElement("span");
  type.textContent = place.type;
  meta.append(rating, reviews, type);
  info.append(topline, name, meta);
  const actions = document.createElement("div");
  actions.className = "place-actions";
  const bookmark = document.createElement("button");
  bookmark.type = "button";
  bookmark.className = "icon-button" + (saved.has(place.id) ? " is-saved" : "");
  bookmark.title = saved.has(place.id) ? "取消收藏" : "收藏地点";
  bookmark.setAttribute("aria-label", (saved.has(place.id) ? "取消收藏 " : "收藏 ") + place.name);
  bookmark.setAttribute("aria-pressed", String(saved.has(place.id)));
  bookmark.append(icon("bookmark"));
  bookmark.addEventListener("click", () => {
    if (saved.has(place.id)) saved.delete(place.id);
    else saved.add(place.id);
    persistSaved();
    if (state.savedOnly) {
      renderPlaces();
    } else {
      const isSaved = saved.has(place.id);
      bookmark.classList.toggle("is-saved", isSaved);
      bookmark.title = isSaved ? "取消收藏" : "收藏地点";
      bookmark.setAttribute("aria-label", (isSaved ? "取消收藏 " : "收藏 ") + place.name);
      bookmark.setAttribute("aria-pressed", String(isSaved));
      updateSavedCount();
    }
  });
  const link = document.createElement("a");
  link.className = "icon-button";
  link.href = mapUrl(place.mapQuery || (place.name + " " + place.area + " " + (place.city === "penang" ? "Penang" : "Kuala Lumpur") + " Malaysia"));
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.title = "在 Google 地图查看";
  link.setAttribute("aria-label", "在 Google 地图查看 " + place.name);
  link.append(icon("arrow-up-right"));
  actions.append(bookmark, link);
  row.append(info, actions);
  return row;
}

function renderPlaces() {
  const needle = state.search.trim().toLocaleLowerCase();
  const matches = places.filter((place) => {
    if (state.city !== "all" && state.city !== place.city) return false;
    if (state.category !== "all" && state.category !== place.category) return false;
    if (state.savedOnly && !saved.has(place.id)) return false;
    if (!needle) return true;
    const haystack = [place.name, place.area, place.type, cityLabels[place.city], categoryLabels[place.category]].join(" ").toLocaleLowerCase();
    return haystack.includes(needle);
  });
  if (state.sort === "rating") matches.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  if (state.sort === "reviews") matches.sort((a, b) => b.reviews - a.reviews || b.rating - a.rating);
  const list = document.querySelector("[data-place-list]");
  const fragment = document.createDocumentFragment();
  matches.forEach((place) => fragment.append(makePlaceRow(place)));
  list.replaceChildren(fragment);
  document.querySelector("[data-result-count]").textContent = "显示 " + matches.length + " 个地点";
  document.querySelector("[data-empty]").hidden = matches.length !== 0;
  updateSavedCount();
  refreshIcons();
}

function resetFilters() {
  state.city = "all";
  state.category = "all";
  state.search = "";
  state.sort = "recommended";
  state.savedOnly = false;
  document.querySelector("[data-search]").value = "";
  document.querySelector("[data-sort]").value = "recommended";
  updatePressed("[data-city-filters]", "data-city", "all");
  updatePressed("[data-category-filters]", "data-category", "all");
  renderPlaces();
}

document.querySelectorAll("[data-city-filters] [data-city]").forEach((button) => {
  button.addEventListener("click", () => {
    state.city = button.dataset.city;
    updatePressed("[data-city-filters]", "data-city", state.city);
    renderPlaces();
  });
});
document.querySelectorAll("[data-category-filters] [data-category]").forEach((button) => {
  button.addEventListener("click", () => {
    state.category = button.dataset.category;
    updatePressed("[data-category-filters]", "data-category", state.category);
    renderPlaces();
  });
});
document.querySelector("[data-search]").addEventListener("input", (event) => {
  state.search = event.target.value;
  renderPlaces();
});
document.querySelector("[data-sort]").addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderPlaces();
});
document.querySelector("[data-saved-filter]").addEventListener("click", () => {
  state.savedOnly = !state.savedOnly;
  renderPlaces();
});
document.querySelector("[data-saved-shortcut]").addEventListener("click", () => {
  state.savedOnly = true;
  renderPlaces();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("places").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
});
document.querySelector("[data-reset-filters]").addEventListener("click", resetFilters);

renderDays();
renderPlaces();
