// 餐盤勇者：食物王國 — 內容資料表（遊戲與 GDD 共用）
// 分類依衛福部國健署「每日飲食指南」六大類食物
window.GAME_DATA = {
  categories: [
    { id: "grain",   name: "全穀雜糧類",     short: "穀", color: "#d9a441", icon: "🍚" },
    { id: "protein", name: "豆魚蛋肉類",     short: "蛋", color: "#d46a5a", icon: "🥚" },
    { id: "dairy",   name: "乳品類",         short: "乳", color: "#6f9fd8", icon: "🥛" },
    { id: "veg",     name: "蔬菜類",         short: "菜", color: "#4f9a5b", icon: "🥦" },
    { id: "fruit",   name: "水果類",         short: "果", color: "#e0834a", icon: "🍎" },
    { id: "nuts",    name: "油脂與堅果種子類", short: "油", color: "#9a7b5c", icon: "🥜" }
  ],

  // 食物卡：每類 6 張，共 36 張
  foods: [
    { name: "糙米飯",   cat: "grain",   icon: "🍚", fact: "保留胚芽與麩皮，膳食纖維和維生素B群比白米多。" },
    { name: "全麥麵包", cat: "grain",   icon: "🍞", fact: "全穀類提供能量，讓你上課有精神。" },
    { name: "地瓜",     cat: "grain",   icon: "🍠", fact: "地瓜是全穀雜糧類，不是蔬菜喔！" },
    { name: "玉米",     cat: "grain",   icon: "🌽", fact: "玉米粒屬於全穀雜糧類，可以當主食。" },
    { name: "燕麥",     cat: "grain",   icon: "🥣", fact: "燕麥含水溶性纖維，吃了比較有飽足感。" },
    { name: "馬鈴薯",   cat: "grain",   icon: "🥔", fact: "馬鈴薯富含澱粉，是全穀雜糧類。" },

    { name: "雞蛋",     cat: "protein", icon: "🥚", fact: "雞蛋有優質蛋白質，幫助身體長肌肉。" },
    { name: "鮭魚",     cat: "protein", icon: "🐟", fact: "魚類含 Omega-3 脂肪酸，對大腦發育很好。" },
    { name: "雞肉",     cat: "protein", icon: "🍗", fact: "雞肉是優質蛋白質，去皮吃油脂更少。" },
    { name: "毛豆",     cat: "protein", icon: "🫛", fact: "毛豆是黃豆的未成熟豆子，屬於豆魚蛋肉類。" },
    { name: "豆漿",     cat: "protein", icon: "🫘", fact: "豆漿是黃豆做的，屬於豆魚蛋肉類，不是乳品。" },
    { name: "蝦仁",     cat: "protein", icon: "🦐", fact: "蝦子蛋白質高、脂肪低。" },

    { name: "鮮奶",     cat: "dairy",   icon: "🥛", fact: "牛奶富含鈣質，幫助骨骼和牙齒健康。" },
    { name: "起司",     cat: "dairy",   icon: "🧀", fact: "起司是濃縮的乳品，鈣質很多但也較鹹。" },
    { name: "無糖優格", cat: "dairy",   icon: "🍨", fact: "優格有益生菌，選無糖的比較健康。" },
    { name: "優酪乳",   cat: "dairy",   icon: "🧃", fact: "優酪乳是發酵乳品，幫助腸道健康。" },
    { name: "低脂鮮奶", cat: "dairy",   icon: "🥛", fact: "每天 1.5～2 杯乳品，能補充足夠的鈣。" },
    { name: "起司片",   cat: "dairy",   icon: "🧀", fact: "早餐夾一片起司，就能補充乳品類。" },

    { name: "花椰菜",   cat: "veg",     icon: "🥦", fact: "花椰菜有維生素C和纖維，是超級蔬菜。" },
    { name: "紅蘿蔔",   cat: "veg",     icon: "🥕", fact: "紅蘿蔔的胡蘿蔔素會變成維生素A，保護眼睛。" },
    { name: "菠菜",     cat: "veg",     icon: "🥬", fact: "深綠色蔬菜含葉酸和鐵質。" },
    { name: "番茄",     cat: "veg",     icon: "🍅", fact: "大番茄當菜吃屬於蔬菜類，含茄紅素。" },
    { name: "香菇",     cat: "veg",     icon: "🍄", fact: "菇類屬於蔬菜類，含有多醣體。" },
    { name: "甜椒",     cat: "veg",     icon: "🫑", fact: "甜椒的維生素C比很多水果還多！" },

    { name: "蘋果",     cat: "fruit",   icon: "🍎", fact: "蘋果連皮吃可以吃到更多纖維。" },
    { name: "香蕉",     cat: "fruit",   icon: "🍌", fact: "香蕉含鉀，運動後吃可以補充能量。" },
    { name: "芭樂",     cat: "fruit",   icon: "🍐", fact: "芭樂是維生素C冠軍水果之一。" },
    { name: "橘子",     cat: "fruit",   icon: "🍊", fact: "吃整顆水果比喝果汁更好，纖維不流失。" },
    { name: "葡萄",     cat: "fruit",   icon: "🍇", fact: "每天吃 2～4 份水果，顏色越多越好。" },
    { name: "西瓜",     cat: "fruit",   icon: "🍉", fact: "西瓜水分多，夏天可以解渴。" },

    { name: "花生",     cat: "nuts",    icon: "🥜", fact: "花生是堅果種子，不是豆魚蛋肉類喔！" },
    { name: "核桃",     cat: "nuts",    icon: "🌰", fact: "每天一湯匙堅果，補充好的油脂。" },
    { name: "橄欖油",   cat: "nuts",    icon: "🫒", fact: "炒菜用植物油，比動物油更健康。" },
    { name: "酪梨",     cat: "nuts",    icon: "🥑", fact: "酪梨油脂很多，屬於油脂與堅果種子類。" },
    { name: "腰果",     cat: "nuts",    icon: "🥜", fact: "堅果要選原味，不要選加鹽、加糖的。" },
    { name: "芝麻",     cat: "nuts",    icon: "⚫", fact: "黑芝麻含鈣和好的油脂。" }
  ],

  // 零食卡：不能放上餐盤，只會佔手牌。牌庫混 4 張，另有零食牌堆 10 張供事件使用
  junk: [
    { name: "含糖汽水", icon: "🥤", fact: "一罐汽水約有 8 顆方糖，容易蛀牙和肥胖。" },
    { name: "炸薯條",   icon: "🍟", fact: "油炸食物熱量高，偶爾吃就好。" },
    { name: "糖果",     icon: "🍬", fact: "糖果只有糖分，沒有其他營養。" },
    { name: "甜甜圈",   icon: "🍩", fact: "又油又甜，是高熱量的點心。" },
    { name: "洋芋片",   icon: "🥔", fact: "洋芋片很鹹又油，吃多了口渴又發胖。" }
  ],
  junkInFoodDeck: 4,
  junkPileSize: 10,

  // 事件卡：12 種，各 1 張
  events: [
    { id: "breakfast", name: "早餐吃得好",   icon: "🌅", text: "從農場抽 2 張食物卡。", lesson: "吃早餐讓上午更有精神。" },
    { id: "soda",      name: "偷喝含糖飲料", icon: "🥤", text: "從零食牌堆抽 1 張零食卡。", lesson: "口渴時喝白開水最好。" },
    { id: "water",     name: "多喝白開水",   icon: "💧", text: "丟掉手上 1 張零食卡。", lesson: "白開水沒有熱量，是最好的飲料。" },
    { id: "picky",     name: "挑食怪來了",   icon: "👾", text: "隨機丟掉 1 張手牌。", lesson: "不挑食才能吃到各種營養。" },
    { id: "lunch",     name: "營養午餐",     icon: "🍱", text: "從市集挑 1 張食物卡。", lesson: "營養午餐有主食、蛋白質和蔬菜。" },
    { id: "latenight", name: "半夜吃炸雞",   icon: "🍗", text: "從零食牌堆抽 1 張零食卡，並暫停 1 回合。", lesson: "睡前吃油炸物會讓腸胃不舒服。" },
    { id: "exercise",  name: "去公園運動",   icon: "⚽", text: "丟掉所有零食卡，再擲一次骰子。", lesson: "每天運動 60 分鐘，身體更健康。" },
    { id: "rainbow",   name: "彩虹蔬果日",   icon: "🌈", text: "從牌庫找出第一張蔬菜或水果收進手牌。", lesson: "不同顏色的蔬果有不同的營養。" },
    { id: "leftover",  name: "剩菜不浪費",   icon: "♻️", text: "從剩食交換所免費拿 1 張。", lesson: "吃多少拿多少，珍惜食物。" },
    { id: "share",     name: "分享便當",     icon: "🤝", text: "每位玩家從農場抽 1 張。", lesson: "和朋友分享食物很快樂。" },
    { id: "phone",     name: "熬夜滑手機",   icon: "📱", text: "暫停 1 回合。", lesson: "睡眠充足，身體才會長高。" },
    { id: "cook",      name: "和家人一起煮飯", icon: "👨‍🍳", text: "從市集挑 1 張，再從農場抽 1 張。", lesson: "自己動手做，更了解食物從哪裡來。" }
  ],

  // 問答卡：20 題，三選一（a 為正確答案索引）
  quiz: [
    { q: "地瓜屬於哪一類食物？", o: ["蔬菜類", "全穀雜糧類", "水果類"], a: 1, why: "地瓜富含澱粉，是全穀雜糧類。" },
    { q: "豆漿屬於哪一類？", o: ["乳品類", "豆魚蛋肉類", "飲料，不算食物"], a: 1, why: "豆漿由黃豆做成，屬於豆魚蛋肉類。" },
    { q: "花生屬於哪一類？", o: ["油脂與堅果種子類", "豆魚蛋肉類", "全穀雜糧類"], a: 0, why: "花生油脂多，屬於油脂與堅果種子類。" },
    { q: "哪一種營養素幫助骨骼和牙齒？", o: ["鈣質", "糖", "鹽"], a: 0, why: "乳品類富含鈣質。" },
    { q: "口渴時最好喝什麼？", o: ["汽水", "白開水", "手搖奶茶"], a: 1, why: "白開水沒有糖和熱量。" },
    { q: "「我的餐盤」口訣：每天早晚一杯？", o: ["果汁", "奶", "可樂"], a: 1, why: "每天早晚一杯奶。" },
    { q: "「我的餐盤」口訣：每餐水果拳頭？", o: ["一個", "三個", "不用吃"], a: 0, why: "每餐水果拳頭大。" },
    { q: "「我的餐盤」口訣：菜比水果？", o: ["少一點", "多一點", "一樣多"], a: 1, why: "菜比水果多一點。" },
    { q: "「我的餐盤」口訣：飯跟蔬菜？", o: ["一樣多", "飯要多三倍", "不吃飯"], a: 0, why: "飯跟蔬菜一樣多。" },
    { q: "「我的餐盤」口訣：豆魚蛋肉？", o: ["一大盤", "一掌心", "不用吃"], a: 1, why: "豆魚蛋肉一掌心。" },
    { q: "「我的餐盤」口訣：堅果種子？", o: ["一大碗", "一茶匙", "一包"], a: 1, why: "堅果種子一茶匙。" },
    { q: "紅蘿蔔的胡蘿蔔素主要保護什麼？", o: ["眼睛", "頭髮", "指甲"], a: 0, why: "胡蘿蔔素會轉成維生素A，保護視力。" },
    { q: "下列哪個是全穀類？", o: ["白吐司", "糙米", "蛋糕"], a: 1, why: "糙米保留了胚芽和麩皮。" },
    { q: "吃整顆水果和喝果汁，哪個比較好？", o: ["喝果汁", "吃整顆水果", "都一樣"], a: 1, why: "整顆水果保留纖維，糖分吸收較慢。" },
    { q: "下列哪一種是蔬菜類？", o: ["香菇", "玉米", "馬鈴薯"], a: 0, why: "菇類屬於蔬菜類；玉米和馬鈴薯是全穀雜糧類。" },
    { q: "蛋白質主要幫助身體做什麼？", o: ["長肌肉、修補組織", "讓牙齒變白", "讓人想睡覺"], a: 0, why: "蛋白質是建造身體的材料。" },
    { q: "膳食纖維對什麼有幫助？", o: ["腸道順暢", "長頭髮", "變聰明一百倍"], a: 0, why: "纖維幫助排便、腸道健康。" },
    { q: "酪梨屬於哪一類？", o: ["水果類", "油脂與堅果種子類", "蔬菜類"], a: 1, why: "酪梨油脂很多，歸在油脂與堅果種子類。" },
    { q: "兒童每天建議運動多久？", o: ["10 分鐘", "60 分鐘", "不用運動"], a: 1, why: "每天累積 60 分鐘身體活動。" },
    { q: "剩下的飯菜應該怎麼辦？", o: ["直接倒掉", "冷藏保存，下一餐吃完", "放在桌上一整天"], a: 1, why: "珍惜食物，剩菜要冷藏並盡快吃完。" }
  ],

  // 地圖：24 格環狀，四角為特殊格
  board: [
    "start", "market", "quiz", "farm", "event", "market",
    "swap",  "quiz", "market", "event", "farm", "quiz",
    "park",  "market", "event", "quiz", "farm", "market",
    "swap",  "quiz", "event", "market", "farm", "quiz"
  ],
  tiles: {
    start:  { name: "王宮",       icon: "🏰", text: "經過或停下：從農場抽 1 張。" },
    market: { name: "市集",       icon: "🧺", text: "從市集 5 張中挑 1 張。" },
    farm:   { name: "農場",       icon: "🌾", text: "從牌庫頂抽 1 張（可能抽到零食）。" },
    quiz:   { name: "問答",       icon: "❓", text: "答對：從市集挑 1 張；答錯：看解答，沒有獎勵。" },
    event:  { name: "事件",       icon: "🎲", text: "翻 1 張事件卡並執行。" },
    swap:   { name: "剩食交換所", icon: "♻️", text: "交出 2 張手牌，換交換所的 1 張。" },
    park:   { name: "運動公園",   icon: "🏃", text: "丟掉所有零食卡。" }
  },

  characters: [
    { name: "米米", icon: "🍙", color: "#d9a441" },
    { name: "蛋蛋", icon: "🐣", color: "#d46a5a" },
    { name: "青青", icon: "🥒", color: "#4f9a5b" },
    { name: "莓莓", icon: "🍓", color: "#b0558f" }
  ],

  rules: { handLimit: 6, marketSize: 5, maxRounds: 20, aiQuizAccuracy: 0.65 }
};
