
/*
    MY LIGHT CURVE
    Variable Star Database

    참고 자료:
    AAVSO International Variable Star Index (VSX)
    https://vsx.aavso.org/vsx/index.php?view=about.vartypes

    본 프로그램은 실제 변광성 중 15가지 유형을
    선정하여 구성한 천문학 교육 프로그램입니다.

    profile 배열의 지표 순서:

    1. 규칙성
       밝기 변화 패턴이 일정하게 반복되는 정도

    2. 변화 속도
       대표적인 밝기 변화가 진행되는 시간 척도

    3. 진폭
       대표적인 밝기 변화의 크기

    4. 돌발성
       갑작스럽거나 예측하기 어려운 변화의 정도

    5. 외부 영향
       동반성이나 항성 주변 물질이
       관측 밝기 변화에 관여하는 정도

    6. 회복 속도
       변화 이후 기준 밝기 또는 이전 밝기 상태로
       돌아오는 상대적인 속도

    각 지표는 1~5점의 교육용 모형 점수입니다.
    실제 관측값에서 직접 산출한 수치가 아니며,
    천문학적으로 공인된 분류 지표도 아닙니다.

    회복 속도처럼 모든 변광성에 동일하게 적용하기
    어려운 지표는 대표적인 밝기 변화의 시간 척도를
    참고하여 교육적 비유를 위한 점수로 설정했습니다.

    행동 특성과 변광성의 연결은 교육적 비유이며,
    과학적으로 검증된 심리 진단을 의미하지 않습니다.
*/

const starTypes = [
    {
        id: "DCEP",
        name: "세페이드형 변광성",
        english: "Classical Cepheid",
        category: "맥동 변광성",
        example: "Delta Cephei",
        subtitle: "자신만의 리듬으로 빛나는 별",
        color: "#FFD69A",
        mechanism: "항성의 주기적인 팽창과 수축",
        pattern: "규칙적이고 비대칭적인 밝기 변화",
        personality: "자신만의 일정한 리듬을 유지하며 꾸준히 나아가는 유형이에요.",
        profile: [5, 3, 3, 1, 1, 3]
    },
    {
        id: "RR",
        name: "거문고자리 RR형 변광성",
        english: "RR Lyrae Variable",
        category: "맥동 변광성",
        example: "RR Lyrae",
        subtitle: "빠르고 일정한 리듬을 가진 별",
        color: "#F5E4CC",
        mechanism: "수평가지 항성의 방사형 맥동",
        pattern: "짧은 주기의 반복적인 밝기 변화",
        personality: "빠르게 행동하면서도 자신만의 규칙을 유지하는 유형이에요.",
        profile: [5, 5, 3, 1, 1, 4]
    },
    {
        id: "M",
        name: "미라형 변광성",
        english: "Mira Variable",
        category: "맥동 변광성",
        example: "Mira",
        subtitle: "오랜 시간 깊은 빛을 만들어 내는 별",
        color: "#E87965",
        mechanism: "진화한 적색거성의 큰 진폭 맥동",
        pattern: "긴 주기와 큰 밝기 변화",
        personality: "천천히 몰입하고 좋아하는 일에 깊은 열정을 보여 주는 유형이에요.",
        profile: [4, 1, 5, 1, 1, 1]
    },
    {
        id: "SR",
        name: "준규칙형 변광성",
        english: "Semiregular Variable",
        category: "맥동 변광성",
        example: "Mu Cephei (SRC형)",
        subtitle: "규칙과 자유 사이에서 빛나는 별",
        color: "#FF9D79",
        mechanism: "거성 또는 초거성의 복합적인 맥동",
        pattern: "주기적 변화와 불규칙한 변화의 공존",
        personality: "자신만의 계획을 유지하면서도 상황에 유연하게 대응하는 유형이에요.",
        profile: [3, 2, 3, 2, 1, 2]
    },
    {
        id: "DSCT",
        name: "방패자리 δ형 변광성",
        english: "Delta Scuti Variable",
        category: "맥동 변광성",
        example: "Delta Scuti",
        subtitle: "여러 리듬이 어우러지는 별",
        color: "#D6E8FF",
        mechanism: "방사형 및 비방사형 맥동",
        pattern: "짧은 주기의 복합적인 밝기 변화",
        personality: "여러 관심사를 빠르고 섬세하게 탐구하는 유형이에요.",
        profile: [4, 5, 1, 2, 1, 4]
    },
    {
        id: "L",
        name: "느린 불규칙형 변광성",
        english: "Slow Irregular Variable",
        category: "불규칙 변광성",
        example: "CO Cygni (LB형)",
        subtitle: "정해진 리듬 없이 자유롭게 빛나는 별",
        color: "#E8A078",
        mechanism: "불규칙한 맥동과 대기 변화 등이 관여할 수 있으나 원인이 명확하지 않은 경우도 있음",
        pattern: "뚜렷한 주기가 없는 느린 밝기 변화",
        personality: "정해진 틀보다 자신만의 자유로운 흐름을 선호하는 유형이에요.",
        profile: [1, 1, 3, 3, 1, 2]
    },
    {
        id: "UV",
        name: "플레어별",
        english: "Flare Star",
        category: "분출 변광성",
        example: "UV Ceti",
        subtitle: "순간적으로 강렬하게 빛나는 별",
        color: "#FF795D",
        mechanism: "항성의 자기 활동과 플레어",
        pattern: "갑작스러운 증광과 이후의 감소",
        personality: "흥미로운 일을 발견하면 순간적으로 강한 열정을 발휘하는 유형이에요.",
        profile: [1, 5, 4, 5, 1, 5]
    },
    {
        id: "RCB",
        name: "북쪽왕관자리 R형 변광성",
        english: "R Coronae Borealis Variable",
        category: "분출 변광성",
        example: "R Coronae Borealis",
        subtitle: "고요한 시간 속에서 다시 빛나는 별",
        color: "#E8C68D",
        mechanism: "항성 주변의 탄소 먼지 형성에 의한 별빛 차단",
        pattern: "급격한 감광과 느린 밝기 회복",
        personality: "때때로 혼자만의 시간을 가지며 자신의 속도로 일상에 돌아오는 유형이에요.",
        profile: [2, 4, 5, 5, 5, 1]
    },
    {
        id: "SDOR",
        name: "황새치자리 S형 변광성",
        english: "S Doradus Variable",
        category: "분출 변광성",
        example: "S Doradus",
        subtitle: "오랜 시간 새로운 모습을 보여 주는 별",
        color: "#91C9FF",
        mechanism: "항성 대기와 항성풍의 변화",
        pattern: "장기간에 걸친 밝기 변화",
        personality: "시간이 흐르면서 관심과 활동 방식이 크게 발전하는 유형이에요.",
        profile: [1, 1, 4, 3, 2, 1]
    },
    {
        id: "GCAS",
        name: "카시오페이아자리 γ형 변광성",
        english: "Gamma Cassiopeiae Variable",
        category: "분출 변광성",
        example: "Gamma Cassiopeiae",
        subtitle: "주변에 새로운 흐름을 만들어 내는 별",
        color: "#A9C8FF",
        mechanism: "빠르게 회전하는 항성 주변의 가스 원반 변화",
        pattern: "불규칙한 증광과 감광",
        personality: "자신을 둘러싼 환경을 능동적으로 변화시키는 유형이에요.",
        profile: [2, 3, 3, 4, 5, 2]
    },
    {
        id: "UG",
        name: "왜소신성",
        english: "Dwarf Nova",
        category: "격변 변광성",
        example: "U Geminorum",
        subtitle: "준비의 시간을 지나 강렬하게 빛나는 별",
        color: "#C4BAFF",
        mechanism: "백색왜성 주변 강착 원반의 불안정성",
        pattern: "간헐적으로 반복되는 급격한 증광",
        personality: "충분한 준비를 거친 뒤 집중적으로 능력을 발휘하는 유형이에요.",
        profile: [3, 4, 5, 4, 5, 3]
    },
    {
        id: "BY",
        name: "용자리 BY형 변광성",
        english: "BY Draconis Variable",
        category: "회전 변광성",
        example: "BY Draconis",
        subtitle: "시간에 따라 다양한 모습을 보여 주는 별",
        color: "#F0B18A",
        mechanism: "항성 표면의 흑점과 자전",
        pattern: "준주기적인 밝기 변화",
        personality: "익숙해질수록 자연스럽게 여러 모습을 보여 주는 유형이에요.",
        profile: [4, 3, 2, 2, 1, 3]
    },
    {
        id: "ACV",
        name: "사냥개자리 α²형 변광성",
        english: "Alpha2 Canum Venaticorum Variable",
        category: "회전 변광성",
        example: "Alpha2 Canum Venaticorum",
        subtitle: "섬세하고 독특한 빛을 가진 별",
        color: "#B4C7FF",
        mechanism: "불균일한 표면 원소 분포와 자전",
        pattern: "작은 진폭의 규칙적인 밝기 변화",
        personality: "자신만의 개성과 관심사를 꾸준하고 섬세하게 표현하는 유형이에요.",
        profile: [5, 2, 1, 1, 1, 3]
    },
    {
        id: "EA",
        name: "알골형 식변광성",
        english: "Algol-type Eclipsing Binary",
        category: "식쌍성",
        example: "Algol",
        subtitle: "특별한 순간에 변화를 보여 주는 별",
        color: "#DCE7FF",
        mechanism: "쌍성계에서 발생하는 주기적인 식",
        pattern: "평소 일정한 밝기와 주기적인 감광",
        personality: "평소에는 일정한 모습을 유지하지만 특정 상황에 뚜렷하게 반응하는 유형이에요.",
        profile: [5, 4, 3, 2, 5, 4]
    },
    {
        id: "EB",
        name: "거문고자리 β형 식변광성",
        english: "Beta Lyrae Variable",
        category: "식쌍성",
        example: "Beta Lyrae",
        subtitle: "서로의 영향 속에서 빛나는 별",
        color: "#9BB8F5",
        mechanism: "쌍성의 식과 조석력에 의한 형태 변형",
        pattern: "연속적이고 주기적인 밝기 변화",
        personality: "주변 사람들과 지속적으로 상호작용하며 함께 변화하는 유형이에요.",
        profile: [5, 3, 3, 1, 5, 3]
    }
];

