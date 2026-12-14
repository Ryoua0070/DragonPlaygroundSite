window.GUIDE_DATA = [
  {
    id: "home",
    label: "홈",
    icon: "home",
    description: "익놀 시즌2의 핵심 콘텐츠, 직업, 퀘스트, 아티팩트 가이드를 한눈에 둘러보세요.",
    customHtml: `
      <div class="home-sections">
        <section>
          <div class="subsection-header">
            <i data-lucide="layout-grid" class="icon-sm"></i>
            <h3 class="subsection-title">카테고리 바로가기</h3>
          </div>
          <div class="home-cat-grid">
            <button type="button" class="home-cat-card" data-jump-category="contents">
              <div class="home-cat-icon"><i data-lucide="sparkles" class="icon-md"></i></div>
              <div class="home-cat-body">
                <div class="home-cat-top">
                  <span class="home-cat-title">콘텐츠</span>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="home-cat-desc">네잎클로버 메뉴, 모험가 티어, 무기 강화·특수 아이템, 엔드 레이드, 가챠·스킨까지 한곳에</p>
              </div>
            </button>
            <button type="button" class="home-cat-card" data-jump-category="jobs">
              <div class="home-cat-icon"><i data-lucide="briefcase" class="icon-md"></i></div>
              <div class="home-cat-body">
                <div class="home-cat-top">
                  <span class="home-cat-title">직업</span>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="home-cat-desc">농부 · 광부 · 요리사 · 연금술사 4대 직업 해금 방법, 레벨별 효과 및 상점 시세표</p>
              </div>
            </button>
            <button type="button" class="home-cat-card" data-jump-category="quests">
              <div class="home-cat-icon"><i data-lucide="swords" class="icon-md"></i></div>
              <div class="home-cat-body">
                <div class="home-cat-top">
                  <span class="home-cat-title">퀘스트</span>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="home-cat-desc">메인 퀘스트(광활한 세계 · 생업 전선), 일일·주간 퀘스트 티어별 확률과 전체 목록</p>
              </div>
            </button>
            <button type="button" class="home-cat-card" data-jump-category="artifacts">
              <div class="home-cat-icon"><i data-lucide="gem" class="icon-md"></i></div>
              <div class="home-cat-body">
                <div class="home-cat-top">
                  <span class="home-cat-title">아티팩트</span>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="home-cat-desc">연금 합성대 제작·합성 가이드, 각인 확률표, 일반 9종 · 초월 5종 아티팩트 도감</p>
              </div>
            </button>
          </div>
        </section>

        <section>
          <div class="subsection-header">
            <i data-lucide="star" class="icon-sm"></i>
            <h3 class="subsection-title">필수 추천 가이드</h3>
          </div>
          <div class="card-grid">
            <button type="button" class="guide-card is-essential" data-card-id="clover-menu">
              <div>
                <div class="card-top">
                  <h4 class="card-title">네잎클로버 기본 조작 &amp; 프로필</h4>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="card-excerpt">서버의 모든 핵심 기능을 여는 네잎클로버 조작법과 프로필·스탯·아티팩트 메뉴 안내입니다.</p>
              </div>
              <div class="card-meta">
                <span class="card-tag">콘텐츠</span>
                <span class="pill-essential">필수</span>
              </div>
            </button>
            <button type="button" class="guide-card is-essential" data-card-id="adventurer-tier">
              <div>
                <div class="card-top">
                  <h4 class="card-title">모험가 티어 승급 조건 &amp; 누적 보너스</h4>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="card-excerpt">새싹부터 마스터까지 7단계 티어의 승급 조건과 영구 능력치 보너스 표입니다.</p>
              </div>
              <div class="card-meta">
                <span class="card-tag">콘텐츠</span>
                <span class="pill-essential">필수</span>
              </div>
            </button>
            <button type="button" class="guide-card is-essential" data-card-id="daily-quests">
              <div>
                <div class="card-top">
                  <h4 class="card-title">일일 퀘스트 (확률 · 보상 · 전체 목록)</h4>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="card-excerpt">매일 자정(KST) 5개 지급! 모험가 티어별 성급(★) 등장 확률과 직업 레벨업 티켓 수급처입니다.</p>
              </div>
              <div class="card-meta">
                <span class="card-tag">퀘스트</span>
                <span class="pill-essential">필수</span>
              </div>
            </button>
            <button type="button" class="guide-card is-essential" data-card-id="artifact-craft">
              <div>
                <div class="card-top">
                  <h4 class="card-title">연금 합성대 · 아티팩트 제작</h4>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="card-excerpt">일반 아티팩트 물약 저격표와 초월 아티팩트 5종 100% 확정 조합법을 확인하세요.</p>
              </div>
              <div class="card-meta">
                <span class="card-tag">아티팩트</span>
                <span class="pill-essential">필수</span>
              </div>
            </button>
            <button type="button" class="guide-card is-essential" data-card-id="weapon-reforge">
              <div>
                <div class="card-top">
                  <h4 class="card-title">무기 강화 &amp; 치명타 시스템</h4>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="card-excerpt">대장장이 브루노를 통해 무기를 10단계까지 강화해 치명타 확률과 피해를 부여합니다.</p>
              </div>
              <div class="card-meta">
                <span class="card-tag">콘텐츠</span>
                <span class="pill-essential">필수</span>
              </div>
            </button>
            <button type="button" class="guide-card is-essential" data-card-id="end-raid">
              <div>
                <div class="card-top">
                  <h4 class="card-title">주간 엔드 레이드 (매주 일요일 20:00)</h4>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="card-excerpt">엔드 포탈 개방 시간, 웨이브·점프 패드 기믹과 드래곤 피해 기여 보상 조건입니다.</p>
              </div>
              <div class="card-meta">
                <span class="card-tag">콘텐츠</span>
                <span class="pill-essential">필수</span>
              </div>
            </button>
          </div>
        </section>
      </div>
    `,
    subsections: []
  },
  {
    id: "contents",
    label: "콘텐츠",
    icon: "sparkles",
    description: "기본 시스템, 모험가 티어, 전투·무기 강화, 특수 아이템, 엔드 레이드, 가챠·스킨을 한곳에 정리했습니다.",
    subsections: [
      {
        title: "핵심 메뉴 & 편의 기능",
        icon: "clover",
        cards: [
          {
            id: "clover-menu",
            title: "네잎클로버 기본 조작 & 프로필",
            excerpt: "서버의 모든 핵심 기능을 여는 네잎클로버 조작법과 프로필·스탯·아티팩트 메뉴 안내입니다.",
            essential: true,
            readTime: "2분",
            keywords: ["네잎클로버", "pa:clover", "메인 메뉴", "프로필", "티어", "아티팩트", "보너스 스탯", "퀘스트북"],
            content: `
              <div>
                <h3>기본 조작 방법</h3>
                <ul>
                  <li><strong>우클릭</strong>: 네잎클로버 메인 메뉴 열기</li>
                  <li><strong>쉬프트 + 우클릭</strong>: <strong>개인 가방</strong> 바로 열기</li>
                  <li><strong>다른 플레이어 우클릭</strong>: 상대방 프로필 확인, 송금하기, 거래하기</li>
                </ul>
              </div>
              <div>
                <h3>메인 · 프로필 메뉴</h3>
                <ul>
                  <li><strong>내 프로필 & 티어</strong>: 현재 모험가 티어, 누적 EXP, 직업 현황을 한눈에 확인합니다.</li>
                  <li><strong>아티팩트 슬롯</strong>: 아티팩트 3슬롯 장착 및 효과 확인이 가능합니다.</li>
                  <li><strong>추가 능력 & 퀘스트북</strong>: 추가 능력 확인 및 퀘스트북으로 바로 이동할 수 있습니다.</li>
                </ul>
              </div>
              <div class="tip-box">
                <strong>팁:</strong> <strong>네잎클로버</strong>는 인벤토리에서 가장 자주 쓰는 메인 아이템이므로 <strong>핫바에 고정</strong>해 두는 것을 추천합니다.
              </div>
            `
          },
          {
            id: "clover-bag",
            title: "개인 가방",
            excerpt: "어디서나 여는 개인 가방의 슬롯 확장과 업그레이드 가이드입니다.",
            essential: true,
            readTime: "3분",
            keywords: ["가방", "개인 가방", "창고", "인벤토리", "업그레이드", "슬롯 확장", "165칸", "철", "금", "다이아", "에메랄드", "네더라이트", "사파이어", "루비", "오팔", "쉬프트 우클릭"],
            content: `
              <div>
                <h3>개인 가방 이용 방법</h3>
                <ul>
                  <li><strong>빠른 열기</strong>: 네잎클로버를 들고 <strong>쉬프트 + 우클릭</strong>하면 즉시 열립니다.</li>
                  <li><strong>메뉴에서 열기</strong>: 네잎클로버 메인 메뉴의 가방 아이콘을 클릭해도 이용할 수 있습니다.</li>
                  <li><strong>보관 용량</strong>: 가방 슬롯 최대 <strong>3개</strong> × 최대 <strong>165칸</strong>까지 확장할 수 있습니다.</li>
                </ul>
              </div>
              <div>
                <h3>가방 슬롯 확장 (최대 3개)</h3>
                <p>기본적으로 1번 가방 슬롯이 해금되어 있으며, 골드를 사용해 2번·3번 가방 슬롯을 추가로 확장할 수 있습니다.</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>슬롯</th><th>해금 조건 / 비용</th></tr></thead>
                    <tbody>
                      <tr><td><strong>1번 가방</strong></td><td>기본 해금</td></tr>
                      <tr><td><strong>2번 가방</strong></td><td>50,000 골드</td></tr>
                      <tr><td><strong>3번 가방</strong></td><td>100,000 골드</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>가방 8단계 제작 &amp; 업그레이드</h3>
                <p>가방 메뉴에서 골드와 광물·가죽을 소모해 단계별로 용량을 업그레이드할 수 있습니다. 업그레이드 시 기존 가방에 들어있던 아이템은 그대로 유지됩니다.</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>단계</th><th>등급</th><th>보관 칸수</th><th>필요 골드</th><th>필요 재료</th></tr></thead>
                    <tbody>
                      <tr><td><strong>1단계</strong></td><td>철</td><td>7칸</td><td>1,000 G</td><td>철 주괴 2개 + 가죽 4개</td></tr>
                      <tr><td><strong>2단계</strong></td><td>금</td><td>14칸</td><td>3,000 G</td><td>금 주괴 2개 + 가죽 4개</td></tr>
                      <tr><td><strong>3단계</strong></td><td>다이아</td><td>25칸</td><td>5,000 G</td><td>다이아몬드 2개 + 가죽 4개</td></tr>
                      <tr><td><strong>4단계</strong></td><td>에메랄드</td><td>30칸</td><td>7,000 G</td><td>에메랄드 2개 + 가죽 4개</td></tr>
                      <tr><td><strong>5단계</strong></td><td>네더라이트</td><td>60칸</td><td>10,000 G</td><td>네더라이트 주괴 1개 + 가죽 4개</td></tr>
                      <tr><td><strong>6단계</strong></td><td>사파이어</td><td>90칸</td><td>20,000 G</td><td>사파이어 3개 + 가죽 4개</td></tr>
                      <tr><td><strong>7단계</strong></td><td>루비</td><td>120칸</td><td>20,000 G</td><td>루비 3개 + 가죽 4개</td></tr>
                      <tr><td><strong>8단계 (최대)</strong></td><td>오팔</td><td>165칸</td><td>20,000 G</td><td>오팔 3개 + 가죽 4개</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>팁:</strong> 채광·농사·레이드 중 인벤토리가 부족할 때 바로 아이템을 정리할 수 있습니다. 업그레이드는 가방 화면을 닫은 상태에서 진행해 주세요.
              </div>
            `
          },
          {
            id: "clover-teleport",
            title: "텔레포트 & 이동",
            excerpt: "홈 지정 이동과 플레이어 간 TPA 요청·수락 기능을 안내합니다.",
            essential: true,
            readTime: "1분",
            keywords: ["텔레포트", "이동", "홈", "홈 지정", "TPA", "워프"],
            content: `
              <div>
                <h3>지원 이동 기능</h3>
                <ul>
                  <li><strong>홈 지정</strong>: 지정해 둔 포인트로 빠르게 이동할 수 있습니다.</li>
                  <li><strong>TPA</strong>: 다른 플레이어에게 텔레포트를 요청하거나 요청을 수락해 합류할 수 있습니다.</li>
                </ul>
              </div>
            `
          },
          {
            id: "clover-village",
            title: "마을 시스템",
            excerpt: "마을 생성·가입, 마을 성장에 따른 영역 확장, 마을 상점 가이드입니다.",
            essential: true,
            readTime: "4분",
            keywords: ["마을", "마을 생성", "마을 가입", "기부", "마을 레벨", "반경", "마을 상점", "플라이", "플라이 티켓", "자동 심기", "자심"],
            content: `
              <div>
                <h3>마을 기본 이용 안내</h3>
                <ul>
                  <li><strong>마을 생성</strong>: 네잎클로버 메뉴에서 <strong>10,000 골드</strong>로 나만의 마을을 생성할 수 있습니다.</li>
                  <li><strong>안전한 전용 차원</strong>: 마을 전용 차원에서 운영되며, 야생의 위험으로부터 안전하게 건축과 농사를 즐길 수 있습니다.</li>
                  <li><strong>가입 · 방문 · 관리</strong>: 다른 마을에 가입 신청하거나 방문할 수 있으며, 마을장은 가입 승인·거절 및 마을 관리를 할 수 있습니다.</li>
                </ul>
              </div>
              <div>
                <h3>마을 레벨 &amp; 누적 기부금</h3>
                <p>마을원들이 골드를 기부하면 누적 기부금에 따라 마을 레벨이 오르며, 활동 가능한 마을 경계 반경이 넓어집니다.</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>마을 레벨</th><th>필요 누적 기부금</th><th>마을 경계 반경</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Lv.1</strong></td><td>0 G</td><td>50 블록</td></tr>
                      <tr><td><strong>Lv.2</strong></td><td>50,000 G</td><td>100 블록</td></tr>
                      <tr><td><strong>Lv.3</strong></td><td>250,000 G</td><td>250 블록</td></tr>
                      <tr><td><strong>Lv.4</strong></td><td>1,250,000 G</td><td>500 블록</td></tr>
                      <tr><td><strong>Lv.5 (최대)</strong></td><td>6,250,000 G</td><td>1,000 블록</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                  <h3>마을 상점 — 플라이 티켓</h3>
                  <p>소속된 마을 내에서 자유롭게 비행할 수 있는 시간을 적립합니다. (최대 <strong>72시간</strong>까지 누적 가능)</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                  
                    <thead><tr><th>상품</th><th>가격</th><th>비고</th></tr></thead>
                    <tbody>
                      <tr><td>플라이 1시간</td><td>15,000 G</td><td>기본</td></tr>
                      <tr><td>플라이 3시간</td><td>30,000 G</td><td>45,000 G → 30,000 G</td></tr>
                      <tr><td>플라이 6시간</td><td>52,500 G</td><td>60,000 G → 52,500 G</td></tr>
                      <tr><td>플라이 12시간</td><td>95,000 G</td><td>105,000 G → 95,000 G</td></tr>
                      <tr><td>플라이 24시간</td><td>170,000 G</td><td>190,000 G → 170,000 G</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>마을 상점 — 자동 심기 티켓</h3>
                <p>작물 수확 시 자동으로 다시 심어주는 횟수를 적립합니다. (최대 <strong>25,000회</strong>까지 누적 가능)</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>상품</th><th>가격</th></tr></thead>
                    <tbody>
                      <tr><td>자심 250회</td><td>10,000 G</td></tr>
                      <tr><td>자심 500회</td><td>20,000 G</td></tr>
                      <tr><td>자심 1,000회</td><td>35,000 G</td></tr>
                      <tr><td>자심 5,000회</td><td>110,000 G</td></tr>
                      <tr><td>자심 10,000회</td><td>200,000 G</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          },
          {
            id: "clover-social",
            title: "유저 상호작용",
            excerpt: "다른 플레이어를 네잎클로버로 우클릭해 프로필 확인, 송금, 안전 거래를 진행합니다.",
            essential: false,
            readTime: "2분",
            keywords: ["송금", "거래", "트레이드", "프로필", "플레이어", "상호작용"],
            content: `
              <div>
                <h3>플레이어 우클릭 메뉴</h3>
                <p>네잎클로버를 든 상태로 <strong>다른 플레이어를 우클릭</strong>하면 상호작용 메뉴가 열립니다.</p>
                <ul>
                  <li><strong>프로필 확인</strong>: 상대방의 모험가 티어, 직업, 장착 아티팩트 등 정보를 확인할 수 있습니다.</li>
                  <li><strong>송금하기</strong>: 상대방에게 보유 중인 골드를 직접 전달할 수 있습니다.</li>
                  <li><strong>거래하기</strong>: 전용 거래 UI를 통해 안전하게 아이템과 재화를 교환할 수 있습니다.</li>
                </ul>
              </div>
            `
          },
          {
            id: "clover-settings",
            title: "개인 설정",
            excerpt: "착용 갑옷 외형 투명화, 실시간 장비 내구도 HUD 등 편의 설정을 관리합니다.",
            essential: false,
            readTime: "2분",
            keywords: ["설정", "옵션", "갑옷 숨기기", "투명화", "내구도", "HUD"],
            content: `
              <div>
                <h3>지원 편의 설정</h3>
                <ul>
                  <li><strong>갑옷 숨기기</strong>: 착용 중인 갑옷의 방어력과 능력치는 그대로 유지하면서 외형만 투명하게 숨길 수 있습니다.</li>
                  <li><strong>내구도 HUD</strong>: 장착 중인 도구와 방어구의 남은 내구도를 화면에서 실시간으로 확인할 수 있습니다.</li>
                </ul>
              </div>
            `
          },
          {
            id: "currency-exchange",
            title: "재화 종류 & 환전소",
            excerpt: "골드, 젬, 코인, 카지노 칩의 용도와 릴리 NPC 환전 비율을 안내합니다.",
            essential: true,
            readTime: "3분",
            keywords: ["골드", "젬", "코인", "환전", "릴리", "카지노", "칩"],
            content: `
              <div>
                <h3>서버 재화 종류</h3>
                <ul>
                  <li><strong>골드</strong>: 상점 거래, 티어 승급, 장비 강화·수리 등 기본 화폐</li>
                  <li><strong>젬</strong>: 상위 티어 승급, 특수 상점 등에 사용하는 고급 재화</li>
                  <li><strong>코인</strong>: 실물 화폐 아이템. 소원 분수대 투척 및 골드 환전 가능</li>
                  <li><strong>카지노 칩</strong>: 1 / 5 / 10 / 50 / 100 단위 칩 </li>
                </ul>
              </div>
              <div>
                <h3>릴리 NPC 환전 비율</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>구분</th><th>교환 비율</th></tr></thead>
                    <tbody>
                      <tr><td>코인 ↔ 골드</td><td>코인 1개 ↔ 1,000 골드</td></tr>
                      <tr><td>젬 → 골드</td><td>젬 10개 → 1,000 골드</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          }
        ]
      },
      {
        title: "모험가 티어 시스템",
        icon: "award",
        cards: [
          {
            id: "adventurer-tier",
            title: "모험가 티어 승급 조건 & 누적 보너스",
            excerpt: "새싹부터 마스터까지 7단계 티어의 승급 조건과 영구 능력치 보너스 표입니다.",
            essential: true,
            readTime: "5분",
            keywords: ["티어", "새싹", "나무", "브론즈", "실버", "골드", "다이아", "마스터", "시험의 인장", "치명타", "최대 체력"],
            content: `
              <div>
                <h3>티어별 승급 조건 및 보상</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead>
                      <tr><th>티어</th><th>요구 EXP</th><th>요구 재화 / 조건</th><th>영구 보너스 & 보상</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>1. 새싹</strong></td><td>-</td><td>기본 시작</td><td>-</td></tr>
                      <tr><td><strong>2. 나무</strong></td><td>500</td><td>5,000 G + 튜토리얼 완료</td><td>치명타 확률 +5%, 직업 해금 티켓 2장</td></tr>
                      <tr><td><strong>3. 브론즈</strong></td><td>5,000</td><td>10,000 G + 초급 시험의 인장</td><td>최대 체력 영구 +4</td></tr>
                      <tr><td><strong>4. 실버</strong></td><td>10,000</td><td>150,000 G + 10 젬</td><td>치명타 피해 +10%</td></tr>
                      <tr><td><strong>5. 골드</strong></td><td>30,000</td><td>500,000 G + 25 젬 + 중급 시험의 인장</td><td>최대 체력 영구 +4</td></tr>
                      <tr><td><strong>6. 다이아</strong></td><td>50,000</td><td>1,000,000 G + 50 젬</td><td>치명타 확률 +5%, 치명타 피해 +10%</td></tr>
                      <tr><td><strong>7. 마스터</strong></td><td>100,000</td><td>5,000,000 G + 500 젬 + 상급 시험의 인장</td><td>최대 체력 영구 +4</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>최종 누적 보너스:</strong> 치명타 확률 <strong>+10%</strong>, 치명타 피해 <strong>+20%</strong>, 최대 체력 <strong>+12</strong>가 영구 적용됩니다.
              </div>
            `
          }
        ]
      },
      {
        title: "전투 강화 & 특수 아이템",
        icon: "anvil",
        cards: [
          {
            id: "weapon-reforge",
            title: "무기 강화 & 치명타 시스템",
            excerpt: "대장장이 브루노를 통해 무기를 10단계까지 강화해 치명타 확률과 피해를 부여합니다.",
            essential: true,
            readTime: "3분",
            keywords: ["재조정", "강화", "치명타", "치명타 확률", "치명타 피해", "강화 코인", "브루노"],
            content: `
              <div>
                <h3>무기 재조정 규칙</h3>
                <ul>
                  <li><strong>진행 위치</strong>: 대장간 NPC <strong>브루노</strong></li>
                  <li><strong>비용</strong>: 강화 코인 1개 + <strong>5,000 골드</strong></li>
                  <li><strong>대상 무기</strong>: 검, 도끼, 창, 삼지창 (코스메틱 외형 무기 포함)</li>
                  <li><strong>강화 단계</strong>: 최대 10단계 시도 가능</li>
                </ul>
              </div>
              <div>
                <h3>부여 스탯 범위</h3>
                <ul>
                  <li><strong>치명타 확률 (CR)</strong>: 2% / 4% / 6% / 8% / 10%</li>
                  <li><strong>치명타 피해 (CDM)</strong>: 3% / 5% / 7% / 10%</li>
                </ul>
              </div>
            `
          },
          {
            id: "special-items",
            title: "특수 기능 아이템 & 재료",
            excerpt: "충전형 무제한 폭죽, 비행권, 부유석, 엔드 재료 등 서버 전용 특수 아이템 목록입니다.",
            essential: false,
            readTime: "3분",
            keywords: ["무제한 폭죽", "비행권", "부유석", "비행석 파편", "프리즘 수정", "바람 수정", "엔더 깃털", "엔드 캡슐"],
            content: `
              <div>
                <h3>주요 특수 아이템</h3>
                <ul>
                  <li><strong>충전형 무제한 폭죽 (<code>pa:u_firework</code>)</strong>: 사용 시 에너지 5% 소모, 초당 1% 자동 충전 (최대 100%)</li>
                  <li><strong>이동 / 비행 관련</strong>: 비행권(<code>pa:fly_ticket</code>), 부유석(<code>pa:levitaion_stone</code>), 비행석 파편(<code>pa:sharttered_flightstone_fragment</code>)</li>
                  <li><strong>특수 결정 & 엔드 재료</strong>: 프리즘 수정(<code>pa:prismatic_crystal</code>), 바람 수정(<code>pa:wind_crystal</code>), 엔더 깃털·묶음(<code>pa:end_feather</code>), 엔드 캡슐(<code>pa:end_capsule</code>)</li>
                </ul>
              </div>
            `
          },
          {
            id: "cosmetic-weapons",
            title: "코스메틱 무기 외형 시리즈",
            excerpt: "강화(재조정)도 지원하는 시계 검, 달 창, 드래곤 도끼 시리즈를 소개합니다.",
            essential: false,
            readTime: "2분",
            keywords: ["코스메틱", "시계 검", "달 창", "드래곤 도끼", "무기 외형"],
            content: `
              <div>
                <h3>커스텀 외형 무기 3종 시리즈</h3>
                <ul>
                  <li><strong>시계 검 시리즈</strong> (<code>pa_clock_*_sword</code>)</li>
                  <li><strong>달 창 시리즈</strong> (<code>pa_moon_*_spear</code>)</li>
                  <li><strong>드래곤 도끼 시리즈</strong> (<code>pa_dragon_*_axe</code>)</li>
                </ul>
                <p style="margin-top:0.5rem;">모든 코스메틱 무기 외형은 대장간 브루노의 <strong>무기 재조정(강화)</strong> 대상으로 정상 지원됩니다.</p>
              </div>
            `
          }
        ]
      },
      {
        title: "엔드 레이드 & 가챠",
        icon: "trophy",
        cards: [
          {
            id: "end-raid",
            title: "주간 엔드 레이드 (매주 일요일 20:00)",
            excerpt: "엔드 포탈 개방 시간, 웨이브·점프 패드 기믹과 드래곤 피해 기여 보상 조건입니다.",
            essential: true,
            readTime: "3분",
            keywords: ["엔드 레이드", "일요일", "20시", "드래곤", "웨이브", "점프 패드", "보상"],
            content: `
              <div>
                <h3>레이드 일정 및 규칙</h3>
                <ul>
                  <li><strong>오픈 시간</strong>: 매주 <strong>일요일 20:00 (KST)</strong> 엔드 포탈 개방</li>
                  <li><strong>전투 기믹</strong>: 웨이브 몹 소환 및 전용 점프 패드 기믹 작동</li>
                  <li><strong>보상 조건</strong>: 엔더 드래곤에게 <strong>일정 피해량(20 초과)</strong> 이상 기여 시 레이드 보상 지급</li>
                </ul>
              </div>
            `
          },
          {
            id: "wish-fountain-gacha",
            title: "소원 분수대 & 가챠 쿠폰 상점",
            excerpt: "코인 투척 보상과 가챠 쿠폰으로 교환 가능한 4종 아이템 목록입니다.",
            essential: false,
            readTime: "3분",
            keywords: ["소원 분수대", "가챠", "가챠 쿠폰", "다이아몬드", "네더라이트 형판", "비행석 파편", "겉날개 스킨 소환석"],
            content: `
              <div>
                <h3>소원 분수대</h3>
                <ul>
                  <li>메인맵 분수대에 <strong>코인(<code>pa:coin</code>)</strong>을 던지면 보상을 획득할 수 있습니다.</li>
                  <li>코인이 아닌 일반 쓰레기 아이템을 투기하면 경고와 함께 피해를 입습니다.</li>
                </ul>
              </div>
              <div>
                <h3>가챠 쿠폰(<code>pa:gacha_coupon</code>) 상점 교환표</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>교환 아이템</th><th>필요 쿠폰</th></tr></thead>
                    <tbody>
                      <tr><td>다이아몬드</td><td>20장</td></tr>
                      <tr><td>네더라이트 형판</td><td>100장</td></tr>
                      <tr><td>비행석 파편</td><td>350장</td></tr>
                      <tr><td>겉날개 스킨 소환석 (<code>pa:gacha_capsule01</code>)</td><td>500장</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          }
        ]
      },
      {
        title: "스킨 & 커스터마이징",
        icon: "palette",
        cards: [
          {
            id: "elytra-skins",
            title: "겉날개 스킨 12종 목록",
            excerpt: "가챠 소환석 등으로 획득할 수 있는 12종의 커스텀 겉날개 스킨 리스트입니다.",
            essential: false,
            readTime: "2분",
            keywords: ["겉날개", "스킨", "페어리", "프로스트 아쿠아", "템페스트 우드", "천뢰의 빛", "골든 선셋", "순록의 계시", "스텔라", "황금의 시간", "한밤의 은빛", "오팔 엔젤", "푸른 달빛", "공허의 흑룡"],
            content: `
              <div>
                <h3>구현된 겉날개 스킨 (총 12종)</h3>
                <ul>
                  <li>페어리 · 프로스트 아쿠아 · 템페스트 우드 · 천뢰의 빛</li>
                  <li>골든 선셋 · 순록의 계시 · 스텔라 · 황금의 시간</li>
                  <li>한밤의 은빛 · 오팔 엔젤 · 푸른 달빛 · 공허의 흑룡</li>
                </ul>
              </div>
            `
          },
          {
            id: "armor-trim-skins",
            title: "갑옷 장식 스킨 (18패턴 × 10광물)",
            excerpt: "갑옷 장식 변경권으로 투구·흉갑·레깅스·부츠를 자유롭게 꾸미고 미리보기할 수 있습니다.",
            essential: false,
            readTime: "2분",
            keywords: ["갑옷 장식", "변경권", "패턴", "광물", "미리보기", "스킨"],
            content: `
              <div>
                <h3>갑옷 장식 커스터마이징</h3>
                <ul>
                  <li><strong>필요 아이템</strong>: 갑옷 장식 변경권 (<code>pa:armor_trim_ticket</code>)</li>
                  <li><strong>조합 자유도</strong>: <strong>18종 패턴 × 10종 광물</strong> 조합을 투구, 흉갑, 레깅스, 부츠 부위별로 각각 적용 가능</li>
                  <li>적용 전 <strong>미리보기</strong> 기능을 지원합니다.</li>
                </ul>
              </div>
            `
          }
        ]
      }
    ]
  },
  {
    id: "jobs",
    label: "직업",
    icon: "briefcase",
    description: "농부·광부·요리사·연금술사 4대 직업의 소개, 기본 지급 아이템, 레벨별 효과를 정리했습니다.",
    introHtml: `
      <div class="section-intro-title">
        <i data-lucide="trending-up" class="icon-sm"></i>
        <span>직업 공통 승급 요구량 (최대 Lv.5)</span>
      </div>
      <div class="level-req-grid">
        <div class="level-req-item">
          <span class="level-req-step">Lv.1 → Lv.2</span>
          <span class="level-req-exp">500 EXP</span>
          <span class="level-req-ticket">직업 레벨업 티켓 1장</span>
        </div>
        <div class="level-req-item">
          <span class="level-req-step">Lv.2 → Lv.3</span>
          <span class="level-req-exp">2,000 EXP</span>
          <span class="level-req-ticket">직업 레벨업 티켓 2장</span>
        </div>
        <div class="level-req-item">
          <span class="level-req-step">Lv.3 → Lv.4</span>
          <span class="level-req-exp">5,000 EXP</span>
          <span class="level-req-ticket">직업 레벨업 티켓 3장</span>
        </div>
        <div class="level-req-item">
          <span class="level-req-step">Lv.4 → Lv.5</span>
          <span class="level-req-exp">20,000 EXP</span>
          <span class="level-req-ticket">직업 레벨업 티켓 4장</span>
        </div>
      </div>
      <p class="level-req-note">※ 직업 해금 티켓은 모험가 협회(티어 승급 등)에서, 직업 레벨업 티켓은 일일 퀘스트 보상으로 획득할 수 있습니다.</p>
    `,
    subsections: [
      {
        title: "4대 직업 가이드",
        icon: "pickaxe",
        cards: [
          {
            id: "job-farmer",
            title: "🌾 농부",
            banner: "assets/job-farmer.jpg",
            excerpt: "복잡한 경쟁은 잠시 내려두고, 나만의 밭을 가꾸며 느긋하게 힐링하는 농업 전문가!",
            essential: true,
            readTime: "2분",
            keywords: ["농부", "테오", "광역 수확", "골든", "레인보우", "특수 작물", "숙련가"],
            content: `
              <div class="quote-box">
                "복잡한 경쟁은 잠시 내려두고, 나만의 밭을 가꾸며 느긋하게 즐기고 싶다면?"
              </div>
              <div>
                <p>농부는 안정적인 밸런스를 바탕으로 여유롭게 힐링하며 플레이하고 싶은 분들에게 딱 맞는 직업이에요! 직접 땅을 일구고 작물을 수확하는 소소한 재미는 물론, 차곡차곡 성장해 나가는 뿌듯함까지 느낄 수 있답니다.</p>
              </div>
              <div>
                <h3>🌱 해금 방법</h3>
                <p>농부(<strong>테오</strong>)에게 찾아가 말을 걸어보세요! 테오와 대화를 나누고 직업 해금 티켓을 제출하면 바로 농부로 첫발을 내디딜 수 있어요.</p>
              </div>
              <div>
                <h3>✨ 이런 분께 추천해요</h3>
                <ul>
                  <li>치열한 경쟁보다는 평화로운 힐링 플레이를 선호하는 분</li>
                  <li>큰 기복 없이 안정적이고 균형 잡힌 성장을 원하는 분</li>
                  <li>정성껏 작물을 키우고 수확하는 아기자기한 재미를 좋아하는 분</li>
                </ul>
              </div>
              <div>
                <h3>🎁 기본 지급 아이템</h3>
                <ul>
                  <li><strong>철 괭이</strong> ×1</li>
                  <li><strong>밀 씨앗</strong> ×16</li>
                  <li><strong>당근</strong> ×16</li>
                  <li><strong>감자</strong> ×16</li>
                </ul>
              </div>
              <div>
                <h3>📈 레벨별 효과</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>레벨</th><th>효과</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Lv.1</strong></td><td>농부 직업 해금, 작물 수확 EXP 획득 및 농부 상점 이용</td></tr>
                      <tr><td><strong>Lv.2</strong></td><td><strong>초보 숙련가</strong> — 수확물 판매 시 <strong>+20% 추가 수익</strong></td></tr>
                      <tr><td><strong>Lv.3</strong></td><td><strong>중급 숙련가</strong> — 수확 시 <strong>30% 확률</strong>로 같은 작물 1개 추가 드롭</td></tr>
                      <tr><td><strong>Lv.4</strong></td><td><strong>고급 숙련가</strong> — 괭이를 들고 수확 시 <strong>5×5 광역 수확</strong></td></tr>
                      <tr><td><strong>Lv.5</strong></td><td><strong>직업 장인</strong> — 수확 시 낮은 확률로 특수 작물 1개 추가 획득</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>🌾 특수 작물이란?</strong><br />
                농부 <strong>Lv.5</strong> 달성 후 밀·당근·감자·비트를 수확하면 기본 드롭에 더해 낮은 확률로 특수 작물이 추가로 등장합니다.<br />
                • <strong>✨ 골든 작물</strong>: 3% 확률 획득 · 기본 판매가의 <strong>50배</strong><br />
                • <strong>🌈 레인보우 작물</strong>: 0.3% 확률 획득 · 기본 판매가의 <strong>100배</strong>
              </div>
              <div>
                <h3>🛒 상점 구매 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>구분</th><th>품목 및 가격</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>씨앗</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">밀 씨앗 <span class="dish-price">20G</span></span>
                            <span class="dish-chip">사탕수수 <span class="dish-price">24G</span></span>
                            <span class="dish-chip">쌀 <span class="dish-price">24G</span></span>
                            <span class="dish-chip">당근 <span class="dish-price">30G</span></span>
                            <span class="dish-chip">감자 <span class="dish-price">30G</span></span>
                            <span class="dish-chip">비트 씨앗 <span class="dish-price">34G</span></span>
                            <span class="dish-chip">코코아 콩 <span class="dish-price">40G</span></span>
                            <span class="dish-chip">양파 <span class="dish-price">40G</span></span>
                            <span class="dish-chip">토마토 씨앗 <span class="dish-price">40G</span></span>
                            <span class="dish-chip">양배추 씨앗 <span class="dish-price">40G</span></span>
                            <span class="dish-chip">수박 씨앗 <span class="dish-price">44G</span></span>
                            <span class="dish-chip">호박 씨앗 <span class="dish-price">50G</span></span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>💰 상점 판매 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>구분</th><th>품목 및 가격</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>수확물</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">밀 <span class="dish-price">10G</span></span>
                            <span class="dish-chip">사탕수수 <span class="dish-price">12G</span></span>
                            <span class="dish-chip">쌀 <span class="dish-price">12G</span></span>
                            <span class="dish-chip">당근 <span class="dish-price">15G</span></span>
                            <span class="dish-chip">감자 <span class="dish-price">15G</span></span>
                            <span class="dish-chip">비트 <span class="dish-price">17G</span></span>
                            <span class="dish-chip">코코아 콩 <span class="dish-price">20G</span></span>
                            <span class="dish-chip">양파 <span class="dish-price">20G</span></span>
                            <span class="dish-chip">토마토 <span class="dish-price">20G</span></span>
                            <span class="dish-chip">양배추 <span class="dish-price">20G</span></span>
                            <span class="dish-chip">수박 <span class="dish-price">22G</span></span>
                            <span class="dish-chip">호박 <span class="dish-price">25G</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>상자</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">쌀 포대 <span class="dish-price">120G</span></span>
                            <span class="dish-chip">감자 상자 <span class="dish-price">150G</span></span>
                            <span class="dish-chip">당근 상자 <span class="dish-price">150G</span></span>
                            <span class="dish-chip">비트 상자 <span class="dish-price">170G</span></span>
                            <span class="dish-chip">양배추 상자 <span class="dish-price">200G</span></span>
                            <span class="dish-chip">토마토 상자 <span class="dish-price">200G</span></span>
                            <span class="dish-chip">양파 상자 <span class="dish-price">200G</span></span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          },
          {
            id: "job-miner",
            title: "⛏️ 광부",
            banner: "assets/job-miner.jpg",
            excerpt: "깊은 지하의 광맥을 누비며 짜릿한 피버타임과 희귀 광석을 노리는 채굴 전문가!",
            essential: true,
            readTime: "2분",
            keywords: ["광부", "알프레드", "피버타임", "시간제 광산", "광물 골렘", "숙련 보너스"],
            content: `
              <div class="quote-box">
                "어두운 동굴 속에서 반짝이는 희귀 광맥을 발견하는 짜릿한 손맛을 느끼고 싶다면?"
              </div>
              <div>
                <p>광부는 곡괭이 하나로 땅속 보물을 캐내며 시원시원하게 성장하고 싶은 분들에게 딱 맞는 직업이에요! 광물을 캘수록 차오르는 피버타임과 전용 광산, 그리고 대박을 노릴 수 있는 광물 골렘까지 묵직한 성취감을 느낄 수 있답니다.</p>
              </div>
              <div>
                <h3>⛏️ 해금 방법</h3>
                <p>광부(<strong>알프레드</strong>)에게 찾아가 말을 걸어보세요! 직업 해금 티켓을 제출하면 바로 광부로 첫발을 내디딜 수 있어요.</p>
              </div>
              <div>
                <h3>✨ 이런 분께 추천해요</h3>
                <ul>
                  <li>동굴 탐험과 채굴 특유의 시원한 손맛을 좋아하는 분</li>
                  <li>피버타임과 광물 골렘 등 터지는 재미를 즐기고 싶은 분</li>
                  <li>희귀 광석을 모아 든든하게 골드를 벌고 싶은 분</li>
                </ul>
              </div>
              <div>
                <h3>🎁 기본 지급 아이템</h3>
                <ul>
                  <li><strong>철 곡괭이</strong> ×1</li>
                  <li><strong>화로</strong> ×1</li>
                  <li><strong>석탄</strong> ×16</li>
                </ul>
              </div>
              <div>
                <h3>📈 레벨별 효과</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>레벨</th><th>효과</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Lv.1</strong></td><td>광부 직업 해금, 광물 채굴 EXP 획득 및 광부 상점 이용</td></tr>
                      <tr><td><strong>Lv.2</strong></td><td><strong>피버타임</strong> 해금 (곡괭이 채굴 시 게이지 누적 → 100 도달 시 발동)</td></tr>
                      <tr><td><strong>Lv.3</strong></td><td><strong>숙련 보너스</strong> 해금 (광부 상점 광물 판매가 <strong>+20%</strong>)</td></tr>
                      <tr><td><strong>Lv.4</strong></td><td><strong>시간제 전용 광산</strong> 해금 (전용 광산 입장권 구매 및 입장 가능)</td></tr>
                      <tr><td><strong>Lv.5</strong></td><td><strong>광물 골렘</strong> 해금 (광물 채굴 시 일정 확률로 광물 골렘 소환)</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>🛒 상점 구매 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>구분</th><th>품목 및 가격</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>기본</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">용암 양동이 <span class="dish-price">250G</span></span>
                            <span class="dish-chip">용광로 <span class="dish-price">500G</span></span>
                            <span class="dish-chip">전용 광산 티켓 (Lv.4+) <span class="dish-price">10,000G</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>건축</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">석재 벽돌 <span class="dish-price">10G</span></span>
                            <span class="dish-chip">콘크리트 가루 <span class="dish-price">10G</span></span>
                            <span class="dish-chip">콘크리트 블록 <span class="dish-price">10G</span></span>
                            <span class="dish-chip">매끄러운 돌 <span class="dish-price">15G</span></span>
                            <span class="dish-chip">벽돌 <span class="dish-price">20G</span></span>
                            <span class="dish-chip">엔드 돌 <span class="dish-price">20G</span></span>
                            <span class="dish-chip">퍼퍼 블록 <span class="dish-price">30G</span></span>
                            <span class="dish-chip">퍼퍼 기둥 <span class="dish-price">35G</span></span>
                            <span class="dish-chip">석영 블록 <span class="dish-price">40G</span></span>
                            <span class="dish-chip">흑요석 <span class="dish-price">100G</span></span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>💰 상점 판매 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>구분</th><th>품목 및 가격</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>광물</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">레드스톤 가루 <span class="dish-price">8G</span></span>
                            <span class="dish-chip">석탄 <span class="dish-price">10G</span></span>
                            <span class="dish-chip">청금석 <span class="dish-price">12G</span></span>
                            <span class="dish-chip">구리 주괴 <span class="dish-price">15G</span></span>
                            <span class="dish-chip">네더 석영 <span class="dish-price">15G</span></span>
                            <span class="dish-chip">자수정 조각 <span class="dish-price">20G</span></span>
                            <span class="dish-chip">철 주괴 <span class="dish-price">30G</span></span>
                            <span class="dish-chip">금 주괴 <span class="dish-price">60G</span></span>
                            <span class="dish-chip">다이아몬드 <span class="dish-price">200G</span></span>
                            <span class="dish-chip">에메랄드 <span class="dish-price">500G</span></span>
                            <span class="dish-chip">네더라이트 파편 <span class="dish-price">850G</span></span>
                            <span class="dish-chip">사파이어 <span class="dish-price">1,500G</span></span>
                            <span class="dish-chip">루비 <span class="dish-price">3,000G</span></span>
                            <span class="dish-chip">네더라이트 주괴 <span class="dish-price">3,640G</span></span>
                            <span class="dish-chip">오팔 <span class="dish-price">4,500G</span></span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          },
          {
            id: "job-chef",
            title: "🍳 요리사",
            banner: "assets/job-chef.jpg",
            excerpt: "다양한 레시피를 하나씩 해금하며 나만의 미슐랭 요리를 완성하는 미식 전문가!",
            essential: false,
            readTime: "2분",
            keywords: ["요리사", "에밀리", "레시피", "미슐랭", "판매 보너스"],
            content: `
              <div class="quote-box">
                "신선한 재료를 모아 정성껏 요리하고, 나만의 레시피북을 채워가고 싶다면?"
              </div>
              <div>
                <p>요리사는 아기자기한 레시피를 수집하고 직접 음식을 만들어 납품하는 재미가 가득한 직업이에요! 단계별로 새로운 요리가 열릴 때마다 성장하는 즐거움이 크고, 최고 레벨에서는 특별한 미슐랭 등급 요리까지 노려볼 수 있답니다.</p>
              </div>
              <div>
                <h3>🍽️ 해금 방법</h3>
                <p>요리사(<strong>에밀리</strong>)에게 찾아가 말을 걸어보세요! 직업 해금 티켓을 제출하면 바로 요리사의 길을 시작할 수 있어요.</p>
              </div>
              <div>
                <h3>✨ 이런 분께 추천해요</h3>
                <ul>
                  <li>다양한 요리 레시피를 하나씩 해금하고 수집하는 재미를 좋아하는 분</li>
                  <li>농사나 채집으로 모은 재료를 가공해 더 높은 수익을 내고 싶은 분</li>
                  <li>미슐랭 등급 요리를 완성하는 특별한 성취감을 느끼고 싶은 분</li>
                </ul>
              </div>
              <div>
                <h3>🎁 기본 지급 아이템</h3>
                <ul>
                  <li>기본 지급 아이템 없음</li>
                </ul>
              </div>
              <div>
                <h3>📈 레벨별 효과</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>레벨</th><th>효과</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Lv.1</strong></td><td>요리사 직업 해금, <strong>레시피 14종 해금</strong> 및 요리 납품 상점 이용</td></tr>
                      <tr><td><strong>Lv.2</strong></td><td><strong>레시피 14종 해금</strong>, 요리 판매 시 <strong>+10% 보너스</strong></td></tr>
                      <tr><td><strong>Lv.3</strong></td><td><strong>레시피 11종 해금</strong></td></tr>
                      <tr><td><strong>Lv.4</strong></td><td><strong>레시피 3종 해금</strong>, 요리 판매 시 <strong>+20% 보너스</strong></td></tr>
                      <tr><td><strong>Lv.5</strong></td><td><strong>레시피 8종 해금</strong>, 요리 제작 시 일정 확률로 <strong>미슐랭 등급</strong> 탄생</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>⭐ 미슐랭 등급이란?</strong><br />
                요리사 <strong>Lv.5</strong> 달성 후 요리를 직접 제작하면 <strong>10% 확률</strong>로 <code>등급 : 미슐랭</code>이 부여됩니다.<br />
                • 미슐랭 요리는 에밀리 상점에 납품할 때 기본 판매가의 <strong>10배</strong> 가격으로 매입되며, 레벨 판매 보너스(+20%)도 함께 적용됩니다.
              </div>
              <div>
                <h3>🛒 상점 구매 & 판매 목록</h3>
                <p style="margin-bottom:0.6rem;color:#a3a3a3;font-size:0.86rem;">• <strong>구매</strong>: 각 레벨에 해당하는 요리 레시피를 개별 구매해 해금합니다.<br />• <strong>판매</strong>: 아래 50종 요리를 기본 판매가로 납품합니다. (Lv.2 +10% / Lv.4 +20% 보너스, 미슐랭 10배)</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>레벨</th><th>해금 요리 및 기본 판매가</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.1</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">14종</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">달콤한 베리 쿠키 <span class="dish-price">300G</span></span>
                            <span class="dish-chip">달콤한 쿠키 <span class="dish-price">300G</span></span>
                            <span class="dish-chip">수박 주스 <span class="dish-price">450G</span></span>
                            <span class="dish-chip">혼합 샐러드 <span class="dish-price">450G</span></span>
                            <span class="dish-chip">수박바 <span class="dish-price">600G</span></span>
                            <span class="dish-chip">과일 샐러드 <span class="dish-price">600G</span></span>
                            <span class="dish-chip">채소 수프 <span class="dish-price">600G</span></span>
                            <span class="dish-chip">켈프 롤 <span class="dish-price">600G</span></span>
                            <span class="dish-chip">달걀 샌드위치 <span class="dish-price">600G</span></span>
                            <span class="dish-chip">양파 수프 <span class="dish-price">750G</span></span>
                            <span class="dish-chip">버섯밥 <span class="dish-price">750G</span></span>
                            <span class="dish-chip">대구 롤 <span class="dish-price">750G</span></span>
                            <span class="dish-chip">연어 롤 <span class="dish-price">750G</span></span>
                            <span class="dish-chip">베이컨 샌드위치 <span class="dish-price">750G</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.2</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">14종</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">코코아 <span class="dish-price">750G</span></span>
                            <span class="dish-chip">사과 에이드 <span class="dish-price">750G</span></span>
                            <span class="dish-chip">속을 채운 구운감자 <span class="dish-price">900G</span></span>
                            <span class="dish-chip">볶음밥 <span class="dish-price">900G</span></span>
                            <span class="dish-chip">베이컨과 달걀 <span class="dish-price">1,050G</span></span>
                            <span class="dish-chip">닭고기 수프 <span class="dish-price">1,050G</span></span>
                            <span class="dish-chip">소고기 스튜 <span class="dish-price">1,050G</span></span>
                            <span class="dish-chip">생선 스튜 <span class="dish-price">1,050G</span></span>
                            <span class="dish-chip">양배추 롤 <span class="dish-price">1,050G</span></span>
                            <span class="dish-chip">만두 <span class="dish-price">1,050G</span></span>
                            <span class="dish-chip">치킨 샌드위치 <span class="dish-price">1,050G</span></span>
                            <span class="dish-chip">양갈비 파스타 <span class="dish-price">1,200G</span></span>
                            <span class="dish-chip">햄버거 <span class="dish-price">1,200G</span></span>
                            <span class="dish-chip">미트볼 파스타 <span class="dish-price">1,200G</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.3</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">11종</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">채소 국수 <span class="dish-price">1,050G</span></span>
                            <span class="dish-chip">라따뚜이 <span class="dish-price">1,050G</span></span>
                            <span class="dish-chip">바베큐 구이 <span class="dish-price">1,200G</span></span>
                            <span class="dish-chip">구운 대구 스튜 <span class="dish-price">1,200G</span></span>
                            <span class="dish-chip">호박 수프 <span class="dish-price">1,200G</span></span>
                            <span class="dish-chip">국수 수프 <span class="dish-price">1,200G</span></span>
                            <span class="dish-chip">양고기 랩 <span class="dish-price">1,200G</span></span>
                            <span class="dish-chip">구운 양갈비 정식 <span class="dish-price">1,350G</span></span>
                            <span class="dish-chip">훈제 연어 회 <span class="dish-price">1,350G</span></span>
                            <span class="dish-chip">속 채운 호박 <span class="dish-price">1,350G</span></span>
                            <span class="dish-chip">스테이크와 감자 <span class="dish-price">1,350G</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.4</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">3종</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">네더 샐러드 <span class="dish-price">1,050G</span></span>
                            <span class="dish-chip">발광 열매 커스터드 <span class="dish-price">1,200G</span></span>
                            <span class="dish-chip">오징어 먹물 파스타 <span class="dish-price">1,500G</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.5</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">8종</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">사과 파이 <span class="dish-price">1,800G</span></span>
                            <span class="dish-chip">초콜릿 파이 <span class="dish-price">2,100G</span></span>
                            <span class="dish-chip">달콤한 열매 치즈케이크 <span class="dish-price">2,400G</span></span>
                            <span class="dish-chip">쌀 롤 메들리 잔치 블록 <span class="dish-price">2,700G</span></span>
                            <span class="dish-chip">셰퍼드 파이 잔치 블록 <span class="dish-price">3,000G</span></span>
                            <span class="dish-chip">빛나는 샐러드 잔치 블록 <span class="dish-price">3,000G</span></span>
                            <span class="dish-chip">로스트 치킨 잔치 블록 <span class="dish-price">3,300G</span></span>
                            <span class="dish-chip">꿀 바른 햄 잔치 블록 <span class="dish-price">3,600G</span></span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          },
          {
            id: "job-alchemist",
            title: "🧪 연금술사",
            banner: "assets/job-alchemist.jpg",
            excerpt: "신비한 재료를 조합해 전투와 탐험을 뒤바꿀 강화 포션을 빚어내는 연금 전문가!",
            essential: false,
            readTime: "4분",
            keywords: ["연금술사", "라스티야", "재료 반환", "정화", "강화 포션", "응축된 메아리 핵", "워든", "깊은 어둠", "고대 도시", "힘 III", "신속 III", "점프 강화 III", "재생 III", "즉시 회복 III", "거북 도사"],
            content: `
              <div class="quote-box">
                "신비로운 양조대 앞에서 강력한 비약과 궁극의 강화 포션을 빚어내고 싶다면?"
              </div>
              <div>
                <p>연금술사는 물약 양조를 통해 서버의 전투와 레이드까지 든든하게 책임질 수 있는 매력적인 직업이에요! 숙련될수록 재료를 아껴주는 반환과 정화 효과가 열리고, 나중에는 일반 포션을 뛰어넘는 강화 포션 6종까지 직접 만들 수 있답니다.</p>
              </div>
              <div>
                <h3>⚗️ 해금 방법</h3>
                <p>연금술사(<strong>라스티야</strong>)에게 찾아가 말을 걸어보세요! 직업 해금 티켓을 제출하면 바로 연금술의 세계로 입문할 수 있어요.</p>
              </div>
              <div>
                <h3>✨ 이런 분께 추천해요</h3>
                <ul>
                  <li>양조와 포션 제작을 통해 전략적인 버프를 챙기고 싶은 분</li>
                  <li>재료 반환·정화 등 효율적인 생산 보너스를 좋아하는 분</li>
                  <li>레이드나 전투에서 빛나는 강화 포션을 직접 만들어 보고 싶은 분</li>
                </ul>
              </div>
              <div>
                <h3>🎁 기본 지급 아이템</h3>
                <ul>
                  <li>기본 지급 아이템 없음</li>
                </ul>
              </div>
              <div>
                <h3>📈 레벨별 효과</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>레벨</th><th>효과</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Lv.1</strong></td><td>연금술사 직업 해금, 양조대 사용 및 포션 판매 상점 이용</td></tr>
                      <tr><td><strong>Lv.2</strong></td><td><strong>재료 반환</strong> 해금 (양조 시 <strong>30% 확률</strong>로 재료 반환)</td></tr>
                      <tr><td><strong>Lv.3</strong></td><td><strong>정화</strong> 해금 (양조 시 <strong>60% 확률</strong>로 정화 효과 발동)</td></tr>
                      <tr><td><strong>Lv.4</strong></td><td><strong>강화 포션 6종 레시피</strong> 구매 및 양조 해금 (응축된 메아리 핵 사용)</td></tr>
                      <tr><td><strong>Lv.5</strong></td><td><div class="cell-with-action"><span><strong>아티펙트 제작 해금</strong></span><button type="button" class="inline-doc-btn" data-jump-category="artifacts">아티펙트 문서 <i data-lucide="chevron-right" class="icon-xs"></i></button></div></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>🧪 강화 포션 6종 &amp; 양조 방법 (Lv.4 해금)</h3>
                <p style="margin-bottom:0.65rem;color:#a3a3a3;font-size:0.86rem;">연금술사 <strong>Lv.4 이상</strong> 달성 후 라스티야 상점에서 레시피를 구매하면, 양조대에 기본 포션과 <code>응축된 메아리 핵</code>을 넣어 일반 포션을 뛰어넘는 강화 포션을 양조할 수 있습니다.</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead>
                      <tr><th>강화 포션</th><th>양조 조합</th><th>적용 효과</th><th>레시피 / 매입가</th></tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 힘의 물약</strong></td>
                        <td>힘 I·II + 응축된 메아리 핵</td>
                        <td><strong>힘 III</strong> (1:15)</td>
                        <td>5,000G / 1,200G</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 신속의 물약</strong></td>
                        <td>신속 II + 응축된 메아리 핵</td>
                        <td><strong>신속 III</strong> (1:15)</td>
                        <td>5,000G / 1,200G</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 도약의 물약</strong></td>
                        <td>도약 II + 응축된 메아리 핵</td>
                        <td><strong>점프 강화 III</strong> (1:15)</td>
                        <td>4,500G / 1,100G</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 재생의 물약</strong></td>
                        <td>재생 II + 응축된 메아리 핵</td>
                        <td><strong>재생 III</strong> (0:18)</td>
                        <td>6,000G / 1,500G</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 치유의 물약</strong></td>
                        <td>치유 II + 응축된 메아리 핵</td>
                        <td><strong>즉시 회복 III</strong></td>
                        <td>6,000G / 1,500G</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 거북 도사의 물약</strong></td>
                        <td>거북 도사 II + 응축된 메아리 핵</td>
                        <td><strong>구속 VII · 저항 V</strong> (0:17)</td>
                        <td>8,000G / 2,000G</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>💠 핵심 재료: 응축된 메아리 핵 획득 루트</strong><br />
                • <strong>획득처</strong>: 고대도시의 <strong>워든(Warden)</strong> 처치 시 <strong>100% 확정 드롭 (1개)</strong><br />
                • <strong>활용처</strong>: ① Lv.4 <strong>강화 포션 6종 양조</strong> 재료 · ② Lv.5 <strong>연금 합성대 일반 아티팩트 제작</strong> 선택 재료(도감 미등록 아티팩트 등장 가중치 ×3배)<br />
                • <strong>참고</strong>: 강화 포션 6종은 직접 전투 버프로 쓸 뿐만 아니라, Lv.5 일반 아티팩트 제작 시 원하는 아티팩트를 저격하는 핵심 재료로도 사용됩니다.
              </div>
              <div>
                <h3>🛒 상점 구매 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>구분</th><th>품목 및 가격</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>레시피</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">Lv.4 이상</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">강화된 도약 레시피 <span class="dish-price">4,500G</span></span>
                            <span class="dish-chip">강화된 힘 레시피 <span class="dish-price">5,000G</span></span>
                            <span class="dish-chip">강화된 신속 레시피 <span class="dish-price">5,000G</span></span>
                            <span class="dish-chip">강화된 재생 레시피 <span class="dish-price">6,000G</span></span>
                            <span class="dish-chip">강화된 치유 레시피 <span class="dish-price">6,000G</span></span>
                            <span class="dish-chip">강화된 거북 도사 레시피 <span class="dish-price">8,000G</span></span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>💰 상점 판매 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>구분</th><th>품목 및 가격</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>일반 포션</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">기본가</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">물병 <span class="dish-price">5G</span></span>
                            <span class="dish-chip">평범한/진한 <span class="dish-price">10G</span></span>
                            <span class="dish-chip">어색한 <span class="dish-price">15G</span></span>
                            <span class="dish-chip">나약함 <span class="dish-price">60G</span></span>
                            <span class="dish-chip">감염 <span class="dish-price">65G</span></span>
                            <span class="dish-chip">야간투시/구속 <span class="dish-price">70G</span></span>
                            <span class="dish-chip">신속/점액/돌풍 <span class="dish-price">75G</span></span>
                            <span class="dish-chip">즉시피해/독/방적 <span class="dish-price">80G</span></span>
                            <span class="dish-chip">도약/느린낙하/수중호흡 <span class="dish-price">90G</span></span>
                            <span class="dish-chip">화염저항/치유 <span class="dish-price">100G</span></span>
                            <span class="dish-chip">투명/힘 <span class="dish-price">110G</span></span>
                            <span class="dish-chip">재생 <span class="dish-price">120G</span></span>
                            <span class="dish-chip">거북도사 <span class="dish-price">130G</span></span>
                            <span class="dish-chip">시듦 <span class="dish-price">140G</span></span>
                          </div>
                          <p style="margin-top:0.5rem;font-size:0.76rem;color:#a3a3a3;">※ 추가 보너스: 연장 +25G · 강화 +30G · 투척 +20G · 잔류 +45G</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>강화 포션</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">강화된 도약 <span class="dish-price">1,100G</span></span>
                            <span class="dish-chip">강화된 힘 <span class="dish-price">1,200G</span></span>
                            <span class="dish-chip">강화된 신속 <span class="dish-price">1,200G</span></span>
                            <span class="dish-chip">강화된 재생 <span class="dish-price">1,500G</span></span>
                            <span class="dish-chip">강화된 치유 <span class="dish-price">1,500G</span></span>
                            <span class="dish-chip">강화된 거북 도사 <span class="dish-price">2,000G</span></span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          }
        ]
      }
    ]
  },
  {
    id: "quests",
    label: "퀘스트",
    icon: "swords",
    description: "메인 퀘스트와 일일·주간 퀘스트의 진행 순서 및 보상을 안내합니다.",
    subsections: [
      {
        title: "메인 퀘스트",
        icon: "scroll-text",
        cards: [
          {
            id: "main-quest-wild",
            title: "광활한 세계",
            excerpt: "바닐라 야생부터 차근히 즐기고 싶은 분에게",
            essential: true,
            readTime: "4분",
            keywords: ["메인 퀘스트", "야생", "1-1", "1-2", "1-3", "1-4", "1-5", "겉날개", "무제한 폭죽", "엔드 레이드"],
            content: `
              <div>
                <h3>야생 메인 퀘스트 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>단계</th><th>목표</th><th>보상</th></tr></thead>
                    <tbody>
                      <tr><td><strong>1-1 야생 기초 생활</strong></td><td>철 곡괭이, 철 갑옷 전신, 용광로·훈연기 제작</td><td>2,000 G</td></tr>
                      <tr><td><strong>1-2 더욱 좋은 것으로</strong></td><td>다이아 채광, 다이아 곡괭이, 흑요석 채광, 인챈트 테이블 상호작용</td><td>5,000 G</td></tr>
                      <tr><td><strong>1-3 새로운 곳으로</strong></td><td>네더 입장, 석영 32개 채광, 블레이즈 2마리 처치</td><td>7,000 G</td></tr>
                      <tr><td><strong>1-4 숙련된 야생 전문가</strong></td><td>고대 잔해 4개 채광, 네더라이트 도구 제작, 엔드 레이드 참여·보상</td><td>25,000 G</td></tr>
                      <tr><td><strong>1-5 여정의 끝</strong></td><td>겉날개 제작, 충전형 무제한 폭죽 제작, 마스터 티어 달성</td><td>100,000 G</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          },
          {
            id: "main-quest-job",
            title: "생업 전선",
            excerpt: "야생에서 좀 더 나아간 특별한 재미를 즐기고 싶은 분에게",
            essential: false,
            readTime: "3분",
            keywords: ["메인 퀘스트", "생업 전선", "직업", "2-1", "2-2", "2-3", "2-4", "2-5", "직업 기초 생활", "초급자", "숙련자", "전문가", "마스터", "농부", "광부", "요리사", "연금술사", "직업 레벨업 티켓"],
            content: `
              <div>
                <h3>직업 메인 퀘스트 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>단계</th><th>목표</th><th>승급 요구량 (직업당)</th><th>보상</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;"><strong>2-1 직업 기초 생활</strong></td>
                        <td>테오(농부) · 에밀리(요리사) · 알프레드(광부) · 라스티야(연금술사)에게 말을 걸어 4개 직업 해금</td>
                        <td>직업 해금 티켓 1장</td>
                        <td>미정</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>2-2 초급자</strong></td>
                        <td>농부 · 요리사 · 광부 · 연금술사 <strong>Lv.2</strong> 달성</td>
                        <td>500 EXP + 직업 레벨업 티켓 1장</td>
                        <td>미정</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>2-3 숙련자</strong></td>
                        <td>농부 · 요리사 · 광부 · 연금술사 <strong>Lv.3</strong> 달성</td>
                        <td>2,000 EXP + 직업 레벨업 티켓 2장</td>
                        <td>미정</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>2-4 전문가</strong></td>
                        <td>농부 · 요리사 · 광부 · 연금술사 <strong>Lv.4</strong> 달성</td>
                        <td>5,000 EXP + 직업 레벨업 티켓 3장</td>
                        <td>미정</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>2-5 마스터</strong></td>
                        <td>농부 · 요리사 · 광부 · 연금술사 <strong>Lv.5</strong> 달성</td>
                        <td>20,000 EXP + 직업 레벨업 티켓 4장</td>
                        <td>미정</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <div class="cell-with-action">
                  <span><strong>💡 팁:</strong> 직업 해금 티켓은 모험가 협회(티어 승급), 직업 레벨업 티켓은 일일 퀘스트 보상으로 획득할 수 있습니다.</span>
                  <button type="button" class="inline-doc-btn" data-jump-category="jobs">직업 가이드 <i data-lucide="chevron-right" class="icon-xs"></i></button>
                </div>
              </div>
            `
          }
        ]
      },
      {
        title: "일일 / 주간 퀘스트",
        icon: "calendar-check",
        cards: [
          {
            id: "daily-quests",
            title: "일일 퀘스트",
            excerpt: "매일 자정 5개 지급! 모험가 티어별 성급 등장 확률, 성급별 보상과 퀘스트 카테고리 전체 퀘스트 목록입니다.",
            essential: true,
            readTime: "4분",
            keywords: [
              "일일 퀘스트",
              "일퀘",
              "초기화",
              "직업 레벨업 티켓",
              "티어",
              "확률",
              "성급",
              "1성",
              "2성",
              "3성",
              "몬스터",
              "농사",
              "동물",
              "광질",
              "골드 벌기",
              "나무 베기",
              "음식",
              "다이아몬드",
              "섬세한 손길"
            ],
            content: `
              <div>
                <h3>기본 규칙 & 초기화</h3>
                <ul>
                  <li><strong>초기화 시간</strong>: 한국 시간(KST) <strong>매일 00:00</strong> 초기화 · 하루 <strong>5개</strong> 배정</li>
                  <li><strong>카테고리 추첨</strong>: 7개 카테고리 중 중복 없이 5개가 선정되며, 각 슬롯의 성급에 맞는 퀘스트가 무작위 배정됩니다.</li>
                  <li><strong>티어별 성급 공유</strong>: 같은 날짜·같은 모험가 티어 플레이어끼리는 5개 슬롯의 성급 구성이 동일하게 공유됩니다.</li>
                  
                </ul>
              </div>
              <div>
                <h3>성급별 보상 (1개 기준)</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>성급</th><th>골드</th><th>젬</th><th>모험 EXP</th><th>추가 보상</th></tr></thead>
                    <tbody>
                      <tr><td><strong>★☆☆ </strong></td><td>2,000 G</td><td>5 젬</td><td>100 EXP</td><td>직업 레벨업 티켓 1장</td></tr>
                      <tr><td><strong>★★☆ </strong></td><td>3,000 G</td><td>10 젬</td><td>200 EXP</td><td>직업 레벨업 티켓 1장</td></tr>
                      <tr><td><strong>★★★ </strong></td><td>7,000 G</td><td>40 젬</td><td>350 EXP</td><td>직업 레벨업 티켓 1장</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>모험가 티어별 성급 등장 확률</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>모험가 티어</th><th>★☆☆</th><th>★★☆</th><th>★★★</th></tr></thead>
                    <tbody>
                      <tr><td><strong> 새싹</strong></td><td>90%</td><td>10%</td><td>0%</td></tr>
                      <tr><td><strong> 나무</strong></td><td>70%</td><td>25%</td><td>5%</td></tr>
                      <tr><td><strong> 브론즈</strong></td><td>70%</td><td>25%</td><td>5%</td></tr>
                      <tr><td><strong> 실버</strong></td><td>50%</td><td>30%</td><td>20%</td></tr>
                      <tr><td><strong> 골드</strong></td><td>50%</td><td>30%</td><td>20%</td></tr>
                      <tr><td><strong> 다이아</strong></td><td>20%</td><td>45%</td><td>35%</td></tr>
                      <tr><td><strong> 마스터</strong></td><td>10%</td><td>45%</td><td>45%</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>등장 퀘스트 전체 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>카테고리</th><th>대상</th><th>★☆☆</th><th>★★☆</th><th>★★★</th></tr></thead>
                    <tbody>
                      <tr><td><strong>몬스터</strong></td><td>몬스터 처치</td><td>10마리</td><td>25마리</td><td>40마리</td></tr>
                      <tr><td><strong>농사</strong></td><td>밀 / 당근 / 감자 / 비트 중 1종 수확</td><td>20개</td><td>40개</td><td>64개</td></tr>
                      <tr><td><strong>동물</strong></td><td>돼지 / 양 / 소 / 닭 중 1종 처치</td><td>5마리</td><td>7마리</td><td>10마리</td></tr>
                      <tr><td rowspan="7"><strong>광질</strong></td><td>석탄 광석 채굴</td><td>10개</td><td>20개</td><td>30개</td></tr>
                      <tr><td>구리 광석 채굴</td><td>15개</td><td>25개</td><td>35개</td></tr>
                      <tr><td>철 광석 채굴</td><td>5개</td><td>10개</td><td>20개</td></tr>
                      <tr><td>청금석 광석 채굴</td><td>5개</td><td>15개</td><td>32개</td></tr>
                      <tr><td>레드스톤 광석 채굴</td><td>10개</td><td>15개</td><td>20개</td></tr>
                      <tr><td>금 광석 채굴</td><td>5개</td><td>7개</td><td>10개</td></tr>
                      <tr><td>다이아몬드 광석 채굴</td><td>-</td><td>-</td><td><strong>5개</strong></td></tr>
                      <tr><td><strong>골드 벌기</strong></td><td>골드 획득</td><td>1,000 G</td><td>3,000 G</td><td>8,000 G</td></tr>
                      <tr><td><strong>나무 베기</strong></td><td>원목 채집</td><td>64개</td><td>128개</td><td>200개</td></tr>
                      <tr><td><strong>음식</strong></td><td>음식 섭취</td><td>3개</td><td>13개</td><td>20개</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>※ 카운트 주의사항</strong><br />
                • <strong>광질</strong>: <code>섬세한 손길</code> 인챈트 도구로 캔 광석은 카운트되지 않습니다.<br />
                • <strong>골드 벌기</strong>: 송금 · 유저상점 판매 · 출석 보상으로 얻은 골드는 제외됩니다.<br />
                • <strong>나무 베기</strong>: 플레이어가 직접 설치한 원목을 다시 캐는 경우는 제외됩니다.
              </div>
            `
          },
          {
            id: "weekly-quests",
            title: "주간 퀘스트",
            excerpt: "매주 월요일 자정 5개 지급! 일일 퀘스트보다 더 풍부한 보상을 얻을 수 있는 주간 퀘스트 확률표 및 전체 목록입니다.",
            essential: true,
            readTime: "4분",
            keywords: [
              "주간 퀘스트",
              "주간",
              "주퀘",
              "월요일",
              "초기화",
              "티어",
              "확률",
              "성급",
              "모험 EXP",
              "1000",
              "몬스터",
              "농사",
              "동물",
              "광질",
              "나무 베기",
              "음식",
              "다이아몬드"
            ],
            content: `
              <div>
                <h3>기본 규칙 & 초기화</h3>
                <ul>
                  <li><strong>초기화 시간</strong>: 한국 시간(KST) <strong>매주 월요일 00:00</strong> 초기화 · 주당 <strong>5개</strong> 배정</li>
                  <li><strong>카테고리 추첨</strong>: 일일 퀘스트에서 <strong>골드 벌기를 제외한 6개 카테고리</strong> 중 중복 없이 5개가 선정됩니다.</li>
                </ul>
              </div>
              <div>
                <h3>성급별 보상 (1개 기준)</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>성급</th><th>골드</th><th>젬</th><th>모험 EXP</th></tr></thead>
                    <tbody>
                      <tr><td><strong>★☆☆</strong></td><td>4,000 G</td><td>10 젬</td><td>1,000 EXP</td></tr>
                      <tr><td><strong>★★☆</strong></td><td>6,000 G</td><td>20 젬</td><td>1,000 EXP</td></tr>
                      <tr><td><strong>★★★</strong></td><td>14,000 G</td><td>80 젬</td><td>1,000 EXP</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>모험가 티어별 성급 등장 확률</h3>
                <p style="margin-bottom:0.6rem;color:#a3a3a3;font-size:0.84rem;">일일 퀘스트와 동일한 티어별 확률이 적용되며, 같은 주차·같은 티어 플레이어끼리 5개 슬롯의 성급 구성이 공유됩니다.</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>모험가 티어</th><th>★☆☆ </th><th>★★☆ </th><th>★★★ </th></tr></thead>
                    <tbody>
                      <tr><td><strong>1. 새싹</strong></td><td>90%</td><td>10%</td><td>0%</td></tr>
                      <tr><td><strong>2. 나무</strong></td><td>70%</td><td>25%</td><td>5%</td></tr>
                      <tr><td><strong>3. 브론즈</strong></td><td>70%</td><td>25%</td><td>5%</td></tr>
                      <tr><td><strong>4. 실버</strong></td><td>50%</td><td>30%</td><td>20%</td></tr>
                      <tr><td><strong>5. 골드</strong></td><td>50%</td><td>30%</td><td>20%</td></tr>
                      <tr><td><strong>6. 다이아</strong></td><td>20%</td><td>45%</td><td>35%</td></tr>
                      <tr><td><strong>7. 마스터</strong></td><td>10%</td><td>45%</td><td>45%</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>등장 퀘스트 전체 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>카테고리</th><th>대상</th><th>★☆☆ (1성)</th><th>★★☆ (2성)</th><th>★★★ (3성)</th></tr></thead>
                    <tbody>
                      <tr><td><strong>몬스터</strong></td><td>몬스터 처치</td><td>18마리</td><td>44마리</td><td>70마리</td></tr>
                      <tr><td><strong>농사</strong></td><td>밀 / 당근 / 감자 / 비트 중 1종 수확</td><td>25개</td><td>50개</td><td>80개</td></tr>
                      <tr><td><strong>동물</strong></td><td>돼지 / 양 / 소 / 닭 중 1종 처치</td><td>20마리</td><td>28마리</td><td>40마리</td></tr>
                      <tr><td rowspan="7"><strong>광질</strong></td><td>석탄 광석 채굴</td><td>20개</td><td>40개</td><td>60개</td></tr>
                      <tr><td>구리 광석 채굴</td><td>30개</td><td>50개</td><td>70개</td></tr>
                      <tr><td>철 광석 채굴</td><td>15개</td><td>30개</td><td>60개</td></tr>
                      <tr><td>청금석 광석 채굴</td><td>5개</td><td>14개</td><td>30개</td></tr>
                      <tr><td>레드스톤 광석 채굴</td><td>15개</td><td>23개</td><td>30개</td></tr>
                      <tr><td>금 광석 채굴</td><td>15개</td><td>21개</td><td>30개</td></tr>
                      <tr><td>다이아몬드 광석 채굴</td><td>-</td><td>-</td><td><strong>25개</strong></td></tr>
                      <tr><td><strong>나무 베기</strong></td><td>원목 채집</td><td>80개</td><td>160개</td><td>250개</td></tr>
                      <tr><td><strong>음식</strong></td><td>음식 섭취</td><td>5개</td><td>23개</td><td>35개</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>💡 팁:</strong> 주간 퀘스트는 성급과 무관하게 1개당 <strong>1,000 모험 EXP</strong>(주당 최대 5,000 EXP)를 지급하므로, 모험가 티어 승급 경험치를 모으는 가장 효율적인 루트입니다.
              </div>
            `
          }
        ]
      }
    ]
  },
  {
    id: "artifacts",
    label: "아티팩트",
    icon: "gem",
    description: "아티펙트 제작 방법과 강화 방법, 종류를 정리한 가이드 문서입니다.",
    subsections: [
      {
        title: "아티팩트 제작 & 합성",
        icon: "flask-conical",
        cards: [
          {
            id: "artifact-craft",
            title: "아티팩트 제작",
            excerpt: "연금술사 Lv.5 연금 합성대의 일반 아티팩트 제작(물약 저격표)과 초월 아티팩트 5종 확정 조합법입니다.",
            essential: true,
            readTime: "5분",
            keywords: [
              "아티팩트",
              "아티펙트",
              "제작",
              "연금 합성대",
              "연금술사",
              "일반 아티팩트",
              "초월",
              "초월 아티팩트",
              "승급",
              "조합법",
              "풀각인",
              "오색빛 결정",
              "네더라이트 파편",
              "자수정 조각",
              "강화 물약",
              "응축된 메아리 핵",
              "저격",
              "가중치",
              "강화된 힘의 물약",
              "강화된 신속의 물약",
              "강화된 도약의 물약",
              "강화된 재생의 물약",
              "강화된 치유의 물약",
              "강화된 거북 도사의 물약",
              "불멸의 시간",
              "심해의 관",
              "바람의 펜던트",
              "대지 신의 풍요",
              "잿빛 용의 인장",
              "불사의 토템",
              "바다의 심장",
              "바람의 크리스탈",
              "마법이 부여된 황금 사과",
              "네더의 별"
            ],
            content: `
              <div class="quote-box">
                연금술사 <strong>Lv.5 이상</strong>부터 연금 합성대를 이용할 수 있습니다.
              </div>
              <div>
                <h3>✦ 연금 합성대 · 3가지 연금 작업</h3>
                <p style="margin-bottom:0.6rem;">연금 합성대와 상호작용하면 아래 <strong>3가지 연금 작업</strong>을 선택할 수 있습니다.</p>
                <ul>
                  <li><strong>일반 아티팩트 제작</strong> — 재료와 강화 물약·메아리 핵을 조합해 일반 아티팩트 9종 제작</li>
                  <li><strong>초월 아티팩트 제작</strong> — <code>+5 풀각인</code> 일반 아티팩트 2개와 핵심 재료로 초월 아티팩트 5종 확정 승급</li>
                  <li><strong>아티팩트 합성</strong> — 남는 일반 아티팩트 3개를 합성해 새로운 일반 아티팩트 획득</li>
                </ul>
              </div>
              <hr class="article-divider" />
              <div>
                <h3>1. 일반 아티팩트 제작</h3>
                <p>십자(┼) 5슬롯 마법진에 <strong>필수 재료 3종</strong>을 넣고, 선택 재료로 <strong>등장 확률을 저격</strong>하는 제작 시스템입니다.</p>
                <div class="alchemy-cross-grid" aria-label="십자 5슬롯 마법진 재료 배치">
                  <div class="alchemy-slot is-required alchemy-slot-top">
                    <span class="alchemy-slot-pos">상단 · 필수</span>
                    <img src="assets/materials/netherite_scrap.png" alt="네더라이트 파편" class="alchemy-slot-icon" />
                    <span class="alchemy-slot-item">네더라이트 파편 ×1</span>
                  </div>
                  <div class="alchemy-slot is-optional alchemy-slot-left">
                    <span class="alchemy-slot-pos">좌측 · 선택</span>
                    <img src="assets/materials/enhanced_potion.png" alt="강화 물약" class="alchemy-slot-icon" />
                    <span class="alchemy-slot-item">강화 물약 0~2개</span>
                    <span class="alchemy-slot-sub">저격 확률 상승</span>
                  </div>
                  <div class="alchemy-slot is-required is-core alchemy-slot-center">
                    <span class="alchemy-slot-pos">중앙 · 필수</span>
                    <img src="assets/materials/pa_prismatic_crystal.png" alt="오색빛 결정" class="alchemy-slot-icon" />
                    <span class="alchemy-slot-item">오색빛 결정 ×1</span>
                  </div>
                  <div class="alchemy-slot is-optional alchemy-slot-right">
                    <span class="alchemy-slot-pos">우측 · 선택</span>
                    <img src="assets/materials/pa_condensed_echo_core.png" alt="응축된 메아리 핵" class="alchemy-slot-icon" />
                    <span class="alchemy-slot-item">응축된 메아리 핵 0~1개</span>
                    <span class="alchemy-slot-sub">미획득 가중치 ×3배</span>
                  </div>
                  <div class="alchemy-slot is-required alchemy-slot-bottom">
                    <span class="alchemy-slot-pos">하단 · 필수</span>
                    <img src="assets/materials/amethyst_shard.png" alt="자수정 조각" class="alchemy-slot-icon" />
                    <span class="alchemy-slot-item">자수정 조각 ×4</span>
                  </div>
                </div>
                <ul style="margin-top:0.85rem;">
                  <li><strong>중앙 (필수)</strong>: <code>오색빛 결정 ×1</code></li>
                  <li><strong>상단 (필수)</strong>: <code>네더라이트 파편 ×1</code></li>
                  <li><strong>하단 (필수)</strong>: <code>자수정 조각 ×4</code></li>
                  <li><strong>좌측 (선택)</strong>: <code>강화 물약 6종</code> 중 <strong>0~2개</strong> <em>(특정 아티팩트 등장 확률 대폭 상승)</em></li>
                  <li><strong>우측 (선택)</strong>: <code>응축된 메아리 핵</code> <strong>0~1개</strong> <em>(도감 미획득 아티팩트 등장 가중치 ×3배)</em></li>
                </ul>
              </div>
              <div>
                <h3>▸ 확률 계산 방식</h3>
                <ul>
                  <li>물약을 넣지 않으면 일반 아티팩트 9종이 모두 <strong>균등 확률(각 11.1%, 기본 가중치 10)</strong>로 등장합니다.</li>
                  <li>강화 물약을 1개 넣을 때마다 아래 표만큼 해당 아티팩트의 가중치가 합산됩니다. <em>(최대 2개 중첩·교차 저격 가능)</em></li>
                  <li>우측에 <strong>응축된 메아리 핵</strong>을 넣으면, 아직 한 번도 획득한 적 없는(도감 미등록) 아티팩트의 최종 가중치가 <strong>3배</strong>로 적용됩니다.</li>
                </ul>
                <p class="alchemy-note">※ 9종 모두 도감에 등록된 경우 메아리 핵 낭비를 막기 위해 투입이 제한됩니다.</p>
              </div>
              <div>
                <h3>▸ 강화 물약별 저격 테이블</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead>
                      <tr><th>투입 강화 물약</th><th>가중치 상승 아티팩트</th></tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 힘의 물약</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">사냥꾼의 송곳니 <span class="dish-price">+35</span></span>
                            <span class="dish-chip">흡혈의 반지 <span class="dish-price">+25</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 신속의 물약</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">마지막 희망 <span class="dish-price">+35</span></span>
                            <span class="dish-chip">이끌림의 포션 <span class="dish-price">+25</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 도약의 물약</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">이끌림의 포션 <span class="dish-price">+35</span></span>
                            <span class="dish-chip">가공된 화염석 반지 <span class="dish-price">+25</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 재생의 물약</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">풍요의 뿔피리 <span class="dish-price">+35</span></span>
                            <span class="dish-chip">흡혈의 반지 <span class="dish-price">+25</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 치유의 물약</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">생명의 브로치 <span class="dish-price">+35</span></span>
                            <span class="dish-chip">풍요의 뿔피리 <span class="dish-price">+25</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>강화된 거북 도사의 물약</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">샐러맨더의 비늘 <span class="dish-price">+20</span></span>
                            <span class="dish-chip">얼어붙은 심장 <span class="dish-price">+20</span></span>
                            <span class="dish-chip">가공된 화염석 반지 <span class="dish-price">+20</span></span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>💡 Tip:</strong> 서로 다른 물약 2개를 섞어 넣으면 겹치는 아티팩트를 단독 1순위로 저격할 수 있습니다! (예: <strong>힘 + 재생 → 흡혈의 반지</strong>)
              </div>
              <hr class="article-divider" />
              <div>
                <h3>2. 초월 아티팩트 제작</h3>
                <p style="margin-bottom:0.85rem;"><strong>+5 풀각인 일반 아티팩트 2개</strong> + <strong>테마 핵심 재료 1종</strong> + <code>오색빛 결정 ×3</code>으로 원하는 초월 아티팩트를 <strong>100% 확정 제작</strong>합니다.</p>
                <div class="artifact-list">
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact21.png" alt="불멸의 시간" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">불멸의 시간</span><span class="artifact-badge is-transcendent">100% 확정</span></div>
                      <div class="recipe-chips">
                        <span class="recipe-chip is-artifact">생명의 브로치 <span class="recipe-chip-qty">+5</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip is-artifact">마지막 희망 <span class="recipe-chip-qty">+5</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip is-core">불사의 토템 <span class="recipe-chip-qty">×1</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip">오색빛 결정 <span class="recipe-chip-qty">×3</span></span>
                      </div>
                    </div>
                  </div>
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact22.png" alt="심해의 관" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">심해의 관</span><span class="artifact-badge is-transcendent">100% 확정</span></div>
                      <div class="recipe-chips">
                        <span class="recipe-chip is-artifact">얼어붙은 심장 <span class="recipe-chip-qty">+5</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip is-artifact">샐러맨더의 비늘 <span class="recipe-chip-qty">+5</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip is-core">바다의 심장 <span class="recipe-chip-qty">×1</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip">오색빛 결정 <span class="recipe-chip-qty">×3</span></span>
                      </div>
                    </div>
                  </div>
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact23.png" alt="바람의 펜던트" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">바람의 펜던트</span><span class="artifact-badge is-transcendent">100% 확정</span></div>
                      <div class="recipe-chips">
                        <span class="recipe-chip is-artifact">이끌림의 포션 <span class="recipe-chip-qty">+5</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip is-artifact">마지막 희망 <span class="recipe-chip-qty">+5</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip is-core">바람의 크리스탈 <span class="recipe-chip-qty">×1</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip">오색빛 결정 <span class="recipe-chip-qty">×3</span></span>
                      </div>
                    </div>
                  </div>
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact24.png" alt="대지 신의 풍요" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">대지 신의 풍요</span><span class="artifact-badge is-transcendent">100% 확정</span></div>
                      <div class="recipe-chips">
                        <span class="recipe-chip is-artifact">풍요의 뿔피리 <span class="recipe-chip-qty">+5</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip is-artifact">가공된 화염석 반지 <span class="recipe-chip-qty">+5</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip is-core">마법이 부여된 황금 사과 <span class="recipe-chip-qty">×1</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip">오색빛 결정 <span class="recipe-chip-qty">×3</span></span>
                      </div>
                    </div>
                  </div>
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact25.png" alt="잿빛 용의 인장" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">잿빛 용의 인장</span><span class="artifact-badge is-transcendent">100% 확정</span></div>
                      <div class="recipe-chips">
                        <span class="recipe-chip is-artifact">사냥꾼의 송곳니 <span class="recipe-chip-qty">+5</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip is-artifact">흡혈의 반지 <span class="recipe-chip-qty">+5</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip is-core">네더의 별 <span class="recipe-chip-qty">×1</span></span>
                        <span class="recipe-plus">+</span>
                        <span class="recipe-chip">오색빛 결정 <span class="recipe-chip-qty">×3</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="tip-box">
                <strong>※ 주의사항:</strong> 일반 아티팩트 재료는 반드시 <strong>+5 풀각인 상태</strong>로 인벤토리에 보유 중이어야 등록 및 제작이 가능합니다.
              </div>
            `
          },
          {
            id: "artifact-synthesis",
            title: "아티팩트 합성",
            excerpt: "중복되거나 남는 일반 아티팩트 3개를 투입해 새로운 일반 아티팩트 1개로 재합성하는 규칙과 확률입니다.",
            essential: false,
            readTime: "2분",
            keywords: [
              "아티팩트",
              "아티펙트",
              "합성",
              "재합성",
              "아티팩트 합성",
              "연금 합성대",
              "연금술사",
              "일반 아티팩트",
              "확률",
              "확률표",
              "7.5%",
              "92.5%",
              "경고 팝업"
            ],
            content: `
              <div class="quote-box">
                중복되거나 남는 <strong>일반 아티팩트 3개</strong>를 넣어 새로운 일반 아티팩트 1개로 재합성합니다.
              </div>
              <div>
                <h3>▸ 합성 규칙 및 확률</h3>
                <p style="margin-bottom:0.6rem;color:#a3a3a3;font-size:0.86rem;">연금술사 <strong>Lv.5 이상</strong> 연금 합성대의 <strong>아티팩트 합성</strong> 메뉴에서 이용할 수 있습니다.</p>
                <ul>
                  <li><strong>필요 재료</strong>: 인벤토리의 아무 <strong>일반 아티팩트 3개</strong> <em>(같은 종류 중복 투입 가능)</em></li>
                  <li><strong>확률 구조</strong>:
                    <ul style="margin-top:0.35rem;">
                      <li>투입한 아티팩트 종류들의 <strong>총 등장 확률 합계 = 7.5%</strong> <em>(투입한 고유 종류끼리 균등 분배)</em></li>
                      <li>투입하지 않은 <strong>나머지 일반 아티팩트들이 남은 92.5%를 균등 분배</strong></li>
                    </ul>
                  </li>
                </ul>
              </div>
              <div>
                <h3>▸ 조합별 확률 예시</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead>
                      <tr><th>투입 조합</th><th>투입한 종류 등장 확률</th><th>나머지 종류 등장 확률</th></tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>서로 다른 3종 투입</strong></td>
                        <td>투입한 3종 각 <strong>2.5%</strong> (합 7.5%)</td>
                        <td>나머지 6종 각 <strong>15.4%</strong></td>
                      </tr>
                      <tr>
                        <td><strong>같은 종류 3개 투입</strong></td>
                        <td>투입한 1종 <strong>7.5%</strong></td>
                        <td>나머지 8종 각 <strong>11.6%</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>▸ 실수 방지 기능</h3>
                <ul>
                  <li><strong>+2 이상(각인이 1회라도 진행된)</strong> 아티팩트를 재료로 선택할 때마다 <strong>경고 팝업</strong>이 표시되어, 실수로 각인된 아티팩트를 소모하는 일을 방지합니다.</li>
                  <li>하단의 <strong>확률표</strong> 버튼으로 현재 투입 조합의 전체 등장 확률을 실시간으로 확인할 수 있습니다.</li>
                </ul>
              </div>
            `
          }
        ]
      },
      {
        title: "아티팩트 강화",
        icon: "flame",
        cards: [
          {
            id: "artifact-engrave",
            title: "아티팩트 각인하기",
            excerpt: "오색빛 결정과 촉매제를 사용해 일반 아티팩트를 각인하는 방법과 확률 표입니다.",
            essential: true,
            readTime: "3분",
            keywords: ["아티팩트", "강화", "각인", "오색빛 결정", "촉매제", "확률", "철 주괴", "금 주괴", "다이아몬드", "사파이어", "루비", "오팔"],
            content: `
              <div>
                <h3>강화(각인) 진행 방법</h3>
                <ul>
                  <li>아티팩트 아이템을 우클릭하거나 장착 슬롯에서 선택해 <strong>각인</strong> 버튼을 눌러 강화를 진행 할 수 있습니다..</li>
                  <li><strong>대상</strong>: 일반 아티팩트 9종 (1각인 → 최대 5각인). 초월 아티팩트는 각인 없이 고정 고유 효과가 적용됩니다.</li>
                  <li><strong>필수 재료</strong>: <strong>오색빛 결정</strong></li>
                  <li>각인 단계는 <strong>아이템에 귀속</strong>됩니다.</li>
                </ul>
              </div>
              <div>
                <h3>단계별 기본 성공 확률</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>강화 구간</th><th>기본 성공 확률</th></tr></thead>
                    <tbody>
                      <tr><td><strong>1각인 → 2각인</strong></td><td><strong>80%</strong></td></tr>
                      <tr><td><strong>2각인 → 3각인</strong></td><td><strong>60%</strong></td></tr>
                      <tr><td><strong>3각인 → 4각인</strong></td><td><strong>30%</strong></td></tr>
                      <tr><td><strong>4각인 → 5각인</strong></td><td><strong>10%</strong></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>촉매제(제물) 추가 확률 보너스 (최대 3개)</h3>
                <div class="dish-list">
                  <span class="dish-chip">철 주괴 <span class="dish-price">+2%</span></span>
                  <span class="dish-chip">금 주괴 <span class="dish-price">+3%</span></span>
                  <span class="dish-chip">다이아몬드 <span class="dish-price">+4%</span></span>
                  <span class="dish-chip">사파이어 <span class="dish-price">+5%</span></span>
                  <span class="dish-chip">루비 <span class="dish-price">+6%</span></span>
                  <span class="dish-chip">오팔 <span class="dish-price">+8%</span></span>
                </div>
              </div>
              <div class="tip-box">
                <strong>💡 팁:</strong> 오팔 3개를 촉매제로 투입하면 기본 확률에 <strong>최대 +24%</strong>를 추가로 보탤 수 있어 고단계 각인(4→5각인)에 큰 도움이 됩니다.
              </div>
            `
          }
        ]
      },
      {
        title: "아티팩트 도감",
        icon: "sparkles",
        cards: [
          {
            id: "artifacts-normal-list",
            title: "일반 아티팩트",
            excerpt: "1~5각인 단계에 따라 효과가 강화되는 생존·전투·탐험 일반 아티팩트 전체 목록입니다.",
            essential: true,
            readTime: "5분",
            keywords: ["아티팩트", "일반", "각인", "화염석 반지", "사냥꾼의 송곳니", "마지막 희망", "샐러맨더", "생명의 브로치", "흡혈의 반지", "이끌림의 포션", "풍요의 뿔피리", "얼어붙은 심장"],
            content: `
              <div>
                <h3>장착 및 각인 규칙</h3>
                <ul>
                  <li>네잎클로버 프로필 메뉴에서 <strong>최대 3개</strong>의 아티팩트를 장착할 수 있습니다.</li>
                  <li>아티펙트를 우클릭 (홀드) 하거나, 장착한 상태에서 클로버에서 상호작용 할 시 아티펙트를 각인 할 수 있습니다.</li>
                  <li>각인을 성공한 아티펙트는 더욱 더 강한 능력을 가집니다.</li>
                </ul>
              </div>
              <div>
                <h3>일반 아티팩트 9종</h3>
                <div class="artifact-list">
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact01.png" alt="가공된 화염석 반지" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">가공된 화염석 반지</span><span class="artifact-badge is-exploration">탐험</span></div>
                      <p class="artifact-desc">광물을 채굴했을 때 <strong>20% / 40% / 60% / 80% / 100%</strong> 확률로 <strong>즉시 제련</strong>됩니다.</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact02.png" alt="사냥꾼의 송곳니" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">사냥꾼의 송곳니</span><span class="artifact-badge is-combat">전투</span></div>
                      <p class="artifact-desc">엔티티를 처치할 때마다 치명타 확률이 <strong>+1% ~ +5%</strong> 증가합니다. (최대 <strong>+20%</strong>, 사망 시 초기화)</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact03.png" alt="마지막 희망" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">마지막 희망</span><span class="artifact-badge is-survival">생존</span></div>
                      <p class="artifact-desc">체력이 <strong>30% 미만</strong>일 경우 이동 속도가 <strong>5% / 8% / 12% / 16% / 20%</strong> 증가합니다.</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact04.png" alt="샐러맨더의 비늘" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">샐러맨더의 비늘</span><span class="artifact-badge is-survival">생존</span></div>
                      <p class="artifact-desc">화염 피해를 입으면 <strong>50% / 60% / 75% / 85% / 100%</strong> 확률로 <strong>화염 저항 II (30초)</strong>를 획득합니다. (쿨타임 1분)</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact05.png" alt="생명의 브로치" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">생명의 브로치</span><span class="artifact-badge is-survival">생존</span></div>
                      <p class="artifact-desc">리스폰했을 때 <strong>4 / 8 / 12 / 16 / 20</strong>의 <strong>보너스 하트(노란 하트)</strong>를 얻습니다.</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact06.png" alt="흡혈의 반지" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">흡혈의 반지</span><span class="artifact-badge is-combat">전투</span></div>
                      <p class="artifact-desc">엔티티를 처치하면 최대 체력의 <strong>2% / 4% / 6% / 8% / 10%</strong>를 회복합니다. (쿨타임 3초)</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact08.png" alt="이끌림의 포션" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">이끌림의 포션</span><span class="artifact-badge is-exploration">탐험</span></div>
                      <p class="artifact-desc">아이템 획득 반경이 <strong>+1 ~ +5칸</strong> 증가하여 주변 아이템을 끌어당깁니다. (버린 아이템 30초 예외)</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact09.png" alt="풍요의 뿔피리" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">풍요의 뿔피리</span><span class="artifact-badge is-survival">생존</span></div>
                      <p class="artifact-desc">허기가 100%일 때 체력 회복 속도가 <strong>2배 ~ 3배</strong>로 빨라지지만, 허기짐도 2배 가속됩니다.</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact10.png" alt="얼어붙은 심장" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">얼어붙은 심장</span><span class="artifact-badge is-survival">생존</span></div>
                      <p class="artifact-desc">동사 데미지를 입을 때 <strong>20% / 40% / 60% / 80% / 100%</strong> 확률로 <strong>무효화</strong>합니다.</p>
                    </div>
                  </div>
                </div>
              </div>
            `
          },
          {
            id: "artifacts-transcendent-list",
            title: "초월 아티팩트 5종",
            excerpt: "각인 없이도 강력한 고유 패시브와 액티브 효과를 발휘하는 최상위 아티팩트 5종입니다.",
            essential: true,
            readTime: "4분",
            keywords: ["초월", "아티팩트", "불멸의 시간", "심해의 관", "바람의 펜던트", "대지 신의 풍요", "잿빛 용의 인장", "회생", "열화"],
            content: `
              <div>
                <h3>초월 아티팩트 5종</h3>
                <div class="artifact-list">
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact21.png" alt="불멸의 시간" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">불멸의 시간</span><span class="artifact-badge is-transcendent">초월</span></div>
                      <p class="artifact-desc">치명적 피해를 입을 시 <strong>&lt;회생&gt;</strong> 발동(쿨타임 30초): 즉시 체력 <strong>100% 회복</strong> + 5초간 신속 I · 재생 II · 화염 저항 II · 저항 II 획득.</p>
                    </div>
                  </div>
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact22.png" alt="심해의 관" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">심해의 관</span><span class="artifact-badge is-transcendent">초월</span></div>
                      <p class="artifact-desc">물 속에서 영구 <strong>수중 호흡</strong> + 수중 이동 속도 <strong>+50%</strong>. 주변 8칸 내 적 감지 시 치명타 피해 <strong>+30%</strong> 증가.</p>
                    </div>
                  </div>
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact23.png" alt="바람의 펜던트" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">바람의 펜던트</span><span class="artifact-badge is-transcendent">초월</span></div>
                      <p class="artifact-desc">낙하 피해 <strong>90% 면제</strong>, <strong>더블 점프</strong> 활성화(쿨타임 10초) + 착지 시 이속 +20%. 더블 점프 시 소지 중인 겉날개를 자동 착용하고 착지 시 원래 갑옷으로 복구합니다.</p>
                    </div>
                  </div>
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact24.png" alt="대지 신의 풍요" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">대지 신의 풍요</span><span class="artifact-badge is-transcendent">초월</span></div>
                      <p class="artifact-desc">배고픔 감소 속도 <strong>80% 저하</strong>, 모든 <strong>허기·독 면역</strong>. 음식 섭취로 얻는 허기 초과량(20 초과)을 즉시 <strong>체력</strong>으로 전환합니다.</p>
                    </div>
                  </div>
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact25.png" alt="잿빛 용의 인장" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">잿빛 용의 인장</span><span class="artifact-badge is-transcendent">초월</span></div>
                      <p class="artifact-desc">공격 피해의 <strong>20%</strong>를 주위 3칸 내 모든 엔티티에게 전파하고 <strong>&lt;열화&gt;</strong> 스택을 부여합니다. 3스택 후 공격 시 <strong>5×5 범위 150% 광역 공격</strong> 발동.</p>
                    </div>
                  </div>
                </div>
              </div>
            `
          }
        ]
      }
    ]
  }
];
