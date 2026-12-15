
const dimensions = [
    "규칙성",
    "변화 속도",
    "진폭",
    "돌발성",
    "외부 영향",
    "회복 속도"
];

const questions = [
    {
        text: "나는 일정한 생활 패턴을 유지하는 편이다.",
        axis: 0
    },
    {
        text: "새로운 관심사가 생기면 빠르게 행동으로 옮기는 편이다.",
        axis: 1
    },
    {
        text: "좋아하는 일을 할 때 나의 열정이 뚜렷하게 드러난다.",
        axis: 2
    },
    {
        text: "미리 계획하지 않았던 일을 즉흥적으로 시작하는 편이다.",
        axis: 3
    },
    {
        text: "주변 사람이나 환경에 따라 나의 활동 방식이 달라지는 편이다.",
        axis: 4
    },
    {
        text: "예상하지 못한 일이 생겨도 비교적 빠르게 평소의 리듬으로 돌아온다.",
        axis: 5
    },
    {
        text: "일정한 계획이나 나만의 루틴이 있을 때 편안함을 느낀다.",
        axis: 0
    },
    {
        text: "상황이 달라지면 행동 방식을 빠르게 전환하는 편이다.",
        axis: 1
    },
    {
        text: "관심 있는 일과 그렇지 않은 일에서 활동량의 차이가 큰 편이다.",
        axis: 2
    },
    {
        text: "갑자기 떠오른 아이디어를 바로 실행하는 경우가 많다.",
        axis: 3
    },
    {
        text: "함께하는 사람에 따라 나의 행동 방식이 달라지기도 한다.",
        axis: 4
    },
    {
        text: "일정이 흐트러져도 비교적 빠르게 기존 생활 패턴을 되찾는다.",
        axis: 5
    },
    {
        text: "나의 일상적인 행동에는 반복되는 패턴이 있는 편이다.",
        axis: 0
    },
    {
        text: "한 가지 활동에서 다른 활동으로 빠르게 전환할 수 있다.",
        axis: 1
    },
    {
        text: "흥미로운 일이 생기면 평소보다 훨씬 적극적으로 참여한다.",
        axis: 2
    },
    {
        text: "나의 활동 계획은 순간적으로 떠오른 생각에 따라 바뀌기도 한다.",
        axis: 3
    },
    {
        text: "주변 분위기의 변화가 나의 활동에 영향을 주는 편이다.",
        axis: 4
    },
    {
        text: "새롭거나 낯선 경험을 한 뒤에도 빠르게 평소의 상태로 돌아오는 편이다.",
        axis: 5
    }
];

const choices = [
    { label: "전혀 그렇지 않다", value: 1 },
    { label: "그렇지 않은 편이다", value: 2 },
    { label: "보통이다", value: 3 },
    { label: "그런 편이다", value: 4 },
    { label: "매우 그렇다", value: 5 }
];

let currentQuestion = 0;
let answers = new Array(questions.length).fill(null);
let resultData = null;


// 화면 전환
function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo(0, 0);
}


// 검사 안내 화면
function showGuide() {
    showScreen("guide-screen");
}


// 검사 시작
function startTest() {
    currentQuestion = 0;
    answers = new Array(questions.length).fill(null);
    resultData = null;

    showScreen("question-screen");
    renderQuestion();
}


// 현재 문항 표시
function renderQuestion() {
    const question = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("question-text").textContent =
        question.text;

    document.getElementById("progress-fill").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    const container = document.getElementById("answer-options");
    container.innerHTML = "";

    choices.forEach(choice => {
        const button = document.createElement("button");

        button.className = "answer-button";
        button.textContent = choice.label;

        if (answers[currentQuestion] === choice.value) {
            button.classList.add("selected");
        }

        button.onclick = () => selectAnswer(choice.value);

        container.appendChild(button);
    });

    document.getElementById("previous-button").disabled =
        currentQuestion === 0;

    const nextButton = document.getElementById("next-button");

    nextButton.disabled = answers[currentQuestion] === null;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "나의 변광성 확인하기"
            : "다음 문항";
}


// 응답 선택
function selectAnswer(value) {
    answers[currentQuestion] = value;
    renderQuestion();
}


// 다음 문항
function nextQuestion() {
    if (answers[currentQuestion] === null) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        calculateResult();
    }
}


// 이전 문항
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
}


// 6가지 지표의 평균 점수 계산
function calculateProfile() {
    const totals = new Array(6).fill(0);
    const counts = new Array(6).fill(0);

    questions.forEach((question, index) => {
        totals[question.axis] += answers[index];
        counts[question.axis]++;
    });

    return totals.map((total, index) => {
        return total / counts[index];
    });
}


// 유클리드 거리 계산
function calculateDistance(profileA, profileB) {
    let sum = 0;

    for (let i = 0; i < profileA.length; i++) {
        sum += Math.pow(profileA[i] - profileB[i], 2);
    }

    return Math.sqrt(sum);
}


// 변광성 유형 분류
function calculateResult() {
    if (answers.some(answer => answer === null)) return;

    const userProfile = calculateProfile();

    const ranking = starTypes.map(star => {
        return {
            star: star,
            distance: calculateDistance(
                userProfile,
                star.profile
            )
        };
    });

    ranking.sort((a, b) => a.distance - b.distance);

    resultData = {
        profile: userProfile,
        bestMatch: ranking[0],
        ranking: ranking
    };

    renderResult();
}


// 최종 결과 화면 표시
function renderResult() {
    const star = resultData.bestMatch.star;

    document.getElementById("result-name").textContent =
        star.name;

    document.getElementById("result-english").textContent =
        star.english;

    document.getElementById("result-subtitle").textContent =
        star.subtitle;

    document.getElementById("result-category").textContent =
        star.category;

    document.getElementById("result-personality").textContent =
        star.personality;

    document.getElementById("result-mechanism").textContent =
        star.mechanism;

    document.getElementById("result-pattern").textContent =
        star.pattern;

    document.getElementById("result-example").textContent =
        star.example;

    document.getElementById("result-star").style.setProperty(
        "--star-color",
        star.color
    );

    renderProfile();

    showScreen("result-screen");
}


// 사용자 응답 지표 시각화
function renderProfile() {
    const container = document.getElementById("profile-chart");

    container.innerHTML = "";

    dimensions.forEach((dimension, index) => {
        const score = resultData.profile[index];

        const row = document.createElement("div");
        row.className = "profile-row";

        row.innerHTML = `
            <div class="profile-label">
                <span>${dimension}</span>
                <span>${score.toFixed(1)} / 5</span>
            </div>
            <div class="profile-track">
                <div class="profile-fill"
                     style="width: ${score / 5 * 100}%">
                </div>
            </div>
        `;

        container.appendChild(row);
    });
}


// 변광성 도감
function showEncyclopedia() {
    const container = document.getElementById("star-list");

    container.innerHTML = "";

    starTypes.forEach(star => {
        const card = document.createElement("button");

        card.className = "star-card";

        card.innerHTML = `
            <div class="mini-star"
                 style="--star-color: ${star.color}">
            </div>
            <h3>${star.name}</h3>
            <p>${star.english}</p>
            <span>${star.category}</span>
        `;

        card.onclick = () => showStarDetail(star.id);

        container.appendChild(card);
    });

    showScreen("encyclopedia-screen");
}


// 도감의 개별 변광성 상세 정보
function showStarDetail(id) {
    const star = starTypes.find(item => item.id === id);

    if (!star) return;

    document.getElementById("detail-content").innerHTML = `
        <div class="detail-star"
             style="--star-color: ${star.color}">
        </div>
        <h2>${star.name}</h2>
        <p>${star.english}</p>
        <h3>변광성 분류</h3>
        <p>${star.category}</p>
        <h3>변광의 물리적 원인</h3>
        <p>${star.mechanism}</p>
        <h3>밝기 변화의 특징</h3>
        <p>${star.pattern}</p>
        <h3>대표 천체</h3>
        <p>${star.example}</p>
    `;

    showScreen("detail-screen");
}


// 처음 화면으로 돌아가기
function goHome() {
    showScreen("home-screen");
}


// 이전 검사 결과 다시 보기
function backToResult() {
    if (resultData) {
        renderResult();
    } else {
        goHome();
    }
}


// ========================================
// 검사 문항 및 분류 알고리즘 최종 보완
// ========================================


// 변화 속도와 돌발성 문항의 의미 중복 완화

questions[1].text =
    "하던 일을 마치고 새로운 활동을 시작하기까지 걸리는 시간이 짧은 편이다.";


// 진폭 지표의 의미 명확화

questions[2].text =
    "관심의 정도에 따라 활동에 참여하는 강도가 크게 달라지는 편이다.";


// ========================================
// 최소 거리 동점 유형 확인
// ========================================

const previousCalculateResult = calculateResult;

calculateResult = function () {

    if (answers.some(answer => answer === null)) return;

    previousCalculateResult();

    if (!resultData) return;

    const minimumDistance =
        resultData.ranking[0].distance;

    resultData.tiedMatches =
        resultData.ranking.filter(item =>

            Math.abs(
                item.distance - minimumDistance
            ) < 0.00000001

        );

    renderResult();

};


// ========================================
// 동점 결과 및 분류 기준 안내
// ========================================

const previousRenderResultFinal = renderResult;

renderResult = function () {

    previousRenderResultFinal();

    const oldNotice =
        document.getElementById("classification-notice");

    if (oldNotice) {
        oldNotice.remove();
    }

    const notice = document.createElement("div");

    notice.id = "classification-notice";
    notice.className = "information-card";

    const tiedMatches =
        resultData.tiedMatches || [];

    let tieContent = "";

    if (tiedMatches.length > 1) {

        const names = tiedMatches.map(
            item => item.star.name
        ).join(", ");

        tieContent = `

            <h3>✦ 동일한 거리를 가진 변광성</h3>

            <p>
                ${names}
            </p>

            <p class="small-text">
                위 유형들은 사용자의 특성 벡터와
                동일한 최소 유클리드 거리를 가집니다.
                현재 화면에는 데이터 배열에서
                먼저 등장하는 유형을 대표로 표시했습니다.
                다른 공동 결과도 변광성 도감에서
                확인할 수 있습니다.
            </p>

        `;

    }

    notice.innerHTML = `

        ${tieContent}

        <h3>✦ 결과는 어떻게 결정되었을까요?</h3>

        <p>
            18개 문항의 응답을 바탕으로
            여섯 가지 특성의 평균 점수를 계산했습니다.
            이후 사용자의 특성 벡터와
            15종의 변광성 특성 벡터 사이의
            유클리드 거리를 비교하여
            가장 가까운 유형을 선택했습니다.
        </p>

        <p class="small-text">

            여섯 가지 지표는 동일한 가중치로
            계산되었습니다.

            변광성별 특성 점수는 실제 관측값이 아닌
            교육용 모형 점수이며,
            결과는 천문학적 특성과 인간의 행동을
            연결한 교육적 비유입니다.

            실제 성격 유형이나 심리적 특성을
            과학적으로 진단하는 검사가 아닙니다.

        </p>

    `;

    const profileChart =
        document.getElementById("profile-chart");

    if (profileChart) {

        const profilePanel =
            profileChart.closest(".information-card");

        if (profilePanel) {

            profilePanel.after(notice);

        } else {

            profileChart.after(notice);

        }

    }

};