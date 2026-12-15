
const scienceData = {

    DCEP: {
        structure: "고전적 세페이드 변광성은 주계열 단계를 벗어나 진화한 비교적 젊고 질량이 큰 항성입니다. 헤르츠스프룽·러셀도의 불안정대에 위치하며, 주기적으로 반지름과 표면 온도가 변화합니다.",

        physics: "세페이드의 맥동은 주로 카파 메커니즘에 의해 유지됩니다. 항성 내부의 헬륨 부분 이온화층이 압축되면 불투명도가 증가하여 복사 에너지가 일시적으로 갇힙니다. 이에 따라 압력이 증가하고 항성이 팽창합니다. 팽창하면서 해당 층의 온도와 불투명도가 감소하면 에너지가 방출되고, 중력에 의해 다시 수축합니다. 이러한 과정이 반복되면서 지속적인 맥동이 나타납니다.",

        period: "대체로 1~100일 규모",

        amplitude: "가시광에서 대체로 0.1~2 mag 규모",

        formula: "L = 4πR²σT⁴",

        formulaMeaning: "항성의 복사 광도는 반지름의 제곱과 유효 온도의 네제곱에 비례합니다. 따라서 맥동에 따른 반지름과 온도의 변화는 광도 변화로 이어집니다.",

        curve: "기본 모드 세페이드는 흔히 빠르게 밝아지고 비교적 천천히 어두워지는 비대칭적 광도곡선을 나타냅니다. 다만 맥동 모드와 주기에 따라 곡선의 형태가 달라집니다.",

        research: "세페이드의 맥동 주기와 평균 절대등급 사이에는 주기-광도 관계가 성립합니다. 이를 이용하여 외부 은하까지의 거리를 측정하고 우주 거리 사다리를 구축할 수 있습니다.",

        analogy: "반복적으로 나타나는 안정적인 맥동 주기를 일상에서 일정한 행동 패턴을 유지하는 특성에 비유했습니다."
    },


    RR: {
        structure: "거문고자리 RR형 변광성은 일반적으로 나이가 많고 질량이 비교적 작은 수평가지 항성입니다. 중심부에서는 헬륨 핵융합이 진행되며, 구상성단과 은하 헤일로에서 많이 발견됩니다.",

        physics: "항성 내부의 부분 이온화층에서 발생하는 카파 메커니즘이 방사형 맥동을 유지합니다. 항성 전체가 주기적으로 팽창하고 수축하면서 표면 온도와 복사 광도가 변화합니다. 일부 천체에서는 맥동 진폭과 위상이 장기적으로 변하는 블라즈코 효과도 나타납니다.",

        period: "약 0.2~1.2일",

        amplitude: "약 0.2~2 mag (V 대역)",

        formula: "P ∝ 1 / √ρ̄",

        formulaMeaning: "방사형 맥동의 주기는 항성의 평균 밀도와 관련됩니다. 평균 밀도가 높을수록 일반적으로 동역학적 시간 척도가 짧아집니다.",

        curve: "RRab형은 빠른 증광과 느린 감광을 보이는 경우가 많고, RRc형은 상대적으로 사인곡선에 가까운 형태를 나타냅니다.",

        research: "오래된 항성 집단의 거리와 구조를 연구하는 데 활용됩니다. 특히 구상성단과 우리 은하 헤일로의 공간 분포를 파악하는 데 중요합니다.",

        analogy: "짧은 시간 척도에서 규칙적으로 반복되는 맥동을 빠른 행동 전환과 일정한 생활 리듬에 비유했습니다."
    },


    M: {
        structure: "미라형 변광성은 항성 진화의 후기인 점근거성가지(AGB)에 위치하는 차갑고 거대한 항성입니다. 중심부의 탄소·산소 핵 주변에 헬륨 및 수소 핵융합층이 존재합니다.",

        physics: "항성 외층에서 큰 진폭의 방사형 맥동이 발생하면서 반지름과 온도가 변화합니다. 맥동으로 형성된 충격파는 항성 대기의 구조에도 영향을 줍니다. 산화티타늄과 같은 분자의 흡수 특성이 온도에 따라 달라지므로 가시광에서 매우 큰 밝기 변화가 나타날 수 있습니다.",

        period: "약 80~1,000일 규모",

        amplitude: "가시광에서 2.5 mag 초과",

        formula: "Fmax / Fmin = 10^(0.4Δm)",

        formulaMeaning: "변광 진폭이 2.5등급이면 최대 밝기는 최소 밝기의 10배입니다. 등급 차이는 실제 밝기의 비율을 로그 척도로 나타냅니다.",

        curve: "긴 시간에 걸쳐 밝기가 크게 증가하고 감소하는 곡선이 나타납니다. 주기마다 최대 밝기와 곡선 형태가 조금씩 달라질 수 있습니다.",

        research: "항성 진화 후기의 질량 손실과 먼지 형성, 성간 물질의 공급 과정을 연구하는 데 활용됩니다.",

        analogy: "긴 변광 주기와 큰 진폭을 충분한 시간을 들여 몰입하고 관심 분야에서 큰 열정을 표현하는 특성에 비유했습니다."
    },


    SR: {
        structure: "준규칙형 변광성은 주로 진화한 거성 또는 초거성입니다. 넓은 항성 외층과 복잡한 대류 구조를 가지는 경우가 많습니다.",

        physics: "여러 맥동 모드가 동시에 존재하거나 맥동 진폭이 시간에 따라 달라지면서 완전히 일정하지 않은 밝기 변화가 발생합니다. 대류와 항성 대기의 변화도 광도곡선에 영향을 줄 수 있습니다.",

        period: "약 20~2,000일 이상",

        amplitude: "일반적으로 1~2 mag (V 대역)",

        formula: "F(t) = F₀ + Σ Aᵢ sin(2πt/Pᵢ + φᵢ)",

        formulaMeaning: "서로 다른 주기와 진폭을 가진 여러 진동을 합성하면 단일 사인곡선보다 복잡한 밝기 변화가 나타납니다.",

        curve: "반복되는 경향은 존재하지만 최대 밝기, 최소 밝기, 변화 간격이 일정하지 않을 수 있습니다.",

        research: "거성과 초거성의 맥동 모드, 대류, 항성 외층의 물리적 구조를 연구하는 데 활용됩니다.",

        analogy: "일정한 주기성이 존재하면서도 불규칙한 변화가 나타나는 특성을 계획성과 유연성이 공존하는 행동에 비유했습니다."
    },


    DSCT: {
        structure: "방패자리 델타형 변광성은 주로 A형 또는 F형의 주계열성 및 준거성 등에 해당하며, 헤르츠스프룽·러셀도의 불안정대에 위치합니다.",

        physics: "헬륨 부분 이온화층의 카파 메커니즘 등이 맥동을 유발합니다. 항성 전체가 팽창하고 수축하는 방사형 맥동뿐 아니라 표면의 서로 다른 영역이 다른 위상으로 진동하는 비방사형 맥동도 나타납니다. 여러 진동 모드의 중첩은 복합적인 광도곡선을 형성합니다.",

        period: "약 0.01~0.2일 (14분~4.8시간)",

        amplitude: "약 0.003~0.9 mag (V 대역)",

        formula: "f = 1 / P",

        formulaMeaning: "진동수는 주기의 역수입니다. 광도곡선의 주파수 성분을 분석하면 항성에 존재하는 여러 맥동 모드를 구별할 수 있습니다.",

        curve: "짧은 주기의 여러 진동이 중첩되어 밝기가 빠르고 복잡하게 변화합니다. 단일 맥동 모드가 우세한 천체도 존재합니다.",

        research: "성진학을 통해 항성 내부의 밀도 분포, 자전 및 진화 상태를 추론하는 데 활용됩니다.",

        analogy: "짧은 주기와 여러 진동 모드의 공존을 다양한 관심사를 빠르고 섬세하게 탐구하는 행동에 비유했습니다."
    },


    L: {
        structure: "느린 불규칙형 변광성에는 주로 차갑고 진화한 거성과 초거성이 포함됩니다. 관측 자료에서 명확한 주기성이 확인되지 않는다는 점이 중요한 분류 기준입니다.",

        physics: "항성의 불규칙한 맥동, 대류, 대기 구조의 변화 등이 밝기 변화에 관여할 수 있습니다. 다만 모든 천체의 변광 원인이 동일하게 규명된 것은 아닙니다. 관측 기간이 부족하여 주기성을 발견하지 못한 경우도 고려해야 합니다.",

        period: "명확한 반복 주기가 확인되지 않음",

        amplitude: "천체 및 관측 파장에 따라 다름",

        formula: "σ² = Σ(Fᵢ − F̄)² / N",

        formulaMeaning: "밝기 측정값의 분산을 계산하면 일정한 주기가 없는 경우에도 변화의 크기를 정량적으로 비교할 수 있습니다.",

        curve: "밝기가 완만하고 불규칙하게 변화하며 뚜렷한 반복 패턴이 나타나지 않습니다.",

        research: "장기간 관측을 통해 숨겨진 주기성을 탐색하고 준규칙형 변광성과의 분류 경계를 연구할 수 있습니다.",

        analogy: "뚜렷한 반복 주기가 확인되지 않는 광도곡선을 고정된 계획보다 자유로운 활동 흐름을 선호하는 특성에 비유했습니다."
    },


    UV: {
        structure: "플레어별은 주로 강한 자기 활동을 보이는 차갑고 질량이 작은 주계열성입니다. 특히 적색왜성에서 활발한 플레어가 관측됩니다.",

        physics: "항성 내부의 대류와 자전은 자기장 형성에 관여합니다. 자기력선의 구조가 변화하면서 자기 에너지가 축적되고, 자기 재결합이 발생하면 에너지가 빠르게 방출됩니다. 이 과정에서 플라스마가 가열되고 다양한 파장의 복사가 증가하여 갑작스러운 증광이 나타납니다.",

        period: "개별 플레어는 수 분~수 시간 규모",

        amplitude: "관측 파장과 플레어의 에너지에 따라 크게 다름",

        formula: "uB = B² / (2μ₀)",

        formulaMeaning: "자기장의 에너지 밀도는 자기장 세기의 제곱에 비례합니다. 플레어는 축적된 자기 에너지 일부가 다른 형태의 에너지로 전환되는 현상입니다.",

        curve: "밝기가 매우 빠르게 증가한 뒤 상대적으로 완만하게 감소합니다. 발생 간격과 진폭은 일정하지 않습니다.",

        research: "항성의 자기 활동과 우주 환경을 연구하며, 외계행성 대기에 미치는 고에너지 복사의 영향을 분석하는 데 중요합니다.",

        analogy: "짧은 시간 동안 강한 증광이 나타나는 현상을 흥미로운 활동에 순간적으로 높은 집중력과 열정을 보이는 특성에 비유했습니다."
    },


    RCB: {
        structure: "북쪽왕관자리 R형 변광성은 수소가 부족하고 헬륨과 탄소가 풍부한 고광도 항성입니다. 일부는 백색왜성의 병합으로 형성되었을 가능성이 제시됩니다.",

        physics: "항성 주변에서 탄소 먼지가 형성되어 관측자의 시선 방향을 가리면 별빛이 흡수되거나 산란되어 겉보기 밝기가 급격히 감소합니다. 먼지 구름이 이동하고 희석되면서 차광 효과가 줄어들면 밝기가 서서히 회복됩니다. 항성 자체의 맥동도 함께 관측될 수 있습니다.",

        period: "감광 사건은 비주기적이며 수개월 이상 지속 가능",

        amplitude: "약 1~9 mag (V 대역)",

        formula: "F = F₀e^(−τ)",

        formulaMeaning: "먼지의 광학적 깊이 τ가 증가할수록 관측되는 빛의 세기는 감소합니다. 관측 밝기의 감소가 반드시 항성 자체의 광도 감소를 의미하지는 않습니다.",

        curve: "평소 밝기를 유지하다 갑작스럽게 어두워지며, 이후 비교적 긴 시간에 걸쳐 밝기를 회복합니다.",

        research: "탄소 먼지의 생성과 항성 진화 후기의 질량 손실, 백색왜성 병합 가능성을 연구하는 데 활용됩니다.",

        analogy: "갑작스러운 감광과 느린 회복을 활동량이 변화한 뒤 자신만의 속도로 기존 일상에 돌아오는 특성에 비유했습니다."
    },


    SDOR: {
        structure: "황새치자리 S형 변광성은 매우 밝고 질량이 큰 진화한 항성으로, 청색고광도변광성(LBV)의 대표적인 유형입니다.",

        physics: "항성 대기와 강한 항성풍의 구조가 변화하면서 유효 온도와 관측되는 가시광 밝기가 달라집니다. 일반적인 S Doradus형 변화에서는 항성의 전체 복사 광도가 비교적 일정하더라도 에너지의 파장별 분포가 달라질 수 있습니다. 강력한 복사압과 항성 대기의 불안정성도 관련됩니다.",

        period: "수개월~수십 년 규모의 장기 변화",

        amplitude: "약 1~7 mag (V 대역, 넓은 분류 범위)",

        formula: "LEdd = 4πGMc / κ",

        formulaMeaning: "에딩턴 광도는 이상화된 조건에서 바깥쪽 복사력과 안쪽 중력이 균형을 이루는 광도입니다. 고광도 항성의 대기 안정성과 질량 손실을 이해하는 데 중요한 개념입니다.",

        curve: "장기간에 걸쳐 밝기가 증가하거나 감소하며 변화 간격과 진폭은 일정하지 않을 수 있습니다.",

        research: "고질량 항성의 질량 손실과 항성 진화 후기의 불안정성, 초신성 이전의 진화 경로를 연구하는 데 활용됩니다.",

        analogy: "오랜 시간에 걸쳐 관측되는 큰 밝기 변화를 장기적으로 관심 분야와 활동 방식이 변화하는 특성에 비유했습니다."
    },


    GCAS: {
        structure: "카시오페이아자리 감마형 변광성은 일반적으로 빠르게 자전하는 B형 방출선 항성으로, 항성 주변에 가스 원반이 형성될 수 있습니다.",

        physics: "항성에서 방출된 물질이 적도 부근에 가스 원반을 형성합니다. 원반의 밀도와 크기, 물질 분포가 변화하면 원반 자체의 복사와 별빛의 흡수 및 산란이 달라집니다. 관측 방향에 따라 증광 또는 감광이 나타날 수 있습니다.",

        period: "일정한 반복 주기가 없는 경우가 많음",

        amplitude: "원반의 상태와 관측 방향에 따라 다름",

        formula: "vK = √(GM/r)",

        formulaMeaning: "케플러 회전 속도는 중심 항성의 질량과 원반 내 위치에 따라 결정됩니다. 실제 원반의 물질 분포는 점성과 질량 공급의 영향도 받습니다.",

        curve: "가스 원반의 성장과 소멸 과정에 따라 불규칙한 증광 및 감광이 나타납니다.",

        research: "고속 자전 항성의 각운동량 전달과 질량 방출, 항성 주변 원반의 형성 및 진화를 연구하는 데 활용됩니다.",

        analogy: "항성과 주변 가스 원반의 상호작용을 자신이 속한 환경과 상호작용하며 활동 방식을 변화시키는 특성에 비유했습니다."
    },


    UG: {
        structure: "왜소신성은 백색왜성과 질량을 전달하는 동반성으로 이루어진 근접 쌍성계입니다. 동반성에서 흘러나온 물질은 백색왜성 주변에 강착 원반을 형성합니다.",

        physics: "동반성이 로슈엽을 채우면 물질이 백색왜성 방향으로 이동합니다. 강착 원반에 물질이 축적되면서 온도와 밀도가 변화하고, 수소의 부분 이온화와 관련된 열적·점성 불안정성이 발생할 수 있습니다. 이에 따라 원반의 강착률이 증가하면서 중력 위치 에너지가 열과 복사 에너지로 전환되어 밝기가 급격히 증가합니다. 이후 원반이 냉각되면서 다시 평상시 밝기로 돌아옵니다. 이러한 증광은 고전적 신성의 열핵 폭발과는 다른 현상입니다.",

        period: "증광 간격은 수 일~수개월 이상으로 다양함",

        amplitude: "일반적으로 수 mag 규모",

        formula: "Lacc ≈ GMṀ / R",

        formulaMeaning: "강착으로 방출될 수 있는 에너지는 중심 천체의 질량과 강착률에 비례하고 반지름에 반비례합니다. 실제 원반의 복사 광도는 에너지 분배와 경계 조건에 따라 달라집니다.",

        curve: "평소에는 비교적 낮은 밝기를 유지하다가 갑작스럽게 밝아진 뒤 서서히 어두워집니다. 증광 사이의 간격은 일정하지 않을 수 있습니다.",

        research: "강착 원반의 물질 이동과 점성, 각운동량 전달 및 근접 쌍성계의 진화를 연구하는 데 중요한 천체입니다.",

        analogy: "원반에 물질이 축적된 후 강한 증광이 발생하는 과정을 준비 시간을 거친 뒤 집중적으로 능력을 발휘하는 특성에 비유했습니다."
    },


    BY: {
        structure: "용자리 BY형 변광성은 주로 자기 활동이 활발한 K형 및 M형 주계열성입니다. 단독성 또는 쌍성계에서 나타날 수 있습니다.",

        physics: "항성 표면의 강한 자기장은 대류에 의한 에너지 전달을 억제하여 주변보다 온도가 낮은 흑점을 형성할 수 있습니다. 항성이 자전하면서 관측자에게 보이는 흑점의 면적이 달라지면 밝기도 변화합니다. 흑점의 생성과 소멸은 광도곡선의 장기적인 변화로 이어집니다.",

        period: "하루 미만~120일",

        amplitude: "수백분의 1~0.5 mag (V 대역)",

        formula: "F ≈ (1 − f)Fphoto + fFspot",

        formulaMeaning: "관측되는 밝기는 정상적인 광구와 흑점의 밝기를 면적 비율에 따라 합한 값으로 근사할 수 있습니다. f는 관측되는 흑점의 면적 비율입니다.",

        curve: "자전에 따른 준주기적 밝기 변화가 나타나며 흑점 분포의 변화에 따라 진폭과 형태가 달라집니다.",

        research: "항성의 자전 주기와 자기 활동, 흑점의 진화를 연구하는 데 활용됩니다.",

        analogy: "자전에 따라 서로 다른 표면 영역이 보이는 현상을 상황과 시간에 따라 다양한 모습을 표현하는 특성에 비유했습니다."
    },


    ACV: {
        structure: "사냥개자리 알파2형 변광성은 강한 자기장을 가진 화학적으로 특이한 B형 및 A형 주계열성입니다. 표면에 특정 원소가 불균일하게 분포합니다.",

        physics: "복사압과 중력에 의한 원소 확산 과정이 항성 대기의 화학적 조성을 변화시킬 수 있습니다. 강한 자기장은 원소의 공간적 분포에 영향을 주며, 특정 원소가 집중된 영역을 형성합니다. 항성이 자전하면 이러한 영역이 번갈아 관측되면서 파장별 복사량과 스펙트럼이 주기적으로 달라집니다.",

        period: "약 0.5~160일 이상",

        amplitude: "일반적으로 0.01~0.1 mag (V 대역)",

        formula: "φ = (t mod P) / P",

        formulaMeaning: "관측 시간을 자전 주기로 나누어 위상을 계산하면 여러 주기의 관측 자료를 하나의 위상 광도곡선으로 정리할 수 있습니다.",

        curve: "대체로 작은 진폭의 규칙적인 변화가 나타나며 관측 파장에 따라 곡선의 형태가 달라질 수 있습니다.",

        research: "항성 자기장의 구조와 화학적 원소 분포, 항성 대기에서의 확산 현상을 연구하는 데 활용됩니다.",

        analogy: "안정적인 자전 주기와 작은 밝기 변화를 자신만의 관심사와 개성을 꾸준하고 섬세하게 표현하는 특성에 비유했습니다."
    },


    EA: {
        structure: "알골형 식변광성은 두 항성이 서로 공전하는 쌍성계입니다. 관측자의 시선과 공전 궤도면이 적절하게 정렬되어 있을 때 식 현상이 관측됩니다.",

        physics: "한 항성이 다른 항성의 앞을 지나면 뒤쪽 항성의 일부 또는 전체가 가려져 관측 밝기가 감소합니다. 상대적으로 밝은 항성이 가려질 때 주극소가, 어두운 항성이 가려질 때 부극소가 나타나는 경우가 많습니다. 식이 발생하지 않는 구간에서는 비교적 일정한 밝기를 유지합니다.",

        period: "쌍성의 공전 주기에 따라 달라짐",

        amplitude: "항성의 크기, 온도 및 궤도 경사각에 따라 다름",

        formula: "P² = 4π²a³ / [G(M₁ + M₂)]",

        formulaMeaning: "케플러 제3법칙에 따라 쌍성의 공전 주기는 두 항성의 질량 합과 상대 궤도의 긴반지름에 의해 결정됩니다.",

        curve: "평상시 밝기가 비교적 일정하고 식이 발생할 때 뚜렷한 밝기 감소가 나타납니다.",

        research: "광도곡선과 분광 관측을 결합하면 항성의 질량, 반지름, 온도 및 궤도 경사각을 추정할 수 있습니다.",

        analogy: "평상시에는 일정한 밝기를 유지하다 특정 궤도 위상에서 변화하는 모습을 특정 상황에 뚜렷하게 반응하는 행동에 비유했습니다."
    },


    EB: {
        structure: "거문고자리 베타형 식변광성은 서로 가까이 위치한 쌍성으로, 항성의 형태가 조석력에 의해 변형되어 있는 경우가 많습니다.",

        physics: "두 항성 사이의 중력 차이에 의해 항성은 완전한 구형에서 벗어날 수 있습니다. 공전 과정에서 관측자에게 보이는 투영 면적과 표면 밝기의 분포가 달라지고 식 현상도 발생합니다. 일부 계에서는 로슈엽을 통한 질량 전달과 강착 구조가 광도 변화에 추가로 영향을 줍니다.",

        period: "쌍성의 공전 주기에 따라 달라짐",

        amplitude: "식의 깊이와 조석 변형 정도에 따라 다름",

        formula: "atidal ≈ 2GMR / a³",

        formulaMeaning: "동반성에 의한 조석 가속도는 단순한 근사에서 동반성 질량과 항성 반지름에 비례하고 두 천체 사이 거리의 세제곱에 반비례합니다.",

        curve: "식이 발생하지 않는 구간에서도 밝기가 연속적으로 변화합니다. 일반적으로 한 공전 주기 동안 깊이가 서로 다른 두 극소가 나타납니다.",

        research: "근접 쌍성의 조석 상호작용과 질량 전달, 항성의 형태 및 쌍성계 진화를 연구하는 데 활용됩니다.",

        analogy: "두 항성의 지속적인 중력 상호작용을 주변 사람들과 지속적으로 상호작용하며 활동 방식이 변화하는 특성에 비유했습니다."
    }

};


// 느린 불규칙형의 대표 천체는
// 분류 확인 전까지 임의로 지정하지 않음

starTypes.find(star => star.id === "L").example =
    "개별 천체의 분류 확인이 필요함";


// 과학적 설명을 HTML로 구성

function buildScienceContent(star) {

    const info = scienceData[star.id];

    if (!info) return "";

    return `

        <div class="science-section">

            <h3>✦ 천체의 물리적 특성</h3>
            <p>${info.structure}</p>

            <h3>✦ 변광의 물리적 원리</h3>
            <p>${info.physics}</p>

            <div class="science-grid">

                <div class="science-stat">
                    <span>변광 주기 및 시간 척도</span>
                    <strong>${info.period}</strong>
                </div>

                <div class="science-stat">
                    <span>변광 진폭</span>
                    <strong>${info.amplitude}</strong>
                </div>

            </div>

            <p class="small-text">
                위 수치는 유형별 일반적인 범위이며,
                대표 천체의 개별 관측값은 아닙니다.
                변광 진폭은 관측 파장과 천체에 따라 달라집니다.
            </p>

            <h3>✦ 관련 물리 법칙</h3>

            <div class="science-formula">
                ${info.formula}
            </div>

            <p>${info.formulaMeaning}</p>

            <h3>✦ 광도곡선의 특징</h3>
            <p>${info.curve}</p>

            <h3>✦ 천문학적 연구 가치</h3>
            <p>${info.research}</p>

            <h3>✦ 행동 특성과의 연결</h3>
            <p>${info.analogy}</p>

            <h3>✦ 참고 자료 및 추가 탐구</h3>

            <p class="small-text">
                <a
                    href="https://vsx.aavso.org/vsx/index.php?view=about.vartypes"
                    target="_blank"
                    rel="noopener noreferrer">
                    AAVSO 국제변광성색인 — 변광성 분류 기준
                </a>
                <br>
                <a
                    href="https://www.aavso.org/"
                    target="_blank"
                    rel="noopener noreferrer">
                    AAVSO — 변광성 관측 및 연구 자료
                </a>
                <br>
                <a
                    href="https://simbad.cds.unistra.fr/"
                    target="_blank"
                    rel="noopener noreferrer">
                    SIMBAD — 천체 정보 데이터베이스
                </a>
            </p>

        </div>
    `;
}


// 광도곡선 모형 생성

function modelBrightness(id, t) {

    const p = (t * 3) % 1;

    const sin = Math.sin;
    const cos = Math.cos;
    const exp = Math.exp;
    const pi = Math.PI;

    function event(center, rise, decay, amplitude) {

        const d = t - center;

        return amplitude * (
            d < 0
                ? exp(d / rise)
                : exp(-d / decay)
        );
    }

    function eclipse(center, width) {

        const raw = Math.abs(p - center);
        const d = Math.min(raw, 1 - raw);

        return exp(-Math.pow(d / width, 4));
    }

    switch (id) {

        case "DCEP":
            return 0.18 + 0.68 * (
                p < 0.23
                    ? p / 0.23
                    : 1 - (p - 0.23) / 0.77
            );

        case "RR":
            return 0.15 + 0.72 * (
                p < 0.15
                    ? p / 0.15
                    : 1 - (p - 0.15) / 0.85
            );

        case "M":
            return 0.12 + 0.76 *
                Math.pow(
                    (1 + sin(2 * pi * t * 2)) / 2,
                    1.4
                );

        case "SR":
            return 0.5
                + 0.23 * sin(2 * pi * t * 3.1)
                + 0.11 * sin(2 * pi * t * 5.7);

        case "DSCT":
            return 0.5
                + 0.16 * sin(2 * pi * t * 11)
                + 0.09 * sin(2 * pi * t * 17)
                + 0.04 * sin(2 * pi * t * 23);

        case "L":
            return 0.5
                + 0.16 * sin(2 * pi * t * 1.7)
                + 0.09 * sin(2 * pi * t * 3.3)
                + 0.06 * sin(2 * pi * t * 7.1);

        case "UV":
            return 0.13
                + event(0.19, 0.003, 0.035, 0.75)
                + event(0.53, 0.004, 0.045, 0.49)
                + event(0.83, 0.002, 0.028, 0.64);

        case "RCB":

            if (t < 0.24) return 0.87;

            if (t < 0.29) {
                return 0.87
                    - 0.76 * (t - 0.24) / 0.05;
            }

            return 0.87
                - 0.76 * exp(-(t - 0.29) / 0.27);

        case "SDOR":
            return 0.5
                + 0.24 * sin(2 * pi * t * 0.9)
                + 0.08 * sin(2 * pi * t * 2.3);

        case "GCAS":
            return 0.32
                + event(0.26, 0.05, 0.12, 0.4)
                + event(0.72, 0.08, 0.07, 0.3)
                + 0.035 * sin(2 * pi * t * 9);

        case "UG":
            return 0.12
                + event(0.18, 0.012, 0.065, 0.76)
                + event(0.51, 0.016, 0.075, 0.61)
                + event(0.86, 0.012, 0.065, 0.78);

        case "BY":
            return 0.62
                + (0.14 + 0.04 * sin(2 * pi * t))
                * sin(2 * pi * t * 4);

        case "ACV":
            return 0.58
                + 0.1 * sin(2 * pi * t * 3)
                + 0.025 * cos(2 * pi * t * 6);

        case "EA":
            return 0.86
                - 0.65 * eclipse(0.25, 0.055)
                - 0.24 * eclipse(0.75, 0.05);

        case "EB":
            return 0.7
                + 0.16 * cos(4 * pi * p)
                - 0.14 * eclipse(0.25, 0.13)
                - 0.04 * eclipse(0.75, 0.13);

        default:
            return 0.5;
    }
}


// SVG 광도곡선 그리기

function drawScienceCurve(star, containerId, descriptionId) {

    const container =
        document.getElementById(containerId);

    const description =
        document.getElementById(descriptionId);

    if (!container) return;

    const points = [];

    for (let i = 0; i <= 600; i++) {

        const t = i / 600;

        const brightness = Math.max(
            0,
            Math.min(1, modelBrightness(star.id, t))
        );

        const x = 62 + t * 505;
        const y = 215 - brightness * 170;

        points.push(`${x},${y}`);
    }

    let grid = "";

    for (let i = 0; i <= 4; i++) {

        const y = 45 + i * 42.5;

        grid += `
            <line
                x1="62" y1="${y}"
                x2="567" y2="${y}"
                stroke="#293956"
                stroke-dasharray="4 5"
            />
        `;
    }

    container.innerHTML = `

        <svg
            viewBox="0 0 600 270"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="${star.name}의 모식 광도곡선">

            <rect
                width="600"
                height="270"
                rx="12"
                fill="#080f25"
            />

            ${grid}

            <path
                d="M62 35 V215 H567"
                fill="none"
                stroke="#8194b5"
                stroke-width="1.2"
            />

            <text
                x="18" y="24"
                fill="#b4c5e3"
                font-size="12">
                상대 밝기
            </text>

            <text
                x="20" y="49"
                fill="#91a6c9"
                font-size="11">
                밝음
            </text>

            <text
                x="20" y="215"
                fill="#91a6c9"
                font-size="11">
                어두움
            </text>

            <text
                x="540" y="240"
                fill="#b4c5e3"
                font-size="12">
                시간
            </text>

            <polyline
                points="${points.join(" ")}"
                fill="none"
                stroke="${star.color}"
                stroke-width="2.8"
                stroke-linejoin="round"
                stroke-linecap="round"
            />

            <text
                x="300" y="258"
                text-anchor="middle"
                fill="#8799bc"
                font-size="11">
                SCHEMATIC LIGHT CURVE
            </text>

        </svg>
    `;

    if (description) {

        description.textContent =
            scienceData[star.id].curve +
            " 이 그래프는 유형별 특징을 표현한 모식 광도곡선이며, " +
            "실제 관측 자료가 아닙니다. " +
            "시간축과 밝기축은 개념적으로 정규화되어 있습니다.";
    }
}


// 기존 결과 화면 기능 유지 및 확장

const originalRenderResult = renderResult;

renderResult = function () {

    originalRenderResult();

    const star = resultData.bestMatch.star;

    let sciencePanel =
        document.getElementById("expanded-science");

    if (!sciencePanel) {

        sciencePanel = document.createElement("div");

        sciencePanel.id = "expanded-science";
        sciencePanel.className = "information-card";

        const curvePanel =
            document.getElementById("light-curve")
                .closest(".information-card");

        curvePanel.before(sciencePanel);
    }

    sciencePanel.innerHTML =
        buildScienceContent(star);

    drawScienceCurve(
        star,
        "light-curve",
        "curve-description"
    );
};


// 기존 변광성 도감 기능 유지 및 확장

const originalShowStarDetail = showStarDetail;

showStarDetail = function (id) {

    originalShowStarDetail(id);

    const star =
        starTypes.find(item => item.id === id);

    if (!star) return;

    const detail =
        document.getElementById("detail-content");

    const panel = document.createElement("div");

    panel.className = "information-card";

    panel.innerHTML =
        buildScienceContent(star);

    detail.appendChild(panel);

    drawScienceCurve(
        star,
        "detail-light-curve",
        "detail-curve-description"
    );
};


// ========================================
// 과학적 설명 및 분류 정보 최종 보완
// ========================================

// 느린 불규칙형 대표 천체
starTypes.find(star => star.id === "L").example =
    "CO Cygni (LB형)";


// 왜소신성: 에너지와 광도의 구분
scienceData.UG.formulaMeaning =
    "강착으로 단위 시간당 방출될 수 있는 에너지인 광도는 중심 천체의 질량과 강착률에 비례하고 반지름에 반비례합니다. 실제 강착 원반의 복사 광도는 에너지 분배와 경계 조건에 따라 달라집니다.";


// 황새치자리 S형: 일반 변광과 거대 분출의 구분
scienceData.SDOR.amplitude =
    "일반적인 S Dor형 변광은 약 1~2 mag이며, 거대 분출에서는 더 큰 변화가 나타날 수 있음";

scienceData.SDOR.physics =
    "항성 대기와 강한 항성풍의 구조가 변화하면서 유효 온도와 관측되는 가시광 밝기가 달라집니다. 일반적인 S Doradus형 변화에서는 전체 복사 광도가 비교적 일정하더라도 에너지의 파장별 분포가 달라질 수 있습니다. 이와 달리 거대 분출에서는 전체 복사 광도와 질량 방출량도 크게 증가할 수 있습니다. 이러한 현상에는 강력한 복사압과 항성 대기의 불안정성이 관련됩니다.";


// 알골형: 주극소와 부극소의 발생 원리
scienceData.EA.physics =
    "한 항성이 다른 항성의 앞을 지나면 뒤쪽 항성의 일부 또는 전체가 가려져 관측 밝기가 감소합니다. 식에 의해 차단되는 빛의 양은 가려지는 항성의 표면 밝기와 가려지는 면적에 따라 달라집니다. 한 공전 주기에서 더 깊은 밝기 감소를 주극소, 상대적으로 얕은 밝기 감소를 부극소라고 합니다. 식이 발생하지 않는 구간에서는 비교적 일정한 밝기를 유지합니다.";


// 느린 불규칙형: 모식 광도곡선의 한계
scienceData.L.curve =
    "밝기가 완만하고 불규칙하게 변화하며 뚜렷한 반복 패턴이 나타나지 않습니다. 프로그램에서는 서로 다른 주기의 삼각함수를 합성하여 이러한 형태를 시각적으로 표현했습니다. 이는 실제 불규칙 변광의 물리적 발생 과정을 재현한 모델은 아닙니다.";


// 세페이드형: 광도 공식의 온도 정의
scienceData.DCEP.formulaMeaning =
    "항성의 전체 복사 광도는 반지름의 제곱과 유효 온도의 네제곱에 비례합니다. 따라서 맥동에 따른 반지름과 유효 온도의 변화는 전체 복사 광도의 변화로 이어집니다. 특정 관측 파장에서의 밝기 변화는 이와 다를 수 있습니다.";


// 사냥개자리 알파2형: 위상 공식 설명
scienceData.ACV.formulaMeaning =
    "관측 시간을 자전 주기로 나눈 나머지를 다시 자전 주기로 나누면 0 이상 1 미만의 위상을 구할 수 있습니다. 이를 이용하여 여러 주기의 관측 자료를 하나의 위상 광도곡선으로 정리할 수 있습니다.";


// ========================================
// 모식 광도곡선 안내 문구 보완
// ========================================

const previousDrawScienceCurve = drawScienceCurve;

drawScienceCurve = function (
    star,
    containerId,
    descriptionId
) {

    previousDrawScienceCurve(
        star,
        containerId,
        descriptionId
    );

    const description =
        document.getElementById(descriptionId);

    if (description) {

        description.textContent =
            scienceData[star.id].curve +
            " 이 그래프는 유형별 대표적인 변광 형태를 " +
            "설명하기 위해 수학적 함수로 생성한 " +
            "교육용 모식 광도곡선입니다. " +
            "실제 관측 자료를 사용한 그래프가 아니며, " +
            "시간축과 밝기축은 개념적으로 정규화되어 있습니다. " +
            "따라서 서로 다른 유형의 그래프를 이용하여 " +
            "실제 변광 주기나 진폭을 정량적으로 비교할 수 없습니다.";

    }

};


// ========================================
// 과학적 분류 및 교육용 모형 안내 추가
// ========================================

const previousBuildScienceContent = buildScienceContent;

buildScienceContent = function (star) {

    const originalContent =
        previousBuildScienceContent(star);

    return originalContent + `

        <div class="science-section">

            <h3>✦ 프로그램의 과학적 해석 범위</h3>

            <p class="small-text">

                본 프로그램은 실제 변광성 가운데
                15가지 유형을 선정하여 구성했습니다.

                실제 천문학에서는 하나의 천체가
                여러 변광 특성을 동시에 나타낼 수 있으며,
                이 프로그램의 유형이 모든 변광성을
                포괄하는 것은 아닙니다.

            </p>

            <p class="small-text">

                규칙성, 변화 속도, 진폭, 돌발성,
                외부 영향, 회복 속도의 점수는
                각 변광성의 대표적인 물리적 특징을
                참고하여 설정한 교육용 모형 점수입니다.

                실제 관측 자료에서 직접 산출한 값이나
                천문학적으로 공인된 분류 지표가 아닙니다.

            </p>

            <p class="small-text">

                인간의 행동 특성과 변광성의 연결은
                천문학에 대한 흥미와 이해를 높이기 위한
                교육적 비유이며,
                과학적으로 검증된 심리 진단이 아닙니다.

            </p>

        </div>

    `;

};