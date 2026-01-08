// レシピデータベース
const recipes = {
  main: [
    // 肉料理（25品）
    { id: 1, name: "鶏の照り焼き", category: "肉", cuisine: "和食", calories: 350, mealType: ["lunch", "dinner"] },
    { id: 2, name: "豚の生姜焼き", category: "肉", cuisine: "和食", calories: 400, mealType: ["lunch", "dinner"] },
    { id: 3, name: "牛丼", category: "肉", cuisine: "和食", calories: 550, mealType: ["lunch", "dinner"] },
    { id: 4, name: "肉じゃが", category: "肉", cuisine: "和食", calories: 380, mealType: ["dinner"] },
    { id: 5, name: "鶏の唐揚げ", category: "肉", cuisine: "和食", calories: 420, mealType: ["lunch", "dinner"] },
    { id: 6, name: "豚カツ", category: "肉", cuisine: "和食", calories: 500, mealType: ["lunch", "dinner"] },
    { id: 7, name: "ハンバーグ", category: "肉", cuisine: "洋食", calories: 450, mealType: ["lunch", "dinner"] },
    { id: 8, name: "チキンソテー", category: "肉", cuisine: "洋食", calories: 380, mealType: ["lunch", "dinner"] },
    { id: 9, name: "ポークソテー", category: "肉", cuisine: "洋食", calories: 400, mealType: ["dinner"] },
    { id: 10, name: "ビーフシチュー", category: "肉", cuisine: "洋食", calories: 480, mealType: ["dinner"] },
    { id: 11, name: "鶏のクリーム煮", category: "肉", cuisine: "洋食", calories: 420, mealType: ["dinner"] },
    { id: 12, name: "ミートソースパスタ", category: "肉", cuisine: "洋食", calories: 550, mealType: ["lunch", "dinner"] },
    { id: 13, name: "カルボナーラ", category: "肉", cuisine: "洋食", calories: 580, mealType: ["lunch", "dinner"] },
    { id: 14, name: "回鍋肉", category: "肉", cuisine: "中華", calories: 400, mealType: ["lunch", "dinner"] },
    { id: 15, name: "青椒肉絲", category: "肉", cuisine: "中華", calories: 350, mealType: ["lunch", "dinner"] },
    { id: 16, name: "酢豚", category: "肉", cuisine: "中華", calories: 420, mealType: ["lunch", "dinner"] },
    { id: 17, name: "麻婆豆腐", category: "肉", cuisine: "中華", calories: 380, mealType: ["lunch", "dinner"] },
    { id: 18, name: "油淋鶏", category: "肉", cuisine: "中華", calories: 450, mealType: ["lunch", "dinner"] },
    { id: 19, name: "焼き鳥", category: "肉", cuisine: "和食", calories: 300, mealType: ["dinner"] },
    { id: 20, name: "豚の角煮", category: "肉", cuisine: "和食", calories: 480, mealType: ["dinner"] },
    { id: 21, name: "ロールキャベツ", category: "肉", cuisine: "洋食", calories: 350, mealType: ["dinner"] },
    { id: 22, name: "タコライス", category: "肉", cuisine: "その他", calories: 520, mealType: ["lunch", "dinner"] },
    { id: 23, name: "キーマカレー", category: "肉", cuisine: "その他", calories: 550, mealType: ["lunch", "dinner"] },
    { id: 24, name: "ガパオライス", category: "肉", cuisine: "その他", calories: 500, mealType: ["lunch", "dinner"] },
    { id: 25, name: "チキンカレー", category: "肉", cuisine: "その他", calories: 580, mealType: ["lunch", "dinner"] },

    // 魚料理（20品）
    { id: 26, name: "鮭の塩焼き", category: "魚", cuisine: "和食", calories: 280, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 27, name: "サバの味噌煮", category: "魚", cuisine: "和食", calories: 320, mealType: ["lunch", "dinner"] },
    { id: 28, name: "ブリの照り焼き", category: "魚", cuisine: "和食", calories: 350, mealType: ["dinner"] },
    { id: 29, name: "アジの開き", category: "魚", cuisine: "和食", calories: 200, mealType: ["breakfast", "lunch"] },
    { id: 30, name: "刺身盛り合わせ", category: "魚", cuisine: "和食", calories: 250, mealType: ["dinner"] },
    { id: 31, name: "焼き魚定食", category: "魚", cuisine: "和食", calories: 300, mealType: ["lunch", "dinner"] },
    { id: 32, name: "煮魚", category: "魚", cuisine: "和食", calories: 280, mealType: ["dinner"] },
    { id: 33, name: "タラのムニエル", category: "魚", cuisine: "洋食", calories: 320, mealType: ["lunch", "dinner"] },
    { id: 34, name: "サーモンソテー", category: "魚", cuisine: "洋食", calories: 350, mealType: ["lunch", "dinner"] },
    { id: 35, name: "エビフライ", category: "魚", cuisine: "洋食", calories: 400, mealType: ["lunch", "dinner"] },
    { id: 36, name: "白身魚のフライ", category: "魚", cuisine: "洋食", calories: 380, mealType: ["lunch", "dinner"] },
    { id: 37, name: "アクアパッツァ", category: "魚", cuisine: "洋食", calories: 300, mealType: ["dinner"] },
    { id: 38, name: "エビチリ", category: "魚", cuisine: "中華", calories: 350, mealType: ["lunch", "dinner"] },
    { id: 39, name: "イカの炒め物", category: "魚", cuisine: "中華", calories: 280, mealType: ["lunch", "dinner"] },
    { id: 40, name: "ホタテのバター焼き", category: "魚", cuisine: "洋食", calories: 250, mealType: ["dinner"] },
    { id: 41, name: "うなぎの蒲焼き", category: "魚", cuisine: "和食", calories: 400, mealType: ["dinner"] },
    { id: 42, name: "カツオのたたき", category: "魚", cuisine: "和食", calories: 220, mealType: ["dinner"] },
    { id: 43, name: "マグロステーキ", category: "魚", cuisine: "洋食", calories: 300, mealType: ["dinner"] },
    { id: 44, name: "鯖缶の炊き込みご飯", category: "魚", cuisine: "和食", calories: 450, mealType: ["lunch", "dinner"] },
    { id: 45, name: "海鮮丼", category: "魚", cuisine: "和食", calories: 480, mealType: ["lunch", "dinner"] },

    // 卵料理（10品）
    { id: 46, name: "卵焼き", category: "卵", cuisine: "和食", calories: 150, mealType: ["breakfast", "lunch"] },
    { id: 47, name: "目玉焼き", category: "卵", cuisine: "洋食", calories: 120, mealType: ["breakfast"] },
    { id: 48, name: "スクランブルエッグ", category: "卵", cuisine: "洋食", calories: 180, mealType: ["breakfast"] },
    { id: 49, name: "オムレツ", category: "卵", cuisine: "洋食", calories: 250, mealType: ["breakfast", "lunch"] },
    { id: 50, name: "オムライス", category: "卵", cuisine: "洋食", calories: 550, mealType: ["lunch", "dinner"] },
    { id: 51, name: "親子丼", category: "卵", cuisine: "和食", calories: 520, mealType: ["lunch", "dinner"] },
    { id: 52, name: "天津飯", category: "卵", cuisine: "中華", calories: 480, mealType: ["lunch", "dinner"] },
    { id: 53, name: "ニラ玉", category: "卵", cuisine: "中華", calories: 200, mealType: ["lunch", "dinner"] },
    { id: 54, name: "茶碗蒸し", category: "卵", cuisine: "和食", calories: 120, mealType: ["dinner"] },
    { id: 55, name: "キッシュ", category: "卵", cuisine: "洋食", calories: 350, mealType: ["lunch"] },

    // 豆腐・大豆料理（10品）
    { id: 56, name: "冷奴", category: "豆腐", cuisine: "和食", calories: 100, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 57, name: "湯豆腐", category: "豆腐", cuisine: "和食", calories: 150, mealType: ["dinner"] },
    { id: 58, name: "揚げ出し豆腐", category: "豆腐", cuisine: "和食", calories: 250, mealType: ["dinner"] },
    { id: 59, name: "豆腐ステーキ", category: "豆腐", cuisine: "和食", calories: 200, mealType: ["lunch", "dinner"] },
    { id: 60, name: "納豆", category: "豆腐", cuisine: "和食", calories: 100, mealType: ["breakfast"] },
    { id: 61, name: "納豆オムレツ", category: "豆腐", cuisine: "和食", calories: 280, mealType: ["breakfast", "lunch"] },
    { id: 62, name: "厚揚げの煮物", category: "豆腐", cuisine: "和食", calories: 220, mealType: ["dinner"] },
    { id: 63, name: "豆腐チャンプルー", category: "豆腐", cuisine: "和食", calories: 300, mealType: ["lunch", "dinner"] },
    { id: 64, name: "がんもどきの煮物", category: "豆腐", cuisine: "和食", calories: 250, mealType: ["dinner"] },

    // その他主菜（5品）
    { id: 65, name: "野菜炒め", category: "その他", cuisine: "中華", calories: 250, mealType: ["lunch", "dinner"] },
    { id: 66, name: "焼きそば", category: "その他", cuisine: "和食", calories: 450, mealType: ["lunch"] },
    { id: 67, name: "チャーハン", category: "その他", cuisine: "中華", calories: 500, mealType: ["lunch", "dinner"] },
    { id: 68, name: "お好み焼き", category: "その他", cuisine: "和食", calories: 550, mealType: ["lunch", "dinner"] },
    { id: 69, name: "グラタン", category: "その他", cuisine: "洋食", calories: 480, mealType: ["dinner"] }
  ],

  side: [
    { id: 101, name: "味噌汁", category: "汁物", cuisine: "和食", calories: 50, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 102, name: "豚汁", category: "汁物", cuisine: "和食", calories: 150, mealType: ["lunch", "dinner"] },
    { id: 103, name: "けんちん汁", category: "汁物", cuisine: "和食", calories: 120, mealType: ["lunch", "dinner"] },
    { id: 104, name: "ほうれん草のおひたし", category: "野菜", cuisine: "和食", calories: 45, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 105, name: "小松菜のおひたし", category: "野菜", cuisine: "和食", calories: 40, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 106, name: "ひじきの煮物", category: "野菜", cuisine: "和食", calories: 80, mealType: ["lunch", "dinner"] },
    { id: 107, name: "切り干し大根", category: "野菜", cuisine: "和食", calories: 70, mealType: ["lunch", "dinner"] },
    { id: 108, name: "きんぴらごぼう", category: "野菜", cuisine: "和食", calories: 90, mealType: ["lunch", "dinner"] },
    { id: 109, name: "筑前煮", category: "野菜", cuisine: "和食", calories: 150, mealType: ["dinner"] },
    { id: 110, name: "かぼちゃの煮物", category: "野菜", cuisine: "和食", calories: 100, mealType: ["lunch", "dinner"] },
    { id: 111, name: "卯の花", category: "野菜", cuisine: "和食", calories: 80, mealType: ["lunch", "dinner"] },
    { id: 112, name: "酢の物", category: "野菜", cuisine: "和食", calories: 40, mealType: ["lunch", "dinner"] },
    { id: 113, name: "漬物", category: "野菜", cuisine: "和食", calories: 20, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 114, name: "納豆（小）", category: "野菜", cuisine: "和食", calories: 100, mealType: ["breakfast"] },
    { id: 115, name: "冷奴（小）", category: "野菜", cuisine: "和食", calories: 60, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 116, name: "ポテトサラダ", category: "サラダ", cuisine: "洋食", calories: 150, mealType: ["lunch", "dinner"] },
    { id: 117, name: "マカロニサラダ", category: "サラダ", cuisine: "洋食", calories: 180, mealType: ["lunch", "dinner"] },
    { id: 118, name: "コールスロー", category: "サラダ", cuisine: "洋食", calories: 80, mealType: ["lunch", "dinner"] },
    { id: 119, name: "グリーンサラダ", category: "サラダ", cuisine: "洋食", calories: 50, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 120, name: "シーザーサラダ", category: "サラダ", cuisine: "洋食", calories: 120, mealType: ["lunch", "dinner"] },
    { id: 121, name: "コンソメスープ", category: "汁物", cuisine: "洋食", calories: 30, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 122, name: "コーンスープ", category: "汁物", cuisine: "洋食", calories: 100, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 123, name: "ミネストローネ", category: "汁物", cuisine: "洋食", calories: 80, mealType: ["lunch", "dinner"] },
    { id: 124, name: "中華サラダ", category: "サラダ", cuisine: "中華", calories: 70, mealType: ["lunch", "dinner"] },
    { id: 125, name: "中華スープ", category: "汁物", cuisine: "中華", calories: 40, mealType: ["lunch", "dinner"] },
    { id: 126, name: "卵スープ", category: "汁物", cuisine: "中華", calories: 50, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 127, name: "ワカメスープ", category: "汁物", cuisine: "中華", calories: 30, mealType: ["breakfast", "lunch", "dinner"] },
    { id: 128, name: "もやしのナムル", category: "サラダ", cuisine: "中華", calories: 50, mealType: ["lunch", "dinner"] },
    { id: 129, name: "春雨サラダ", category: "サラダ", cuisine: "中華", calories: 100, mealType: ["lunch", "dinner"] },
    { id: 130, name: "キャベツの千切り", category: "野菜", cuisine: "和食", calories: 20, mealType: ["lunch", "dinner"] }
  ]
};

// アプリケーションクラス
class MealPlannerApp {
  constructor() {
    this.weeklyMealPlan = null;
    this.initEventListeners();
    this.loadFromStorage();
  }

  initEventListeners() {
    document.getElementById('generateBtn').addEventListener('click', () => this.generateMealPlan());
    document.getElementById('saveBtn').addEventListener('click', () => this.saveToStorage());
    document.getElementById('clearBtn').addEventListener('click', () => this.clearPlan());
  }

  // 1週間分の献立を自動生成
  generateMealPlan() {
    const today = new Date();
    const days = [];
    const usedRecipes = { main: [], side: [] };

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const dayPlan = {
        date: this.formatDate(date),
        dayOfWeek: this.getDayOfWeek(date),
        meals: {
          breakfast: this.generateMeal('breakfast', usedRecipes),
          lunch: this.generateMeal('lunch', usedRecipes),
          dinner: this.generateMeal('dinner', usedRecipes)
        }
      };

      dayPlan.dailyCalories =
        dayPlan.meals.breakfast.totalCalories +
        dayPlan.meals.lunch.totalCalories +
        dayPlan.meals.dinner.totalCalories;

      days.push(dayPlan);
    }

    const totalCalories = days.reduce((sum, day) => sum + day.dailyCalories, 0);

    this.weeklyMealPlan = {
      generatedAt: new Date().toISOString(),
      days: days,
      weeklyAverageCalories: Math.round(totalCalories / 7)
    };

    this.render();
    this.saveToStorage();
  }

  // 1食分の献立を生成
  generateMeal(mealType, usedRecipes) {
    const mainDish = this.selectRecipe(recipes.main, mealType, usedRecipes.main);
    const sideDish = this.selectRecipe(recipes.side, mealType, usedRecipes.side);

    usedRecipes.main.push(mainDish.id);
    usedRecipes.side.push(sideDish.id);

    // 最近使った料理は避ける（4品前まで記録）
    if (usedRecipes.main.length > 4) usedRecipes.main.shift();
    if (usedRecipes.side.length > 4) usedRecipes.side.shift();

    return {
      main: { id: mainDish.id, name: mainDish.name, calories: mainDish.calories },
      side: { id: sideDish.id, name: sideDish.name, calories: sideDish.calories },
      totalCalories: mainDish.calories + sideDish.calories
    };
  }

  // レシピを選択（適切な時間帯とバランスを考慮）
  selectRecipe(recipeList, mealType, usedIds) {
    const availableRecipes = recipeList.filter(recipe =>
      recipe.mealType.includes(mealType) && !usedIds.includes(recipe.id)
    );

    if (availableRecipes.length === 0) {
      // 使える料理がない場合は全体から選択
      const fallback = recipeList.filter(recipe => recipe.mealType.includes(mealType));
      return fallback[Math.floor(Math.random() * fallback.length)];
    }

    return availableRecipes[Math.floor(Math.random() * availableRecipes.length)];
  }

  // 個別の料理を入れ替え
  replaceDish(dayIndex, mealType, dishType) {
    const meal = this.weeklyMealPlan.days[dayIndex].meals[mealType];
    const recipeList = dishType === 'main' ? recipes.main : recipes.side;

    // 同じ料理を避けるために、他の日で使用している料理IDを集める
    const usedIds = [];
    this.weeklyMealPlan.days.forEach((day, idx) => {
      if (idx !== dayIndex) {
        Object.values(day.meals).forEach(m => {
          usedIds.push(m[dishType].id);
        });
      }
    });

    const currentId = meal[dishType].id;
    const availableRecipes = recipeList.filter(r =>
      r.mealType.includes(mealType) &&
      r.id !== currentId &&
      !usedIds.slice(-3).includes(r.id)
    );

    if (availableRecipes.length > 0) {
      const newRecipe = availableRecipes[Math.floor(Math.random() * availableRecipes.length)];
      meal[dishType] = { id: newRecipe.id, name: newRecipe.name, calories: newRecipe.calories };
    } else {
      const fallback = recipeList.filter(r => r.mealType.includes(mealType) && r.id !== currentId);
      if (fallback.length > 0) {
        const newRecipe = fallback[Math.floor(Math.random() * fallback.length)];
        meal[dishType] = { id: newRecipe.id, name: newRecipe.name, calories: newRecipe.calories };
      }
    }

    meal.totalCalories = meal.main.calories + meal.side.calories;

    // 1日の合計カロリーを再計算
    const day = this.weeklyMealPlan.days[dayIndex];
    day.dailyCalories = day.meals.breakfast.totalCalories +
                        day.meals.lunch.totalCalories +
                        day.meals.dinner.totalCalories;

    // 週間平均を再計算
    const totalCalories = this.weeklyMealPlan.days.reduce((sum, d) => sum + d.dailyCalories, 0);
    this.weeklyMealPlan.weeklyAverageCalories = Math.round(totalCalories / 7);

    this.render();
    this.saveToStorage();
  }

  // 画面に表示
  render() {
    if (!this.weeklyMealPlan) {
      document.getElementById('weekContainer').innerHTML =
        '<p class="empty-message">「献立を自動生成」ボタンをクリックして、1週間分の献立を作成してください。</p>';
      document.getElementById('weeklyAverage').querySelector('span').textContent = '0';
      return;
    }

    const container = document.getElementById('weekContainer');
    container.innerHTML = '';

    this.weeklyMealPlan.days.forEach((day, dayIndex) => {
      const dayCard = document.createElement('div');
      dayCard.className = 'day-card';
      dayCard.innerHTML = `
        <div class="day-header">
          <h2>${day.date.split('-')[1]}/${day.date.split('-')[2]}(${day.dayOfWeek})</h2>
          <p class="daily-total">計 ${day.dailyCalories.toLocaleString()}kcal</p>
        </div>
        ${this.renderMeal('breakfast', '🌅 朝食', day.meals.breakfast, dayIndex)}
        ${this.renderMeal('lunch', '🌞 昼食', day.meals.lunch, dayIndex)}
        ${this.renderMeal('dinner', '🌙 夕食', day.meals.dinner, dayIndex)}
      `;
      container.appendChild(dayCard);
    });

    document.getElementById('weeklyAverage').querySelector('span').textContent =
      this.weeklyMealPlan.weeklyAverageCalories.toLocaleString();
  }

  renderMeal(mealType, label, meal, dayIndex) {
    return `
      <div class="meal-card">
        <h3 class="meal-label">${label}</h3>
        <div class="dish-group">
          <div class="dish">
            <span class="dish-name">${meal.main.name}</span>
            <button class="replace-btn" onclick="app.replaceDish(${dayIndex}, '${mealType}', 'main')">🔄</button>
          </div>
          <div class="dish">
            <span class="dish-name">${meal.side.name}</span>
            <button class="replace-btn" onclick="app.replaceDish(${dayIndex}, '${mealType}', 'side')">🔄</button>
          </div>
        </div>
        <p class="meal-calories">${meal.totalCalories.toLocaleString()}kcal</p>
      </div>
    `;
  }

  // LocalStorageに保存
  saveToStorage() {
    if (this.weeklyMealPlan) {
      localStorage.setItem('weeklyMealPlan', JSON.stringify(this.weeklyMealPlan));
      alert('献立を保存しました！');
    }
  }

  // LocalStorageから読み込み
  loadFromStorage() {
    const saved = localStorage.getItem('weeklyMealPlan');
    if (saved) {
      this.weeklyMealPlan = JSON.parse(saved);
      this.render();
    }
  }

  // 献立をクリア
  clearPlan() {
    if (confirm('現在の献立をクリアしてもよろしいですか？')) {
      this.weeklyMealPlan = null;
      localStorage.removeItem('weeklyMealPlan');
      this.render();
    }
  }

  // ヘルパー関数
  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getDayOfWeek(date) {
    const days = ['日', '月', '火', '水', '木', '金', '土'];
    return days[date.getDay()];
  }
}

// アプリケーション初期化
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new MealPlannerApp();
});
