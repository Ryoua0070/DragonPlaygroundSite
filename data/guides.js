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
            <button type="button" class="home-cat-card" data-jump-category="rules">
              <div class="home-cat-icon"><i data-lucide="scroll-text" class="icon-md"></i></div>
              <div class="home-cat-body">
                <div class="home-cat-top">
                  <span class="home-cat-title">규칙</span>
                  <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
                </div>
                <p class="home-cat-desc">모두가 즐겁게 플레이하기 위한 익놀 서버 필수 이용 규칙 8가지 안내</p>
              </div>
            </button>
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
                  <h4 class="card-title">일일 퀘스트</h4>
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
                  <h4 class="card-title">주간 엔드 레이드</h4>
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
    id: "rules",
    label: "규칙",
    icon: "scroll-text",
    description: "모두가 즐겁고 쾌적하게 플레이할 수 있도록 아래 규칙을 반드시 숙지하고 지켜주세요.",
    subsections: [
      {
        title: "서버 규칙",
        icon: "shield-alert",
        cards: [
          {
            id: "rules-basic",
            title: "기본 이용 규칙",
            excerpt: "계정, 외부 프로그램, 테러, 공장 제작, 야생 건축, 버그 악용 등 서버 기본 이용 규칙입니다.",
            essential: true,
            readTime: "3분",
            keywords: ["규칙", "부계정", "핵", "매크로", "엑스레이", "테러", "피해", "공장", "야생", "초기화", "투기", "버그", "악용", "제재"],
            content: `
              <div class="quote-box">
                <strong>모두가 즐겁고 쾌적하게 플레이할 수 있도록 아래 규칙을 반드시 숙지하고 지켜주세요.</strong><br />
                규칙을 읽지 않아 발생하는 불이익에 대해서는 책임지지 않습니다.
              </div>
              <div>
                <h3>🚫 1. 부계정 사용 금지</h3>
                <ul>
                  <li><strong>1인 1계정</strong>이 원칙입니다.</li>
                  <li>보상 중복 수령, 제재 회피 등을 목적으로 부계정을 생성하거나 접속하는 행위를 금지합니다.</li>
                  <li>적발 시 초회 한에 부계정 제재, 이후 같은 문제가 반복될 시 모든 계정에 제재가 가해질 수 있습니다.</li>
                </ul>
              </div>
              <div>
                <h3>💻 2. 외부 프로그램 사용 금지</h3>
                <ul>
                  <li>엑스레이(X-ray), 각종 핵 클라이언트, 오토 클릭, 매크로 등 <strong>공정한 플레이를 해치는 모든 비인가 프로그램</strong> 사용을 엄격히 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>💣 3. 서버 테러 금지</h3>
                <ul>
                  <li>서버에 의도적으로 과부하(렉)를 유발하거나, 공용 구역 및 서버 시스템을 파괴·훼손하는 모든 테러 행위를 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>🗣️ 4. 타 유저 피해 행위 금지</h3>
                <ul>
                  <li>욕설, 비방, 도배, 사기, 스토킹, 의도적인 플레이 방해(킬, 스틸 등) 등 다른 유저에게 불쾌감이나 피해를 주는 모든 행동을 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>⚙️ 5. 공장(자동화 시설) 제작 금지</h3>
                <ul>
                  <li>서버 렉을 유발하거나 경제 밸런스를 해치는 대규모 레드스톤 회로, 몹 타워, 자동 수확기 등 <strong>모든 형태의 공장 제작</strong>을 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>🏡 6. 야생 내 건축 주의</h3>
                <ul>
                  <li>야생 월드에 집이나 건축물을 짓는 것 자체는 가능하지만, <strong>야생은 주기적으로 초기화</strong>됩니다.</li>
                  <li>초기화로 인해 발생하는 건축물 소실 및 아이템 분실 등 <strong>모든 피해는 복구 및 보상해 드리지 않으니</strong>, 안전한 건축은 지정된 구역(마을)을 이용해 주세요.</li>
                  <li>초기화된 건축물과 아이템은 <strong>복구 불가</strong> 합니다.</li>
                </ul>
              </div>
              <div>
                <h3>🗑️ 7. 맵에 아이템 무단 투기 금지</h3>
                <ul>
                  <li>불필요한 아이템을 바닥에 대량으로 버려 서버 렉을 유발하거나 맵을 어지럽히는 행위를 금지합니다.</li>
                  <li>필요 없는 아이템은 서버에 구비된 쓰레기통(또는 용암, 선인장 등)으로 처리해 주세요.</li>
                </ul>
              </div>
              <div>
                <h3>🐛 8. 서버 버그 악용 금지</h3>
                <ul>
                  <li>아이템 복사, 시스템 허점 등 버그를 발견했을 때 악용하거나 타인에게 유포하는 행위를 금지합니다.</li>
                  <li>버그 발견 시 즉시 <strong>관리자(서포트 채널 문의 또는 DM)</strong>에게 제보해 주세요.</li>
                </ul>
              </div>
              <div class="tip-box">
                ⚠️ <strong>위 규칙을 위반할 경우 사안에 따라 경고, 기간 정지 또는 영구 정지 처리될 수 있습니다.</strong>
              </div>
            `
          },
          {
            id: "rules-chat",
            title: "채팅 규칙",
            excerpt: "공개 채팅, 분쟁 해결, 운영진 사칭, 광고 등 서버 내 채팅 에티켓 및 금지 사항입니다.",
            essential: true,
            readTime: "2분",
            keywords: ["규칙", "채팅", "비속어", "욕설", "비하", "모욕", "조롱", "폭력", "선정", "정치", "분쟁", "귓속말", "사칭", "광고", "허위", "과장"],
            content: `
              <div class="quote-box">
                <strong>서로를 배려하는 건강한 채팅 문화를 위해 아래 채팅 규칙을 반드시 지켜주세요.</strong>
              </div>
              <div>
                <h3>🚫 1. 비속어 및 모욕 표현 금지</h3>
                <ul>
                  <li>비속어를 사용하거나 타인을 비하·모욕·조롱하는 표현을 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>⛔ 2. 부적절한 표현 및 대화 금지</h3>
                <ul>
                  <li>폭력적·선정적·정치적 의미가 담긴 표현 사용을 금지합니다.</li>
                  <li>제3자가 볼 수 있는 공개적인 장소에서 부적절한 이야기를 하는 행위를 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>🤫 3. 분쟁 시 공개 채팅 자제</h3>
                <ul>
                  <li>유저 간 분쟁이 발생할 경우 반드시 공개 채팅이 아닌 <strong>당사자들 간의 귓속말</strong>로 해결해 주세요.</li>
                  <li>분쟁 당사자가 아닌 <strong>제3자의 개입</strong>은 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>🎭 4. 운영진 사칭 금지</h3>
                <ul>
                  <li>운영진을 사칭하거나 오해를 유발하는 언행을 엄격히 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>📢 5. 허위 · 과장 광고 금지</h3>
                <ul>
                  <li>사실과 다른 내용의 허위 광고 또는 과장 광고 행위를 금지합니다.</li>
                </ul>
              </div>
              <div class="tip-box">
                ⚠️ <strong>위 규칙을 위반할 경우 사안에 따라 경고, 기간 정지 또는 영구 정지 처리될 수 있습니다.</strong>
              </div>
            `
          },
          {
            id: "rules-nickname",
            title: "닉네임 규칙",
            excerpt: "혼동 유발, 사칭·유사 닉네임, 부적절하거나 불쾌감을 주는 닉네임 설정 금지 안내입니다.",
            essential: true,
            readTime: "1분",
            keywords: ["규칙", "닉네임", "사칭", "유사 닉네임", "혼동", "선정", "정치", "사회", "비속어", "불쾌감"],
            content: `
              <div class="quote-box">
                <strong>원활한 소통과 공정한 서버 이용을 위해 아래 닉네임 규칙을 반드시 지켜주세요.</strong>
              </div>
              <div>
                <h3>🚫 1. 혼동을 줄 수 있는 닉네임 금지</h3>
                <ul>
                  <li>운영진이나 다른 유저에게 혼동을 줄 수 있는 닉네임 사용을 금지합니다.</li>
                  <li>타인을 사칭하거나, 이미 선점된 닉네임을 일부 변형해 유사하게 설정하는 행위를 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>⛔ 2. 부적절한 닉네임 금지</h3>
                <ul>
                  <li>선정적이거나 정치적·사회적 이슈가 있는 주제, 비속어가 포함된 닉네임 사용을 금지합니다.</li>
                  <li>타인에게 불쾌감을 줄 수 있는 모든 닉네임 설정을 금지합니다.</li>
                </ul>
              </div>
              <div class="tip-box">
                ⚠️ <strong>위 규칙을 위반할 경우 사안에 따라 경고, 닉네임 강제 변경, 기간 정지 또는 영구 정지 처리될 수 있습니다.</strong>
              </div>
            `
          },
          {
            id: "rules-gameplay",
            title: "게임 플레이 규칙",
            excerpt: "플레이 방해, 시야 가림, 스틸, 허위 신고, 버그·취약점 악용 금지 및 제보 안내입니다.",
            essential: true,
            readTime: "2분",
            keywords: ["규칙", "게임 플레이", "플레이 방해", "시야", "스틸", "사냥", "가로채기", "허위 신고", "민원", "신고", "버그", "취약점", "제보"],
            content: `
              <div class="quote-box">
                <strong>모든 유저가 공정하고 쾌적하게 게임을 즐길 수 있도록 아래 플레이 규칙을 반드시 지켜주세요.</strong>
              </div>
              <div>
                <h3>🚫 1. 타 유저 플레이 방해 금지</h3>
                <ul>
                  <li>다른 유저의 플레이를 방해해 민원 및 신고가 접수되는 행위를 금지합니다.</li>
                  <li>의도적으로 다른 유저의 시야를 가리는 행위를 금지합니다.</li>
                  <li>타인이 사냥 중인 동물이나 몬스터를 가로채 처치하는 행위(스틸)를 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>🚨 2. 허위 신고 금지</h3>
                <ul>
                  <li>허위로 본인 또는 다른 유저를 신고해 타인에게 혼란이나 피해를 주는 행위를 금지합니다.</li>
                </ul>
              </div>
              <div>
                <h3>🐛 3. 버그 및 취약점 악용 금지</h3>
                <ul>
                  <li>게임 내 버그 및 취약점을 이용해 플레이하는 행위를 엄격히 금지합니다.</li>
                  <li>취약점을 발견한 경우 반드시 <strong>문의(서포트 채널 또는 DM)</strong>를 통해 제보해 주세요.</li>
                </ul>
              </div>
              <div>
                <h3>⚖️ 4. 기타 피해 행위</h3>
                <ul>
                  <li>위 항목 외에도 서버와 유저에게 피해를 줄 수 있다고 판단되는 행위는 제재 대상이 될 수 있습니다.</li>
                </ul>
              </div>
              <div class="tip-box">
                ⚠️ <strong>위 규칙을 위반할 경우 사안에 따라 경고, 기간 정지 또는 영구 정지 처리될 수 있습니다.</strong>
              </div>
            `
          },
          {
            id: "rules-trade",
            title: "거래 규칙",
            excerpt: "거래소 부적절 매물, 시세 조작·사재기, 현금 거래 금지 및 자진 신고·포상 기준 안내입니다.",
            essential: true,
            readTime: "4분",
            keywords: ["규칙", "거래", "거래소", "사기", "이름 변경", "위장", "사재기", "시세 조작", "현금 거래", "현거래", "자진 신고", "포상", "위장 거래"],
            content: `
              <div class="quote-box">
                <strong>건전하고 공정한 서버 경제와 거래 환경을 위해 아래 거래 규칙을 반드시 지켜주세요.</strong>
              </div>
              <div>
                <h3>🚫 1. 거래소 부적절 매물 · 가격 판매 금지</h3>
                <ul>
                  <li>거래소에 혼란을 줄 수 있는 가격이나 아이템을 판매하는 행위를 금지합니다.</li>
                  <li>업데이트로 변경되었거나 기간이 만료된 아이템 판매를 금지합니다.</li>
                  <li>아이템 이름을 바꿔 다른 아이템인 것처럼 위장하거나, 타인이 사용할 수 없는 아이템을 판매하는 등 혼란 유발 행위를 금지합니다.</li>
                  <li>그 외 운영진 검열 기준상 부적절하다고 판단되는 매물은 제재 및 삭제 대상이 될 수 있습니다.</li>
                </ul>
              </div>
              <div>
                <h3>📉 2. 시세 조작 · 사재기 금지</h3>
                <ul>
                  <li>특정 아이템의 매물을 반복적 또는 대량으로 매입해 유통량을 줄인 뒤 높은 가격으로 재판매하는 등 <strong>시세 형성을 방해하는 사재기 행위</strong>를 금지합니다.</li>
                  <li>단순히 물품을 낮은 가격에 구매한 뒤 높은 가격에 재판매하는 행위만으로는 사재기로 판단하지 않습니다.</li>
                  <li>거래 화폐가 다른 경우, 해당 화폐의 평균 거래가를 대입해 판단합니다.</li>
                </ul>
              </div>
              <div>
                <h3>💸 3. 현금 거래(현거래) 엄격 금지</h3>
                <ul>
                  <li>인게임 내 재화·아이템을 실제 현금으로 사고팔거나 이를 유도하는 모든 현금 거래 행위를 금지합니다.
                    <br /><span style="color:#a3a3a3;font-size:0.86rem;">• <strong>유도자</strong>: 현금 거래를 제안하거나 이를 위해 방을 개설·운영하는 자<br />• <strong>참여자</strong>: 현금 거래 제안에 응하거나 거래를 시도하는 자</span>
                  </li>
                  <li>현금 거래를 유도하기 위해 유도자 신분으로 위장해 거래를 시도하는 행위도 금지합니다. (위장 여부를 구분하기 어렵고 현금 거래 환경을 조성하기 때문입니다.)</li>
                </ul>
              </div>
              <div>
                <h3>🚨 4. 현금 거래 신고 · 자진 신고 · 보상</h3>
                <ul>
                  <li>현금 거래 정황을 발견한 경우 반드시 신고해 주세요. 이를 방관하거나 묵인하는 행위는 금지합니다.</li>
                  <li>현금 거래 참여자가 거래 사실을 먼저 <strong>자진 신고</strong>해 상대방 신원이 확인되고 제재가 이루어진 경우, 자진 신고자는 제재에서 면제될 수 있습니다.</li>
                  <li>현금 거래 신고자에게는 유도자 재산의 일정 부분을 보상으로 지급합니다. (단, 이미 정지 처리된 플레이어의 재산 등 상황에 따라 달라질 수 있습니다.)</li>
                </ul>
              </div>
              <div class="tip-box">
                ⚠️ <strong>위 규칙을 위반할 경우 사안에 따라 경고, 아이템·재화 회수, 기간 정지 또는 영구 정지 처리될 수 있습니다.</strong>
              </div>
            `
          }
        ]
      }
    ]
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
            keywords: ["네잎클로버", "메인 메뉴", "프로필", "티어", "아티팩트", "보너스 스탯", "퀘스트북"],
            content: `
              <img src="assets/clover-menu.jpg" alt="네잎클로버 메인 메뉴 UI" style="width:100%;max-width:720px;display:block;margin:0 auto 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
              <div>
                <h3>기본 조작 방법</h3>
                <ul>
                  <li><strong>우클릭</strong>: 네잎클로버 메인 메뉴 열기</li>
                  <li><strong>쉬프트 + 우클릭</strong>: <strong>개인 가방</strong> 바로 열기</li>
                  <li><strong>왼손 장착 + 웅크리기</strong>: <strong>줌(확대)</strong> 기능 사용 (마우스 휠로 배율 조절)</li>
                  <li><strong>다른 플레이어 우클릭</strong>: 상대방 프로필 확인, 송금하기, 거래하기</li>
                </ul>
              </div>
              <div>
                <h3>메인 메뉴</h3>
                <ul>
                  <li><strong>내 정보</strong>: 내 프로필, 티어, 아티팩트, 직업 현황을 확인합니다.</li>
                  <li><strong>기타 · 퀘스트 · 텔레포트 · 마을</strong>: 서버의 주요 편의 메뉴로 바로 이동할 수 있습니다.</li>
                  <li><strong>우측 상단 아이콘</strong>: 우편함과 개인 설정을 열 수 있습니다.</li>
                </ul>
              </div>
              <div>
                <h3>프로필 화면 구성</h3>
                <img src="assets/clover-profile.jpg" alt="네잎클로버 프로필 UI" style="width:100%;max-width:720px;display:block;margin:0.6rem auto 0.9rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
                <ul>
                  <li><strong>왼쪽 직업 탭</strong>: 농사 · 채광 · 요리 · 연금술 등 각 직업의 현황을 바로 확인합니다.</li>
                  <li><strong>플레이 타임 &amp; 캐릭터</strong>: 좌측 카드 상단에서 누적 플레이 타임을 확인할 수 있습니다.</li>
                  <li><strong>닉네임 변경</strong>: 우측 상단 닉네임 옆 연필 아이콘을 눌러 닉네임을 변경할 수 있습니다. (비용 <strong>100 젬</strong> · <strong>2~6글자</strong> 한글/영문/숫자)</li>
                  <li><strong>모험가 티어 &amp; EXP</strong>: 현재 티어 아이콘과 다음 티어 승급까지 필요한 경험치 진행도를 표시합니다.</li>
                  <li><strong>아티팩트 슬롯 (최대 3개)</strong>: 장착 중인 아티팩트와 각인 단계(★)를 확인하고, 슬롯을 눌러 장착·각인하거나 <strong>전체 해제</strong>할 수 있습니다.</li>
                  <li><strong>추가 옵션</strong>: 현재 적용 중인 <strong>최대 체력 · 치명타 확률 · 치명타 피해</strong> 보너스 스탯과 보유 중인 <strong>직업 확장 티켓 · 레벨업 티켓</strong> 수량을 한눈에 확인합니다.</li>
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
            keywords: ["가방", "개인 가방", "창고", "인벤토리", "업그레이드", "슬롯 확장", "가방 확장권", "도감", "165칸", "철", "금", "다이아", "에메랄드", "네더라이트", "사파이어", "루비", "오팔", "쉬프트 우클릭"],
            content: `
              <img src="assets/personal-bag.png" alt="개인 가방 UI" style="width:100%;max-width:520px;display:block;margin:0 auto 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
              <div>
                <h3>개인 가방 이용 방법</h3>
                <ul>
                  <li><strong>빠른 열기</strong>: 네잎클로버를 들고 <strong>쉬프트 + 우클릭</strong>하면 즉시 열립니다.</li>
                  <li><strong>메뉴에서 열기</strong>: 네잎클로버 메인 메뉴의 가방 아이콘 또는 <code>/가방</code> 명령어로 이용할 수 있습니다.</li>
                  <li><strong>보관 용량</strong>: 가방 슬롯 최대 <strong>3개</strong> × 최대 <strong>165칸</strong>까지 확장할 수 있습니다.</li>
                  <li><strong>가방 색상 변경</strong>: 제작한 각 가방은 <code>/가방</code> 메뉴에서 <strong>11가지 색상</strong>(기본 올리브 · 빨강 · 연보라 · 보라 · 파랑 · 초록 · 노랑 · 핑크 · 흰색 · 검정 · 회색)으로 자유롭게 꾸밀 수 있습니다.</li>
                </ul>
              </div>
              <div>
                <h3>가방 슬롯 확장 (최대 3개)</h3>
                <img src="assets/bag-select.png" alt="가방 선택 및 슬롯 확장 UI" style="width:100%;max-width:720px;display:block;margin:0.6rem auto 0.9rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
                <p>기본적으로 1번 가방 슬롯이 해금되어 있으며, <strong>가방 확장권</strong>을 사용해 2번·3번 가방 슬롯을 추가로 확장할 수 있습니다.</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>슬롯</th><th>해금 조건 / 획득처</th></tr></thead>
                    <tbody>
                      <tr><td><strong>1번 가방</strong></td><td>기본 해금</td></tr>
                      <tr><td><strong>2번 가방</strong></td><td><strong>가방 확장권 1개</strong> (도감 네더·요리 테마 완성 보상)</td></tr>
                      <tr><td><strong>3번 가방</strong></td><td><strong>가방 확장권 1개</strong> (도감 네더·요리 테마 완성 보상)</td></tr>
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
            excerpt: "야생 랜덤 TP, 홈 1~3 지정 이동, 마을·광장 TP와 플레이어 간 TPA 기능을 안내합니다.",
            essential: true,
            readTime: "2분",
            keywords: ["텔레포트", "이동", "홈", "홈 지정", "Home 1", "Home 2", "Home 3", "야생 랜덤 TP", "마을 TP", "광장 TP", "TPA", "워프", "마르코"],
            content: `
              <img src="assets/tp-menu.png" alt="텔레포트 UI" style="width:100%;max-width:720px;display:block;margin:0 auto 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
              <div>
                <h3>지원 이동 기능</h3>
                <ul>
                  <li><strong>야생 랜덤 TP / 복귀 TP</strong>: 광장·마을 등 야생 밖에서 누르면 <strong>마지막으로 머물렀던 안전한 야생 위치</strong>로 복귀하며, 야생(오버월드 <code>±10,000</code>)에서는 무작위 좌표로 이동합니다.</li>
                  <li><strong>지옥 랜덤 TP</strong>: 네더 내부에서 야생 TP를 사용하면 지옥 내 안전 좌표(<code>±2,500</code>)로 무작위 이동합니다.</li>
                  <li><strong>쿨타임 &amp; 보호</strong>: 야생·지옥 랜덤 TP는 <strong>4분 쿨타임</strong>이 적용되며(카운트다운 중 이동 시 취소), 야생 TP·복귀 TP·야생/네더 홈 이동 직후 <strong>10초간 무적</strong>이 부여됩니다.</li>
                  <li><strong>홈 지정 (Home 1 ~ 3)</strong>: 지정해 둔 포인트로 빠르게 이동할 수 있습니다. (Home 2: 브론즈 승급 해금 · Home 3: 골드 승급 해금)</li>
                  <li><strong>마을 TP / 광장 TP</strong>: 소속 마을이나 광장으로 즉시 이동합니다.</li>
                  <li><strong>TPA</strong>: 다른 플레이어에게 텔레포트를 요청하거나 요청을 수락해 합류할 수 있습니다.</li>
                </ul>
              </div>
              <div class="tip-box">
                <strong>팁:</strong> 네잎클로버 메뉴뿐 아니라 <strong>마르코 NPC</strong>를 통해서도 텔레포트 메뉴를 열 수 있습니다.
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
                <img src="assets/village-join.png" alt="마을 생성 및 가입 UI" style="width:100%;max-width:720px;display:block;margin:0.6rem auto 0.9rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
                <ul>
                  <li><strong>마을 생성</strong>: 네잎클로버 메뉴에서 <strong>10,000 골드</strong>로 나만의 마을을 생성할 수 있습니다.</li>
                  <li><strong>안전한 전용 차원</strong>: 마을 전용 차원에서 운영되며, 야생의 위험으로부터 안전하게 건축과 농사를 즐길 수 있습니다.</li>
                  <li><strong>가입 · 방문 · 관리</strong>: 다른 마을에 가입 신청하거나 방문할 수 있으며, 마을장은 가입 승인·거절 및 마을 관리를 할 수 있습니다.</li>
                </ul>
              </div>
              <div>
                <h3>마을 레벨 &amp; 누적 기부금</h3>
                <img src="assets/village-main.png" alt="마을 정보 및 기부 UI" style="width:100%;max-width:720px;display:block;margin:0.6rem auto 0.9rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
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
                  <h3>마을 상점 — 플라이 티켓 (마을 Lv.2 이상)</h3>
                  <p>소속된 마을 내에서 자유롭게 비행할 수 있는 시간을 적립합니다. (<strong>마을 Lv.2 이상</strong> 구매 가능 · 최대 <strong>72시간</strong>까지 누적 가능)</p>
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
                <h3>마을 상점 — 자동 심기 티켓 (마을 Lv.2 이상)</h3>
                <p>작물 수확 시 자동으로 다시 심어주는 횟수를 적립합니다. (<strong>마을 Lv.2 이상</strong> 구매 가능 · 최대 <strong>25,000회</strong>까지 누적 가능)</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>상품</th><th>가격</th></tr></thead>
                    <tbody>
                      <tr><td>자심 500회</td><td>10,000 G</td></tr>
                      <tr><td>자심 1,000회</td><td>20,000 G</td></tr>
                      <tr><td>자심 2,000회</td><td>35,000 G</td></tr>
                      <tr><td>자심 10,000회</td><td>110,000 G</td></tr>
                      <tr><td>자심 20,000회</td><td>200,000 G</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>마을 상점 — 마을 워프석 (마을 Lv.1 이상)</h3>
                <p>마을 상점의 <strong>마을 시설</strong> 탭에서 <strong>50,000 G</strong>에 구매할 수 있는 마을 내 순간이동 시설입니다.</p>
                <ul>
                  <li><strong>설치 조건</strong>: 소속 마을 영역 내 블록에 우클릭 설치 (마을당 최대 <strong>12개</strong> · 워프석 간 최소 <strong>5블록</strong> 간격)</li>
                  <li><strong>기능</strong>: 워프석 간 즉시 이동(마을원·방문자 모두 이용 가능), 이름 변경(1~16자), 활성화/비활성화, 회수 지원</li>
                </ul>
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
                  <li><strong>프로필 확인</strong>: 상대방의 닉네임(<code>@XboxID</code>), 모험가 티어, 소속 마을 정보를 확인할 수 있습니다.</li>
                  <li><strong>송금하기</strong>: 상대방에게 보유 중인 골드를 직접 전달할 수 있습니다.</li>
                  <li><strong>거래하기</strong>: 전용 거래 UI를 통해 안전하게 아이템과 재화를 교환할 수 있습니다.</li>
                </ul>
              </div>
            `
          },
          {
            id: "clover-settings",
            title: "개인 설정",
            excerpt: "야간투시, 배경음악(BGM), 갑옷 숨기기, 내구도 HUD, UI 텍스트 보정 등 편의 설정을 관리합니다.",
            essential: false,
            readTime: "2분",
            keywords: ["설정", "옵션", "야간투시", "배경음악", "BGM", "TPA 차단", "송금 차단", "갑옷 숨기기", "투명화", "내구도", "HUD", "UI 텍스트 보정", "리딤코드"],
            content: `
              <img src="assets/settings.png" alt="서버 환경 설정 UI" style="width:100%;max-width:720px;display:block;margin:0 auto 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
              <div>
                <h3>지원 편의 설정</h3>
                <ul>
                  <li><strong>야간투시</strong>: 야간투시 효과를 자유롭게 켜거나 끌 수 있습니다.</li>
                  <li><strong>배경음악 (BGM)</strong>: 광장·야생·마을 등 차원별 전용 배경음악을 켜거나 끌 수 있습니다.</li>
                  <li><strong>TPA 받지않기 / 송금 받지않기</strong>: 다른 플레이어의 TPA 요청이나 송금 수신을 차단할 수 있습니다.</li>
                  <li><strong>갑옷 숨기기</strong>: 착용 중인 갑옷의 방어력과 내구도는 유지하면서 외형만 투명하게 숨깁니다.</li>
                  <li><strong>갑옷 내구도 표시 (HUD)</strong>: 장착 중인 장비와 방어구의 남은 내구도를 화면에서 실시간으로 확인합니다.</li>
                  <li><strong>UI 텍스트 보정</strong>: 화면 환경에 맞게 UI 배율을 <strong>기본 / 크게 / 작게</strong>로 조절할 수 있습니다.</li>
                  <li><strong>리딤코드</strong>: 이벤트·보상 코드를 입력해 아이템을 수령할 수 있습니다.</li>
                </ul>
              </div>
            `
          },
          {
            id: "mail-attendance",
            title: "우편함 & 출석부",
            excerpt: "네잎클로버 우편함 보상 수령 방법과 매일 자정 초기화되는 출석부 안내입니다.",
            essential: false,
            readTime: "2분",
            keywords: ["우편함", "우편", "보상", "출석", "출석부", "일일 출석", "알림"],
            content: `
              <div>
                <h3>우편함</h3>
                <img src="assets/mail.jpg" alt="우편함 UI" style="width:100%;max-width:720px;display:block;margin:0.6rem auto 0.9rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
                <ul>
                  <li>네잎클로버 메뉴에서 우편함을 열어 공지·이벤트·전체 발송 우편과 첨부 보상을 수령할 수 있습니다.</li>
                  <li>최대 <strong>12통</strong>까지 보관되며, 오프라인 중 발송된 우편도 다음 접속 시 자동으로 도착합니다.</li>
                  <li>우편 도착 알림은 튜토리얼 야생 일일 퀘스트 구간부터 활성화됩니다.</li>
                </ul>
              </div>
              <div>
                <h3>출석부</h3>
                <img src="assets/attendance.png" alt="주간 출석 보상 UI" style="width:100%;max-width:720px;display:block;margin:0.6rem auto 0.9rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
                <ul>
                  <li><strong>열기</strong>: <code>/출석</code> 명령어 사용 또는 네잎클로버 메뉴 접속 시 확인</li>
                  <li>매일 자정(KST) 초기화되며, 일차별 출석 보상을 받을 수 있습니다.</li>
                </ul>
              </div>
            `
          },
          {
            id: "currency-exchange",
            title: "재화 종류 & 환전소",
            excerpt: "골드, 젬, 코인, 황금 클로버의 용도와 릴리 NPC 환전 비율을 안내합니다.",
            essential: true,
            readTime: "3분",
            keywords: ["골드", "젬", "코인", "황금 클로버", "클로버 잎사귀", "환전", "릴리"],
            content: `
              <div>
                <h3>서버 재화 종류</h3>
                <ul>
                  <li><strong>골드</strong>: 상점 거래, 티어 승급, 장비 강화·수리, 유저상점 등 기본 화폐</li>
                  <li><strong>젬</strong>: 상위 티어 승급, 닉네임 변경(100 젬), 특수 상점 등에 사용하는 고급 재화</li>
                  <li><strong>코인</strong>: 실물 화폐 아이템. 소원 분수대 투척 및 골드 환전 가능</li>
                  <li><strong>카지노 칩</strong>: 카지노 전용 화폐 (카지노 입장 시 HUD에 표시)</li>
                  <li><strong>황금 클로버</strong>: 마르코의 <strong>일일 무역선</strong> 납품 보상으로 획득. 희귀 물품 상점 전용 재화</li>
                  <li><strong>클로버 잎사귀</strong>: 가챠 교환 상점에서 사용하는 쿠폰 아이템</li>
                </ul>
              </div>
              <div>
                <h3>유저상점 (<code>/유저상점</code>)</h3>
                <ul>
                  <li><strong>수수료 0%</strong>: 골드 전용 거래소로 등록·판매 수수료가 없습니다.</li>
                  <li><strong>등록 제한</strong>: 판매자당 최대 <strong>54개</strong>까지 동시 등록 가능하며, <code>/유저상점 등록 &lt;가격&gt; &lt;수량&gt;</code>으로 간편 등록할 수 있습니다.</li>
                  <li><strong>시세 조회 &amp; 검색</strong>: 최근 5건 거래 단가와 평균 시세를 확인하고 아이템명으로 검색할 수 있습니다.</li>
                </ul>
              </div>
              <div>
                <h3>릴리 NPC 환전 비율</h3>
                <img src="assets/exchange.png" alt="릴리의 환전소 UI" style="width:100%;max-width:720px;display:block;margin:0.6rem auto 0.9rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>구분</th><th>교환 비율</th><th>비고</th></tr></thead>
                    <tbody>
                      <tr><td>코인 ↔ 골드</td><td>코인 1개 ↔ 1,000 골드</td><td>1회 / 10회 / 전부 / 직접 입력</td></tr>
                      <tr><td>젬 → 골드</td><td>젬 10개 → 1,000 골드</td><td>1회 / 10회 / 전부 / 직접 입력</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          },
          {
            id: "commands-guide",
            title: "명령어 모음",
            excerpt: "기본·편의, 이동·소통·거래, 마을 등 서버에서 자주 사용하는 명령어 총정리입니다.",
            essential: true,
            readTime: "2분",
            keywords: ["명령어", "커맨드", "클로버", "가방", "광장", "출석", "휴지통", "유저상점", "tpa", "tpahere", "거래", "마을"],
            content: `
              <div>
                <h3>기본 &amp; 편의 명령어</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>명령어</th><th>기능</th></tr></thead>
                    <tbody>
                      <tr><td><code>/클로버</code></td><td>네잎클로버 지급 (미보유 시)</td></tr>
                      <tr><td><code>/가방</code> / <code>/가방 1~3</code></td><td>개인 가방 선택 창 열기 또는 지정 번호 바로 소환</td></tr>
                      <tr><td><code>/광장</code></td><td>광장으로 이동</td></tr>
                      <tr><td><code>/야생</code></td><td>야생 랜덤 이동 또는 마지막 야생 위치로 복귀</td></tr>
                      <tr><td><code>/퀘스트</code></td><td>클로버 퀘스트 창 열기</td></tr>
                      <tr><td><code>/정보</code></td><td>클로버 내 정보(프로필) 창 열기</td></tr>
                      <tr><td><code>/우편함</code></td><td>클로버 우편함 열기</td></tr>
                      <tr><td><code>/출석</code></td><td>주간 출석부 열기</td></tr>
                      <tr><td><code>/휴지통</code></td><td>아이템을 정리할 수 있는 휴지통 생성</td></tr>
                      <tr><td><code>/유저상점</code></td><td>유저상점 메뉴 열기 (<code>/유저상점 등록 &lt;가격&gt; &lt;수량&gt;</code>)</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>이동 · 채팅 · 거래 명령어</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>명령어</th><th>기능</th></tr></thead>
                    <tbody>
                      <tr><td><code>/tpa &lt;플레이어&gt;</code></td><td>상대방 위치로 순간이동 요청</td></tr>
                      <tr><td><code>/tpahere &lt;플레이어&gt;</code></td><td>상대방을 내 위치로 소환 요청</td></tr>
                      <tr><td><code>/거래 &lt;플레이어&gt;</code></td><td>상대방에게 1대1 거래 요청</td></tr>
                      <tr><td><code>/귓속말 &lt;플레이어&gt; &lt;메시지&gt;</code></td><td>현재 채팅 채널과 무관하게 즉시 귓속말 전송</td></tr>
                      <tr><td><code>/귓 &lt;닉네임&gt; [메시지]</code></td><td>귓속말 채널 전환 또는 바로 전송</td></tr>
                      <tr><td><code>/지역채팅</code></td><td>지역 채팅 채널로 전환</td></tr>
                      <tr><td><code>/마을채팅 [메시지]</code></td><td>마을 채팅 채널 전환 또는 바로 전송</td></tr>
                      <tr><td><code>/확성기 [메시지]</code></td><td>확성기 채팅 전환 또는 전체 방송</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>마을 명령어</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>명령어</th><th>기능</th></tr></thead>
                    <tbody>
                      <tr><td><code>/마을</code> / <code>/마을 이동</code></td><td>소속 마을로 즉시 이동</td></tr>
                      <tr><td><code>/마을 정보</code></td><td>소속 마을 정보 확인</td></tr>
                      <tr><td><code>/마을 방문</code></td><td>다른 마을 방문 목록 열기</td></tr>
                      <tr><td><code>/마을 생성</code></td><td>새 마을 생성</td></tr>
                      <tr><td><code>/마을 가입</code></td><td>마을 가입 신청 목록 열기</td></tr>
                      <tr><td><code>/마을 탈퇴</code></td><td>소속 마을 탈퇴</td></tr>
                      <tr><td><code>/마을 기부</code></td><td>소속 마을에 골드 기부</td></tr>
                      <tr><td><code>/마을 규칙</code></td><td>마을 규칙 확인</td></tr>
                      <tr><td><code>/마을 도움말</code></td><td>마을 명령어 도움말 출력</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>팁:</strong> 대부분의 기본·마을 기능은 <strong>네잎클로버 우클릭 메뉴</strong>에서도 편리하게 이용할 수 있습니다.
              </div>
            `
          }
        ]
      },
      {
        title: "도감 시스템",
        icon: "book-open",
        cards: [
          {
            id: "personal-codex",
            title: "개인 도감",
            excerpt: "오버월드·네더·요리·스페셜 4대 테마 293종을 수집해 전설 겉날개 스킨과 가방 확장권을 획득하세요.",
            essential: true,
            readTime: "3분",
            keywords: ["도감", "개인 도감", "수집", "오버월드", "네더", "요리", "스페셜", "로즈 선셋", "푸른 달빛", "가방 확장권", "보상"],
            content: `
              <img src="assets/codex.jpg" alt="개인 도감 UI" style="width:100%;max-width:720px;display:block;margin:0 auto 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
              <div>
                <h3>도감 이용 방법</h3>
                <ul>
                  <li>도감을 실행하면 앞쪽이 트인 공간에 <strong>3D 도감 책</strong>이 펼쳐집니다. (소유자가 4칸 이상 멀어지면 자동 소멸)</li>
                  <li>4개 테마별 목표 수량의 아이템을 등록해 수집을 진행하며, 테마를 100% 완성하면 전용 보상을 받습니다.</li>
                  <li>각 테마를 100% 완성하고 보상을 수령하려면 인벤토리에 빈 공간을 <strong>1칸 이상</strong> 비워 두어야 합니다.</li>
                </ul>
              </div>
              <div>
                <h3>테마별 구성 &amp; 완성 보상</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>테마</th><th>총 항목 수</th><th>세부 카테고리</th><th>완성 보상</th></tr></thead>
                    <tbody>
                      <tr>
                        <td><strong>오버월드</strong></td>
                        <td><strong>126종</strong></td>
                        <td>나무(10), 광물(30), 흙(5), 일반 작물(18), 몬스터(5), 동물(17), 음식(17), 꽃(24)</td>
                        <td>전설 겉날개 스킨 <strong>[로즈 선셋]</strong></td>
                      </tr>
                      <tr>
                        <td><strong>네더</strong></td>
                        <td><strong>15종</strong></td>
                        <td>광물(2), 식물(10), 몬스터(3)</td>
                        <td><strong>가방 확장권 1개</strong></td>
                      </tr>
                      <tr>
                        <td><strong>요리</strong></td>
                        <td><strong>89종</strong></td>
                        <td>파머스 작물(5), 그릇 요리(29), 고기·생선(14), 파이·잔치(9), 샌드위치·일식(12), 디저트·음료(13), 재료·간편식(7)</td>
                        <td><strong>가방 확장권 1개</strong></td>
                      </tr>
                      <tr>
                        <td><strong>스페셜</strong></td>
                        <td><strong>63종</strong></td>
                        <td>머리(5), 염료(16), 음반(23), 형판(19)</td>
                        <td>전설 겉날개 스킨 <strong>[푸른 달빛]</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          },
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
                <h3>티어 성장 단계</h3>
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0.45rem;margin:0.75rem 0 1.25rem;padding:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:12px;">
                  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;min-width:56px;">
                    <img src="assets/tiers/TierIcon1.png" alt="새싹" style="width:40px;height:40px;image-rendering:pixelated;" />
                    <span style="font-size:0.75rem;color:#d4d4d4;font-weight:600;">새싹</span>
                  </div>
                  <span style="color:#666;font-size:0.85rem;">›</span>
                  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;min-width:56px;">
                    <img src="assets/tiers/TierIcon2.png" alt="나무" style="width:40px;height:40px;image-rendering:pixelated;" />
                    <span style="font-size:0.75rem;color:#d4d4d4;font-weight:600;">나무</span>
                  </div>
                  <span style="color:#666;font-size:0.85rem;">›</span>
                  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;min-width:56px;">
                    <img src="assets/tiers/TierIcon3.png" alt="브론즈" style="width:40px;height:40px;image-rendering:pixelated;" />
                    <span style="font-size:0.75rem;color:#d4d4d4;font-weight:600;">브론즈</span>
                  </div>
                  <span style="color:#666;font-size:0.85rem;">›</span>
                  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;min-width:56px;">
                    <img src="assets/tiers/TierIcon4.png" alt="실버" style="width:40px;height:40px;image-rendering:pixelated;" />
                    <span style="font-size:0.75rem;color:#d4d4d4;font-weight:600;">실버</span>
                  </div>
                  <span style="color:#666;font-size:0.85rem;">›</span>
                  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;min-width:56px;">
                    <img src="assets/tiers/TierIcon5.png" alt="골드" style="width:40px;height:40px;image-rendering:pixelated;" />
                    <span style="font-size:0.75rem;color:#facc15;font-weight:600;">골드</span>
                  </div>
                  <span style="color:#666;font-size:0.85rem;">›</span>
                  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;min-width:56px;">
                    <img src="assets/tiers/TierIcon6.png" alt="다이아" style="width:40px;height:40px;image-rendering:pixelated;" />
                    <span style="font-size:0.75rem;color:#38bdf8;font-weight:600;">다이아</span>
                  </div>
                  <span style="color:#666;font-size:0.85rem;">›</span>
                  <div style="display:flex;flex-direction:column;align-items:center;gap:0.25rem;min-width:56px;">
                    <img src="assets/tiers/TierIcon7.png" alt="마스터" style="width:40px;height:40px;image-rendering:pixelated;" />
                    <span style="font-size:0.75rem;color:#e879f9;font-weight:700;">마스터</span>
                  </div>
                </div>
              </div>
              <div>
                <h3>티어별 승급 조건 및 보상</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead>
                      <tr><th>티어</th><th>요구 EXP</th><th>요구 재화 / 조건</th><th>영구 보너스 & 보상</th></tr>
                    </thead>
                    <tbody>
                      <tr><td style="white-space:nowrap;"><div style="display:inline-flex;align-items:center;gap:0.45rem;"><img src="assets/tiers/TierIcon1.png" alt="새싹" style="width:24px;height:24px;image-rendering:pixelated;" /><strong>1. 새싹</strong></div></td><td>-</td><td>기본 시작</td><td>-</td></tr>
                      <tr><td style="white-space:nowrap;"><div style="display:inline-flex;align-items:center;gap:0.45rem;"><img src="assets/tiers/TierIcon2.png" alt="나무" style="width:24px;height:24px;image-rendering:pixelated;" /><strong>2. 나무</strong></div></td><td>1,000</td><td>5,000 G + 튜토리얼 완료</td><td>치명타 확률 +5%, 직업 해금 티켓 2장</td></tr>
                      <tr><td style="white-space:nowrap;"><div style="display:inline-flex;align-items:center;gap:0.45rem;"><img src="assets/tiers/TierIcon3.png" alt="브론즈" style="width:24px;height:24px;image-rendering:pixelated;" /><strong>3. 브론즈</strong></div></td><td>8,000</td><td>10,000 G + 초급 시험의 인장</td><td>최대 체력 영구 +4, 직업 해금 티켓 1장, <strong>Home 2 해금</strong></td></tr>
                      <tr><td style="white-space:nowrap;"><div style="display:inline-flex;align-items:center;gap:0.45rem;"><img src="assets/tiers/TierIcon4.png" alt="실버" style="width:24px;height:24px;image-rendering:pixelated;" /><strong>4. 실버</strong></div></td><td>11,500</td><td>150,000 G + 10 젬</td><td>치명타 피해 +10%</td></tr>
                      <tr><td style="white-space:nowrap;"><div style="display:inline-flex;align-items:center;gap:0.45rem;"><img src="assets/tiers/TierIcon5.png" alt="골드" style="width:24px;height:24px;image-rendering:pixelated;" /><strong>5. 골드</strong></div></td><td>30,000</td><td>500,000 G + 25 젬 + 중급 시험의 인장</td><td>최대 체력 영구 +4, <strong>Home 3 해금</strong>, <strong>충전형 무제한 폭죽 레시피 해금</strong></td></tr>
                      <tr><td style="white-space:nowrap;"><div style="display:inline-flex;align-items:center;gap:0.45rem;"><img src="assets/tiers/TierIcon6.png" alt="다이아" style="width:24px;height:24px;image-rendering:pixelated;" /><strong>6. 다이아</strong></div></td><td>55,000</td><td>1,000,000 G + 50 젬</td><td>치명타 확률 +5%, 치명타 피해 +10%</td></tr>
                      <tr><td style="white-space:nowrap;"><div style="display:inline-flex;align-items:center;gap:0.45rem;"><img src="assets/tiers/TierIcon7.png" alt="마스터" style="width:24px;height:24px;image-rendering:pixelated;" /><strong>7. 마스터</strong></div></td><td>85,000</td><td>5,000,000 G + 500 젬 + 상급 시험의 인장</td><td>최대 체력 영구 +4</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>최종 누적 보너스:</strong> 치명타 확률 <strong>+10%</strong>, 치명타 피해 <strong>+20%</strong>, 최대 체력 <strong>+12</strong>가 영구 적용됩니다.
              </div>
              <div>
                <h3>시험의 인장 제작법 (작업대)</h3>
                <p style="margin-bottom:0.85rem;color:#a3a3a3;font-size:0.86rem;">브론즈·골드·마스터 승급에 필요한 시험의 인장 3종은 모두 <strong>작업대</strong>에서 아래 조합으로 제작합니다.</p>
                <div style="display:flex;flex-direction:column;gap:0.9rem;">
                  <div style="padding:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
                    <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
                      <img src="assets/seals/pa_trial_seal_beginner.png" alt="초급 시험의 인장" style="width:28px;height:28px;image-rendering:pixelated;" />
                      <strong style="font-size:0.98rem;">초급 시험의 인장</strong>
                      <span style="font-size:0.76rem;color:#a3a3a3;">· 브론즈 티어 승급용</span>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;">
                      <div style="display:grid;grid-template-columns:repeat(3,56px);gap:4px;padding:6px;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.14);border-radius:8px;">
                        <div title="참나무 원목" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/log_oak_3d.png" alt="참나무 원목" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="철 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/iron_block_3d.png" alt="철 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="참나무 원목" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/log_oak_3d.png" alt="참나무 원목" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="철 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/iron_block_3d.png" alt="철 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="블레이즈 막대" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/blaze_rod.png" alt="블레이즈 막대" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="철 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/iron_block_3d.png" alt="철 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="참나무 원목" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/log_oak_3d.png" alt="참나무 원목" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="철 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/iron_block_3d.png" alt="철 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="참나무 원목" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/log_oak_3d.png" alt="참나무 원목" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                      </div>
                      <span style="font-size:1.3rem;color:#a3a3a3;">→</span>
                      <div style="display:flex;flex-direction:column;align-items:center;gap:0.3rem;padding:0.65rem 0.9rem;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.18);border-radius:8px;min-width:96px;">
                        <img src="assets/seals/pa_trial_seal_beginner.png" alt="초급 시험의 인장" style="width:44px;height:44px;image-rendering:pixelated;" />
                        <span style="font-size:0.72rem;color:#f5f5f5;font-weight:600;">초급 인장 ×1</span>
                      </div>
                    </div>
                    <p style="margin:0.65rem 0 0;font-size:0.82rem;color:#c4c4c4;">재료 합계: 참나무 원목 <strong>4개</strong> · 철 블록 <strong>4개</strong> · 블레이즈 막대 <strong>1개</strong></p>
                  </div>

                  <div style="padding:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
                    <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
                      <img src="assets/seals/pa_trial_seal_intermediate.png" alt="중급 시험의 인장" style="width:28px;height:28px;image-rendering:pixelated;" />
                      <strong style="font-size:0.98rem;">중급 시험의 인장</strong>
                      <span style="font-size:0.76rem;color:#a3a3a3;">· 골드 티어 승급용</span>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;">
                      <div style="display:grid;grid-template-columns:repeat(3,56px);gap:4px;padding:6px;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.14);border-radius:8px;">
                        <div title="메아리 조각" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/echo_shard.png" alt="메아리 조각" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="다이아몬드 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/diamond_block_3d.png" alt="다이아몬드 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="메아리 조각" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/echo_shard.png" alt="메아리 조각" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="다이아몬드 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/diamond_block_3d.png" alt="다이아몬드 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="네더의 별" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/nether_star.png" alt="네더의 별" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="다이아몬드 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/diamond_block_3d.png" alt="다이아몬드 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="메아리 조각" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/echo_shard.png" alt="메아리 조각" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="다이아몬드 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/diamond_block_3d.png" alt="다이아몬드 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="메아리 조각" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/echo_shard.png" alt="메아리 조각" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                      </div>
                      <span style="font-size:1.3rem;color:#a3a3a3;">→</span>
                      <div style="display:flex;flex-direction:column;align-items:center;gap:0.3rem;padding:0.65rem 0.9rem;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.18);border-radius:8px;min-width:96px;">
                        <img src="assets/seals/pa_trial_seal_intermediate.png" alt="중급 시험의 인장" style="width:44px;height:44px;image-rendering:pixelated;" />
                        <span style="font-size:0.72rem;color:#f5f5f5;font-weight:600;">중급 인장 ×1</span>
                      </div>
                    </div>
                    <p style="margin:0.65rem 0 0;font-size:0.82rem;color:#c4c4c4;">재료 합계: 메아리 조각 <strong>4개</strong> · 다이아몬드 블록 <strong>4개</strong> · 네더의 별 <strong>1개</strong></p>
                  </div>

                  <div style="padding:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
                    <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
                      <img src="assets/seals/pa_trial_seal_advanced.png" alt="상급 시험의 인장" style="width:28px;height:28px;image-rendering:pixelated;" />
                      <strong style="font-size:0.98rem;">상급 시험의 인장</strong>
                      <span style="font-size:0.76rem;color:#a3a3a3;">· 마스터 티어 승급용</span>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;">
                      <div style="display:grid;grid-template-columns:repeat(3,56px);gap:4px;padding:6px;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.14);border-radius:8px;">
                        <div title="에메랄드" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/emerald.png" alt="에메랄드" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="네더라이트 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/netherite_block_3d.png" alt="네더라이트 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="에메랄드" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/emerald.png" alt="에메랄드" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="네더라이트 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/netherite_block_3d.png" alt="네더라이트 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="드래곤 알" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/dragon_egg_3d.png" alt="드래곤 알" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="네더라이트 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/netherite_block_3d.png" alt="네더라이트 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="에메랄드" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/emerald.png" alt="에메랄드" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="네더라이트 블록" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/netherite_block_3d.png" alt="네더라이트 블록" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="에메랄드" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/emerald.png" alt="에메랄드" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                      </div>
                      <span style="font-size:1.3rem;color:#a3a3a3;">→</span>
                      <div style="display:flex;flex-direction:column;align-items:center;gap:0.3rem;padding:0.65rem 0.9rem;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.18);border-radius:8px;min-width:96px;">
                        <img src="assets/seals/pa_trial_seal_advanced.png" alt="상급 시험의 인장" style="width:44px;height:44px;image-rendering:pixelated;" />
                        <span style="font-size:0.72rem;color:#f5f5f5;font-weight:600;">상급 인장 ×1</span>
                      </div>
                    </div>
                    <p style="margin:0.65rem 0 0;font-size:0.82rem;color:#c4c4c4;">재료 합계: 에메랄드 <strong>4개</strong> · 네더라이트 블록 <strong>4개</strong> · 드래곤 알 <strong>1개</strong></p>
                  </div>
                </div>
              </div>
            `
          },
        ]
      },
      {
        title: "전투 강화 & 특수 아이템",
        icon: "anvil",
        cards: [
          {
            id: "weapon-reforge",
            title: "무기 강화 · 수리 & 커스텀 모루",
            excerpt: "대장장이 브루노의 무기 강화(치명타 부여)와 장비 수리 비용, 경험치 상한 5레벨 커스텀 모루 안내입니다.",
            essential: true,
            readTime: "4분",
            keywords: ["재조정", "강화", "치명타", "치명타 확률", "치명타 피해", "강화 코인", "브루노", "수리", "모루", "커스텀 모루"],
            content: `
              <div>
                <h3>무기 재조정 (치명타 강화)</h3>
                <ul>
                  <li><strong>진행 위치</strong>: 대장간 NPC <strong>브루노</strong></li>
                  <li><strong>비용</strong>: 빛나는 강화 코인 1개 + <strong>5,000 골드</strong></li>
                  <li><strong>대상 무기</strong>: 검, 도끼, 창, 삼지창 (코스메틱 외형 무기 포함)</li>
                  <li><strong>강화 방식</strong>: 최대 10단계까지 누적 부여 (1회 시도 시 10회 굴림을 치명타 확률 <strong>3~7회</strong> + 나머지 치명타 피해로 무작위 분배)</li>
                </ul>
              </div>
              <div>
                <h3>부여 스탯 범위 (1회 굴림 기준)</h3>
                <ul>
                  <li><strong>치명타 확률 (CR)</strong>: 2%(40%) / 4%(28%) / 6%(18%) / 8%(10%) / 10%(4%)</li>
                  <li><strong>치명타 피해 (CDM)</strong>: 3%(45%) / 5%(30%) / 7%(17%) / 10%(8%)</li>
                </ul>
              </div>
              <div>
                <h3>브루노 장비 수리</h3>
                <p>내구도가 소모된 장비를 손에 들고 브루노에게 수리를 맡기면 내구도를 100% 복구할 수 있습니다.</p>
                <ul>
                  <li><strong>기본 수리비</strong>: 소모된 내구도 × <strong>10 G</strong> (최대 <strong>7,000 G</strong> 상한)</li>
                  <li><strong>인챈트 추가금</strong> (레벨당, 저주 제외): 1티어 <strong>+1,500 G</strong> · 2티어 <strong>+1,000 G</strong> · 3티어 <strong>+600 G</strong> · 4티어 <strong>+300 G</strong></li>
                </ul>
              </div>
              <div>
                <h3>커스텀 모루 시스템</h3>
                <ul>
                  <li><strong>경험치 상한 5레벨</strong>: 모든 모루 작업의 최대 경험치 비용이 <strong>5레벨</strong>로 제한되어 바닐라의 "너무 비쌉니다!" 제한 없이 합성·수리할 수 있습니다.</li>
                  <li><strong>외형 보존</strong>: 합성·수리·이름 변경 시 갑옷 트림과 가죽 염색이 그대로 유지됩니다.</li>
                  <li><strong>보호 아이템 제한</strong>: 겉날개 스킨 및 아티팩트는 이름 변경이 제한됩니다.</li>
                </ul>
              </div>
            `
          },
          {
            id: "enchant-gacha",
            title: "인챈트 뽑기",
            excerpt: "마법 부여대에서 골드로 인챈트 북을 뽑고, 마법의 인장으로 원하는 인챈트를 교환할 수 있습니다.",
            essential: true,
            readTime: "3분",
            keywords: ["인챈트", "인첸트", "마법 부여대", "뽑기", "가챠", "천장", "마법의 인장", "수선", "약탈", "행운", "보호", "효율", "섬세한 손길", "날카로움"],
            content: `
              <img src="assets/enchant-gacha.jpg" alt="인챈트 뽑기 UI" style="width:100%;max-width:720px;display:block;margin:0 auto 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
              <div>
                <h3>이용 방법 &amp; 기본 규칙</h3>
                <ul>
                  <li><strong>진행 위치</strong>: <strong>마법 부여대(인챈트 테이블)</strong> 우클릭</li>
                  <li><strong>뽑기 비용</strong>: 1회 <strong>2,000 G</strong> / 10회 <strong>20,000 G</strong></li>
                  <li><strong>마법의 인장 적립</strong>: 1회 뽑기마다 <strong>마법의 인장 2개</strong>를 획득해 교환 상점에서 원하는 인챈트 북으로 바꿀 수 있습니다.</li>
                  <li><strong>획득 레벨</strong>: 뽑기·교환으로 얻는 모든 인챈트 북은 <strong>레벨 1</strong> 기준으로 지급됩니다.</li>
                </ul>
              </div>
              <div>
                <h3>확정(천장) 시스템</h3>
                <ul>
                  <li><strong>2티어 이상 확정</strong>: <strong>10회</strong>마다 2티어 이상 인챈트 1권 확정</li>
                  <li><strong>1티어 확정</strong>: <strong>100회</strong>마다 1티어 인챈트 1권 확정</li>
                </ul>
              </div>
              <div>
                <h3>티어별 확률 · 교환 가격 · 목록</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>티어</th><th>확률</th><th>인장 교환가</th><th>등장 인챈트</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;"><strong>1티어</strong></td>
                        <td><strong>2%</strong></td>
                        <td>300개</td>
                        <td style="text-align:left;">수선, 약탈, 행운, 보호</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>2티어</strong></td>
                        <td><strong>8%</strong></td>
                        <td>200개</td>
                        <td style="text-align:left;">효율, 섬세한 손길, 날카로움, 가벼운 착지, 집전, 무한</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>3티어</strong></td>
                        <td><strong>30%</strong></td>
                        <td>120개</td>
                        <td style="text-align:left;">내구성, 신속한 잠행, 힘, 화염, 발화, 돌진, 영혼 가속, 화염으로부터 보호, 폭발로부터 보호, 발사체로부터 보호, 물갈퀴, 돌풍, 육중</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>4티어</strong></td>
                        <td><strong>60%</strong></td>
                        <td>50개</td>
                        <td style="text-align:left;">바다의 행운, 미끼, 밀치기, 밀어내기, 가시, 강타, 살충, 차가운 걸음, 격파, 관통, 빠른 장전, 다중 발사, 급류, 충성, 찌르기</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          },
          {
            id: "special-items",
            title: "특수 기능 아이템 & 재료",
            excerpt: "충전형 무제한 폭죽, 겉날개, 비행석, 오색빛 결정, 용의 심장 등 특수 아이템의 제작법과 획득처입니다.",
            essential: false,
            readTime: "4분",
            keywords: ["무제한 폭죽", "겉날개", "플라이 티켓", "플라이", "자동 심기 티켓", "자심", "비행석", "부유석", "비행석 파편", "오색빛 결정", "프리즘 수정", "바람의 크리스탈", "응축된 메아리 핵", "엔드 깃털", "엔드 깃털 묶음", "엔드 캡슐", "용의 심장", "드래곤 알", "강화 코인"],
            content: `
              <div>
                <h3>제작 가능한 특수 아이템 (작업대)</h3>
                <div style="display:flex;flex-direction:column;gap:0.9rem;">
                  <div style="padding:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
                    <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.45rem;">
                      <img src="assets/materials/pa_u_firework.png" alt="충전형 무제한 폭죽" style="width:28px;height:28px;image-rendering:pixelated;" />
                      <strong style="font-size:0.98rem;">충전형 무제한 폭죽</strong>
                      <span style="font-size:0.76rem;color:#a3a3a3;">· 골드 티어 해금 (무형 조합)</span>
                    </div>
                    <p style="margin:0 0 0.75rem;font-size:0.84rem;color:#c4c4c4;">사용 시 에너지 <strong>5%</strong> 소모, 초당 <strong>1%</strong> 자동 충전 (최대 100%). 배치 위치에 관계없이 4개 재료를 넣으면 제작됩니다.</p>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;">
                      <div style="display:grid;grid-template-columns:repeat(3,56px);gap:4px;padding:6px;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.14);border-radius:8px;">
                        <div title="종이" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/paper.png" alt="종이" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="화약" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/gunpowder.png" alt="화약" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div title="비행석" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_levitaion_stone.png" alt="비행석" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="응축된 메아리 핵" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_condensed_echo_core.png" alt="응축된 메아리 핵" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                      </div>
                      <span style="font-size:1.3rem;color:#a3a3a3;">→</span>
                      <div style="display:flex;flex-direction:column;align-items:center;gap:0.3rem;padding:0.65rem 0.9rem;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.18);border-radius:8px;min-width:104px;">
                        <img src="assets/materials/pa_u_firework.png" alt="충전형 무제한 폭죽" style="width:44px;height:44px;image-rendering:pixelated;" />
                        <span style="font-size:0.72rem;color:#f5f5f5;font-weight:600;">무제한 폭죽 ×1</span>
                      </div>
                    </div>
                    <p style="margin:0.65rem 0 0;font-size:0.82rem;color:#c4c4c4;">재료 합계: 종이 <strong>1개</strong> · 화약 <strong>1개</strong> · 비행석 <strong>1개</strong> · 응축된 메아리 핵 <strong>1개</strong></p>
                  </div>

                  <div style="padding:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
                    <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
                      <img src="assets/materials/elytra.png" alt="겉날개" style="width:28px;height:28px;image-rendering:pixelated;" />
                      <strong style="font-size:0.98rem;">겉날개</strong>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;">
                      <div style="display:grid;grid-template-columns:repeat(3,56px);gap:4px;padding:6px;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.14);border-radius:8px;">
                        <div title="브리즈 막대기" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/breeze_rod.png" alt="브리즈 막대기" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div title="브리즈 막대기" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/breeze_rod.png" alt="브리즈 막대기" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="엔드 깃털 묶음" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_end_feathers_bundle.png" alt="엔드 깃털 묶음" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="비행석" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_levitaion_stone.png" alt="비행석" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="엔드 깃털 묶음" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_end_feathers_bundle.png" alt="엔드 깃털 묶음" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="엔드 깃털 묶음" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_end_feathers_bundle.png" alt="엔드 깃털 묶음" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div title="엔드 깃털 묶음" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_end_feathers_bundle.png" alt="엔드 깃털 묶음" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                      </div>
                      <span style="font-size:1.3rem;color:#a3a3a3;">→</span>
                      <div style="display:flex;flex-direction:column;align-items:center;gap:0.3rem;padding:0.65rem 0.9rem;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.18);border-radius:8px;min-width:104px;">
                        <img src="assets/materials/elytra.png" alt="겉날개" style="width:44px;height:44px;image-rendering:pixelated;" />
                        <span style="font-size:0.72rem;color:#f5f5f5;font-weight:600;">겉날개 ×1</span>
                      </div>
                    </div>
                    <p style="margin:0.65rem 0 0;font-size:0.82rem;color:#c4c4c4;">재료 합계: 브리즈 막대기 <strong>2개</strong> · 엔드 깃털 묶음 <strong>4개</strong> · 비행석 <strong>1개</strong></p>
                  </div>

                  <div style="padding:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
                    <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.45rem;">
                      <img src="assets/materials/pa_levitaion_stone.png" alt="비행석" style="width:28px;height:28px;image-rendering:pixelated;" />
                      <strong style="font-size:0.98rem;">비행석</strong>
                      <span style="font-size:0.76rem;color:#a3a3a3;">· 엔드 캡슐 0.5% 드롭</span>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;">
                      <div style="display:grid;grid-template-columns:repeat(3,56px);gap:4px;padding:6px;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.14);border-radius:8px;">
                        <div title="부숴진 비행석 파편" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_sharttered_flightstone_fragment.png" alt="부숴진 비행석 파편" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="부숴진 비행석 파편" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_sharttered_flightstone_fragment.png" alt="부숴진 비행석 파편" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="부숴진 비행석 파편" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_sharttered_flightstone_fragment.png" alt="부숴진 비행석 파편" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="부숴진 비행석 파편" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_sharttered_flightstone_fragment.png" alt="부숴진 비행석 파편" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="바람의 크리스탈" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_wind_crystal.png" alt="바람의 크리스탈" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="부숴진 비행석 파편" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_sharttered_flightstone_fragment.png" alt="부숴진 비행석 파편" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="부숴진 비행석 파편" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_sharttered_flightstone_fragment.png" alt="부숴진 비행석 파편" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="부숴진 비행석 파편" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_sharttered_flightstone_fragment.png" alt="부숴진 비행석 파편" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="부숴진 비행석 파편" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_sharttered_flightstone_fragment.png" alt="부숴진 비행석 파편" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                      </div>
                      <span style="font-size:1.3rem;color:#a3a3a3;">→</span>
                      <div style="display:flex;flex-direction:column;align-items:center;gap:0.3rem;padding:0.65rem 0.9rem;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.18);border-radius:8px;min-width:104px;">
                        <img src="assets/materials/pa_levitaion_stone.png" alt="비행석" style="width:44px;height:44px;image-rendering:pixelated;" />
                        <span style="font-size:0.72rem;color:#f5f5f5;font-weight:600;">비행석 ×1</span>
                      </div>
                    </div>
                    <p style="margin:0.65rem 0 0;font-size:0.82rem;color:#c4c4c4;">재료 합계: 부숴진 비행석 파편 <strong>8개</strong> · 바람의 크리스탈 <strong>1개</strong></p>
                  </div>

                  <div style="padding:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
                    <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
                      <img src="assets/materials/pa_end_feathers_bundle.png" alt="엔드 깃털 묶음" style="width:28px;height:28px;image-rendering:pixelated;" />
                      <strong style="font-size:0.98rem;">엔드 깃털 묶음</strong>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;">
                      <div style="display:grid;grid-template-columns:repeat(3,56px);gap:4px;padding:6px;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.14);border-radius:8px;">
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div title="엔드 깃털" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_end_feather.png" alt="엔드 깃털" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div title="엔드 깃털" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_end_feather.png" alt="엔드 깃털" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="실" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/string.png" alt="실" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="엔드 깃털" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_end_feather.png" alt="엔드 깃털" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div title="엔드 깃털" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_end_feather.png" alt="엔드 깃털" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                      </div>
                      <span style="font-size:1.3rem;color:#a3a3a3;">→</span>
                      <div style="display:flex;flex-direction:column;align-items:center;gap:0.3rem;padding:0.65rem 0.9rem;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.18);border-radius:8px;min-width:104px;">
                        <img src="assets/materials/pa_end_feathers_bundle.png" alt="엔드 깃털 묶음" style="width:44px;height:44px;image-rendering:pixelated;" />
                        <span style="font-size:0.72rem;color:#f5f5f5;font-weight:600;">깃털 묶음 ×1</span>
                      </div>
                    </div>
                    <p style="margin:0.65rem 0 0;font-size:0.82rem;color:#c4c4c4;">재료 합계: 엔드 깃털 <strong>4개</strong> · 실 <strong>1개</strong></p>
                  </div>

                  <div style="padding:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
                    <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.45rem;">
                      <img src="assets/materials/pa_prismatic_crystal.png" alt="오색빛 결정" style="width:28px;height:28px;image-rendering:pixelated;" />
                      <strong style="font-size:0.98rem;">오색빛 결정</strong>
                      <span style="font-size:0.76rem;color:#a3a3a3;">· 무형 조합 · 마르코 상점 · 주간 출석 7일차</span>
                    </div>
                    <p style="margin:0 0 0.75rem;font-size:0.84rem;color:#c4c4c4;">아티팩트 제작 및 각인의 핵심 재료입니다. 배치 위치에 관계없이 3종 보석을 넣으면 제작됩니다.</p>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;">
                      <div style="display:grid;grid-template-columns:repeat(3,56px);gap:4px;padding:6px;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.14);border-radius:8px;">
                        <div title="사파이어" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_sapphire.png" alt="사파이어" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="오팔" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_opal.png" alt="오팔" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="루비" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_ruby.png" alt="루비" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                        <div style="width:56px;height:56px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:5px;"></div>
                      </div>
                      <span style="font-size:1.3rem;color:#a3a3a3;">→</span>
                      <div style="display:flex;flex-direction:column;align-items:center;gap:0.3rem;padding:0.65rem 0.9rem;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.18);border-radius:8px;min-width:104px;">
                        <img src="assets/materials/pa_prismatic_crystal.png" alt="오색빛 결정" style="width:44px;height:44px;image-rendering:pixelated;" />
                        <span style="font-size:0.72rem;color:#f5f5f5;font-weight:600;">오색빛 결정 ×1</span>
                      </div>
                    </div>
                    <p style="margin:0.65rem 0 0;font-size:0.82rem;color:#c4c4c4;">재료 합계: 사파이어 <strong>1개</strong> · 오팔 <strong>1개</strong> · 루비 <strong>1개</strong></p>
                  </div>

                  <div style="padding:1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
                    <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
                      <img src="assets/materials/dragon_egg_3d.png" alt="드래곤 알" style="width:28px;height:28px;image-rendering:pixelated;" />
                      <strong style="font-size:0.98rem;">드래곤 알</strong>
                      <span style="font-size:0.76rem;color:#a3a3a3;">· 상급 시험의 인장 재료</span>
                    </div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;">
                      <div style="display:grid;grid-template-columns:repeat(3,56px);gap:4px;padding:6px;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.14);border-radius:8px;">
                        <div title="응축된 메아리 핵" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_condensed_echo_core.png" alt="응축된 메아리 핵" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="흑요석" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/obsidian_3d.png" alt="흑요석" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="응축된 메아리 핵" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_condensed_echo_core.png" alt="응축된 메아리 핵" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="흑요석" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/obsidian_3d.png" alt="흑요석" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="용의 심장" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_dragon_heart.png" alt="용의 심장" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="흑요석" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/obsidian_3d.png" alt="흑요석" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="응축된 메아리 핵" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_condensed_echo_core.png" alt="응축된 메아리 핵" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="흑요석" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/obsidian_3d.png" alt="흑요석" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                        <div title="응축된 메아리 핵" style="width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:5px;"><img src="assets/materials/pa_condensed_echo_core.png" alt="응축된 메아리 핵" style="width:36px;height:36px;image-rendering:pixelated;" /></div>
                      </div>
                      <span style="font-size:1.3rem;color:#a3a3a3;">→</span>
                      <div style="display:flex;flex-direction:column;align-items:center;gap:0.3rem;padding:0.65rem 0.9rem;background:rgba(0,0,0,0.4);border:1px solid rgba(255,255,255,0.18);border-radius:8px;min-width:104px;">
                        <img src="assets/materials/dragon_egg_3d.png" alt="드래곤 알" style="width:44px;height:44px;image-rendering:pixelated;" />
                        <span style="font-size:0.72rem;color:#f5f5f5;font-weight:600;">드래곤 알 ×1</span>
                      </div>
                    </div>
                    <p style="margin:0.65rem 0 0;font-size:0.82rem;color:#c4c4c4;">재료 합계: 응축된 메아리 핵 <strong>4개</strong> · 흑요석 <strong>4개</strong> · 용의 심장 <strong>1개</strong></p>
                  </div>
                </div>
              </div>
              <div>
                <h3>핵심 재료 &amp; 특수 아이템 획득처</h3>
                <div class="artifact-list">
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_end_capsule.png" alt="엔드 캡슐" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">엔드 캡슐</span><span class="artifact-badge is-combat">엔드 레이드</span></div>
                      <p class="artifact-desc"><strong>획득처</strong>: 주간 엔드 레이드 참여 보상 (피해량 20 초과). 개봉 시 엔드 깃털, 부숴진 비행석 파편, 비행석(0.5%)을 획득합니다.</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_end_feather.png" alt="엔드 깃털" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">엔드 깃털</span><span class="artifact-badge is-exploration">캡슐 · 상점</span></div>
                      <p class="artifact-desc"><strong>획득처</strong>: 엔드 캡슐 개봉(3 / 5 / 11개) · 마르코 주간 상점(황금 클로버 20개).</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_sharttered_flightstone_fragment.png" alt="부숴진 비행석 파편" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">부숴진 비행석 파편</span><span class="artifact-badge is-exploration">캡슐 · 분수대 · 상점</span></div>
                      <p class="artifact-desc"><strong>획득처</strong>: 엔드 캡슐 개봉(1~3개 확정) · 소원 분수대(0.7%) · 클로버 잎사귀 상점(350개) · 마르코 주간 상점(황금 클로버 30개).</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_wind_crystal.png" alt="바람의 크리스탈" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">바람의 크리스탈</span><span class="artifact-badge is-combat">몬스터 드롭</span></div>
                      <p class="artifact-desc"><strong>획득처</strong>: 시련의 회당 <strong>브리즈</strong> 처치 시 <strong>10% 확률</strong>로 드롭 (약탈 인챈트당 +3%). 비행석 및 바람의 펜던트 재료.</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_condensed_echo_core.png" alt="응축된 메아리 핵" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">응축된 메아리 핵</span><span class="artifact-badge is-combat">보스 드롭</span></div>
                      <p class="artifact-desc"><strong>획득처</strong>: 고대 도시 <strong>워든</strong> 처치 시 <strong>100% 확정 드롭</strong> (1개). 강화 포션·무제한 폭죽·드래곤 알·아티팩트 제작 재료.</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_dragon_heart.png" alt="용의 심장" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">용의 심장</span><span class="artifact-badge is-combat">분수대 · 상점</span></div>
                      <p class="artifact-desc"><strong>획득처</strong>: 소원 분수대(<strong>0.1%</strong>) · 클로버 잎사귀 상점 천장 교환(<strong>1,000개</strong>). 드래곤 알 제작의 핵심 재료.</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_reforge_coin.png" alt="빛나는 강화 코인" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">빛나는 강화 코인</span><span class="artifact-badge is-survival">출석 · 상점</span></div>
                      <p class="artifact-desc"><strong>획득처</strong>: 주간 출석 6일차(2개) · 마르코 일일(5개)·주간(10개) 상점. 대장장이 브루노 무기 강화 재료.</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_fly_ticket.png" alt="플라이 티켓" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">플라이 티켓</span><span class="artifact-badge is-survival">마을 상점</span></div>
                      <p class="artifact-desc"><strong>획득처</strong>: 마을 상점에서 골드로 구매. 사용 시 소속 마을 내 비행 가능 시간을 충전합니다. (최대 72시간 누적)</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_auto_plant_ticket.png" alt="자동 심기 티켓" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">자동 심기 티켓</span><span class="artifact-badge is-survival">마을 상점</span></div>
                      <p class="artifact-desc"><strong>획득처</strong>: 마을 상점에서 골드로 구매 (마을 Lv.2+). 사용 시 작물 수확 후 자동으로 다시 심어주는 횟수를 적립합니다. (최대 25,000회 누적)</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_warp_stone.png" alt="마을 워프석" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">마을 워프석</span><span class="artifact-badge is-exploration">마을 상점</span></div>
                      <p class="artifact-desc"><strong>획득처</strong>: 마을 상점(마을 시설)에서 <strong>50,000 G</strong>에 구매 (마을 Lv.1+). 소속 마을에 설치해 워프석 간 즉시 이동할 수 있습니다. (마을당 최대 12개)</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/materials/pa_armor_trim_ticket.png" alt="갑옷 장식 변경권" class="artifact-icon" style="image-rendering:pixelated;" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">갑옷 장식 변경권</span><span class="artifact-badge is-exploration">스킨</span></div>
                      <p class="artifact-desc"><strong>기능</strong>: 사용 시 갑옷 트림 스킨 UI가 열리며, <strong>18종 문양 × 10종 광물 색상(총 180종)</strong>을 부위별 또는 전신에 미리보기 후 적용할 수 있습니다.</p>
                    </div>
                  </div>
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><i data-lucide="crosshair" class="icon-md" style="color:#a3a3a3;"></i></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">전투 훈련용 허수아비</span><span class="artifact-badge is-combat">전투 훈련</span></div>
                      <p class="artifact-desc"><strong>기능</strong>: 타격 시 최근 피해량, 실시간 DPS, 누적 피해량, 타격 횟수를 측정해 보여줍니다. (5초간 타격이 없으면 자동 초기화)</p>
                    </div>
                  </div>
                </div>
              </div>
            `
          },
        ]
      },
      {
        title: "엔드 레이드 & 가챠",
        icon: "trophy",
        cards: [
          {
            id: "end-raid",
            title: "주간 엔드 레이드",
            banner: "assets/end-raid.jpg",
            excerpt: "엔드 포탈 개방 일정, 실드·크리스탈·그로기·전멸기 기믹과 피해량 비례 보상·엔드 캡슐 확률표입니다.",
            essential: true,
            readTime: "5분",
            keywords: ["엔드 레이드", "일요일", "20시", "드래곤", "웨이브", "점프 패드", "실드", "크리스탈", "그로기", "전멸기", "공허 대붕괴", "엔드 캡슐", "엔드 깃털", "비행석", "보상"],
            content: `
              <div>
                <h3>1. 일정 &amp; 입장 방법</h3>
                <ul>
                  <li><strong>오픈 시간</strong>: 매주 <strong>일요일 20:00 (KST)</strong></li>
                  <li><strong>입장 방법</strong>: 광장 분수대에 열리는 <strong>엔드 포탈</strong>로 입장</li>
                  <li><strong>제한 시간</strong>: <strong>1시간</strong> (드래곤 처치 또는 시간 종료 시 잠시 후 광장으로 자동 귀환)</li>
                  <li><strong>안전지대 &amp; 점프 패드</strong>: 시작 지점 주변은 안전한 대기 구역이며, 점프 패드를 밟아 전장으로 바로 진입할 수 있습니다.</li>
                </ul>
              </div>
              <div>
                <h3>2. 전투 특징</h3>
                <ul>
                  <li><strong>협동 공략</strong>: 참여 인원이 많을수록 드래곤의 방어가 단단해져, 다 함께 힘을 합쳐 공략해야 합니다.</li>
                  <li><strong>웨이브 몬스터</strong>: 전투 중 좀비·보그드·파괴수 등의 몬스터가 지속적으로 나타나 플레이어를 방해합니다.</li>
                  <li><strong>바닥 장판 &amp; 브레스</strong>: 바닥에 표시되는 위험 구역은 잠시 후 폭발하며 브레스 장판을 남기므로 빠르게 벗어나세요.</li>
                </ul>
              </div>
              <div>
                <h3>3. 실드 패턴 (체력 30% 이하)</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>단계</th><th>내용</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;"><strong>패턴 발동</strong></td>
                        <td>드래곤이 중앙으로 이동해 보호막을 펼치고 외곽에 <strong>크리스탈 10개</strong>를 소환합니다.<br /><span style="color:#a3a3a3;font-size:0.82rem;">※ 제한 시간 <strong>40초</strong> · 보호막 주변 좀비에게 가까이 가거나 공격받으면 위더와 이동 불가 효과가 걸립니다.</span></td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>저지 성공</strong><br /><span style="color:#4ade80;font-size:0.78rem;">그로기</span></td>
                        <td>제한 시간 안에 크리스탈 10개를 모두 파괴하면 보호막이 깨지며 드래곤이 <strong>15초간 그로기</strong> 상태에 빠져 큰 피해를 입습니다.</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>저지 실패</strong><br /><span style="color:#f87171;font-size:0.78rem;">전멸기</span></td>
                        <td>드래곤이 <strong>전멸기</strong>를 시전해 전장 전체에 치명적인 폭발을 일으키며, 체력을 회복합니다.<br /><span style="color:#a3a3a3;font-size:0.82rem;">※ <strong>불사의 토템</strong> 또는 초월 아티팩트 <strong>&lt;회생&gt;</strong>으로 생존할 수 있습니다.</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>4. 피해 기여 보상</h3>
                <p>엔더 드래곤에게 <strong>일정 피해량(20 초과)</strong> 이상 기여하면 순위 발표와 함께 아래 보상을 받습니다.</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>보상 항목</th><th>지급량</th></tr></thead>
                    <tbody>
                      <tr><td><strong>골드</strong></td><td><strong>피해량 × 1,000 G</strong></td></tr>
                      <tr><td><strong>젬</strong></td><td><strong>피해량 × 10 젬</strong></td></tr>
                      <tr><td><strong>엔드 캡슐</strong></td><td>1개</td></tr>
                      <tr><td><strong>1위 특별 보상</strong></td><td>전설 겉날개 스킨 <strong>[공허의 흑룡]</strong> (우편함 지급)</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>5. 엔드 캡슐 보상 확률표</h3>
                <p style="margin-bottom:0.5rem;color:#a3a3a3;font-size:0.86rem;">※ 개봉 시 인벤토리에 빈 공간을 <strong>5칸 이상</strong> 비워 두세요.</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>보상 아이템</th><th>수량</th><th>확률</th></tr></thead>
                    <tbody>
                      <tr><td rowspan="3"><strong>엔드 깃털</strong></td><td>3개</td><td>55%</td></tr>
                      <tr><td>5개</td><td>35%</td></tr>
                      <tr><td>11개</td><td>10%</td></tr>
                      <tr><td><strong>부숴진 비행석 파편</strong></td><td>1 ~ 3개</td><td><strong>확정</strong></td></tr>
                      <tr><td><strong>비행석</strong></td><td>1개</td><td><strong>0.5%</strong> (추가 행운)</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>팁:</strong> 전멸기는 전장 전체에 피해를 주므로, 실드 패턴이 시작되면 크리스탈 10개 파괴를 최우선으로 집중하세요!
              </div>
            `
          },
          {
            id: "marco-trade-ship",
            title: "마르코 일일 무역선 & 희귀 물품 상점",
            excerpt: "직업 품목 납품으로 황금 클로버를 얻고, 시즌·일일·주간 한정 희귀 물품을 구매하세요.",
            essential: true,
            readTime: "4분",
            keywords: ["마르코", "무역선", "일일 무역선", "황금 클로버", "희귀 물품", "상점", "해파리 우산", "강화 코인", "오색빛 결정", "불사의 토템", "비행석 파편"],
            content: `
              <div>
                <h3>일일 무역선 (납품 보상)</h3>
                <img src="assets/marco-trade-ship.png" alt="일일 무역선 UI" style="width:100%;max-width:720px;display:block;margin:0.6rem auto 0.9rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
                <p><strong>마르코 NPC</strong>에게 광부·농부·요리사·연금술사 판매 품목을 납품해 포인트를 쌓으면, 매일 최대 <strong>황금 클로버 50개</strong>를 획득할 수 있습니다.</p>
                <ul>
                  <li>매일 서로 다른 직업에서 선정된 <strong>오늘의 인기 품목 3종</strong>은 <strong>2배 포인트</strong>가 적용됩니다.</li>
                  <li>초기화: 한국 시간(KST) <strong>매일 00:00</strong></li>
                </ul>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>단계</th><th>필요 누적 포인트</th><th>황금 클로버 보상</th></tr></thead>
                    <tbody>
                      <tr><td><strong>1단계</strong></td><td>3,000 P</td><td>3개</td></tr>
                      <tr><td><strong>2단계</strong></td><td>8,000 P</td><td>5개</td></tr>
                      <tr><td><strong>3단계</strong></td><td>16,000 P</td><td>8개</td></tr>
                      <tr><td><strong>4단계</strong></td><td>30,000 P</td><td>14개</td></tr>
                      <tr><td><strong>5단계</strong></td><td>50,000 P</td><td>20개</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>희귀 물품 상점 (황금 클로버 구매)</h3>
                <img src="assets/marco-rare-shop.jpg" alt="마르코의 희귀 물품 상점 UI" style="width:100%;max-width:720px;display:block;margin:0.6rem auto 0.9rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>구분</th><th>상품</th><th>가격</th><th>구매 한도</th></tr></thead>
                    <tbody>
                      <tr><td><strong>시즌 한정</strong></td><td>전설 겉날개 스킨 : <strong>해파리 우산</strong></td><td>500개</td><td>계정당 1회</td></tr>
                      <tr><td rowspan="4"><strong>일일 리셋</strong><br /><span style="font-size:0.75rem;color:#a3a3a3;">매일 00:00</span></td><td>빛나는 강화 코인 ×1</td><td>5개</td><td>5회</td></tr>
                      <tr><td>오색빛 결정 ×1</td><td>10개</td><td>1회</td></tr>
                      <tr><td>황금 당근 ×32</td><td>10개</td><td>2회</td></tr>
                      <tr><td>불사의 토템 ×1</td><td>25개</td><td>1회</td></tr>
                      <tr><td rowspan="6"><strong>주간 리셋</strong><br /><span style="font-size:0.75rem;color:#a3a3a3;">매주 월 00:00</span></td><td>마법이 부여된 황금 사과 ×1</td><td>20개</td><td>1회</td></tr>
                      <tr><td>일반 겉날개 스킨 소환석 ×1</td><td>50개</td><td>3회</td></tr>
                      <tr><td>엔드 깃털 ×1</td><td>20개</td><td>5회</td></tr>
                      <tr><td>부숴진 비행석 파편 ×1</td><td>30개</td><td>3회</td></tr>
                      <tr><td>오색빛 결정 ×1</td><td>20개</td><td>5회</td></tr>
                      <tr><td>빛나는 강화 코인 ×1</td><td>10개</td><td>20회</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          },
          {
            id: "wish-fountain-gacha",
            title: "소원 분수대 & 클로버 잎사귀 상점",
            excerpt: "코인 투척 확률표와 클로버 잎사귀로 교환 가능한 5종 아이템 목록입니다.",
            essential: false,
            readTime: "3분",
            keywords: ["소원 분수대", "가챠", "가챠 쿠폰", "클로버 잎사귀", "다이아몬드", "네더라이트 형판", "비행석 파편", "겉날개 스킨 소환석", "용의 심장", "드래곤 하트"],
            content: `
              <div>
                <h3>소원 분수대</h3>
                <ul>
                  <li>메인맵 분수대에 <strong>코인</strong>을 던지면 아래 확률로 보상을 획득할 수 있습니다.</li>
                  <li>코인이 아닌 일반 쓰레기 아이템을 투기하면 경고와 함께 피해를 입습니다.</li>
                </ul>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>보상 아이템</th><th>확률</th></tr></thead>
                    <tbody>
                      <tr><td>클로버 잎사귀</td><td>83.4%</td></tr>
                      <tr><td>다이아몬드</td><td>13.0%</td></tr>
                      <tr><td>네더라이트 형판</td><td>2.5%</td></tr>
                      <tr><td>부숴진 비행석 파편</td><td>0.7%</td></tr>
                      <tr><td>일반 겉날개 스킨 소환석</td><td>0.3%</td></tr>
                      <tr><td><strong>용의 심장</strong></td><td><strong>0.1%</strong></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>클로버 잎사귀 상점 교환표</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>교환 아이템</th><th>필요 클로버 잎사귀</th></tr></thead>
                    <tbody>
                      <tr><td>다이아몬드</td><td>20개</td></tr>
                      <tr><td>네더라이트 형판</td><td>100개</td></tr>
                      <tr><td>비행석 파편</td><td>350개</td></tr>
                      <tr><td>일반 겉날개 스킨 소환석</td><td>500개</td></tr>
                      <tr><td><strong>용의 심장</strong></td><td><strong>1,000개</strong></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            `
          },
        ]
      },
      {
        title: "스킨 & 커스터마이징",
        icon: "palette",
        cards: [
          {
            id: "elytra-skins",
            title: "겉날개 스킨 13종 목록",
            excerpt: "가챠 소환석, 도감 보상, 마르코 상점 등에서 획득할 수 있는 13종의 커스텀 겉날개 스킨입니다.",
            essential: false,
            readTime: "3분",
            keywords: ["겉날개", "스킨", "전설 겉날개", "페어리", "프로스트 아쿠아", "템페스트 우드", "천뢰의 빛", "골든 선셋", "순록의 계시", "스텔라", "황금의 시간", "푸른 달빛", "공허의 흑룡", "로즈 선셋", "해파리 우산", "봄날의 클로버", "미리보기"],
            content: `
              <div>
                <h3>일반 겉날개 스킨 (7종)</h3>
                <ul>
                  <li>페어리 · 프로스트 아쿠아 · 템페스트 우드 · 천뢰의 빛</li>
                  <li>골든 선셋 · 순록의 계시 · 스텔라</li>
                </ul>
              </div>
              <div>
                <h3>전설 겉날개 스킨 (6종 · 전용 도구/무기 외형 변경)</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>스킨명</th><th>효과</th><th>주요 획득처</th></tr></thead>
                    <tbody>
                      <tr><td><strong>황금의 시간</strong></td><td>검 외형 변경</td><td>-</td></tr>
                      <tr><td><strong>푸른 달빛</strong></td><td>창 외형 변경</td><td>도감 <strong>스페셜</strong> 테마 완성 보상</td></tr>
                      <tr><td><strong>공허의 흑룡</strong></td><td>도끼 외형 변경</td><td><strong>주간 엔드 레이드 1위 보상</strong> (우편함 지급)</td></tr>
                      <tr><td><strong>로즈 선셋</strong></td><td>창 외형 변경</td><td>도감 <strong>오버월드</strong> 테마 완성 보상</td></tr>
                      <tr><td><strong>해파리 우산</strong></td><td>활 외형 변경</td><td>마르코 희귀 물품 상점 <strong>시즌 한정</strong> (황금 클로버 500개)</td></tr>
                      <tr><td><strong>봄날의 클로버</strong></td><td>괭이 외형 변경</td><td><strong>메인 퀘스트(야생·직업) 전체 완주 보상</strong></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>팁:</strong> 각인서를 사용하면 소모 전 <strong>거치대 미리보기</strong>로 착용 모습을 먼저 확인할 수 있으며, 다른 각인서를 적용하면 기존 각인서는 인벤토리로 반환됩니다.
              </div>
            `
          },
          {
            id: "armor-trim-skins",
            title: "갑옷 트림 스킨 (180종)",
            excerpt: "갑옷 장식 변경권으로 18가지 문양과 10가지 광물 색상을 조합해 갑옷 외형을 자유롭게 꾸며보세요.",
            essential: false,
            readTime: "2분",
            keywords: ["갑옷", "트림", "장식", "갑옷 장식 변경권", "스킨", "커스터마이징", "문양", "미리보기"],
            content: `
              <div>
                <h3>갑옷 트림 스킨 이용 방법</h3>
                <ul>
                  <li><strong>사용 아이템</strong>: <strong>갑옷 장식 변경권</strong>을 사용하면 전용 트림 스킨 UI가 열립니다.</li>
                  <li><strong>조합 종류</strong>: <strong>18종 문양 × 10종 광물 색상 = 총 180종</strong>의 트림 스타일을 지원합니다.</li>
                  <li><strong>적용 범위</strong>: 투구 · 흉갑 · 레깅스 · 부츠 개별 부위 또는 착용 중인 전체 부위에 적용할 수 있습니다.</li>
                  <li><strong>거치대 미리보기</strong>: 적용 전 갑옷 거치대에 미리보기 형태로 착용 모습을 확인한 뒤 확정할 수 있습니다.</li>
                </ul>
              </div>
              <div class="tip-box">
                <strong>팁:</strong> 커스텀 모루에서 갑옷을 수리하거나 인챈트를 합성해도 적용된 갑옷 트림과 가죽 염색은 그대로 유지됩니다.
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
      <p class="level-req-note">※ 직업 해금 티켓은 모험가 협회(티어 승급 등)에서, 직업 레벨업 티켓은 일일 퀘스트 보상(보유량·소모량 합산 최대 <strong>40장</strong>, 초과 시 장당 <strong>1,000 G</strong> 자동 전환)으로 획득할 수 있습니다.<br />※ 모든 직업 상점은 품목별 <strong>일일 판매 제한</strong>이 적용되며 매일 <strong>00:00 (KST)</strong>에 초기화됩니다. (농부·광부 <strong>1,000개/일</strong> · 요리사·연금술사 <strong>500개/일</strong>)</p>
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
                      <tr><td><strong>Lv.1</strong></td><td><strong>직업 배우기</strong> — 농부 전용 상점 이용</td></tr>
                      <tr><td><strong>Lv.2</strong></td><td><strong>초보 숙련가</strong> — 수확물 판매 시 <strong>20% 추가 수익</strong></td></tr>
                      <tr><td><strong>Lv.3</strong></td><td><strong>중급 숙련가</strong> — 수확 시 <strong>30% 확률</strong>로 같은 작물 1개 추가</td></tr>
                      <tr><td><strong>Lv.4</strong></td><td><strong>고급 숙련가</strong> — 괭이 수확 범위 증가 (<strong>5 × 5</strong>)</td></tr>
                      <tr><td><strong>Lv.5</strong></td><td><strong>직업 장인</strong> — 수확 시 낮은 확률로 <strong>특수 작물</strong> 획득 (골드: 50배 / 레인보우: 100배)</td></tr>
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
                <h3>📈 작물별 수확 EXP</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>획득 EXP</th><th>대상 작물</th></tr></thead>
                    <tbody>
                      <tr><td style="white-space:nowrap;"><strong>+5 EXP</strong></td><td>양파, 토마토, 양배추</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+4 EXP</strong></td><td>쌀</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+3 EXP</strong></td><td>비트, 코코아 콩, 네더 사마귀</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+2 EXP</strong></td><td>밀, 당근, 감자, 사탕수수</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>0 EXP</strong></td><td>호박, 수박</td></tr>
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
                <p style="margin-bottom:0.5rem;color:#a3a3a3;font-size:0.84rem;">※ 품목별 일일 판매 한도 <strong>1,000개/일</strong> (매일 00:00 KST 초기화)</p>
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
                            <span class="dish-chip">쌀 포대 <span class="dish-price">108G</span></span>
                            <span class="dish-chip">감자 상자 <span class="dish-price">135G</span></span>
                            <span class="dish-chip">당근 상자 <span class="dish-price">135G</span></span>
                            <span class="dish-chip">비트 상자 <span class="dish-price">153G</span></span>
                            <span class="dish-chip">양배추 상자 <span class="dish-price">180G</span></span>
                            <span class="dish-chip">토마토 상자 <span class="dish-price">180G</span></span>
                            <span class="dish-chip">양파 상자 <span class="dish-price">180G</span></span>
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
                      <tr><td><strong>Lv.1</strong></td><td><strong>직업 배우기</strong> — 광부 전용 상점 오픈</td></tr>
                      <tr><td><strong>Lv.2</strong></td><td><strong>초보 숙련가</strong> — 광물·돌 채굴 시 피버 게이지 충전, 100% 도달 시 <strong>성급함 III (15초)</strong> 발동</td></tr>
                      <tr><td><strong>Lv.3</strong></td><td><strong>중급 숙련가</strong> — 광물 판매 시 <strong>20% 추가 수익</strong></td></tr>
                      <tr><td><strong>Lv.4</strong></td><td><strong>고급 숙련가</strong> — 광산 입장권 구매 및 사용 오픈</td></tr>
                      <tr><td><strong>Lv.5</strong></td><td><strong>직업 장인</strong> — 광물 채굴 시 <strong>2.5% 확률</strong>로 광물 골렘 소환 (플레이어당 최대 2마리 · 30초 유지 · 채굴 광석 블록 또는 보석 1~3개 드롭)</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>※ 섬세한 손길 주의:</strong> <code>섬세한 손길</code> 인챈트 도구로 채굴할 때는 광부 EXP·피버 게이지 충전·광물 골렘 소환이 발동하지 않습니다.
              </div>
              <div>
                <h3>📈 광물별 채굴 EXP</h3>
                <p style="margin-bottom:0.5rem;color:#a3a3a3;font-size:0.84rem;">※ 심층암 광석 및 네더 금 광석도 일반 광석과 동일한 EXP가 지급됩니다.</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>획득 EXP</th><th>광물</th></tr></thead>
                    <tbody>
                      <tr><td style="white-space:nowrap;"><strong>+25 EXP</strong></td><td>오팔 광석</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+20 EXP</strong></td><td>루비 광석</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+15 EXP</strong></td><td>사파이어 광석</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+10 EXP</strong></td><td>에메랄드 광석</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+8 EXP</strong></td><td>다이아몬드 광석</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+7 EXP</strong></td><td>금 광석, 레드스톤 광석, 청금석 광석</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+5 EXP</strong></td><td>철 광석</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+3 EXP</strong></td><td>구리 광석, 네더 석영 광석</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>+2 EXP</strong></td><td>석탄 광석</td></tr>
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
                            <span class="dish-chip">전용 광산 티켓 (Lv.4+ · 1일 2개 제한) <span class="dish-price">10,000G</span></span>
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
                <p style="margin-bottom:0.5rem;color:#a3a3a3;font-size:0.84rem;">※ 품목별 일일 판매 한도 <strong>1,000개/일</strong> (매일 00:00 KST 초기화)</p>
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
                      <tr><td><strong>Lv.1</strong></td><td><strong>직업 배우기</strong> — 요리사 전용 상점 오픈</td></tr>
                      <tr><td><strong>Lv.2</strong></td><td><strong>초보 숙련가</strong> — 레시피 해금 · 판매 수익 <strong>10% 추가</strong></td></tr>
                      <tr><td><strong>Lv.3</strong></td><td><strong>중급 숙련가</strong> — 레시피 해금</td></tr>
                      <tr><td><strong>Lv.4</strong></td><td><strong>고급 숙련가</strong> — 레시피 해금 · 판매 수익 <strong>20% 추가</strong></td></tr>
                      <tr><td><strong>Lv.5</strong></td><td><strong>직업 장인</strong> — 레시피 해금, 요리 완료 시 <strong>10% 확률</strong>로 <strong>미슐랭 효과</strong> 부여 (기본 판매가의 10배)</td></tr>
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
                <h3>📈 요리별 제작 EXP</h3>
                <p style="margin-bottom:0.55rem;color:#a3a3a3;font-size:0.84rem;">요리 제작 시 레벨과 1회 생산 수량 기준으로 개당 EXP가 지급됩니다.</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>레벨</th><th>요리별 제작 EXP (50종)</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.1</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">달콤한 베리 쿠키 <span class="dish-price">+1</span></span>
                            <span class="dish-chip">달콤한 쿠키 <span class="dish-price">+1</span></span>
                            <span class="dish-chip">대구 롤 <span class="dish-price">+4</span></span>
                            <span class="dish-chip">연어 롤 <span class="dish-price">+4</span></span>
                            <span class="dish-chip">과일 샐러드 <span class="dish-price">+6</span></span>
                            <span class="dish-chip">달걀 샌드위치 <span class="dish-price">+6</span></span>
                            <span class="dish-chip">버섯밥 <span class="dish-price">+6</span></span>
                            <span class="dish-chip">베이컨 샌드위치 <span class="dish-price">+6</span></span>
                            <span class="dish-chip">수박 주스 <span class="dish-price">+6</span></span>
                            <span class="dish-chip">수박바 <span class="dish-price">+6</span></span>
                            <span class="dish-chip">양파 수프 <span class="dish-price">+6</span></span>
                            <span class="dish-chip">채소 수프 <span class="dish-price">+6</span></span>
                            <span class="dish-chip">켈프 롤 <span class="dish-price">+6</span></span>
                            <span class="dish-chip">혼합 샐러드 <span class="dish-price">+6</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.2</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">만두 <span class="dish-price">+6</span></span>
                            <span class="dish-chip">닭고기 수프 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">미트볼 파스타 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">베이컨과 달걀 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">볶음밥 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">사과 에이드 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">생선 스튜 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">소고기 스튜 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">속을 채운 구운감자 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">양갈비 파스타 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">양배추 롤 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">치킨 샌드위치 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">코코아 <span class="dish-price">+10</span></span>
                            <span class="dish-chip">햄버거 <span class="dish-price">+10</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.3</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">구운 대구 스튜 <span class="dish-price">+13</span></span>
                            <span class="dish-chip">구운 양갈비 정식 <span class="dish-price">+13</span></span>
                            <span class="dish-chip">국수 수프 <span class="dish-price">+13</span></span>
                            <span class="dish-chip">라따뚜이 <span class="dish-price">+13</span></span>
                            <span class="dish-chip">바베큐 구이 <span class="dish-price">+13</span></span>
                            <span class="dish-chip">속 채운 호박 <span class="dish-price">+13</span></span>
                            <span class="dish-chip">스테이크와 감자 <span class="dish-price">+13</span></span>
                            <span class="dish-chip">양고기 랩 <span class="dish-price">+13</span></span>
                            <span class="dish-chip">채소 국수 <span class="dish-price">+13</span></span>
                            <span class="dish-chip">호박 수프 <span class="dish-price">+13</span></span>
                            <span class="dish-chip">훈제 연어 회 <span class="dish-price">+13</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.4</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">네더 샐러드 <span class="dish-price">+8</span></span>
                            <span class="dish-chip">발광 열매 커스터드 <span class="dish-price">+15</span></span>
                            <span class="dish-chip">오징어 먹물 파스타 <span class="dish-price">+15</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.5</strong></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">사과 파이 <span class="dish-price">+20</span></span>
                            <span class="dish-chip">초콜릿 파이 <span class="dish-price">+20</span></span>
                            <span class="dish-chip">달콤한 열매 치즈케이크 <span class="dish-price">+20</span></span>
                            <span class="dish-chip">쌀 롤 메들리 잔치 블록 <span class="dish-price">+20</span></span>
                            <span class="dish-chip">빛나는 샐러드 잔치 블록 <span class="dish-price">+20</span></span>
                            <span class="dish-chip">셰퍼드 파이 잔치 블록 <span class="dish-price">+20</span></span>
                            <span class="dish-chip">로스트 치킨 잔치 블록 <span class="dish-price">+20</span></span>
                            <span class="dish-chip">꿀 바른 햄 잔치 블록 <span class="dish-price">+20</span></span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <h3>🛒 상점 구매 & 판매 목록</h3>
                <p style="margin-bottom:0.6rem;color:#a3a3a3;font-size:0.86rem;">• <strong>구매</strong>: 각 레벨에 해당하는 요리 레시피를 개별 구매해 해금합니다.<br />• <strong>판매</strong>: 아래 <strong>55종 요리</strong>(기본 50종 + 그릇에 담긴 만찬 5종)를 기본 판매가로 납품합니다. (Lv.2 +10% / Lv.4 +20% 보너스, 미슐랭 10배 · 품목별 일일 판매 한도 <strong>500개/일</strong>)</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>레벨</th><th>해금 요리 및 기본 판매가</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.1</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">14종</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">달콤한 베리 쿠키 <span class="dish-price">5G</span></span>
                            <span class="dish-chip">달콤한 쿠키 <span class="dish-price">10G</span></span>
                            <span class="dish-chip">대구 롤 <span class="dish-price">30G</span></span>
                            <span class="dish-chip">연어 롤 <span class="dish-price">30G</span></span>
                            <span class="dish-chip">수박 주스 <span class="dish-price">50G</span></span>
                            <span class="dish-chip">수박바 <span class="dish-price">70G</span></span>
                            <span class="dish-chip">과일 샐러드 <span class="dish-price">70G</span></span>
                            <span class="dish-chip">혼합 샐러드 <span class="dish-price">80G</span></span>
                            <span class="dish-chip">달걀 샌드위치 <span class="dish-price">80G</span></span>
                            <span class="dish-chip">켈프 롤 <span class="dish-price">100G</span></span>
                            <span class="dish-chip">버섯밥 <span class="dish-price">110G</span></span>
                            <span class="dish-chip">베이컨 샌드위치 <span class="dish-price">120G</span></span>
                            <span class="dish-chip">채소 수프 <span class="dish-price">150G</span></span>
                            <span class="dish-chip">양파 수프 <span class="dish-price">100G</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.2</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">14종</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">속을 채운 구운감자 <span class="dish-price">90G</span></span>
                            <span class="dish-chip">만두 <span class="dish-price">90G</span></span>
                            <span class="dish-chip">사과 에이드 <span class="dish-price">100G</span></span>
                            <span class="dish-chip">베이컨과 달걀 <span class="dish-price">100G</span></span>
                            <span class="dish-chip">양배추 롤 <span class="dish-price">110G</span></span>
                            <span class="dish-chip">치킨 샌드위치 <span class="dish-price">110G</span></span>
                            <span class="dish-chip">볶음밥 <span class="dish-price">130G</span></span>
                            <span class="dish-chip">코코아 <span class="dish-price">140G</span></span>
                            <span class="dish-chip">닭고기 수프 <span class="dish-price">140G</span></span>
                            <span class="dish-chip">소고기 스튜 <span class="dish-price">140G</span></span>
                            <span class="dish-chip">햄버거 <span class="dish-price">150G</span></span>
                            <span class="dish-chip">미트볼 파스타 <span class="dish-price">130G</span></span>
                            <span class="dish-chip">생선 스튜 <span class="dish-price">225G</span></span>
                            <span class="dish-chip">양갈비 파스타 <span class="dish-price">150G</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.3</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">12종</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">훈제 연어 회 <span class="dish-price">100G</span></span>
                            <span class="dish-chip">바베큐 구이 <span class="dish-price">110G</span></span>
                            <span class="dish-chip">국수 수프 <span class="dish-price">130G</span></span>
                            <span class="dish-chip">양고기 랩 <span class="dish-price">130G</span></span>
                            <span class="dish-chip">구운 양갈비 정식 <span class="dish-price">130G</span></span>
                            <span class="dish-chip">구운 대구 스튜 <span class="dish-price">150G</span></span>
                            <span class="dish-chip">호박 수프 <span class="dish-price">150G</span></span>
                            <span class="dish-chip">라따뚜이 <span class="dish-price">175G</span></span>
                            <span class="dish-chip">스테이크와 감자 <span class="dish-price">175G</span></span>
                            <span class="dish-chip">채소 국수 <span class="dish-price">200G</span></span>
                            <span class="dish-chip">속 채운 호박 <span class="dish-price">225G</span></span>
                            <span class="dish-chip">그릇에 담긴 속 채운 호박 <span class="dish-price">56G</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.4</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">3종</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">네더 샐러드 <span class="dish-price">40G</span></span>
                            <span class="dish-chip">발광 열매 커스터드 <span class="dish-price">110G</span></span>
                            <span class="dish-chip">오징어 먹물 파스타 <span class="dish-price">225G</span></span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>Lv.5</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">12종</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">달콤한 열매 치즈케이크 <span class="dish-price">275G</span></span>
                            <span class="dish-chip">사과 파이 <span class="dish-price">350G</span></span>
                            <span class="dish-chip">셰퍼드 파이 잔치 블록 <span class="dish-price">375G</span></span>
                            <span class="dish-chip">로스트 치킨 잔치 블록 <span class="dish-price">375G</span></span>
                            <span class="dish-chip">꿀 바른 햄 잔치 블록 <span class="dish-price">375G</span></span>
                            <span class="dish-chip">초콜릿 파이 <span class="dish-price">450G</span></span>
                            <span class="dish-chip">빛나는 샐러드 잔치 블록 <span class="dish-price">450G</span></span>
                            <span class="dish-chip">쌀 롤 메들리 잔치 블록 <span class="dish-price">650G</span></span>
                            <span class="dish-chip">그릇에 담긴 셰퍼드 파이 <span class="dish-price">93G</span></span>
                            <span class="dish-chip">그릇에 담긴 로스트 치킨 <span class="dish-price">93G</span></span>
                            <span class="dish-chip">그릇에 담긴 꿀 바른 햄 <span class="dish-price">93G</span></span>
                            <span class="dish-chip">그릇에 담긴 빛나는 샐러드 <span class="dish-price">112G</span></span>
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
                      <tr><td><strong>Lv.1</strong></td><td><strong>직업 배우기</strong> — 양조기 사용 해금 · 연금술사 전용 상점 오픈</td></tr>
                      <tr><td><strong>Lv.2</strong></td><td><strong>초보 숙련가</strong> — 양조 완료 시 <strong>30% 확률</strong>로 양조 재료 반환</td></tr>
                      <tr><td><strong>Lv.3</strong></td><td><strong>중급 숙련가</strong> — 해로운 상태이상 부여 시 <strong>20% 확률</strong>로 즉시 정화 (엔드 차원 제외)</td></tr>
                      <tr><td><strong>Lv.4</strong></td><td><strong>고급 숙련가</strong> — 강화 포션 레시피 구매 및 제작 가능</td></tr>
                      <tr><td><strong>Lv.5</strong></td><td><div class="cell-with-action"><span><strong>직업 장인</strong> — 아티팩트 제작 해금</span><button type="button" class="inline-doc-btn" data-jump-category="artifacts">아티팩트 문서 <i data-lucide="chevron-right" class="icon-xs"></i></button></div></td></tr>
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
                <h3>📈 양조 단계별 EXP</h3>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>양조 단계</th><th>예시</th><th>획득 EXP</th></tr></thead>
                    <tbody>
                      <tr><td style="white-space:nowrap;"><strong>중간 → 중간</strong></td><td>물병 → 평범한 / 어색한 / 진한 물약</td><td><strong>+5 EXP</strong></td></tr>
                      <tr><td style="white-space:nowrap;"><strong>중간 → 완성</strong></td><td>어색한 물약 → 힘 / 신속 / 재생 등 기본 포션</td><td><strong>+15 EXP</strong></td></tr>
                      <tr><td style="white-space:nowrap;"><strong>완성 → 완성</strong></td><td>강화(II), 연장, 투척, 잔류 변환 등</td><td><strong>+10 EXP</strong></td></tr>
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
                <p style="margin-bottom:0.5rem;color:#a3a3a3;font-size:0.84rem;">※ 포션 계열별 일일 판매 한도 <strong>500개/일</strong> (매일 00:00 KST 초기화)</p>
                <div class="wiki-table-wrap">
                  <table class="wiki-table">
                    <thead><tr><th>구분</th><th>품목 및 가격</th></tr></thead>
                    <tbody>
                      <tr>
                        <td style="white-space:nowrap;vertical-align:top;"><strong>일반 포션</strong><br /><span style="color:#a3a3a3;font-size:0.75rem;">기본가</span></td>
                        <td>
                          <div class="dish-list">
                            <span class="dish-chip">물병 <span class="dish-price">1G</span></span>
                            <span class="dish-chip">평범한/진한 <span class="dish-price">5G</span></span>
                            <span class="dish-chip">어색한 <span class="dish-price">10G</span></span>
                            <span class="dish-chip">감염 <span class="dish-price">35G</span></span>
                            <span class="dish-chip">나약함 <span class="dish-price">40G</span></span>
                            <span class="dish-chip">신속 <span class="dish-price">45G</span></span>
                            <span class="dish-chip">야간투시/구속 <span class="dish-price">70G</span></span>
                            <span class="dish-chip">점액/돌풍 <span class="dish-price">75G</span></span>
                            <span class="dish-chip">즉시피해/독/방적 <span class="dish-price">80G</span></span>
                            <span class="dish-chip">도약/느린낙하/수중호흡 <span class="dish-price">90G</span></span>
                            <span class="dish-chip">화염저항/치유 <span class="dish-price">100G</span></span>
                            <span class="dish-chip">투명/힘 <span class="dish-price">110G</span></span>
                            <span class="dish-chip">재생 <span class="dish-price">120G</span></span>
                            <span class="dish-chip">거북도사 <span class="dish-price">130G</span></span>
                            <span class="dish-chip">시듦 <span class="dish-price">140G</span></span>
                          </div>
                          <p style="margin-top:0.5rem;font-size:0.76rem;color:#a3a3a3;">※ 추가 보너스: 연장 +10G · 강화 +15G · 투척 +10G · 잔류 +45G</p>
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
                      <tr><td style="white-space:nowrap;"><strong>1-1 야생 기초 생활</strong></td><td style="text-align:left;">• 철 곡괭이 제작<br />• 철 갑옷 전신 착용<br />• 용광로·훈연기 각각 제작</td><td>2,000 G</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>1-2 더욱 좋은 것으로</strong></td><td style="text-align:left;">• 다이아몬드 채광<br />• 다이아몬드 곡괭이 제작<br />• 흑요석 채광<br />• 인챈트 테이블 상호작용</td><td>5,000 G</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>1-3 새로운 곳으로</strong></td><td style="text-align:left;">• 네더 입장<br />• 석영 32개 채광<br />• 블레이즈 2마리 처치</td><td>7,000 G</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>1-4 숙련된 야생 전문가</strong></td><td style="text-align:left;">• 고대 잔해 4개 채광<br />• 네더라이트 도구 1개 제작<br />• 엔드 레이드 참여 및 보상 획득</td><td>25,000 G</td></tr>
                      <tr><td style="white-space:nowrap;"><strong>1-5 여정의 끝</strong></td><td style="text-align:left;">• 겉날개 제작<br />• 충전형 무제한 폭죽 제작<br />• 최고 티어 달성</td><td>100,000 G</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <strong>★ 완주 보상:</strong> 야생(광활한 세계)과 직업(생업 전선) 메인 퀘스트를 모두 완료하면 <strong>전설 겉날개 스킨 각인서 [봄날의 클로버]</strong>를 획득할 수 있습니다.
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
                        <td style="text-align:left;">• 테오에게 말을 걸어 &lt;농부&gt; 직업을 해금하세요<br />• 에밀리에게 말을 걸어 &lt;요리사&gt; 직업을 해금하세요<br />• 알프레드에게 말을 걸어 &lt;광부&gt; 직업을 해금하세요<br />• 라스티야에게 말을 걸어 &lt;연금술사&gt; 직업을 해금하세요</td>
                        <td>직업 해금 티켓 1장</td>
                        <td>3,000 G · 10 젬</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>2-2 초급자</strong></td>
                        <td style="text-align:left;">• &lt;농부&gt;의 레벨을 2로 올리세요<br />• &lt;요리사&gt;의 레벨을 2로 올리세요<br />• &lt;광부&gt;의 레벨을 2로 올리세요<br />• &lt;연금술사&gt;의 레벨을 2로 올리세요</td>
                        <td>500 EXP + 직업 레벨업 티켓 1장</td>
                        <td>8,000 G · 25 젬</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>2-3 숙련자</strong></td>
                        <td style="text-align:left;">• &lt;농부&gt;의 레벨을 3로 올리세요<br />• &lt;요리사&gt;의 레벨을 3로 올리세요<br />• &lt;광부&gt;의 레벨을 3로 올리세요<br />• &lt;연금술사&gt;의 레벨을 3로 올리세요</td>
                        <td>2,000 EXP + 직업 레벨업 티켓 2장</td>
                        <td>20,000 G · 50 젬</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>2-4 전문가</strong></td>
                        <td style="text-align:left;">• &lt;농부&gt;의 레벨을 4로 올리세요<br />• &lt;요리사&gt;의 레벨을 4로 올리세요<br />• &lt;광부&gt;의 레벨을 4로 올리세요<br />• &lt;연금술사&gt;의 레벨을 4로 올리세요</td>
                        <td>5,000 EXP + 직업 레벨업 티켓 3장</td>
                        <td>50,000 G · 100 젬</td>
                      </tr>
                      <tr>
                        <td style="white-space:nowrap;"><strong>2-5 마스터</strong></td>
                        <td style="text-align:left;">• &lt;농부&gt;의 레벨을 5로 올리세요<br />• &lt;요리사&gt;의 레벨을 5로 올리세요<br />• &lt;광부&gt;의 레벨을 5로 올리세요<br />• &lt;연금술사&gt;의 레벨을 5로 올리세요</td>
                        <td>20,000 EXP + 직업 레벨업 티켓 4장</td>
                        <td>120,000 G · 200 젬</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tip-box">
                <div class="cell-with-action">
                  <span><strong>★ 완주 보상:</strong> 야생(광활한 세계)과 직업(생업 전선) 메인 퀘스트를 모두 완료하면 <strong>전설 겉날개 스킨 각인서 [봄날의 클로버]</strong>를 획득할 수 있습니다.<br /><strong>💡 팁:</strong> 직업 해금 티켓은 모험가 협회(티어 승급), 직업 레벨업 티켓은 일일 퀘스트 보상으로 획득할 수 있습니다.</span>
                  <button type="button" class="inline-doc-btn" data-jump-category="jobs">직업 가이드 <i data-lucide="chevron-right" class="icon-xs"></i></button>
                </div>
              </div>
            `
          },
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
                      <tr><td><strong>★☆☆ </strong></td><td>2,000 G</td><td>5 젬</td><td>500 EXP</td><td>직업 레벨업 티켓 1장</td></tr>
                      <tr><td><strong>★★☆ </strong></td><td>3,000 G</td><td>10 젬</td><td>900 EXP</td><td>직업 레벨업 티켓 1장</td></tr>
                      <tr><td><strong>★★★ </strong></td><td>7,000 G</td><td>40 젬</td><td>1,500 EXP</td><td>직업 레벨업 티켓 1장</td></tr>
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
                • <strong>나무 베기</strong>: 플레이어가 직접 설치한 원목을 다시 캐는 경우는 제외됩니다.<br />
                • <strong>직업 레벨업 티켓 한도</strong>: 보유량과 직업 승급에 소모한 수량을 합쳐 최대 <strong>40장</strong>까지 획득할 수 있으며, 40장 초과분은 장당 <strong>+1,000 G</strong>로 자동 전환됩니다.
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
              <img src="assets/artifact-craft.jpg" alt="아티팩트 제작 UI" style="width:100%;max-width:720px;display:block;margin:0 auto 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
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
                <img src="assets/artifact-transcendent.jpg" alt="초월 아티팩트 제작 UI" style="width:100%;max-width:720px;display:block;margin:0.6rem auto 0.9rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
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
              <img src="assets/artifact-synthesis.jpg" alt="아티팩트 합성 UI" style="width:100%;max-width:720px;display:block;margin:0 auto 1rem;border-radius:12px;border:1px solid rgba(255,255,255,0.12);" />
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
                <h3>▸ 실수 방지 기능 &amp; 안내</h3>
                <ul>
                  <li><strong>+2 이상(각인이 1회라도 진행된)</strong> 아티팩트를 재료로 선택할 때마다 <strong>경고 팝업</strong>이 표시되어, 실수로 각인된 아티팩트를 소모하는 일을 방지합니다.</li>
                  <li>하단의 <strong>확률표</strong> 버튼으로 현재 투입 조합의 전체 등장 확률을 실시간으로 확인할 수 있습니다.</li>
                  <li>마녀의 탑 NPC <strong>아델리아</strong>에게서도 아티팩트·초월 아티팩트·중복 교환 안내를 받을 수 있습니다.</li>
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
                  <li><strong>중복·초월 제한</strong>: 동일한 종류의 아티팩트는 중복 장착할 수 없으며, <strong>초월 아티팩트는 1개만</strong> 장착할 수 있습니다.</li>
                  <li>아티팩트를 우클릭(홀드)하거나, 장착한 상태에서 클로버 프로필에서 상호작용해 각인할 수 있습니다.</li>
                  <li>각인에 성공한 아티팩트는 단계(1~5각인)에 따라 효과가 강화됩니다.</li>
                </ul>
              </div>
              <div>
                <h3>일반 아티팩트 9종</h3>
                <div class="artifact-list">
                  <div class="artifact-profile">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact01.png" alt="가공된 화염석 반지" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">가공된 화염석 반지</span><span class="artifact-badge is-survival">생존</span></div>
                      <p class="artifact-desc">철·구리·금 광석 및 고대 잔해를 채굴했을 때 <strong>20% / 40% / 60% / 80% / 100%</strong> 확률로 <strong>즉시 제련</strong>됩니다. (섬세한 손길 미발동)</p>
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
                      <p class="artifact-desc">화염 피해를 입으면 <strong>50% / 60% / 75% / 85% / 100%</strong> 확률로 <strong>화염 저항 II (30초)</strong>를 획득합니다. (발동 쿨타임 1분 · 실패 시 판정 쿨타임 3초)</p>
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
                      <p class="artifact-desc">허기가 100%일 때 체력 회복 속도가 <strong>2 / 2.25 / 2.5 / 2.75 / 3배</strong>로 빨라지지만, 허기짐도 2배 가속됩니다.</p>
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
                      <p class="artifact-desc">죽음에 이르는 치명적 피해를 입을 시 <strong>&lt;회생&gt;</strong> 발동(쿨타임 <strong>5분</strong>): 즉시 체력 <strong>100% 회복</strong> + <strong>30초간</strong> 신속 I · 재생 II · 화염 저항 II · 저항 II 획득.</p>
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
                      <p class="artifact-desc">낙하 피해 <strong>90% 면제</strong>, <strong>더블 점프</strong> 활성화(쿨타임 10초) + 착지 시 이속 +20%(5초 유지 · 쿨타임 10초). 더블 점프 시 소지 중인 겉날개를 자동 착용하고 착지 시 원래 갑옷으로 복구합니다. (이미 겉날개 착용 중에는 자동 교체 미발동)</p>
                    </div>
                  </div>
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact24.png" alt="대지 신의 풍요" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">대지 신의 풍요</span><span class="artifact-badge is-transcendent">초월</span></div>
                      <p class="artifact-desc">배고픔 감소 속도 <strong>80% 저하</strong>, 모든 <strong>허기·독 면역</strong>. 음식 섭취로 얻는 허기 초과량(20 초과)을 즉시 <strong>체력</strong>으로 전환하며, 음식을 섭취할 때마다 <strong>보너스 하트 +2하트</strong>를 획득합니다. (최대 <strong>6하트</strong> 누적)</p>
                    </div>
                  </div>
                  <div class="artifact-profile is-transcendent">
                    <div class="artifact-icon-box"><img src="assets/artifacts/pa_artifact25.png" alt="잿빛 용의 인장" class="artifact-icon" /></div>
                    <div class="artifact-info">
                      <div class="artifact-head"><span class="artifact-name">잿빛 용의 인장</span><span class="artifact-badge is-transcendent">초월</span></div>
                      <p class="artifact-desc">공격 피해의 <strong>20%</strong>(치명타 반영)를 주위 3칸 내 모든 엔티티에게 전파하고, <strong>본인에게 &lt;열화&gt; 1스택</strong>을 부여합니다. 3스택이 쌓인 후 공격 시 대상 위치에 <strong>5×5 범위 150% 광역 공격</strong>(치명타 반영)을 발동합니다. (사망·장착 해제 시 스택 초기화)<span class="hint-hover" tabindex="0">ⓘ 제외 대상<span class="hint-hover-pop"><strong>광역 공격 제외 엔티티</strong><br />• <strong>플레이어 · 길들인 펫</strong><br />• <strong>주민 · 상인</strong>: 주민, 떠돌이 상인<br />• <strong>가축 · 탑승물</strong>: 소, 무쉬룸, 돼지, 양, 닭, 말, 당나귀, 노새, 라마, 상인 라마, 낙타, 스트라이더<br />• <strong>야생 · 소형 동물</strong>: 고양이, 오실롯, 앵무새, 토끼, 여우, 판다, 거북, 돌고래, 아홀로틀, 개구리, 올챙이, 스니퍼, 아르마딜로, 알레이, 박쥐<br />• <strong>골렘 · 수중 생물</strong>: 철 골렘, 눈 골렘, 오징어, 발광 오징어, 대구, 연어, 열대어, 복어</span></span></p>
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
