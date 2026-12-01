// ================================
// LIFEOS - PERSONAL LIFE DASHBOARD
// ================================

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// ================================
// LANGUAGE TRANSLATIONS
// ================================

const translations = {
    mn: {
        menu: "ЦЭС",
        dashboard: "Нүүр хуудас",
        calendar: "Календарь",
        planner: "Өдрийн төлөвлөгөө",
        habits: "Дадал зуршил",
        mood: "Сэтгэл хөдлөлийн тэмдэглэл",
        goals: "Миний зорилго",
        sidebarQuote: "Таны амьдрал, таны хэмнэл.",
        personalSpace: "ТАНЫ ХУВИЙН ОРОН ЗАЙ",
        greeting: "Сайн уу! Өнөөдрийг үр бүтээлтэй өнгөрүүлье. ✦",
        subtitle: "Жижиг алхам бүр том өөрчлөлтийн эхлэл.",
        heroKicker: "WELCOME TO YOUR PERSONAL SPACE",
        heroTitle: "Өөрийн амьдралаа нэг өдрөөр, нэг алхмаар цэгцэлье.",
        heroText: "Төлөвлө. Хэрэгжүүл. Өөртөө цаг гарга.",
        todayTasks: "Өнөөдрийн ажлууд",
        tasksAdded: "Төлөвлөсөн ажил",
        habitsDone: "Биелүүлсэн дадал",
        habitsToday: "Өнөөдрийн дадал",
        dailyProgress: "Өдрийн ахиц",
        keepGoing: "Алхам алхмаар урагшилна",
        yourSchedule: "ТАНЫ ХУВААРЬ",
        myCalendar: "Миний календарь",
        calendarHint: "Өдрөө сонгоод тухайн өдрийн хуваариа хараарай.",
        selectedDate: "СОНГОСОН ӨДӨР",
        scheduleForDay: "Тухайн өдрийн хуваарь",
        stayOrganized: "ЭМХ ЦЭГЦТЭЙ БАЙЯ",
        taskPlaceholder: "Шинэ ажил нэмэх...",
        noTasks: "Одоогоор ажил нэмээгүй байна.",
        buildConsistency: "ТОГТМОЛ БАЙДЛЫГ БҮРДҮҮЛ",
        water: "Ус хангалттай уух",
        exercise: "Дасгал хөдөлгөөн",
        reading: "Ном унших",
        study: "Хичээлээ давтах",
        sleep: "Эрт унтах",
        wellbeing: "ӨӨРИЙГӨӨ АНХАРАХ",
        moodQuestion: "Өнөөдөр сэтгэл санаа ямар байна вэ?",
        chooseMood: "Сэтгэл санаагаа сонгоно уу",
        dreamBig: "ТОМООР МӨРӨӨД",
        goalHint: "Том зорилгоо жижиг алхам болгоорой.",
        goalPlaceholder: "Зорилгоо бичнэ үү...",
        noGoals: "Зорилгоо энд нэмээрэй.",
        footer: "Таны амьдрал, таны хэмнэл",
        savedMood: "Сэтгэл санаа хадгалагдлаа.",
        days: ["Да", "Мя", "Лх", "Пү", "Ба", "Бя", "Ня"],
        schedule: {
            class: "Их сургуулийн хичээл",
            training: "Оройн бэлтгэл",
            translator: "Орчуулагчийн ажил",
            hotel: "Зочид буудлын өрөө цэвэрлэгээ",
            studyEvening: "Орой хичээл хийх / амрах",
            run: "5 км гүйлт",
            saturday: "Орой хичээлээ хийж, амарна",
            sunday: "Ажлын дараа амраад гүйнэ"
        }
    },

    en: {
        menu: "MENU",
        dashboard: "Dashboard",
        calendar: "Calendar",
        planner: "Daily Planner",
        habits: "Habit Tracker",
        mood: "Mood Diary",
        goals: "My Goals",
        sidebarQuote: "Your life, your rhythm.",
        personalSpace: "YOUR PERSONAL SPACE",
        greeting: "Hello! Make today meaningful. ✦",
        subtitle: "Small steps are the beginning of big changes.",
        heroKicker: "WELCOME TO YOUR PERSONAL SPACE",
        heroTitle: "Organize your life one day and one step at a time.",
        heroText: "Plan. Make it happen. Make time for yourself.",
        todayTasks: "Today's tasks",
        tasksAdded: "Planned tasks",
        habitsDone: "Habits completed",
        habitsToday: "Today's habits",
        dailyProgress: "Daily progress",
        keepGoing: "One step at a time",
        yourSchedule: "YOUR SCHEDULE",
        myCalendar: "My Calendar",
        calendarHint: "Choose a day to see your schedule.",
        selectedDate: "SELECTED DATE",
        scheduleForDay: "Schedule for this day",
        stayOrganized: "STAY ORGANIZED",
        taskPlaceholder: "Add a new task...",
        noTasks: "No tasks added yet.",
        buildConsistency: "BUILD CONSISTENCY",
        water: "Drink enough water",
        exercise: "Exercise",
        reading: "Read a book",
        study: "Review your lessons",
        sleep: "Sleep early",
        wellbeing: "YOUR WELLBEING",
        moodQuestion: "How are you feeling today?",
        chooseMood: "Choose your mood",
        dreamBig: "DREAM BIG",
        goalHint: "Turn big goals into small steps.",
        goalPlaceholder: "Write your goal...",
        noGoals: "Add your goals here.",
        footer: "Your life, your rhythm",
        savedMood: "Your mood has been saved.",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        schedule: {
            class: "University classes",
            training: "Evening training",
            translator: "Translator work",
            hotel: "Hotel housekeeping shift",
            studyEvening: "Study / rest in the evening",
            run: "5 km run",
            saturday: "Study in the evening and rest",
            sunday: "Rest after work, then go for a run"
        }
    },

    ko: {
        menu: "메뉴",
        dashboard: "대시보드",
        calendar: "캘린더",
        planner: "일일 계획",
        habits: "습관 관리",
        mood: "감정 일기",
        goals: "나의 목표",
        sidebarQuote: "당신의 삶, 당신만의 리듬.",
        personalSpace: "나만의 공간",
        greeting: "안녕하세요! 오늘을 의미 있게 보내세요. ✦",
        subtitle: "작은 걸음이 큰 변화를 만듭니다.",
        heroKicker: "나만의 공간에 오신 것을 환영합니다",
        heroTitle: "하루하루 작은 걸음으로 일상을 정리해 보세요.",
        heroText: "계획하고, 실천하고, 자신을 위한 시간도 가지세요.",
        todayTasks: "오늘의 할 일",
        tasksAdded: "계획한 일",
        habitsDone: "완료한 습관",
        habitsToday: "오늘의 습관",
        dailyProgress: "오늘의 진행률",
        keepGoing: "한 걸음씩 나아가요",
        yourSchedule: "나의 일정",
        myCalendar: "내 캘린더",
        calendarHint: "날짜를 선택하면 해당 날짜의 일정을 볼 수 있어요.",
        selectedDate: "선택한 날짜",
        scheduleForDay: "오늘의 일정",
        stayOrganized: "일정 정리",
        taskPlaceholder: "새로운 할 일 추가...",
        noTasks: "아직 추가된 할 일이 없습니다.",
        buildConsistency: "꾸준한 습관 만들기",
        water: "물 충분히 마시기",
        exercise: "운동하기",
        reading: "책 읽기",
        study: "수업 복습하기",
        sleep: "일찍 자기",
        wellbeing: "나를 돌보기",
        moodQuestion: "오늘 기분은 어떤가요?",
        chooseMood: "기분을 선택하세요",
        dreamBig: "큰 꿈을 꾸세요",
        goalHint: "큰 목표를 작은 단계로 나눠 보세요.",
        goalPlaceholder: "목표를 입력하세요...",
        noGoals: "여기에 목표를 추가하세요.",
        footer: "당신의 삶, 당신만의 리듬",
        savedMood: "기분이 저장되었습니다.",
        days: ["월", "화", "수", "목", "금", "토", "일"],
        schedule: {
            class: "대학교 수업",
            training: "저녁 운동",
            translator: "통역 업무",
            hotel: "호텔 객실 정비 업무",
            studyEvening: "저녁 공부 / 휴식",
            run: "5km 달리기",
            saturday: "저녁에 공부하고 휴식",
            sunday: "퇴근 후 쉬었다가 달리기"
        }
    }
};

// ================================
// DATE SETTINGS
// ================================

let language = localStorage.getItem("lifeOSLanguage") || "mn";

const today = new Date();
today.setHours(0, 0, 0, 0);

let displayedYear = today.getFullYear();
let displayedMonth = today.getMonth();
let selectedDate = new Date(today);

const T = () => translations[language];

function dateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");

    return `${y}-${m}-${d}`;
}

function formatDate(date, options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
}) {
    const locale =
        language === "mn" ? "mn-MN" :
        language === "ko" ? "ko-KR" : "en-US";

    return date.toLocaleDateString(locale, options);
}


// ================================
// PERSONAL CALENDAR PLANS
// ================================

// Calendar plans are stored locally in each user's browser.
// Each visitor sees only the plans saved in their own browser.
const CALENDAR_STORAGE_KEY = "lifeOSCalendarPlans";

function getCalendarPlans() {
    return readStorage(CALENDAR_STORAGE_KEY, {});
}

function getSchedule(date) {
    const allPlans = getCalendarPlans();
    return allPlans[dateKey(date)] || [];
}

function saveCalendarPlans(allPlans) {
    saveStorage(CALENDAR_STORAGE_KEY, allPlans);
}


// ================================
// CALENDAR
// ================================

function renderCalendar() {

    const grid = $("#calendarGrid");

    grid.innerHTML = "";

    const first = new Date(
        displayedYear,
        displayedMonth,
        1
    );

    const offset = (first.getDay() + 6) % 7;

    const last = new Date(
        displayedYear,
        displayedMonth + 1,
        0
    ).getDate();

    const previousMonthDays = new Date(
        displayedYear,
        displayedMonth,
        0
    ).getDate();

    const locale =
        language === "mn" ? "mn-MN" :
        language === "ko" ? "ko-KR" : "en-US";

    $("#currentMonth").textContent =
        new Date(displayedYear, displayedMonth, 1)
            .toLocaleDateString(locale, {
                month: "long",
                year: "numeric"
            });

    // Weekday headings
    T().days.forEach(day => {

        const heading = document.createElement("div");

        heading.className = "calendar-day-name";
        heading.textContent = day;

        grid.appendChild(heading);
    });

    // Calendar dates
    for (let i = 0; i < 42; i++) {

        let date;
        let outside = false;

        if (i < offset) {

            date = new Date(
                displayedYear,
                displayedMonth - 1,
                previousMonthDays - offset + i + 1
            );

            outside = true;

        } else if (i >= offset + last) {

            date = new Date(
                displayedYear,
                displayedMonth + 1,
                i - offset - last + 1
            );

            outside = true;

        } else {

            date = new Date(
                displayedYear,
                displayedMonth,
                i - offset + 1
            );
        }

        const button = document.createElement("button");

        button.type = "button";
        button.className = "calendar-date";
        button.textContent = date.getDate();

        if (outside) {
            button.classList.add("muted-day");
        }

        if (dateKey(date) === dateKey(today)) {
            button.classList.add("today");
        }

        if (dateKey(date) === dateKey(selectedDate)) {
            button.classList.add("selected");
        }

        if (getSchedule(date).length) {
            button.classList.add("has-schedule");
        }

        button.addEventListener("click", () => {

            selectedDate = new Date(date);

            displayedYear = date.getFullYear();
            displayedMonth = date.getMonth();

            renderAll();
        });

        grid.appendChild(button);
    }
}


// ================================
// SELECTED DAY CALENDAR PLANS
// ================================

function renderSchedule() {

    $("#selectedDate").textContent =
        formatDate(selectedDate);

    const dayIndex =
        (selectedDate.getDay() + 6) % 7;

    $("#scheduleDayTag").textContent =
        T().days[dayIndex];

    const list = $("#scheduleList");

    list.innerHTML = "";

    const items = getSchedule(selectedDate);

    // Create Calendar plan form if it doesn't exist.
    let form = $("#calendarPlanForm");

    if (!form) {

        form = document.createElement("form");

        form.id = "calendarPlanForm";

        form.style.cssText =
            "display:flex;flex-wrap:wrap;gap:8px;margin:12px 0;align-items:center;";

        const timeInput = document.createElement("input");

        timeInput.id = "calendarPlanTime";
        timeInput.type = "text";
        timeInput.placeholder =
            language === "ko" ? "시간 (선택)" :
            language === "en" ? "Time (optional)" :
            "Цаг (заавал биш)";

        timeInput.style.cssText =
            "max-width:130px;padding:10px;border:1px solid #ddd;border-radius:10px;";

        const nameInput = document.createElement("input");

        nameInput.id = "calendarPlanName";
        nameInput.type = "text";
        nameInput.placeholder =
            language === "ko" ? "일정 입력..." :
            language === "en" ? "Add a plan..." :
            "Төлөвлөгөө бичих...";

        nameInput.required = true;

        nameInput.style.cssText =
            "flex:1;min-width:150px;padding:10px;border:1px solid #ddd;border-radius:10px;";

        const addButton = document.createElement("button");

        addButton.type = "submit";
        addButton.textContent =
            language === "ko" ? "추가" :
            language === "en" ? "Add" :
            "Нэмэх";

        addButton.style.cssText =
            "padding:10px 16px;border:0;border-radius:10px;cursor:pointer;";

        form.append(timeInput, nameInput, addButton);

        list.parentElement.insertBefore(form, list);

        form.addEventListener("submit", event => {

            event.preventDefault();

            const name = nameInput.value.trim();
            const time = timeInput.value.trim();

            if (!name) return;

            const allPlans = getCalendarPlans();

            const key = dateKey(selectedDate);

            allPlans[key] ||= [];

            allPlans[key].push({
                id: Date.now() + Math.random(),
                name,
                time
            });

            saveCalendarPlans(allPlans);

            nameInput.value = "";
            timeInput.value = "";

            renderAll();
        });

    } else {

        // Update text when language changes.
        const timeInput = $("#calendarPlanTime");
        const nameInput = $("#calendarPlanName");
        const addButton = form.querySelector("button[type='submit']");

        timeInput.placeholder =
            language === "ko" ? "시간 (선택)" :
            language === "en" ? "Time (optional)" :
            "Цаг (заавал биш)";

        nameInput.placeholder =
            language === "ko" ? "일정 입력..." :
            language === "en" ? "Add a plan..." :
            "Төлөвлөгөө бичих...";

        addButton.textContent =
            language === "ko" ? "추가" :
            language === "en" ? "Add" :
            "Нэмэх";
    }

    if (!items.length) {

        const li = document.createElement("li");

        li.className = "schedule-item";

        li.textContent =
            language === "ko" ? "아직 일정이 없습니다. 위에서 일정을 추가하세요." :
            language === "en" ? "No plans for this day. Add one above." :
            "Энэ өдөр төлөвлөгөө алга. Дээрээс нэмээрэй.";

        list.appendChild(li);

        return;
    }

    items.forEach(item => {

        const li = document.createElement("li");

        li.className = "schedule-item";

        li.style.cssText =
            "display:flex;align-items:center;gap:10px;flex-wrap:wrap;";

        const time = document.createElement("span");

        time.className = "schedule-time";
        time.textContent = item.time || "";

        const description = document.createElement("span");

        description.className = "schedule-description";
        description.textContent = item.name;
        description.style.flex = "1";

        const editButton = document.createElement("button");

        editButton.type = "button";

        editButton.textContent =
            language === "ko" ? "수정" :
            language === "en" ? "Edit" :
            "Засах";

        editButton.addEventListener("click", () => {

            const newName = prompt(
                language === "ko" ? "일정 수정:" :
                language === "en" ? "Edit plan:" :
                "Төлөвлөгөөг засах:",
                item.name
            );

            if (newName === null || !newName.trim()) return;

            const newTime = prompt(
                language === "ko" ? "시간 수정 (선택):" :
                language === "en" ? "Edit time (optional):" :
                "Цагийг засах (заавал биш):",
                item.time || ""
            );

            const allPlans = getCalendarPlans();

            const key = dateKey(selectedDate);

            allPlans[key] = (allPlans[key] || []).map(plan =>
                plan.id === item.id
                    ? {
                        ...plan,
                        name: newName.trim(),
                        time: (newTime || "").trim()
                    }
                    : plan
            );

            saveCalendarPlans(allPlans);

            renderAll();
        });

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.textContent = "×";

        deleteButton.title =
            language === "ko" ? "삭제" :
            language === "en" ? "Delete" :
            "Устгах";

        deleteButton.addEventListener("click", () => {

            const allPlans = getCalendarPlans();

            const key = dateKey(selectedDate);

            allPlans[key] =
                (allPlans[key] || []).filter(plan => plan.id !== item.id);

            if (!allPlans[key].length) {
                delete allPlans[key];
            }

            saveCalendarPlans(allPlans);

            renderAll();
        });

        li.append(time, description, editButton, deleteButton);

        list.appendChild(li);
    });
}


// ================================
// DAILY PLANNER
// ================================

function getTasks() {
    return readStorage("lifeOSTasks", {});
}

function readStorage(key, fallback) {

    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function saveStorage(key, value) {

    localStorage.setItem(
        key,
        JSON.stringify(value)
    );
}

function renderTasks() {

    const allTasks = getTasks();

    const key = dateKey(selectedDate);

    const tasks = allTasks[key] || [];

    const list = $("#taskList");

    list.innerHTML = "";

    $("#taskDateLabel").textContent =
        formatDate(selectedDate, {
            month: "short",
            day: "numeric",
            year: "numeric"
        });

    $("#taskEmpty").hidden = tasks.length > 0;

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.className =
            "task-item" + (task.done ? " done" : "");

        const label = document.createElement("label");

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.addEventListener("change", () => {

            task.done = checkbox.checked;

            allTasks[key] = tasks;

            saveStorage("lifeOSTasks", allTasks);

            renderTasks();
            updateStats();
        });

        const text = document.createElement("span");

        text.textContent = task.text;

        label.append(checkbox, text);

        const deleteButton =
            document.createElement("button");

        deleteButton.className = "delete-button";
        deleteButton.textContent = "×";

        deleteButton.addEventListener("click", () => {

            allTasks[key] =
                tasks.filter(item => item.id !== task.id);

            saveStorage("lifeOSTasks", allTasks);

            renderTasks();
            updateStats();
        });

        li.append(label, deleteButton);

        list.appendChild(li);
    });
}

// Add new task

$("#taskForm").addEventListener("submit", event => {

    event.preventDefault();

    const input = $("#taskInput");

    const text = input.value.trim();

    if (!text) {
        input.focus();
        return;
    }

    const allTasks = getTasks();

    const key = dateKey(selectedDate);

    allTasks[key] ||= [];

    allTasks[key].push({
        id: Date.now() + Math.random(),
        text: text,
        done: false
    });

    saveStorage("lifeOSTasks", allTasks);

    input.value = "";

    renderTasks();
    updateStats();
});

// ================================
// HABIT TRACKER
// ================================

function getHabits() {
    return readStorage("lifeOSHabits", {});
}

function renderHabits() {

    const allHabits = getHabits();

    const key = dateKey(selectedDate);

    const selectedHabits = allHabits[key] || [];

    $$("#habitList input").forEach(input => {

        input.checked =
            selectedHabits.includes(input.value);
    });

    updateStats();
}

// Save habits

$$("#habitList input").forEach(input => {

    input.addEventListener("change", () => {

        const allHabits = getHabits();

        const key = dateKey(selectedDate);

        allHabits[key] =
            $$("#habitList input:checked")
                .map(item => item.value);

        saveStorage("lifeOSHabits", allHabits);

        updateStats();
    });
});

// ================================
// STATISTICS
// ================================

function updateStats() {

    const tasks =
        getTasks()[dateKey(selectedDate)] || [];

    const completedTasks =
        tasks.filter(task => task.done).length;

    const habits =
        getHabits()[dateKey(selectedDate)] || [];

    const totalHabits =
        $$("#habitList input").length;

    const completedHabits = habits.length;

    $("#taskCount").textContent = tasks.length;

    $("#habitCount").textContent =
        `${completedHabits}/${totalHabits}`;

    const totalActivities =
        tasks.length + totalHabits;

    const completedActivities =
        completedTasks + completedHabits;

    const progress = totalActivities === 0
        ? 0
        : Math.round(
            completedActivities / totalActivities * 100
        );

    $("#progress").textContent = progress + "%";

    $("#habitProgressBar").style.width =
        (completedHabits / totalHabits * 100) + "%";
}

// ================================
// GOALS
// ================================

function getGoals() {
    return readStorage("lifeOSGoals", []);
}

function renderGoals() {

    const list = $("#goalList");

    const items = getGoals();

    list.innerHTML = "";

    $("#goalEmpty").hidden = items.length > 0;

    items.forEach(goal => {

        const li = document.createElement("li");

        li.className = "task-item";

        const label = document.createElement("label");

        const text = document.createElement("span");

        text.textContent = "◎ " + goal.text;

        label.appendChild(text);

        const deleteButton =
            document.createElement("button");

        deleteButton.className = "delete-button";

        deleteButton.textContent = "×";

        deleteButton.addEventListener("click", () => {

            const updatedGoals =
                getGoals().filter(item => item.id !== goal.id);

            saveStorage("lifeOSGoals", updatedGoals);

            renderGoals();
        });

        li.append(label, deleteButton);

        list.appendChild(li);
    });
}

// Add goal

$("#goalForm").addEventListener("submit", event => {

    event.preventDefault();

    const input = $("#goalInput");

    const text = input.value.trim();

    if (!text) {
        input.focus();
        return;
    }

    const allGoals = getGoals();

    allGoals.push({
        id: Date.now() + Math.random(),
        text: text
    });

    saveStorage("lifeOSGoals", allGoals);

    input.value = "";

    renderGoals();
});

// ================================
// MOOD DIARY
// ================================

function loadMood() {

    const moods = readStorage("lifeOSMoods", {});

    const key = dateKey(selectedDate);

    $("#moodSelect").value =
        moods[key] || "";

    $("#moodSaved").textContent = "";
}


$("#moodSelect").addEventListener("change", () => {

    const moods = readStorage("lifeOSMoods", {});

    const key = dateKey(selectedDate);

    moods[key] = $("#moodSelect").value;

    saveStorage("lifeOSMoods", moods);

    $("#moodSaved").textContent =
        $("#moodSelect").value
            ? T().savedMood
            : "";
});

// ================================
// LANGUAGE SWITCHER
// ================================

function applyLanguage() {

    document.documentElement.lang = language;

    $$("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        const translation = T()[key];

        if (translation !== undefined) {
            element.textContent = translation;
        }
    });

    $$("[data-i18n-placeholder]").forEach(element => {

        const key = element.dataset.i18nPlaceholder;

        element.placeholder = T()[key];
    });

    $("#languageSelect").value = language;

    $("#todayDate").textContent =
        formatDate(today);

    renderAll();
}


$("#languageSelect").addEventListener("change", event => {

    language = event.target.value;

    localStorage.setItem(
        "lifeOSLanguage",
        language
    );

    applyLanguage();
});

// ================================
// MONTH NAVIGATION
// ================================

$("#prevMonth").addEventListener("click", () => {

    displayedMonth--;

    if (displayedMonth < 0) {

        displayedMonth = 11;

        displayedYear--;
    }

    renderCalendar();
});


$("#nextMonth").addEventListener("click", () => {

    displayedMonth++;

    if (displayedMonth > 11) {

        displayedMonth = 0;

        displayedYear++;
    }

    renderCalendar();
});


// ================================
// SIDEBAR NAVIGATION
// ================================

$$(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        $$(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// ================================
// RENDER EVERYTHING
// ================================

function renderAll() {

    renderCalendar();

    renderSchedule();

    renderTasks();

    renderHabits();

    loadMood();

    renderGoals();

    updateStats();
}

// INITIALIZE

applyLanguage();
