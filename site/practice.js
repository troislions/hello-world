/* Trois Lions · Practice pages (2026-12)
   Rebuilds a practice page as four chapters: mandates, process, deliverables, principles.
   The page's own thesis and full statement are kept; everything here is added around them. */
(function () {
  'use strict';
  if (window.tlpReady) return;
  window.tlpReady = true;

  var CALM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ── shared: principles (from the Approach section of the home page) ── */
  var WAYS = [
    ['Partner-Led', '파트너 직접 수행',
      'Every engagement is conducted in person by a partner with authority to bind the firm.',
      '모든 업무는 계약 체결 권한을 가진 파트너가 직접 수행합니다.'],
    ['Field Intelligence', '현장 정보',
      'Our counsel draws on work carried out in person in conflict zones, in negotiations with sovereign counterparties, and in other settings of grave consequence.',
      '분쟁 지역, 정부·국가기관과의 협상 등 결과가 중대한 현장에서 직접 활동한 경험에 근거해 자문합니다.'],
    ['Measured by Outcome', '결과 중심',
      'Our work is measured by what changes as a result of it.',
      '업무의 성과는 그 결과 실제로 달라진 것으로 평가합니다.']
  ];

  /* ── pages ── */
  var PAGES = {
    '/strategic-advisory': {
      label: ['Strategic Advisory', '전략 자문'],
      lead: ['The design of decisions where information is partial, stakeholders are at odds, and the cost of error compounds across jurisdictions and over time.',
        '정보가 불완전하고 이해관계자들의 이해가 엇갈리며, 오판의 대가가 여러 국가에 걸쳐 시간이 갈수록 불어나는 상황에서 의사결정의 구조를 설계합니다.'],
      when: {
        items: [
          ['Before a commitment that cannot be reversed.', '번복할 수 없는 의사결정을 앞둔 경우'],
          ['On entering a market where political risk and commercial logic cannot be separated.', '정치적 리스크와 상업적 논리를 분리할 수 없는 시장에 진입하는 경우'],
          ['When a regulatory shift in one jurisdiction alters a transaction in another.', '한 국가의 규제 변동이 다른 국가의 거래에 영향을 미치는 경우'],
          ['When a single appointment to a board reshapes the balance of a venture.', '이사 한 명의 선임이 사업 전체의 균형을 바꾸는 경우']
        ],
        figure: 'compound',
        compound: {
          range: ['Point of engagement', '자문 착수 시점'],
          axis: ['Consequence of error', '오판의 대가'],
          ends: [['Earlier', '조기'], ['Later', '지연']],
          stages: [['Before the commitment', '의사결정 이전'], ['At the commitment', '의사결정 시점'], ['After second-order effects', '2차 효과 발생 이후'], ['After third-order effects', '3차 효과 발생 이후']],
          meter: ['Scope for prevention', '예방 가능 범위'],
          caption: ['The cost of error compounds across jurisdictions and over time.', '오판의 대가는 여러 국가에 걸쳐 시간이 갈수록 불어납니다.']
        }
      },
      does: {
        figure: 'topology',
        steps: [
          ['Formal structure review', '공식 구조 검토', 'The formal structure: the parties, the board, the regulator of record.', '계약 당사자, 이사회, 소관 규제기관 등 공식 구조를 검토합니다.'],
          ['Stakeholder mapping', '이해관계자 분석', 'The unstated interests of sovereign actors, the institutional memory of regulators, the reputational calculus of principals who never appear in the documents.', '국가 행위자의 드러나지 않은 이해관계, 규제기관에 축적된 선례와 관행, 공식 문서에 등장하지 않는 의사결정자의 평판 부담을 파악합니다.'],
          ['Consequence analysis', '파급효과 분석', 'The second- and third-order effects that surface only after commitment.', '실행 이후에 드러나는 2차·3차 효과를 분석합니다.'],
          ['Decision design', '의사결정 구조 설계', 'The sequence of regulatory engagement, the calibration of local partnerships, governance that survives political transition, and the interlocutors whose endorsement determines access.', '규제기관 협의 순서, 현지 파트너십, 정권 교체에도 유지되는 거버넌스, 시장 진입을 좌우하는 핵심 관계기관까지 포함해 의사결정 구조를 설계합니다.']
        ],
        topology: {
          alt: 'A decision at the centre, its formal structure, the informal networks around it, and the effects that follow.',
          labels: {
            hub: ['Decision', '의사결정'], B: ['Board', '이사회'], R: ['Regulator', '규제기관'], X: ['Counterparty', '거래 상대방'], L: ['Local partner', '현지 파트너'],
            S: ['Sovereign actor', '국가 행위자'], M: ['Institutional memory', '선례와 관행'], P: ['Principal off the record', '비공식 의사결정자'], J: ['Another jurisdiction', '다른 국가']
          }
        }
      },
      left: {
        items: [
          ['Decision architecture', '의사결정 구조', 'The formal structure, the informal networks, and the effects that follow, in one frame.', '공식 구조, 비공식 영향력, 파급효과를 하나의 체계로 정리합니다.'],
          ['Stakeholder map', '이해관계자 지도', 'Drawn beyond the organisational chart.', '조직도에 나타나지 않는 이해관계까지 포함합니다.'],
          ['Regulatory sequence', '규제기관 협의 순서', 'Whom to engage, and in what order.', '협의 대상 기관과 순서를 정합니다.'],
          ['Partnership calibration', '현지 파트너십 조율', 'Local partners, weighed and balanced.', '현지 파트너의 역할과 비중을 조율합니다.'],
          ['Governance design', '거버넌스 설계', 'Structures that survive political transition.', '정권 교체에도 유지되는 구조를 설계합니다.'],
          ['Institutional interlocutors', '핵심 관계기관', 'The precise institutions whose endorsement determines access.', '시장 진입을 좌우하는 관계기관을 특정합니다.']
        ],
        glyphs: ['layers', 'nodes', 'sequence', 'meet', 'frame', 'one']
      }
    },

    '/investment-attraction': {
      label: ['Investment Attraction', '투자 유치'],
      lead: ['The work runs from preparation to the executed term sheet, and its decisive part is completed before the first meeting: the investment thesis, the financial architecture, and the selection of institutional counterparts.',
        '사전 준비부터 텀시트 체결까지의 전 과정을 다루며, 결정적 작업은 첫 면담 이전에 완료합니다. 투자 논거의 설계, 재무 구조의 구축, 대상 기관투자자의 선별이 그 작업입니다.'],
      when: {
        items: [
          ['Technology ventures and infrastructure projects with a technically complex proposition and a substantial capital requirement.', '기술적으로 복잡하고 자본 소요가 큰 기술 벤처와 인프라 프로젝트'],
          ['Where merit exists but has not been translated into the language and risk framework of institutional allocators.', '기술력은 있으나 기관투자자의 언어와 리스크 평가 체계로 제시되지 않은 경우'],
          ['Where the counterparts are sovereign wealth funds, development finance institutions, or strategic corporate investors.', '국부펀드, 개발금융기관, 전략적 투자자를 대상으로 유치하는 경우'],
          ['Before the first meeting, while the investment thesis and the financial architecture are still to be built.', '첫 면담 이전에 투자 논거와 재무 구조를 갖추어야 하는 경우']
        ],
        figure: 'order',
        dial: {
          alt: 'Scattered points settle into a lattice as structure increases, and capital begins to flow through it.',
          axis: ['As presented', '사업의 제시 형태'],
          range: ['Degree of structure', '구조화 수준'],
          ends: [['Narrative', '서사'], ['Structure', '구조']],
          cuts: [0.25, 0.5, 0.78],
          stages: [['Narrative', '서사'], ['Investment thesis', '투자 논거'], ['Financial architecture', '재무 구조'], ['Investment-grade articulation', '투자 적격 수준의 구조']],
          meter: ['Readiness for institutional capital', '기관 자본 유치 여건'],
          caption: ['Institutional capital is committed to structure.', '기관 자본은 구조를 보고 움직입니다.'],
          demo: [0.06, 1], start: 6
        }
      },
      does: {
        figure: 'arc',
        steps: [
          ['Pre-engagement positioning', '사전 준비', 'Proprietary capability translated into the language and risk framework of institutional allocators.', '고유 역량을 기관투자자의 언어와 리스크 평가 체계로 정리합니다.'],
          ['Thesis and financial architecture', '투자 논거와 재무 구조 설계', 'The design of the investment thesis and the construction of the financial architecture.', '투자 논거를 설계하고 재무 구조를 구축합니다.'],
          ['Institutional engagement', '기관투자자 협의', 'The counterparts for whom the opportunity resolves a portfolio-level constraint, identified and engaged.', '이 투자로 포트폴리오상의 제약을 해소할 수 있는 기관투자자를 선별해 협의합니다.'],
          ['Term sheet execution', '텀시트 체결', 'From the negotiation of terms to an executed term sheet.', '조건 협상부터 텀시트 체결까지 수행합니다.']
        ],
        art: {
          alt: 'An arc of four stages from positioning to term sheet. The first two stages lie before the first meeting.',
          labels: { n1: ['Positioning', '사전 준비'], n2: ['Thesis and architecture', '투자 논거·재무 구조'], n3: ['Engagement', '기관투자자 협의'], n4: ['Term sheet', '텀시트'], meet: ['First meeting', '첫 면담'], band: ['Decisive work', '결정적 작업'] }
        }
      },
      left: {
        items: [
          ['Regulatory pathway', '규제 경로', 'The approvals the venture requires, and their sequence.', '사업에 필요한 인허가와 그 순서를 정리합니다.'],
          ['Unit economics under stress', '스트레스 상황의 단위 경제성', 'Unit economics tested under stress scenarios.', '스트레스 상황을 가정해 단위 경제성을 검증합니다.'],
          ['Intellectual property architecture', '지식재산권 구조', 'How the intellectual property is held and protected.', '지식재산권의 보유와 보호 구조를 정리합니다.'],
          ['Governance provisions', '거버넌스 조항', 'Provisions that satisfy fiduciary obligation.', '수탁자 책임을 충족하는 거버넌스 조항을 마련합니다.'],
          ['Exit mechanics', '투자 회수 구조', 'The mechanics that make institutional participation rational.', '기관투자자의 참여가 합리적 선택이 되도록 회수 구조를 설계합니다.'],
          ['Institutional counterparts', '대상 기관투자자', 'The allocators for whom the opportunity resolves a portfolio-level constraint.', '이 투자로 포트폴리오상의 제약을 해소할 수 있는 기관투자자를 특정합니다.']
        ],
        glyphs: ['route', 'frame', 'layers', 'balance', 'exit', 'one']
      }
    },

    '/political-economy': {
      label: ['Political Economy', '정치경제 분석'],
      lead: ['The reconstruction of the actual decision environment in which principals must operate, beyond published indices and country reports.',
        '공개된 지수와 국가 보고서의 범위를 넘어, 의사결정권자가 실제로 마주하는 환경을 재구성합니다.'],
      when: {
        items: [
          ['Entry into, or operations in, conflict-affected states, states in post-conflict transition, and frontier economies.', '분쟁 영향국, 분쟁 후 전환기 국가, 프런티어 경제권에 진출하거나 사업을 운영하는 경우'],
          ['Where published indices and country reports do not describe the actual decision environment.', '공개 지수와 국가 보고서만으로 실제 의사결정 환경을 파악하기 어려운 경우'],
          ['Where a single project is at once a development intervention, a diplomatic instrument, and a commercial transaction.', '하나의 사업이 개발 협력, 외교 수단, 상업 거래의 성격을 함께 갖는 경우'],
          ['Before long-horizon commitments exposed to fiscal, demographic, and resource constraints.', '재정, 인구, 자원 제약의 영향을 받는 장기 투자를 결정하는 경우']
        ],
        figure: 'terrain',
        dial: {
          alt: 'A flat grid. As the analysis deepens, three areas of relief appear beneath it.',
          axis: ['The published record', '공개 자료의 범위'],
          range: ['Depth of analysis', '분석의 깊이'],
          ends: [['Published', '공개 자료'], ['Field', '현장']],
          cuts: [0.2, 0.46, 0.72],
          stages: [['Published indices and country reports', '공개 지수와 국가 보고서'], ['Regulatory trajectories', '규제 방향'], ['Fiscal pressures', '재정 압력'], ['Informal power structures', '비공식 권력 구조']],
          meter: ['Environment reconstructed', '의사결정 환경 재구성 수준'],
          legend: [
            [0.2, 'Regulatory trajectories that have not yet been announced', '아직 발표되지 않은 규제 방향'],
            [0.46, 'Fiscal pressures not yet reflected in sovereign credit assessments', '국가신용등급에 아직 반영되지 않은 재정 압력'],
            [0.72, 'Informal power structures that published frameworks do not capture', '공개된 거버넌스 체계에 나타나지 않는 비공식 권력 구조']
          ],
          caption: ['The map is never the terrain.', '지도만으로는 결코 지형을 알 수 없습니다.'],
          demo: [0.04, 0.92], start: 4
        }
      },
      does: {
        figure: 'bounds',
        steps: [
          ['Field presence', '현장 조사', 'Direct presence where the gap between formal institutions and actual governance is widest.', '공식 제도와 실제 통치의 간극이 큰 현장에서 직접 조사합니다.'],
          ['Structural analysis', '구조 요인 분석', 'Fiscal arithmetic, demographic pressures, and resource dependencies.', '재정 여건, 인구 구조 변화, 자원 의존도를 분석합니다.'],
          ['Boundaries of the possible', '가능 범위 확정', 'The structural constraints within which outcomes must fall.', '결과가 형성될 수 있는 구조적 범위를 확정합니다.'],
          ['Decision support', '의사결정 지원', 'The commercial, humanitarian, and geopolitical dimensions read together.', '상업, 인도주의, 지정학의 세 측면을 함께 검토해 의사결정에 반영합니다.']
        ],
        art: {
          alt: 'Field observations. Three structural constraints are drawn across them, the region they enclose is marked, and a decision is placed within it.',
          labels: { field: ['Field observations', '현장 관찰'], a: ['Fiscal arithmetic', '재정 여건'], b: ['Demography', '인구 구조 변화'], c: ['Resources', '자원 의존도'], zone: ['Boundaries of the possible', '실현 가능 범위'], d: ['Decision', '의사결정'] }
        }
      },
      left: {
        items: [
          ['Decision environment', '의사결정 환경 분석', 'The environment in which principals must actually operate, reconstructed.', '의사결정권자가 실제로 마주하는 환경을 재구성합니다.'],
          ['Regulatory trajectories', '규제 방향 분석', 'Trajectories that have not yet been announced.', '아직 발표되지 않은 규제 방향을 파악합니다.'],
          ['Fiscal arithmetic', '재정 여건 분석', 'The arithmetic that constrains sovereign behaviour, whatever the stated policy.', '표명된 정책과 별개로 국가의 선택을 제약하는 재정 여건을 분석합니다.'],
          ['Informal power structures', '비공식 권력 구조 분석', 'What published governance frameworks do not capture.', '공개된 거버넌스 체계에 나타나지 않는 권력 구조를 파악합니다.'],
          ['Demographic and resource constraints', '인구·자원 제약 분석', 'Pressures and dependencies over decadal horizons.', '인구 구조 변화와 자원 의존도를 10년 단위로 분석합니다.'],
          ['Boundaries of the possible', '가능 범위', 'The constraints within which outcomes must fall.', '결과가 형성될 수 있는 범위를 확정합니다.']
        ],
        glyphs: ['layers', 'route', 'balance', 'nodes', 'sequence', 'bounds']
      }
    },

    '/dispute-negotiation': {
      label: ['Dispute &amp; Negotiation', '분쟁·협상'],
      lead: ['Dispute resolution that begins long before the dispute: contractual architecture, evidential foundations, and governance mechanisms first, then dispute strategy and negotiation.',
        '분쟁 해결은 분쟁 이전에 시작됩니다. 계약 구조, 증거 기반, 거버넌스 장치를 먼저 설계하고, 분쟁이 발생하면 분쟁 대응 전략과 협상을 수행합니다.'],
      when: {
        items: [
          ['At the contracting stage, before any disagreement exists.', '분쟁이 발생하기 전, 계약을 체결하는 단계'],
          ['When a dispute has materialised and litigation is under consideration.', '분쟁이 현실화되어 소송을 검토하는 경우'],
          ['Where winning the legal argument and achieving the commercial objective diverge.', '법적 승소와 상업적 목적의 달성이 일치하지 않는 경우'],
          ['Multi-party negotiations across cultural, jurisdictional, and linguistic boundaries.', '문화, 국가, 언어의 경계를 넘는 다자간 협상']
        ],
        figure: 'fan',
        dial: {
          alt: 'Six paths fan out from a single point. As the dispute advances they close one by one until a single path remains.',
          axis: ['Courses still open', '남아 있는 선택지'],
          range: ['Stage of the dispute', '분쟁 진행 단계'],
          ends: [['Before', '분쟁 이전'], ['Litigation', '소송']],
          cuts: [0.2, 0.46, 0.75],
          stages: [['Contract design', '계약 설계'], ['Disagreement', '이견 발생'], ['Dispute materialised', '분쟁 현실화'], ['Litigation', '소송']],
          meter: ['Optionality preserved', '남은 선택지'],
          closes: [0.2, 0.46, 0.75, 9, 0.6, 0.33],
          caption: ['Dispute resolution begins long before the dispute.', '분쟁 해결은 분쟁 이전에 시작됩니다.'],
          demo: [0.9, 0.08], start: 90
        }
      },
      does: {
        figure: 'table',
        steps: [
          ['Structural design', '사전 구조 설계', 'Contractual architectures that allocate risk with precision, evidential foundations established before they are needed, and governance mechanisms that channel conflict toward resolution.', '리스크를 정밀하게 배분하는 계약 구조, 사전에 확보하는 증거 기반, 갈등을 해결로 유도하는 거버넌스 장치를 설계합니다.'],
          ['Evidential reconstruction', '증거 관계 재구성', 'The full evidential landscape, contractual, regulatory, and relational.', '계약, 규제, 관계 측면의 증거 관계를 빠짐없이 재구성합니다.'],
          ['Dispute strategy', '분쟁 대응 전략 수립', 'Leverage maximised and optionality preserved, with the commercial objective kept distinct from the legal argument.', '협상력을 극대화하고 선택지를 남겨 둡니다. 법적 쟁점의 승패와 상업적 목적의 달성을 구분해 판단합니다.'],
          ['Negotiation', '협상 수행', 'Asymmetric information managed across cultural, jurisdictional, and linguistic boundaries, through the formal table and the informal channels.', '문화, 국가, 언어의 경계를 넘어 정보 비대칭을 관리하며, 공식 협상과 비공식 소통 경로를 함께 운용합니다.']
        ],
        art: {
          alt: 'Two parties at a table. Beneath the table lie the contract, the evidence, and the governance mechanisms. Above it are the routes that remain open, and below it the informal channels.',
          labels: { a: ['Principal', '고객'], b: ['Counterparty', '상대방'], s1: ['Contract', '계약 구조'], s2: ['Evidence', '증거 기반'], s3: ['Governance', '거버넌스 장치'], land: ['Evidential landscape', '증거 관계'], lit: ['Litigation', '소송'], lev: ['Leverage', '협상력'], set: ['Settlement', '합의'], tab: ['Formal table', '공식 협상'], inf: ['Informal channels', '비공식 소통 경로'] }
        }
      },
      left: {
        items: [
          ['Contractual architecture', '계약 구조', 'Risk allocated with enough precision to keep disagreement narrow.', '이견의 폭을 좁히도록 리스크를 정밀하게 배분합니다.'],
          ['Evidential foundation', '증거 기반', 'Established before it is needed.', '필요한 시점 이전에 증거를 확보합니다.'],
          ['Governance mechanisms', '거버넌스 장치', 'Mechanisms that channel conflict toward resolution.', '갈등을 해결로 유도하는 장치를 마련합니다.'],
          ['Evidential landscape', '증거 관계 분석', 'Contractual, regulatory, and relational evidence, reconstructed in full.', '계약, 규제, 관계 측면의 증거를 빠짐없이 재구성합니다.'],
          ['Dispute strategy', '분쟁 대응 전략', 'Leverage maximised, optionality preserved.', '협상력을 극대화하고 선택지를 남겨 둡니다.'],
          ['Negotiation', '협상 수행', 'Conducted in Korean, English, and French.', '한국어, 영어, 프랑스어로 협상을 수행합니다.']
        ],
        glyphs: ['layers', 'scan', 'route', 'nodes', 'balance', 'meet']
      }
    },

    '/esg-governance': {
      label: ['ESG &amp; Governance', 'ESG·거버넌스'],
      lead: ['Governance architectures that satisfy institutional scrutiny through the substance of compliance, for companies seeking access to international capital markets.',
        '국제 자본시장 진입을 준비하는 기업을 위해, 기관투자자의 검증을 실질적으로 통과하는 거버넌스 구조를 설계합니다.'],
      when: {
        items: [
          ['Companies seeking access to international capital markets.', '국제 자본시장 진입을 준비하는 기업'],
          ['Where ESG credibility is a precondition of institutional engagement.', 'ESG 신뢰성이 기관투자자 협의의 전제 조건인 경우'],
          ['When an ESG audit must withstand adversarial examination.', 'ESG 감사가 엄격한 외부 검증을 견뎌야 하는 경우'],
          ['When audit findings call for structural remediation.', '감사 지적 사항에 구조적 시정이 필요한 경우']
        ],
        figure: 'load',
        load: {
          alt: 'A beam resting on four pillars under load. When a pillar is removed, the beam sags.',
          axis: ['Institutional scrutiny', '기관투자자의 검증'],
          pillars: [['Board independence', '이사회 독립성'], ['Audit integrity', '감사 절차의 신뢰성'], ['Aligned compensation', '성과 연동 임원 보수'], ['Whistleblower and grievance mechanisms', '내부신고·고충처리 제도']],
          count: ['Mechanisms in place', '작동 중인 장치'],
          states: [['Disclosure without accountability', '책임성 없는 공시'], ['Three points of failure', '취약 지점 3곳'], ['Two points of failure', '취약 지점 2곳'], ['One point of failure', '취약 지점 1곳'], ['Trust is structural', '신뢰가 구조로 작동']],
          meter: ['Structural trust', '구조화된 신뢰'],
          hint: ['Select a mechanism to remove or restore it.', '항목을 선택하면 해당 장치가 제거되거나 복원됩니다.'],
          caption: ['Governance is the condition under which trust becomes structural.', '거버넌스는 신뢰의 구조화입니다.']
        }
      },
      does: {
        figure: 'loop',
        steps: [
          ['Governance architecture review', '거버넌스 구조 진단', 'Board composition and independence, audit integrity, executive compensation, and whistleblower and grievance mechanisms.', '이사회 구성과 독립성, 감사 절차의 신뢰성, 임원 보수 체계, 내부신고·고충처리 제도를 진단합니다.'],
          ['ESG audit coordination', 'ESG 감사 조율', 'Audit processes that withstand adversarial examination, conducted by auditors with genuine independence.', '감사 절차가 엄격한 외부 검증을 견디는지, 감사인이 실질적 독립성을 갖추었는지 확인합니다.'],
          ['Structural remediation', '구조적 시정', 'Findings addressed through changes to structure.', '감사 지적 사항을 구조 개선으로 처리합니다.'],
          ['Institutional scrutiny', '기관투자자 검증 대응', 'Governance that fiduciary investors can verify for themselves.', '기관투자자가 직접 확인할 수 있는 수준으로 거버넌스를 정비합니다.']
        ],
        art: {
          alt: 'A cycle of four stages around a structure of four pillars: review, audit, remediation, scrutiny.',
          labels: { n1: ['Review', '구조 진단'], n2: ['Audit', 'ESG 감사'], n3: ['Remediation', '구조적 시정'], n4: ['Scrutiny', '투자자 검증'], c: ['Structural trust', '구조화된 신뢰'] }
        }
      },
      left: {
        items: [
          ['Board composition and independence', '이사회 구성과 독립성', 'The independence of the board&rsquo;s oversight function.', '이사회 감독 기능의 독립성을 확보합니다.'],
          ['Audit integrity', '감사 절차의 신뢰성', 'Audit processes, and the protection of those who conduct them.', '감사 절차를 정비하고 감사 수행자를 보호합니다.'],
          ['Executive compensation', '임원 보수 체계', 'Aligned with sustainable performance metrics.', '지속 가능한 성과 지표에 연동합니다.'],
          ['Whistleblower and grievance mechanisms', '내부신고·고충처리 제도', 'Mechanisms that function under pressure.', '압력이 가해지는 상황에서도 작동하도록 설계합니다.'],
          ['ESG audit coordination', 'ESG 감사 조율', 'Audits that withstand adversarial examination.', '엄격한 외부 검증을 견디는 감사가 되도록 조율합니다.'],
          ['Structural remediation', '구조적 시정', 'Findings addressed in structure.', '지적 사항을 구조 개선으로 처리합니다.']
        ],
        glyphs: ['gate', 'scan', 'balance', 'one', 'frame', 'loop']
      }
    },

    '/cross-border-transactions': {
      label: ['Cross-Border Transactions', '국경 간 거래'],
      lead: ['Transaction architectures that account for jurisdictional asymmetry from inception: technology transfer, joint ventures, and infrastructure concessions across Africa, the Middle East, and South and Southeast Asia.',
        '국가별 법·제도의 차이를 설계 단계부터 반영하는 거래 구조를 설계합니다. 아프리카, 중동, 남아시아와 동남아시아의 기술 이전, 합작 투자, 인프라 양허가 대상입니다.'],
      when: {
        items: [
          ['Technology transfer across jurisdictions with incompatible intellectual property regimes.', '지식재산권 제도가 서로 다른 국가 간의 기술 이전'],
          ['Joint ventures in Africa, the Middle East, and South and Southeast Asia.', '아프리카, 중동, 남아시아와 동남아시아에서의 합작 투자'],
          ['Infrastructure concessions in frontier markets.', '프런티어 시장의 인프라 양허 사업'],
          ['Where the formal legal framework diverges from the operative regulatory reality.', '공식 법률 체계와 실제 규제 현실이 다른 지역에서의 거래']
        ],
        figure: 'views',
        views: {
          alt: 'Two parties on either side of a border. Three transaction types, each with its own flows across the border.',
          border: ['Border', '국경'],
          tabs: [['Technology transfer', '기술 이전'], ['Joint venture', '합작 투자'], ['Infrastructure concession', '인프라 양허']],
          v: [
            { l: ['Originator', '기술 제공자'], r: ['Local operator', '현지 기술 도입자'], top: ['Phased transfer', '단계적 이전'], low: ['Licensing terms', '라이선스 조건'],
              pts: [['Intellectual property protection across incompatible regimes', '국가별 지식재산권 보호 구조'], ['Licensing terms that incentivise local adoption without surrendering proprietary advantage', '기술 우위를 유지하면서 현지 도입을 유인하는 라이선스 조건'], ['Phased transfer protocols over the full lifecycle', '계약 전 기간에 걸친 단계적 이전 절차']] },
            { l: ['Investor', '투자자'], r: ['Local partner', '현지 파트너'], top: ['Agreement', '주주간 계약'], c: ['Joint venture', '합작법인'], ll: ['Contribution', '출자'], rl: ['Contribution', '출자'],
              pts: [['Jurisdictional asymmetry accounted for from inception', '설계 단계부터 반영하는 국가별 법·제도의 차이'], ['Political risk embedded in contractual performance', '계약 이행에 내재된 정치적 리스크'], ['The distance between a signed agreement and an implemented one', '계약 체결과 실제 이행 사이의 간극']] },
            { l: ['Private capital', '민간 자본'], r: ['Host government', '투자유치국 정부'], top: ['Development finance', '개발금융기관'], c: ['Concession', '양허 사업'], ll: ['Returns', '수익 기대'], rl: ['Public interest', '공익 의무'],
              pts: [['Commercial, sovereign, and development finance perspectives within a single structure', '상업, 정부, 개발금융의 관점을 하나의 거래 구조에 통합'], ['Private return expectations and the public interest obligations of host governments', '민간 자본의 수익 기대와 투자유치국 정부의 공익 의무'], ['Imperatives designed to reinforce one another', '두 요구가 서로를 강화하는 구조']] }
          ],
          caption: ['Every border crossed is a jurisdiction entered.', '국경을 넘는 순간 세계관이 바뀝니다.']
        }
      },
      does: {
        figure: 'borders',
        steps: [
          ['Jurisdictional analysis', '국가별 법·제도 분석', 'Legal systems, regulatory expectations, and cultural assumptions made explicit at inception.', '법체계, 규제 환경, 문화적 전제의 차이를 거래 초기에 명시합니다.'],
          ['Transaction architecture', '거래 구조 설계', 'A structure that accounts for jurisdictional asymmetry from inception.', '국가별 법·제도의 차이를 반영해 거래 구조를 설계합니다.'],
          ['Alignment of interests', '이해관계 조정', 'Private return expectations and the public interest obligations of host governments, set to reinforce one another.', '민간 자본의 수익 기대와 투자유치국 정부의 공익 의무가 서로를 강화하도록 조정합니다.'],
          ['From signature to implementation', '체결 이후 이행 관리', 'The distance between a signed agreement and an implemented one, managed through relationships and institutional dynamics.', '계약 체결 이후 실제 이행에 이르기까지 관계와 제도 여건을 관리합니다.']
        ],
        art: {
          alt: 'Three jurisdictions separated by two borders, each with its own levels of law, regulation, and assumption. A single structure spans all three, and a line runs from signature to implementation.',
          labels: { ja: ['Jurisdiction A', '국가 A'], jb: ['Jurisdiction B', '국가 B'], jc: ['Jurisdiction C', '국가 C'], law: ['Legal system', '법체계'], reg: ['Regulation', '규제 환경'], prac: ['Assumptions', '문화적 전제'], arch: ['Transaction structure', '거래 구조'], pc: ['Private capital', '민간 자본'], hg: ['Host government', '투자유치국 정부'], sig: ['Signature', '계약 체결'], imp: ['Implementation', '이행'] }
        }
      },
      left: {
        items: [
          ['Transaction architecture', '거래 구조', 'Jurisdictional asymmetry accounted for from inception.', '설계 단계부터 국가별 법·제도의 차이를 반영합니다.'],
          ['Intellectual property protection', '지식재산권 보호 구조', 'Protection across jurisdictions with incompatible regimes.', '지식재산권 제도가 다른 여러 국가에 걸쳐 보호 구조를 설계합니다.'],
          ['Licensing terms', '라이선스 조건', 'Local adoption incentivised, proprietary advantage retained.', '현지 도입을 유인하면서 기술 우위를 유지하도록 조건을 정합니다.'],
          ['Phased transfer protocol', '단계적 이전 절차', 'Originator and local operator aligned over the full lifecycle.', '계약 전 기간에 걸쳐 기술 제공자와 현지 기술 도입자의 이해를 맞춥니다.'],
          ['Concession structure', '양허 사업 구조', 'Commercial, sovereign, and development finance perspectives in one structure.', '상업, 정부, 개발금융의 관점을 하나의 거래 구조에 통합합니다.'],
          ['Implementation management', '이행 관리', 'From a signed agreement to an implemented one.', '서명된 합의가 실제 이행에 이르도록 관리합니다.']
        ],
        glyphs: ['layers', 'gate', 'balance', 'steps', 'nodes', 'route']
      }
    }
  };

  var CH = [
    ['I', 'Mandates', '자문 대상', 'Mandates', '자문 대상'],
    ['II', 'Process', '수행 절차', 'Process', '수행 절차'],
    ['III', 'Deliverables', '산출물', 'Deliverables', '산출물'],
    ['IV', 'Principles', '수행 원칙', 'Principles', '수행 원칙']
  ];

  /* ── rendering (plain strings, so the same markup can later be placed in the page itself) ── */
  function bi(en, kr) { return '<p class="tlp-en">' + en + '</p><p class="tlp-kr">' + kr + '</p>'; }
  function head(n) {
    return '<div class="tlp-ch-head tlp-rv"><div class="tlp-label"><b>' + CH[n][0] + '</b></div>' +
      '<h3 class="tlp-h">' + CH[n][1] + '</h3><p class="tlp-hk">' + CH[n][2] + '</p></div>';
  }

  var GLYPH = {
    layers: '<svg class="tlp-gl g1" viewBox="0 0 64 64" aria-hidden="true"><path class="mv u" d="M12 22 32 13 52 22 32 31Z"/><path d="M12 32 32 23 52 32 32 41Z"/><path class="mv d a" d="M12 42 32 33 52 42 32 51Z"/></svg>',
    nodes: '<svg class="tlp-gl g2" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 33 15 19M32 33 48 15M32 33 51 46M32 33 20 50"/><path class="mv a" d="M15 19Q30 4 48 15"/><circle class="f" cx="32" cy="33" r="2.6"/><circle class="f" cx="15" cy="19" r="2"/><circle class="fa" cx="48" cy="15" r="2.2"/><circle class="f" cx="51" cy="46" r="2"/><circle class="f" cx="20" cy="50" r="2"/></svg>',
    sequence: '<svg class="tlp-gl g3" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 32H54M10 27V37M24.67 27V37M39.33 27V37M54 27V37"/><circle class="mv fa" cx="10" cy="32" r="3.2"/></svg>',
    meet: '<svg class="tlp-gl g4" viewBox="0 0 64 64" aria-hidden="true"><circle cx="25" cy="32" r="13"/><circle class="mv a" cx="39" cy="32" r="13"/></svg>',
    frame: '<svg class="tlp-gl g5" viewBox="0 0 64 64" aria-hidden="true" style="overflow:hidden"><path class="mv a" d="M-32 41q8-9 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0"/><path d="M19 14H45V50H19ZM19 25H45"/></svg>',
    one: '<svg class="tlp-gl g6" viewBox="0 0 64 64" aria-hidden="true"><circle class="f" cx="16" cy="16" r="1.6"/><circle class="f" cx="32" cy="16" r="1.6"/><circle class="f" cx="16" cy="32" r="1.6"/><circle class="f" cx="32" cy="32" r="1.6"/><circle class="f" cx="48" cy="32" r="1.6"/><circle class="f" cx="16" cy="48" r="1.6"/><circle class="f" cx="32" cy="48" r="1.6"/><circle class="f" cx="48" cy="48" r="1.6"/><circle class="mv a" cx="48" cy="16" r="5"/><circle class="fa" cx="48" cy="16" r="2.6"/></svg>',
    route: '<svg class="tlp-gl g7" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 48C24 48 22 20 34 20S46 40 54 18"/><path class="mv a" d="M10 48C24 48 22 20 34 20S46 40 54 18"/><circle class="f" cx="10" cy="48" r="2"/><circle class="fa" cx="54" cy="18" r="2.4"/></svg>',
    gate: '<svg class="tlp-gl g8" viewBox="0 0 64 64" aria-hidden="true"><path d="M24 14V50M40 14V50M14 50H50"/><circle class="mv fa" cx="12" cy="32" r="2.6"/></svg>',
    balance: '<svg class="tlp-gl g9" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 22V50M22 50H42"/><path class="mv a" d="M12 22H52"/><circle class="f" cx="32" cy="22" r="2"/></svg>',
    exit: '<svg class="tlp-gl g10" viewBox="0 0 64 64" aria-hidden="true"><path d="M40 26V16H14V48H40V38"/><path class="mv a" d="M24 32H54M48 27L54 32L48 37"/></svg>',
    bounds: '<svg class="tlp-gl g11" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 20L54 28L26 54Z"/><circle class="mv a" cx="31" cy="34" r="5"/><circle class="fa" cx="31" cy="34" r="2.6"/></svg>',
    loop: '<svg class="tlp-gl g12" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="18"/><path class="mv a" d="M32 14A18 18 0 0 1 50 32"/><circle class="f" cx="32" cy="32" r="2"/></svg>',
    steps: '<svg class="tlp-gl g13" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 50H24V38H38V26H52V14"/><circle class="mv fa" cx="17" cy="44" r="2.6"/></svg>',
    scan: '<svg class="tlp-gl g14" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 20H52M12 32H52M12 44H52"/><path class="mv a" d="M16 12V52"/></svg>'
  };

  function figCompound(c) {
    return '<figure class="tlp-chart" data-fig="compound">' +
      '<p class="tlp-axis">' + c.axis[0] + '<i>' + c.axis[1] + '</i></p>' +
      '<svg viewBox="0 0 520 250" role="img" aria-label="' + c.caption[0] + '">' +
      '<path class="borne fx"/><path class="gain fx"/>' +
      '<path class="ax" d="M8 236H512"/><path class="tick" d="M8 236v6M118.9 236v6M260 236v6M401.1 236v6M512 236v6"/>' +
      '<path class="curve" pathLength="1"/><path class="gain-line fx"/><path class="mark fx"/><circle class="dot fx" r="4.2"/></svg>' +
      '<input class="tlp-range" type="range" min="0" max="100" step="1" value="94" aria-label="' + c.range[0] + '">' +
      '<p class="tlp-ends"><span>' + c.ends[0][0] + ' · ' + c.ends[0][1] + '</span><span>' + c.ends[1][0] + ' · ' + c.ends[1][1] + '</span></p>' +
      '<div class="tlp-read" aria-live="polite">' +
      '<div><small>' + c.range[0] + '<i>' + c.range[1] + '</i></small><strong data-stage></strong></div>' +
      '<div><small>' + c.meter[0] + '<i>' + c.meter[1] + '</i></small><div class="tlp-meter"><span></span></div></div></div>' +
      '<figcaption class="tlp-cap">' + bi(c.caption[0], c.caption[1]) + '<span class="tlp-note">Illustrative <i>개념도</i></span></figcaption></figure>';
  }

  var TOPO = { C: [260, 262], B: [260, 96], R: [414, 190], X: [398, 366], L: [150, 378], S: [92, 204], M: [468, 112], P: [266, 446], J: [118, 120] };
  function figTopology(t) {
    var p = TOPO, s = '<div class="tlp-topo" data-fig="topology" data-step="1">' +
      '<svg viewBox="0 0 520 520" role="img" aria-label="' + t.alt + '">' +
      '<g class="l3"><circle class="ring" cx="260" cy="262" r="66"/><circle class="ring" cx="260" cy="262" r="130"/><circle class="ring" cx="260" cy="262" r="200"/>' +
      '<circle class="pulse p1" cx="260" cy="262" r="66"/><circle class="pulse p2" cx="260" cy="262" r="130"/><circle class="pulse p3" cx="260" cy="262" r="200"/>' +
      '<circle class="far" cx="118" cy="120" r="4"/></g>';
    ['B', 'R', 'X', 'L'].forEach(function (k) { s += '<path class="ln l1 draw" pathLength="1" d="M260 262L' + p[k][0] + ' ' + p[k][1] + '"/>'; });
    s += '<g class="l2"><path class="inf" d="M92 204Q255 116 414 190"/><path class="inf" d="M92 204Q84 306 150 378"/><path class="inf" d="M266 446Q352 442 398 366"/><path class="inf" d="M266 446Q190 446 150 378"/><path class="inf" d="M468 112L414 190"/>' +
      '<circle class="nd2" cx="92" cy="204" r="4"/><circle class="nd2" cx="468" cy="112" r="4"/><circle class="nd2" cx="266" cy="446" r="4"/></g>' +
      '<g class="l4"><rect class="frame" x="236" y="238" width="48" height="48"/><path class="way" pathLength="1" d="M414 190Q332 404 150 378Q92 318 92 204"/></g>';
    ['B', 'R', 'X', 'L'].forEach(function (k) { s += '<circle class="nd" cx="' + p[k][0] + '" cy="' + p[k][1] + '" r="4"/>'; });
    s += '<circle class="hub" cx="260" cy="262" r="9"/><circle class="hub-dot" cx="260" cy="262" r="2.6"/></svg>';
    var L = [['hub', 260, 294, ''], ['B', 246, 82, ' r'], ['R', 416, 204, ' l'], ['X', 392, 380, ' l'], ['L', 146, 392, ' r'],
      ['S', 106, 194, ' l g l2'], ['M', 504, 98, ' r t g l2'], ['P', 266, 459, ' g l2'], ['J', 118, 133, ' l3']];
    L.forEach(function (l) {
      s += '<p class="lb' + l[3] + '" style="left:' + (l[1] / 5.2).toFixed(2) + '%;top:' + (l[2] / 5.2).toFixed(2) + '%">' + t.labels[l[0]][0] + '<i>' + t.labels[l[0]][1] + '</i></p>';
    });
    [[1, 436, 156], [2, 126, 346], [3, 66, 172]].forEach(function (n) {
      s += '<p class="lb n l4" style="left:' + (n[1] / 5.2).toFixed(2) + '%;top:' + (n[2] / 5.2).toFixed(2) + '%">' + n[0] + '</p>';
    });
    return s + '</div>';
  }

  /* ── figures for the other practices ── */
  function f1(n) { return String(Math.round(n * 10) / 10); }
  function rng(seed) { var s = seed; return function () { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
  function note() { return '<span class="tlp-note">Illustrative <i>개념도</i></span>'; }

  /* I · a figure driven by one slider: the slider sets --p (0 to 1) on the figure and the drawing follows it in CSS */
  function figDial(type, c, art, extra) {
    return '<figure class="tlp-chart tlp-dial d-' + type + '" data-fig="dial" style="--p:' + (c.start / 100) + '">' +
      '<p class="tlp-axis">' + c.axis[0] + '<i>' + c.axis[1] + '</i></p>' +
      '<div class="tlp-art">' + art + '</div>' +
      '<input class="tlp-range" type="range" min="0" max="100" step="1" value="' + c.start + '" aria-label="' + c.range[0] + '">' +
      '<p class="tlp-ends"><span>' + c.ends[0][0] + ' · ' + c.ends[0][1] + '</span><span>' + c.ends[1][0] + ' · ' + c.ends[1][1] + '</span></p>' +
      (extra || '') +
      '<div class="tlp-read" aria-live="polite">' +
      '<div><small>' + c.range[0] + '<i>' + c.range[1] + '</i></small><strong data-stage></strong></div>' +
      '<div><small>' + c.meter[0] + '<i>' + c.meter[1] + '</i></small><div class="tlp-meter"><span></span></div></div></div>' +
      '<figcaption class="tlp-cap">' + bi(c.caption[0], c.caption[1]) + note() + '</figcaption></figure>';
  }

  /* 02 · scattered points settle into a lattice; capital flows once the lattice stands */
  function artOrder(c) {
    var R = rng(11), x0 = 150, y0 = 49, gx = 44, gy = 50.5, i, j, cx, cy, dx, dy,
      s = '<svg viewBox="0 0 520 250" role="img" aria-label="' + c.alt + '"><g class="ol">';
    for (j = 0; j < 4; j++) s += '<path d="M' + x0 + ' ' + f1(y0 + gy * j) + 'H' + (x0 + gx * 5) + '"/>';
    for (i = 0; i < 6; i++) s += '<path d="M' + (x0 + gx * i) + ' ' + y0 + 'V' + f1(y0 + gy * 3) + '"/>';
    s += '</g><g class="of">';
    for (j = 0; j < 4; j++) s += '<path d="M8 ' + f1(y0 + gy * j) + 'H512"/>';
    s += '</g>';
    for (j = 0; j < 4; j++) for (i = 0; i < 6; i++) {
      cx = x0 + gx * i; cy = y0 + gy * j;
      dx = Math.round((R() - 0.5) * 250); dy = Math.round((R() - 0.5) * 150);
      dx = Math.max(14 - cx, Math.min(506 - cx, dx)); dy = Math.max(12 - cy, Math.min(238 - cy, dy));
      s += '<circle class="od" cx="' + cx + '" cy="' + f1(cy) + '" r="3" style="--dx:' + dx + 'px;--dy:' + f1(dy) + 'px"/>';
    }
    return s + '</svg>';
  }

  /* 03 · a flat grid; relief appears beneath it as the analysis deepens */
  function blob(cx, cy, r, seed) {
    var R = rng(seed), n = 9, P = [], i, a, rr, d;
    for (i = 0; i < n; i++) { a = Math.PI * 2 * i / n; rr = r * (0.78 + R() * 0.44); P.push([cx + Math.cos(a) * rr * 1.35, cy + Math.sin(a) * rr]); }
    d = 'M' + f1(P[0][0]) + ' ' + f1(P[0][1]);
    for (i = 0; i < n; i++) {
      var p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
      d += 'C' + f1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f1(p2[0]) + ' ' + f1(p2[1]);
    }
    return d + 'Z';
  }
  function artTerrain(c) {
    var i, F = [[118, 152, 56, 3], [286, 92, 50, 8], [408, 168, 54, 5]], marks = '',
      s = '<svg viewBox="0 0 520 250" role="img" aria-label="' + c.alt + '"><g class="tg"><rect x="0.5" y="0.5" width="519" height="249"/>';
    for (i = 1; i < 8; i++) s += '<path d="M' + i * 65 + ' 0V250"/>';
    for (i = 1; i < 4; i++) s += '<path d="M0 ' + i * 62.5 + 'H520"/>';
    s += '</g>';
    F.forEach(function (ft, n) {
      var t = c.legend[n][0];
      s += '<g class="tf" style="--t:' + t + '">' + [1, 0.66, 0.34].map(function (k, m) { return '<path' + (m === 2 ? ' class="in"' : '') + ' d="' + blob(ft[0], ft[1], ft[2] * k, ft[3]) + '"/>'; }).join('') + '</g>';
      marks += '<p class="lb n tn" style="--t:' + t + ';left:' + (ft[0] / 5.2).toFixed(2) + '%;top:' + (ft[1] / 2.5).toFixed(2) + '%">' + (n + 1) + '</p>';
    });
    return s + '</svg>' + marks;
  }
  function legend(items, cls) {
    return '<ol class="tlp-leg' + (cls ? ' ' + cls : '') + '">' + items.map(function (l, n) {
      return '<li' + (typeof l[0] === 'number' ? ' style="--t:' + l[0] + '"' : '') + '><b>' + (n + 1) + '</b><div>' + bi(l[l.length - 2], l[l.length - 1]) + '</div></li>';
    }).join('') + '</ol>';
  }

  /* 04 · six courses of action from one point; they close as the dispute advances */
  function artFan(c) {
    var ys = [25, 65, 105, 145, 185, 225], s = '<svg viewBox="0 0 520 250" role="img" aria-label="' + c.alt + '">';
    ys.forEach(function (y, n) {
      var d = 'M40 125C200 125 300 ' + y + ' 480 ' + y;
      s += '<g class="fbr" style="--t:' + c.closes[n] + '"><path class="fb" d="' + d + '"/><circle class="fe" cx="480" cy="' + y + '" r="3"/></g>';
      if (c.closes[n] > 1) s += '<path class="fg" d="' + d + '"/>';
    });
    return s + '<path class="fm" d="M40 6V244"/><circle class="fo" cx="40" cy="125" r="5"/></svg>';
  }

  /* 05 · a beam on four pillars; each pillar can be removed and restored */
  function figLoad(c) {
    var xs = [110, 210, 310, 410], s = '<figure class="tlp-chart tlp-load is-whole" data-fig="load">' +
      '<p class="tlp-axis">' + c.axis[0] + '<i>' + c.axis[1] + '</i></p>' +
      '<svg viewBox="0 0 520 226" role="img" aria-label="' + c.alt + '"><g class="lw">';
    [70, 160, 260, 360, 450].forEach(function (x) { s += '<path d="M' + x + ' 12V52M' + (x - 5) + ' 45L' + x + ' 52L' + (x + 5) + ' 45"/>'; });
    s += '</g><path class="lg" d="M40 206H480"/>';
    xs.forEach(function (x) { s += '<path class="lpv"/><path class="lpb" d="M' + (x - 14) + ' 206H' + (x + 14) + '"/>'; });
    s += '<path class="lbm"/></svg><ul class="tlp-tog">';
    c.pillars.forEach(function (p, i) { s += '<li><button type="button" class="tlp-tog-b" data-i="' + i + '" aria-pressed="true"><b>0' + (i + 1) + '</b><span>' + p[0] + '<i>' + p[1] + '</i></span></button></li>'; });
    return s + '</ul><p class="tlp-hint">' + c.hint[0] + '<i>' + c.hint[1] + '</i></p>' +
      '<div class="tlp-read" aria-live="polite"><div><small>' + c.count[0] + '<i>' + c.count[1] + '</i></small><strong data-stage></strong></div>' +
      '<div><small>' + c.meter[0] + '<i>' + c.meter[1] + '</i></small><div class="tlp-meter"><span></span></div></div></div>' +
      '<figcaption class="tlp-cap">' + bi(c.caption[0], c.caption[1]) + note() + '</figcaption></figure>';
  }

  /* 06 · two parties on either side of a border; three transaction types */
  function figViews(c) {
    var W = 520, H = 356, s, lb = '';
    function L(t, x, y, cls) { return '<p class="lb ' + cls + '" style="left:' + (x / W * 100).toFixed(2) + '%;top:' + (y / H * 100).toFixed(2) + '%">' + t[0] + '<i>' + t[1] + '</i></p>'; }
    s = '<figure class="tlp-chart tlp-views" data-fig="views" data-view="1"><div class="tlp-seg" role="tablist">';
    c.tabs.forEach(function (t, i) { s += '<button type="button" role="tab" class="tlp-seg-b" data-view="' + (i + 1) + '" aria-selected="' + (i === 0) + '">' + t[0] + '<i>' + t[1] + '</i></button>'; });
    s += '</div><div class="tlp-art"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + c.alt + '">' +
      '<path class="vb" d="M260 58V348"/><g transform="translate(0 20)">' +
      '<g class="v1"><path class="vl" d="M72 126H448"/><path class="vt" d="M160 120V132M360 120V132"/><path class="vg vm" d="M72 126H448"/><rect class="vf" x="247" y="113" width="26" height="26"/><path class="vl vd" d="M460 131V236H60V131"/></g>' +
      '<g class="v2"><path class="vl" d="M72 126H448"/><path class="vl" d="M60 131V246H246M460 131V246H274"/><rect class="vf vfill" x="247" y="233" width="26" height="26"/></g>' +
      '<g class="v3"><path class="vl" d="M60 131V246H246M460 131V246H274M260 131V232"/><path class="vg vm" d="M60 131V246H246"/><path class="vg vm" d="M460 131V246H274"/><circle class="vn" cx="260" cy="126" r="5"/><rect class="vf vfill" x="247" y="233" width="26" height="26"/></g>' +
      '<circle class="vn" cx="60" cy="126" r="5"/><circle class="vn h" cx="460" cy="126" r="5"/></g></svg>';
    lb += L(c.border, 260, 4, 'q one');
    c.v.forEach(function (v, i) {
      var k = 'v' + (i + 1);
      lb += L(v.l, 8, 160, 'l bgc ' + k) + L(v.r, 512, 160, 'r bgc ' + k) + L(v.top, 260, 126, 't bgc ' + k);
      if (v.low) lb += L(v.low, 260, 264, 'bgc ' + k);
      if (v.c) lb += L(v.c, 260, 288, 'bgc g ' + k) + L(v.ll, 188, 274, 'r ' + k) + L(v.rl, 332, 274, 'l ' + k);
    });
    s += lb + '</div><div class="tlp-vpts">' + c.v.map(function (v, i) { return legend(v.pts, 'is-plain v' + (i + 1)); }).join('') + '</div>' +
      '<figcaption class="tlp-cap">' + bi(c.caption[0], c.caption[1]) + note() + '</figcaption></figure>';
    return s;
  }

  /* II · staged figures: elements carry f2 to f4 (shown from that step on) or o1 to o4 (shown at that step only) */
  function stg(type, H, alt, inner, labels) {
    return '<div class="tlp-topo t-' + type + '" data-fig="staged" data-step="1" style="aspect-ratio:520/' + H + '"><svg viewBox="0 0 520 ' + H + '" role="img" aria-label="' + alt + '">' + inner + '</svg>' + labels + '</div>';
  }
  function SL(t, x, y, H, cls) { return '<p class="lb' + (cls ? ' ' + cls : '') + '" style="left:' + (x / 5.2).toFixed(2) + '%;top:' + (y / H * 100).toFixed(2) + '%">' + t[0] + '<i>' + t[1] + '</i></p>'; }
  function nodes(P, gold) {
    var s = '';
    P.forEach(function (p, n) {
      s += '<circle class="dh" cx="' + p[0] + '" cy="' + p[1] + '" r="5"/><circle class="' + (n === gold ? 'dg' : 'dn') + (n ? ' f' + (n + 1) : '') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="5"/><circle class="rg o' + (n + 1) + '" cx="' + p[0] + '" cy="' + p[1] + '" r="11"/>';
    });
    return s;
  }

  /* 02 · the arc from positioning to term sheet */
  function figArc(a) {
    var H = 440, l = a.labels, P = [[48, 360], [190, 306], [334, 178], [474, 76]], C = [[134, 360], [249, 249], [406, 118]], seg = [], tail = [], i, s;
    for (i = 0; i < 3; i++) { tail.push('Q' + C[i][0] + ' ' + C[i][1] + ' ' + P[i + 1][0] + ' ' + P[i + 1][1]); seg.push('M' + P[i][0] + ' ' + P[i][1] + tail[i]); }
    s = '<rect class="ar" x="30" y="24" width="232" height="396"/><path class="kf kd" d="M262 52V420"/>' +
      '<path class="kf kd" d="' + seg[0] + tail[1] + tail[2] + '"/>' +
      '<path class="k dw f2" pathLength="1" d="' + seg[0] + '"/><path class="k dw f3" pathLength="1" d="' + seg[1] + '"/><path class="kg dw f4" pathLength="1" d="' + seg[2] + '"/>' +
      '<path class="kg km f4" d="' + seg[0] + tail[1] + '"/>' + nodes(P, 3);
    return stg('arc', H, a.alt, s, SL(l.band, 44, 40, H, 'l q') + SL(l.meet, 262, 46, H, 't q') + SL(l.n1, 40, 378, H, 'l') + SL(l.n2, 204, 316, H, 'l') + SL(l.n3, 346, 190, H, 'l') + SL(l.n4, 486, 58, H, 'r t'));
  }

  /* 03 · three structural constraints and the region they enclose */
  function figBounds(a) {
    var H = 520, l = a.labels, A = [150, 128], B = [424, 206], Cc = [226, 410], R = rng(23), s = '', i, x, y;
    /* 이름표가 놓이는 자리(휴대폰 폭 기준으로 넉넉히)에는 점을 찍지 않는다 */
    var NO = [[204, 320, 234, 312], [286, 418, 96, 156], [396, 520, 292, 354], [0, 142, 236, 306], [126, 326, 450, 512]];
    function side(p, q, r) { return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); }
    function inside(pt) { var d1 = side(A, B, pt), d2 = side(B, Cc, pt), d3 = side(Cc, A, pt); return (d1 > 0 && d2 > 0 && d3 > 0) || (d1 < 0 && d2 < 0 && d3 < 0); }
    function ext(p, q, k) { var dx = q[0] - p[0], dy = q[1] - p[1]; return 'M' + f1(p[0] - dx * k) + ' ' + f1(p[1] - dy * k) + 'L' + f1(q[0] + dx * k) + ' ' + f1(q[1] + dy * k); }
    for (i = 0; i < 34; i++) { x = Math.round(50 + R() * 420); y = Math.round(72 + R() * 396); if (NO.some(function (b) { return x > b[0] && x < b[1] && y > b[2] && y < b[3]; })) continue; s += '<circle class="bd' + (inside([x, y]) ? '' : ' out') + '" cx="' + x + '" cy="' + y + '" r="2.4"/>'; }
    s += '<path class="k dw f2" pathLength="1" d="' + ext(A, B, 0.14) + '"/><path class="k dw f2" pathLength="1" style="transition-delay:.35s" d="' + ext(B, Cc, 0.14) + '"/><path class="k dw f2" pathLength="1" style="transition-delay:.7s" d="' + ext(Cc, A, 0.14) + '"/>' +
      '<path class="ar f3" d="M' + A + 'L' + B + 'L' + Cc + 'Z"/><path class="kg dw f3" pathLength="1" d="M' + A + 'L' + B + 'L' + Cc + 'Z"/>' +
      '<g class="f4"><circle class="rg pl" cx="262" cy="250" r="6"/><circle class="dg" cx="262" cy="250" r="5"/></g>';
    return stg('bounds', H, a.alt, s, SL(l.field, 260, 22, H, 'q o1') + SL(l.a, 352, 152, H, 't f2') + SL(l.b, 512, 300, H, 'r f2') + SL(l.c, 8, 248, H, 'l f2') + SL(l.zone, 226, 458, H, 'g f3') + SL(l.d, 262, 262, H, 'f4'));
  }

  /* 04 · the table, what lies beneath it, and the routes above it */
  function figTable(a) {
    var H = 480, l = a.labels, s =
      '<path class="k" d="M40 220H480"/>' +
      '<path class="k dw f1" pathLength="1" d="M50 262H176"/><path class="k dw f1" pathLength="1" style="transition-delay:.3s" d="M50 322H176"/><path class="k dw f1" pathLength="1" style="transition-delay:.6s" d="M50 382H176"/>' +
      '<g class="f2"><path class="k kd" d="M344 262H470M344 322H470M344 382H470"/><path class="kf" d="M362 220V382M407 220V382M452 220V382"/></g>' +
      '<g class="f3"><path class="k kd" d="M142 150H248"/><path class="k kd" d="M136 140Q176 72 250 66"/><path class="kf kd" d="M270 66Q344 72 384 140"/><circle class="dh" cx="260" cy="66" r="5"/><circle class="rg" cx="130" cy="150" r="12"/><circle class="dh" cx="260" cy="150" r="5"/></g>' +
      '<g class="f4"><path class="k dw f4" pathLength="1" d="M142 150H254"/><path class="k dw f4" pathLength="1" d="M378 150H266"/><circle class="dg" cx="260" cy="150" r="5"/><circle class="rg pl" cx="260" cy="150" r="6"/><path class="kg km" d="M130 224C150 330 370 330 390 224"/></g>' +
      '<circle class="dn" cx="130" cy="150" r="5"/><circle class="dh" cx="390" cy="150" r="5"/>';
    return stg('table', H, a.alt, s,
      SL(l.a, 128, 132, H, 'r t') + SL(l.b, 392, 132, H, 'l t') + SL(l.tab, 260, 212, H, 't q u2') +
      SL(l.s1, 50, 268, H, 'l') + SL(l.s2, 50, 328, H, 'l') + SL(l.s3, 50, 388, H, 'l') +
      SL(l.land, 407, 392, H, 'f2') + SL(l.lit, 260, 52, H, 't f3') + SL(l.lev, 112, 152, H, 'r g f3') + SL(l.set, 260, 162, H, 'f3') + SL(l.inf, 260, 232, H, 'g f4'));
  }

  /* 05 · the cycle of review, audit, remediation and scrutiny */
  function figLoop(a) {
    var H = 520, l = a.labels, N = [[260, 112], [410, 262], [260, 412], [110, 262]], frame = 'M214 232H306M214 288H306M228 232V288M250 232V288M270 232V288M292 232V288', s =
      '<circle class="kf kd" cx="260" cy="262" r="150"/>' +
      '<path class="k dw f2" pathLength="1" d="M260 112A150 150 0 0 1 410 262"/><path class="k dw f3" pathLength="1" d="M410 262A150 150 0 0 1 260 412"/><path class="k dw f4" pathLength="1" d="M260 412A150 150 0 0 1 110 262"/><path class="kg dw f4" pathLength="1" style="transition-delay:1.1s" d="M110 262A150 150 0 0 1 260 112"/>' +
      '<path class="kf" d="' + frame + '"/><path class="kg f4" d="' + frame + '"/>' + nodes(N, 3);
    return stg('loop', H, a.alt, s, SL(l.n1, 260, 96, H, 't') + SL(l.n2, 512, 278, H, 'r') + SL(l.n3, 260, 428, H) + SL(l.n4, 8, 278, H, 'l') + SL(l.c, 260, 300, H, 'g f4'));
  }

  /* 06 · three jurisdictions, one structure, and the line from signature to implementation */
  function figBorders(a) {
    var H = 560, l = a.labels, Z = [[30, 166, [150, 232, 314]], [206, 314, [128, 262, 296]], [354, 490, [182, 214, 332]]], k, z,
      s = '<path class="kf kd" d="M186 56V410M334 56V410"/>';
    for (k = 0; k < 3; k++) {
      for (z = 0; z < 3; z++) s += '<path class="k dw f1" pathLength="1" style="transition-delay:' + (0.2 * z + 0.15 * k).toFixed(2) + 's" d="M' + Z[z][0] + ' ' + Z[z][2][k] + 'H' + Z[z][1] + '"/>';
      s += '<path class="kf" d="M' + Z[0][1] + ' ' + Z[0][2][k] + 'L' + Z[1][0] + ' ' + Z[1][2][k] + 'M' + Z[1][1] + ' ' + Z[1][2][k] + 'L' + Z[2][0] + ' ' + Z[2][2][k] + '"/>';
    }
    s += '<path class="kg dw f2" pathLength="1" d="M16 66H504V356H16Z"/>' +
      '<g class="f3"><path class="k" d="M60 430H248M460 430H272"/><path class="k" d="M240 425L248 430L240 435M280 425L272 430L280 435"/><circle class="dg" cx="260" cy="430" r="5"/></g>' +
      '<path class="kf" d="M60 498H460"/><path class="kg dw f4" pathLength="1" d="M60 498H460"/><circle class="dn" cx="60" cy="498" r="4"/><circle class="dh" cx="460" cy="498" r="5"/>' +
      '<g class="f4"><circle class="dg" cx="460" cy="498" r="5"/><circle class="rg pl" cx="460" cy="498" r="6"/></g>';
    return stg('borders', H, a.alt, s,
      SL(l.ja, 98, 6, H, 'q') + SL(l.jb, 260, 6, H, 'q') + SL(l.jc, 422, 6, H, 'q') +
      SL(l.law, 30, 144, H, 'l t') + SL(l.reg, 30, 226, H, 'l t') + SL(l.prac, 30, 308, H, 'l t') +
      SL(l.arch, 260, 362, H, 'g f2') + SL(l.pc, 60, 438, H, 'l f3') + SL(l.hg, 460, 438, H, 'r f3') + SL(l.sig, 52, 506, H, 'l') + SL(l.imp, 468, 506, H, 'r'));
  }

  var FIG1 = {
    compound: function (d) { return figCompound(d.when.compound); },
    order: function (d) { return figDial('order', d.when.dial, artOrder(d.when.dial)); },
    terrain: function (d) { return figDial('terrain', d.when.dial, artTerrain(d.when.dial), legend(d.when.dial.legend)); },
    fan: function (d) { return figDial('fan', d.when.dial, artFan(d.when.dial)); },
    load: function (d) { return figLoad(d.when.load); },
    views: function (d) { return figViews(d.when.views); }
  };
  var FIG2 = {
    topology: function (d) { return figTopology(d.does.topology); },
    arc: function (d) { return figArc(d.does.art); },
    bounds: function (d) { return figBounds(d.does.art); },
    table: function (d) { return figTable(d.does.art); },
    loop: function (d) { return figLoop(d.does.art); },
    borders: function (d) { return figBorders(d.does.art); }
  };

  function render(d, thesis) {
    var h = '';
    /* hero */
    h += '<section class="tlp-sec tlp-hero"><div class="tlp-in">' +
      '<div class="tlp-label tlp-rv">' + d.label[0] + ' <i>' + d.label[1] + '</i></div>' +
      '<div class="tlp-hero-grid"><div class="tlp-rv"><h2 class="tlp-thesis">' + thesis[0] + '</h2><p class="tlp-thesis-k">' + thesis[1] + '</p></div>' +
      '<div class="tlp-lead tlp-rv">' + bi(d.lead[0], d.lead[1]) + '</div></div>' +
      '<ol class="tlp-toc tlp-rv">' + CH.map(function (c, i) {
        return '<li><a href="#tlp-' + (i + 1) + '"><b>' + c[0] + '</b><span>' + c[3] + '</span><i>' + c[4] + '</i></a></li>';
      }).join('') + '</ol></div></section>';
    /* I */
    h += '<section class="tlp-sec has-rule" id="tlp-1"><div class="tlp-in"><div class="tlp-rule"></div><div class="tlp-ch-grid">' + head(0) +
      '<div class="tlp-ch-fig tlp-rv">' + FIG1[d.when.figure](d) + '</div>' +
      '<div class="tlp-ch-body tlp-rv"><ol class="tlp-list">' + d.when.items.map(function (i) { return '<li><div>' + bi(i[0], i[1]) + '</div></li>'; }).join('') + '</ol></div>' +
      '</div></div></section>';
    /* II */
    h += '<section class="tlp-sec is-dark" id="tlp-2"><div class="tlp-in"><div class="tlp-ch-grid">' + head(1) +
      '<div class="tlp-ch-fig tlp-rv">' + FIG2[d.does.figure](d) + '</div>' +
      '<div class="tlp-ch-body tlp-rv"><ol class="tlp-steps">' + d.does.steps.map(function (s, i) {
        return '<li><button type="button" class="tlp-step" data-step="' + (i + 1) + '" aria-pressed="' + (i === 0) + '"><b>0' + (i + 1) + '</b><span><strong>' + s[0] + '<i>' + s[1] + '</i></strong>' +
          '<span class="more"><span><span class="tlp-en" style="display:block">' + s[2] + '</span><span class="tlp-kr" style="display:block">' + s[3] + '</span></span></span></span></button></li>';
      }).join('') + '</ol></div></div></div></section>';
    /* III */
    h += '<section class="tlp-sec" id="tlp-3"><div class="tlp-in"><div class="tlp-ch-grid is-wide">' + head(2) +
      '<div class="tlp-ch-fig tlp-rv"><ul class="tlp-ins">' + d.left.items.map(function (it, i) {
        return '<li><button type="button" class="tlp-in-b" aria-pressed="false"><span class="top">' + GLYPH[d.left.glyphs[i]] + '<b>0' + (i + 1) + '</b></span>' +
          '<span><strong>' + it[0] + '</strong><em>' + it[1] + '</em><span class="tlp-en" style="display:block">' + it[2] + '</span><span class="tlp-kr" style="display:block">' + it[3] + '</span></span></button></li>';
      }).join('') + '</ul></div></div></div></section>';
    /* IV */
    h += '<section class="tlp-sec is-dark" id="tlp-4"><div class="tlp-in"><div class="tlp-ch-grid is-wide">' + head(3) +
      '<div class="tlp-ch-fig tlp-rv"><ul class="tlp-ways">' + WAYS.map(function (w) {
        return '<li><strong>' + w[0] + '</strong><em>' + w[1] + '</em>' + bi(w[2], w[3]) + '</li>';
      }).join('') + '</ul>' +
      '<div class="tlp-enq"><small>Enquiries <i>문의</i></small><a href="mailto:consult@troislions.com">consult@troislions.com</a><span>한국어 · English · Français</span></div></div>' +
      '</div></div></section>';
    /* statement: the page's own text is moved in here */
    h += '<section class="tlp-sec" id="tlp-statement"><div class="tlp-in"><div class="tlp-label tlp-rv">Statement <i>업무 소개</i></div>' +
      '<div class="tlp-st tlp-rv"><div class="tlp-st-en"></div><div class="tlp-st-kr"></div></div></div></section>';
    return h;
  }

  /* ── behaviour ── */
  function onView(el, enter, leave) {
    if (!('IntersectionObserver' in window)) { enter(); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) enter(); else if (leave) leave(); });
    }, { threshold: 0.3 }).observe(el);
  }

  function compound(fig, c) {
    var svg = fig.querySelector('svg'), q = function (s) { return svg.querySelector(s); };
    var range = fig.querySelector('.tlp-range'), stage = fig.querySelector('[data-stage]'), meter = fig.querySelector('.tlp-meter span');
    var X0 = 8, X1 = 512, YB = 236, YT = 18, K = 3, E = Math.exp(K) - 1;
    function f(x) { return (Math.exp(K * x) - 1) / E; }
    function F(x) { return ((Math.exp(K * x) - 1) / K - x) / E; }
    function px(x) { return (X0 + (X1 - X0) * x).toFixed(1); }
    function py(v) { return (YB - (YB - YT) * v).toFixed(1); }
    function pts(a, b) { var s = '', n = 48, i, x; for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; s += (i ? 'L' : 'M') + px(x) + ' ' + py(f(x)); } return s; }
    q('.curve').setAttribute('d', pts(0, 1));
    var last = -1;
    function set(p) {
      p = Math.max(0, Math.min(1, p));
      q('.borne').setAttribute('d', pts(0, p) + 'L' + px(p) + ' ' + YB + 'L' + px(0) + ' ' + YB + 'Z');
      q('.gain').setAttribute('d', pts(p, 1) + 'L' + px(1) + ' ' + YB + 'L' + px(p) + ' ' + YB + 'Z');
      q('.gain-line').setAttribute('d', pts(p, 1));
      q('.mark').setAttribute('d', 'M' + px(p) + ' ' + (YB + 6) + 'V' + py(f(p)));
      q('.dot').setAttribute('cx', px(p)); q('.dot').setAttribute('cy', py(f(p)));
      meter.style.width = (100 * (F(1) - F(p)) / F(1)).toFixed(1) + '%';
      var i = p < 0.22 ? 0 : p < 0.5 ? 1 : p < 0.78 ? 2 : 3;
      if (i !== last) { last = i; stage.innerHTML = c.stages[i][0] + '<i>' + c.stages[i][1] + '</i>'; range.setAttribute('aria-valuetext', c.stages[i][0]); }
    }
    var touched = false, raf = 0;
    function user() { touched = true; if (raf) cancelAnimationFrame(raf); }
    range.addEventListener('input', function () { user(); set(range.value / 100); });
    range.addEventListener('pointerdown', user);
    range.addEventListener('keydown', user);
    set(0.94);
    var shown = false;
    onView(fig, function () {
      if (shown) return; shown = true;
      fig.classList.add('is-in');
      if (CALM) { range.value = 18; set(0.18); return; }
      setTimeout(function () {
        if (touched) return;
        var t0 = 0, A = 0.94, B = 0.18, D = 2600;
        (function step(t) {
          if (touched) return;
          if (!t0) t0 = t;
          var k = Math.min(1, (t - t0) / D), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, p = A + (B - A) * e;
          range.value = Math.round(p * 100); set(p);
          if (k < 1) raf = requestAnimationFrame(step);
        })(performance.now());
      }, 1500);
    });
  }

  function topology(sec) {
    var fig = sec.querySelector('.tlp-topo'), list = sec.querySelector('.tlp-steps'), btns = [].slice.call(sec.querySelectorAll('.tlp-step'));
    var cur = 1, timer = 0, touched = false, visible = false;
    function press(n) { btns.forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-step') === n)); }); }
    function go(n) { cur = n; fig.setAttribute('data-step', n); press(n); }
    /* 단계가 바뀌어도 구역의 높이가 흔들리지 않게, 가장 긴 상태의 높이를 미리 잡아 둔다 */
    function hold() {
      list.style.minHeight = ''; list.classList.add('is-measuring');
      var max = 0, n;
      for (n = 1; n <= btns.length; n++) { press(n); max = Math.max(max, list.offsetHeight); }
      press(cur); void list.offsetHeight; list.classList.remove('is-measuring');
      list.style.minHeight = max + 'px';
    }
    var rz = 0;
    window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(hold, 200); });
    window.addEventListener('load', hold);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(hold);
    hold();
    function tick() { clearInterval(timer); if (CALM || touched || !visible) return; timer = setInterval(function () { go(cur % 4 + 1); }, 4600); }
    btns.forEach(function (b) { b.addEventListener('click', function () { touched = true; clearInterval(timer); go(+b.getAttribute('data-step')); }); });
    onView(fig, function () { fig.classList.add('is-in'); visible = true; tick(); }, function () { visible = false; clearInterval(timer); });
  }

  function instruments(sec) {
    var list = sec.querySelector('.tlp-ins'), btns = [].slice.call(list.querySelectorAll('.tlp-in-b'));
    var cur = -1, timer = 0, touched = false, visible = false;
    function go(n) { cur = n; btns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === n)); }); }
    function tick() { clearInterval(timer); if (CALM || touched || !visible) return; if (cur < 0) go(0); timer = setInterval(function () { go((cur + 1) % btns.length); }, 3200); }
    btns.forEach(function (b, i) { b.addEventListener('click', function () { touched = true; clearInterval(timer); go(cur === i ? -1 : i); }); });
    onView(list, function () { visible = true; tick(); }, function () { visible = false; clearInterval(timer); });
  }

  /* a figure driven by one slider */
  function dial(fig, c) {
    var range = fig.querySelector('.tlp-range'), stage = fig.querySelector('[data-stage]'), meter = fig.querySelector('.tlp-meter span');
    var last = -1, touched = false, raf = 0;
    function set(p) {
      p = Math.max(0, Math.min(1, p));
      fig.style.setProperty('--p', p.toFixed(3));
      var i = 0, m = p, open = 0;
      while (i < c.cuts.length && p >= c.cuts[i]) i++;
      if (i !== last) { last = i; stage.innerHTML = c.stages[i][0] + '<i>' + c.stages[i][1] + '</i>'; range.setAttribute('aria-valuetext', c.stages[i][0]); }
      if (c.closes) { c.closes.forEach(function (t) { if (p < t) open++; }); m = open / c.closes.length; }
      meter.style.width = (m * 100).toFixed(1) + '%';
    }
    function user() { touched = true; if (raf) cancelAnimationFrame(raf); }
    range.addEventListener('input', function () { user(); set(range.value / 100); });
    range.addEventListener('pointerdown', user);
    range.addEventListener('keydown', user);
    set(c.demo[0]);
    var shown = false;
    onView(fig, function () {
      if (shown) return; shown = true;
      fig.classList.add('is-in');
      if (CALM) { range.value = Math.round(c.demo[1] * 100); set(c.demo[1]); return; }
      setTimeout(function () {
        if (touched) return;
        var t0 = 0, A = c.demo[0], B = c.demo[1], D = 3200;
        (function step(t) {
          if (touched) return;
          if (!t0) t0 = t;
          var k = Math.min(1, (t - t0) / D), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, p = A + (B - A) * e;
          range.value = Math.round(p * 100); set(p);
          if (k < 1) raf = requestAnimationFrame(step);
        })(performance.now());
      }, 1200);
    });
  }

  /* a beam on four pillars */
  function load(fig, c) {
    var beam = fig.querySelector('.lbm'), pil = [].slice.call(fig.querySelectorAll('.lpv')), base = [].slice.call(fig.querySelectorAll('.lpb')), btns = [].slice.call(fig.querySelectorAll('.tlp-tog-b'));
    var stage = fig.querySelector('[data-stage]'), meter = fig.querySelector('.tlp-meter span');
    var on = [1, 1, 1, 1], s = [0, 0, 0, 0], raf = 0, touched = false, xs = [110, 210, 310, 410], Y = 80, SAG = 40;
    function draw() {
      var P = [[52, Y + SAG * s[0] * 0.55]], d, i, n;
      xs.forEach(function (x, k) { P.push([x, Y + SAG * s[k]]); });
      P.push([468, Y + SAG * s[3] * 0.55]);
      n = P.length; d = 'M' + P[0][0] + ' ' + f1(P[0][1]);
      for (i = 0; i < n - 1; i++) {
        var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n - 1, i + 2)];
        d += 'C' + f1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + p2[0] + ' ' + f1(p2[1]);
      }
      beam.setAttribute('d', d);
      pil.forEach(function (g, k) {
        g.setAttribute('d', 'M' + xs[k] + ' ' + f1(Y + SAG * s[k] + 2) + 'V206');
        g.style.opacity = base[k].style.opacity = (1 - 0.88 * s[k]).toFixed(3);
      });
    }
    function tick() {
      var moving = false;
      s = s.map(function (v, k) { var t = on[k] ? 0 : 1, nv = v + (t - v) * 0.16; if (Math.abs(t - nv) < 0.004) nv = t; else moving = true; return nv; });
      draw();
      raf = moving ? requestAnimationFrame(tick) : 0;
    }
    function state() {
      var n = on[0] + on[1] + on[2] + on[3];
      stage.innerHTML = n + ' / 4 · ' + c.states[n][0] + '<i>' + c.states[n][1] + '</i>';
      meter.style.width = (n * 25) + '%';
      if (n === 4) fig.classList.add('is-whole'); else fig.classList.remove('is-whole');
      btns.forEach(function (b, k) { b.setAttribute('aria-pressed', String(!!on[k])); });
      if (CALM) { s = on.map(function (v) { return v ? 0 : 1; }); draw(); } else if (!raf) raf = requestAnimationFrame(tick);
    }
    btns.forEach(function (b, k) { b.addEventListener('click', function () { touched = true; on[k] = on[k] ? 0 : 1; state(); }); });
    draw(); state();
    var shown = false;
    onView(fig, function () {
      if (shown) return; shown = true;
      fig.classList.add('is-in');
      if (CALM) return;
      setTimeout(function () {
        if (touched) return;
        on[2] = 0; state();
        setTimeout(function () { if (touched) return; on[2] = 1; state(); }, 2600);
      }, 1400);
    });
  }

  /* three views of one drawing */
  function views(fig) {
    var tabs = [].slice.call(fig.querySelectorAll('.tlp-seg-b')), cur = 1, timer = 0, touched = false, visible = false;
    function go(n) { cur = n; fig.setAttribute('data-view', n); tabs.forEach(function (b) { b.setAttribute('aria-selected', String(+b.getAttribute('data-view') === n)); }); }
    function tick() { clearInterval(timer); if (CALM || touched || !visible) return; timer = setInterval(function () { go(cur % tabs.length + 1); }, 4400); }
    tabs.forEach(function (b) { b.addEventListener('click', function () { touched = true; clearInterval(timer); go(+b.getAttribute('data-view')); }); });
    onView(fig, function () { fig.classList.add('is-in'); visible = true; tick(); }, function () { visible = false; clearInterval(timer); });
  }

  function enhance(root, d) {
    var rv = [].slice.call(root.querySelectorAll('.tlp-rv'));
    if ('IntersectionObserver' in window && !CALM) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      rv.forEach(function (e) { io.observe(e); });
    } else rv.forEach(function (e) { e.classList.add('is-in'); });
    var c = root.querySelector('#tlp-1 [data-fig]'), kind = c && c.getAttribute('data-fig');
    if (kind === 'compound') compound(c, d.when.compound); else if (kind === 'dial') dial(c, d.when.dial); else if (kind === 'load') load(c, d.when.load); else if (kind === 'views') views(c);
    var t = root.querySelector('#tlp-2'); if (t && t.querySelector('.tlp-topo')) topology(t);
    var i = root.querySelector('#tlp-3'); if (i && i.querySelector('.tlp-ins')) instruments(i);
    [].forEach.call(root.querySelectorAll('.tlp-toc a'), function (a) {
      a.addEventListener('click', function (e) {
        var to = root.querySelector(a.getAttribute('href')); if (!to) return;
        e.preventDefault(); to.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }

  /* 2027-01-01 · wording revised after the audit of the site's copy. The page's own statement (its code block) is being edited to the same wording.
     While a block still carries the text of before (told by a hash of its paragraphs, or by its heading), the revised text stands in for it;
     a block that reads differently is left exactly as the page gives it. Headings written by the owner are not in this table. */
  var REVISED = {
    '/strategic-advisory': {
      h2k: ['자문의가치는그것이막아낸것으로측정됩니다.', '자문의 가치는<br>막아낸 손실로 측정됩니다.'],
      en: ['a4d28668', [
        'Strategic advisory is the design of decisions taken where information is partial and stakeholders are at odds.',
        'We operate in environments where political risk and commercial logic cannot be separated. A regulatory shift in one jurisdiction can undo a transaction in another; a single appointment to a board can alter the balance of a venture. Our counsel covers the whole of a decision: its formal structure, the informal networks of influence, and the second- and third-order effects that surface only after commitment.',
        'Stakeholder mapping extends beyond organisational charts. It accounts for the unstated interests of sovereign actors, the institutional memory of regulators, and the reputational calculus of principals who may never appear in formal documentation. We reconstruct the decision environment as it actually exists.',
        'Market entry advisory covers the sequence of regulatory engagement, the choice and weighting of local partners, governance that survives political transition, and the institutions whose endorsement determines access.']],
      kr: ['f8cd1bc9', [
        '전략 자문은 정보가 불완전하고 이해관계자들의 이해가 엇갈리는 상황에서 의사결정의 구조를 설계하는 일입니다.',
        '정치적 리스크와 상업적 논리를 분리할 수 없는 환경에서 활동합니다. 이런 환경에서는 한 국가의 규제 변동이 다른 국가에서 추진하는 거래의 성사 여부를 바꾸고, 이사 한 명의 선임이 사업 전체의 균형을 바꿉니다. 의사결정의 공식 구조와 비공식 영향력의 관계망, 그리고 실행 이후에야 드러나는 2차·3차 효과까지 다룹니다.',
        '이해관계자 분석은 조직도에 나타나지 않는 범위까지 다룹니다. 국가 행위자의 드러나지 않은 이해관계, 규제기관에 축적된 선례와 관행, 공식 문서에 등장하지 않는 의사결정자의 평판 부담을 파악합니다. 의사결정 환경을 실제 그대로 재구성합니다.',
        '시장 진입 자문은 규제기관 협의 순서, 현지 파트너의 선정과 비중, 정권 교체에도 유지되는 거버넌스, 시장 진입을 좌우하는 관계기관의 특정을 다룹니다.']]
    },
    '/investment-attraction': {
      h2e: ['Capitaldoesnotflowtowardpromise.Itflowstowardstructure.', 'Capital follows structure.'],
      h2k: ['자본은약속을향해흐르지않습니다.구조를향해흐릅니다.', '자본은 구조가 갖춰진<br>곳으로 흐릅니다.'],
      en: ['74f51845', [
        'Investment attraction differs from fundraising in its premise: institutional capital is committed to structure. The work runs from preparation to the executed term sheet, and its decisive part is done before the first meeting.',
        'We work principally with technology ventures and infrastructure projects whose proposition is technically complex and whose capital requirement is substantial. In such engagements merit is seldom lacking. What is lacking is its translation into the language and risk framework of institutional allocators: sovereign wealth funds, development finance institutions, and strategic corporate investors, whose criteria run on timescales and measures quite unlike those of venture capital.',
        'Our deliverable is a statement of the venture that an institutional investor can underwrite: the regulatory pathway, the unit economics under stress, the intellectual property architecture, the governance provisions that satisfy fiduciary obligation, and the exit mechanics that make institutional participation rational. The inventor knows what the technology does; the allocator must know what the investment returns. We put the first into the terms of the second.']],
      kr: ['c4a26448', [
        '투자 유치는 자금 조달과 전제가 다릅니다. 기관 자본은 구조를 보고 움직입니다. 업무는 사전 준비에서 텀시트 체결까지 이어지며, 결정적인 작업은 첫 면담 이전에 끝납니다.',
        '기술적으로 복잡하고 자본 소요가 큰 기술 벤처와 인프라 프로젝트를 주로 다룹니다. 이런 사안에서 기술력이 부족한 경우는 드뭅니다. 고유한 역량을 기관투자자의 언어와 리스크 평가 체계로 제시하지 못한 데 문제가 있습니다. 국부펀드, 개발금융기관, 전략적 투자자는 벤처 캐피털과 전혀 다른 투자 기간과 지표를 기준으로 판단합니다.',
        '산출물은 기관투자자가 투자 심사에 바로 쓸 수 있는 사업 설명서입니다. 규제 경로, 스트레스 상황의 단위 경제성, 지식재산권 구조, 수탁자 책임을 충족하는 거버넌스 조항, 기관투자자의 참여를 합리적 선택으로 만드는 투자 회수 구조를 담습니다. 발명가는 기술이 하는 일을 알고, 기관투자자는 투자의 수익을 알아야 합니다. 트로아리옹은 전자를 후자의 언어로 옮깁니다.']]
    },
    '/political-economy': {
      en: ['3278d176', [
        'Political economy analysis reconstructs the decision environment in which principals must in fact operate: the regulatory course not yet announced, the fiscal pressure not yet reflected in sovereign credit assessments, and the informal structures of power that published frameworks omit.',
        'Our analysis draws on direct presence in conflict-affected states, states in post-conflict transition, and frontier economies, where the gap between formal institutions and actual governance is widest. We have worked where humanitarian, commercial, and geopolitical interests meet. There an infrastructure concession is at once a development project, a diplomatic instrument, and a commercial transaction, and to misread any one of the three is to misread the whole.',
        'We attend to structure: the fiscal arithmetic that constrains sovereign behaviour whatever the stated policy, the demographic pressures that reshape labour markets and consumer demand over decades, and the resource dependencies that create both leverage and vulnerability in bilateral relationships. We establish the structural limits within which any outcome must fall.']],
      kr: ['7a13b899', [
        '정치경제 분석은 의사결정권자가 실제로 마주하는 환경을 재구성하는 작업입니다. 아직 발표되지 않은 규제 방향, 아직 국가신용등급에 반영되지 않은 재정 압력, 공개된 거버넌스 체계에 드러나지 않는 비공식 권력 구조를 다룹니다.',
        '분석은 분쟁 영향국, 분쟁 후 전환기 국가, 그리고 공식 제도와 실제 통치의 간극이 가장 큰 프런티어 경제권에서 직접 활동한 경험에 근거합니다. 트로아리옹은 인도주의, 상업, 지정학의 이해가 한데 만나는 현장에서 활동해 왔습니다. 그런 현장에서 인프라 양허 한 건은 개발협력 사업이자 외교 수단이며 상업 거래입니다. 셋 중 하나만 잘못 읽어도 전체를 잘못 읽게 됩니다.',
        '분석의 초점은 구조적 요인에 둡니다. 표방한 정책과 무관하게 국가의 행동을 제약하는 재정 여건, 10년 단위로 노동시장과 소비 수요를 바꾸는 인구 구조 변화, 양자 관계에서 협상력이자 취약점이 되는 자원 의존도를 살핍니다. 어떤 결과도 벗어날 수 없는 구조적 한계를 확정합니다.']]
    },
    '/dispute-negotiation': {
      en: ['252a58db', [
        'Dispute resolution begins long before the dispute. The interventions of greatest consequence are structural: contractual architectures that allocate risk precisely enough to keep disagreement narrow, evidential foundations laid before they are needed, and governance mechanisms that channel conflict towards resolution.',
        'Once a dispute has arisen, our approach is forensic and strategic. We reconstruct the evidence in full, contractual, regulatory, and relational, and design a dispute strategy that maximises leverage and keeps options open. We distinguish between winning a legal argument and achieving a commercial objective: the two often diverge, and to mistake litigation for strategy is among the costliest errors in cross-border commerce. Legal services are performed by the law firms with which Trois Lions works.',
        'Negotiation is the management of asymmetric information between parties who depend on one another. We negotiate across cultural, jurisdictional, and linguistic boundaries. The formal table is only the visible part of the decision; the informal channels determine whether an agreement survives its implementation.',
        'We work in Korean, English, and French. Command of the three lets us see how a counterpart understands obligation, risk, and commitment, and negotiate on those terms without conceding our own.']],
      kr: ['d0c3c754', [
        '분쟁 해결은 분쟁 이전에 시작됩니다. 가장 효과가 큰 조치는 구조를 갖추는 일입니다. 이견의 폭을 좁힐 만큼 리스크를 정밀하게 배분하는 계약 구조를 설계하고, 필요해지기 전에 증거 기반을 확보하며, 갈등이 해결로 이어지도록 거버넌스 장치를 마련합니다.',
        '분쟁이 이미 발생한 경우에는 증거를 엄밀히 확인하고 전략을 세웁니다. 계약·규제·관계 측면의 증거 관계를 빠짐없이 재구성하고, 협상력을 극대화하면서 선택지를 남겨 두는 분쟁 대응 전략을 설계합니다. 법적 쟁점에서 이기는 것과 상업적 목적을 달성하는 것을 구분합니다. 둘은 자주 어긋나며, 소송을 전략으로 혼동하는 것은 국경 간 거래에서 가장 대가가 큰 오류에 속합니다. 법률 사무는 트로아리옹과 협력 관계에 있는 법무법인이 수행합니다.',
        '협상은 서로 의존하는 당사자 사이에서 정보 비대칭을 관리하는 작업입니다. 문화, 국가, 언어의 경계를 넘어 협상합니다. 공식 협상 테이블은 실제 의사결정 과정에서 겉으로 드러난 일부이며, 합의가 이행될지는 비공식 소통 경로에서 결정됩니다.',
        '한국어, 영어, 프랑스어로 업무를 수행합니다. 상대방이 의무, 리스크, 약정을 어떻게 이해하는지 그 언어로 파악하고, 그 이해에 맞추어 협상하되 우리의 기준은 지킵니다.']]
    },
    '/esg-governance': {
      en: ['410089b8', [
        'As ESG frameworks have multiplied, disclosure has grown; accountability has not grown with it. We design governance that meets institutional scrutiny in substance.',
        'We advise companies seeking access to international capital markets, where ESG credibility is a precondition of institutional engagement. Here governance is the means by which fiduciary investors satisfy themselves that management incentives, board oversight, and operational conduct serve long-term value.',
        'Our governance design covers board composition and the independence of its oversight, the integrity of audit processes and the protection of those who conduct them, executive remuneration tied to measures of sustainable performance, and whistleblowing and grievance mechanisms that work under pressure.',
        'ESG audit coordination is exacting. We see that the audit withstands hostile examination, that the auditors are independent in fact, and that findings are remedied in structure. An ESG programme is judged by what the company does when its own reports are unfavourable.']],
      kr: ['55cb5204', [
        'ESG 기준이 늘면서 공시는 많아졌지만 책임은 그만큼 늘지 않았습니다. 트로아리옹은 기관투자자의 검증을 실질적으로 통과하는 거버넌스 구조를 설계합니다.',
        '국제 자본시장 진입을 준비하는 기업을 자문합니다. 이 시장에서는 기관투자자와 협의할 때 ESG 신뢰성이 전제 조건입니다. 여기서 거버넌스는 경영진의 인센티브, 이사회의 감독, 회사의 운영이 장기 가치를 지키는 방향으로 맞춰져 있음을 수탁자 책임을 지는 기관투자자가 직접 확인할 수 있게 하는 장치입니다.',
        '이사회 구성과 감독 기능의 독립성, 감사 절차의 신뢰성과 감사 수행자의 보호, 지속 가능한 성과 지표에 연동된 임원 보수 체계, 압력을 받는 상황에서도 실제로 작동하는 내부신고·고충처리 제도까지 포함해 거버넌스 구조를 설계합니다.',
        'ESG 감사 조율은 형식에 그치지 않도록 엄밀하게 수행합니다. 감사 절차가 엄격한 외부 검증을 견디는지, 감사인이 실질적 독립성을 갖추었는지, 지적 사항을 구조 개선으로 처리하는지 확인합니다. ESG 프로그램의 신뢰성은 보고서에 불리한 내용이 나왔을 때 기업이 어떻게 행동하는지로 판가름 납니다.']]
    },
    '/cross-border-transactions': {
      en: ['bbf7d385', [
        'Cross-border transactions fail when legal systems, regulatory expectations, and cultural assumptions that were never made explicit collide. We design the transaction to account for those differences from inception.',
        'We advise on technology transfer, joint ventures, and infrastructure concessions across Africa, the Middle East, and South and Southeast Asia. In these regions the formal legal framework often diverges from regulatory practice, and political risk is embedded in contractual performance. Whether a signed agreement is carried out depends on relationships and institutional conditions that no due diligence report fully captures.',
        'Technology transfer demands particular precision: intellectual property protection structured across jurisdictions whose regimes differ, licensing terms set to encourage local adoption without surrendering proprietary advantage, and a phased transfer that aligns the interests of the originator with those of the local operator for the life of the engagement.',
        'Infrastructure concessions in frontier markets require commercial, sovereign, and development finance perspectives to be integrated within a single transaction structure. We design structures in which the return sought by private capital and the public-interest obligations of the host government support each other.']],
      kr: ['68ef2cf9', [
        '국경 간 거래는 명시되지 않은 법체계, 규제 환경, 문화적 전제가 충돌할 때 실패합니다. 트로아리옹은 국가별 법·제도의 차이를 거래 구조의 설계 단계부터 반영합니다.',
        '아프리카, 중동, 남아시아와 동남아시아에서 기술 이전, 합작 투자, 인프라 양허를 자문합니다. 이 지역에서는 공식 법률 체계와 실제 규제 운용이 자주 어긋나고, 정치적 리스크가 계약 이행에 내재되어 있습니다. 계약 체결과 실제 이행 사이의 간극은 관계와 제도 여건이 좌우하며, 어떤 실사 보고서도 이를 온전히 담지 못합니다.',
        '기술 이전 자문에는 특별한 정밀함이 필요합니다. 서로 다른 지식재산권 제도를 가진 국가들에 걸친 지식재산권 보호 구조의 설계, 고유한 기술 우위를 지키면서 현지 도입을 유도하는 라이선스 조건의 조정, 계약 전 기간에 걸쳐 기술 제공자와 현지 기술 도입자의 이해를 맞추는 단계적 이전 절차의 설계가 포함됩니다.',
        '프런티어 시장의 인프라 양허에는 상업, 정부, 개발금융의 관점을 하나의 거래 구조 안에 통합하는 작업이 필요합니다. 민간 자본의 수익 기대와 투자유치국 정부의 공익 의무가 서로를 뒷받침하는 구조를 설계합니다.']]
    }
  };
  function fnv(s) { var h = 0x811c9dc5, i; for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); }
  function restate(el, rv) {
    if (!el || !rv) return;
    var now = [].slice.call(el.querySelectorAll('p')).map(function (p) { return p.textContent.replace(/\s+/g, ' ').trim(); }).filter(Boolean).join('\n');
    if (fnv(now) !== rv[0]) return;
    el.innerHTML = rv[1].map(function (t) { return '<p>' + t.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</p>'; }).join('');
  }
  /* the six cards at the foot of each page (the page's own block): the descriptions revised together with the home page, and each description in Korean.
     Only a description that still reads as before is replaced; the Korean line is added once, after the English one. */
  var NAV_DESC = {
    'End-to-end capital formation and investment structuring for technology and infrastructure ventures, from institutional engagement to term sheet execution.':
      'Capital formation and investment structuring for technology and infrastructure ventures, from the first institutional approach to the executed term sheet.',
    'Contextual analysis of political risk, regulatory trajectories, and macroeconomic dynamics in frontier markets, grounded in field-level intelligence.':
      'Analysis of political risk, regulatory direction, and macroeconomic conditions in frontier markets, founded on intelligence gathered in the field.',
    'Pre-litigation strategy, commercial dispute resolution, and structured negotiation for complex multi-party conflicts with cross-border dimensions.':
      'Dispute strategy and structured negotiation for complex multi-party conflicts with cross-border dimensions.',
    'Governance architecture, ESG audit coordination, and compliance design for enterprises seeking institutional credibility in international capital markets.':
      'Governance architecture, ESG audit coordination, and compliance design for companies seeking institutional credibility in international capital markets.'
  };
  var NAV_KR = {
    '/strategic-advisory': '규제와 정치 환경이 서로 다른 여러 국가에서 활동하는 의사결정권자를 위해 의사결정 구조를 설계하고 이해관계자를 분석합니다.',
    '/investment-attraction': '기술·인프라 사업의 자본 조달과 투자 구조 설계를 기관투자자 협의부터 텀시트 체결까지 수행합니다.',
    '/political-economy': '프런티어 시장의 정치적 리스크, 규제 방향, 거시경제 여건을 현장 정보에 근거해 분석합니다.',
    '/dispute-negotiation': '국경을 넘는 다자간 분쟁에서 분쟁 대응 전략을 수립하고 협상을 수행합니다.',
    '/esg-governance': '국제 자본시장에 진입하려는 기업의 거버넌스 구조를 설계하고 ESG 감사를 조율합니다.',
    '/cross-border-transactions': '아프리카, 중동, 남아시아·동남아시아의 기술 이전, 합작 투자, 인프라 양허 사업을 자문합니다.'
  };
  function navCards() {
    var lb = document.querySelector('.tl-practice-nav .tl-practice-nav-label');
    if (lb && /·\s*영역\s*$/.test(lb.textContent)) lb.innerHTML = lb.innerHTML.replace(/영역(\s*)$/, '업무 분야$1');   /* the name of the section, as on the home page */
    [].slice.call(document.querySelectorAll('.tl-practice-nav .tl-practice-nav-item')).forEach(function (a) {
      var p = a.querySelector('p:not(.tlp-nav-kr)'), path = (a.getAttribute('href') || '').replace(/^https?:\/\/[^\/]+/, '').replace(/[?#].*$/, '').replace(/\/+$/, '');
      if (p) { var t = p.textContent.replace(/\s+/g, ' ').trim(); if (NAV_DESC.hasOwnProperty(t)) p.textContent = NAV_DESC[t]; }
      if (!NAV_KR.hasOwnProperty(path) || a.querySelector('.tlp-nav-kr')) return;
      var k = document.createElement('p'); k.className = 'tlp-nav-kr'; k.setAttribute('lang', 'ko'); k.textContent = NAV_KR[path];
      if (p && p.parentNode === a) a.insertBefore(k, p.nextSibling); else a.appendChild(k);
    });
  }
  function init() {
    try { navCards(); } catch (e) {}
    var d = PAGES[(window.TLP_PATH || location.pathname).replace(/\/+$/, '')];
    var content = document.querySelector('.tl-content');
    if (!d || !content || content.querySelector('.tlp-root')) return;
    var en = content.querySelector('.tl-en-section'), kr = content.querySelector('.tl-kr-section');
    if (!en || !kr) return;
    var h2e = en.querySelector('h2'), h2k = kr.querySelector('h2');
    if (!h2e || !h2k) return;
    var lines = function (el) {
      var out = [''];
      var brk = function () { if (out[out.length - 1].trim()) out.push(''); };
      (function walk(n) {
        for (var c = n.firstChild; c; c = c.nextSibling) {
          if (c.nodeType === 3) { out[out.length - 1] += c.nodeValue.replace(/\s+/g, ' '); continue; }
          if (c.nodeType !== 1) continue;
          if (c.tagName === 'BR') { brk(); continue; }
          var disp = getComputedStyle(c).display;
          if (disp === 'none') continue;
          var blk = !/^(inline|contents|ruby)/.test(disp);
          if (blk) brk();
          walk(c);
          if (blk) brk();
        }
      })(el);
      return out.map(function (s) { return s.replace(/\s+/g, ' ').trim(); }).filter(Boolean).map(function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }).join('<br>');
    };
    var root = document.createElement('div');
    root.className = 'tlp-root';
    var rv = REVISED[(window.TLP_PATH || location.pathname).replace(/\/+$/, '')] || {}, th = [lines(h2e), lines(h2k)];
    var flat = function (el) { return el.textContent.replace(/\s+/g, ''); };
    if (rv.h2e && flat(h2e) === rv.h2e[0]) th[0] = rv.h2e[1];
    if (rv.h2k && flat(h2k) === rv.h2k[0]) th[1] = rv.h2k[1];
    root.innerHTML = render(d, th);
    content.insertBefore(root, content.firstChild);
    var be = en.querySelector('.tl-body-text'), bk = kr.querySelector('.tl-body-text');
    restate(be, rv.en); restate(bk, rv.kr);
    if (be) root.querySelector('.tlp-st-en').appendChild(be);
    if (bk) root.querySelector('.tlp-st-kr').appendChild(bk);
    [en, kr, content.querySelector('.tl-lang-divider')].forEach(function (e) { if (e) e.style.display = 'none'; });
    enhance(root, d);
    if (/[?&]preview=1(&|$)/.test(location.search)) {
      var tag = document.createElement('div'); tag.className = 'tlp-preview'; tag.textContent = 'Preview'; document.body.appendChild(tag);
    }
  }
  function show() { var h = document.documentElement; h.className = h.className.replace(/(^|\s)tlp-wait(?=\s|$)/g, ''); }
  function start() {
    var n = 0;
    (function go() {
      var ok = false;
      if (window.TLP_OFF) return;
      try { ok = getComputedStyle(document.documentElement).getPropertyValue('--tlp-css').trim() === '1'; } catch (e) {}
      if (ok) { try { init(); if (document.querySelector('.tlp-root')) document.documentElement.classList.add('tlp-on'); } finally { show(); } return; }
      if (++n > 70) { show(); return; }
      setTimeout(go, 50);
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* MENU: the site's own menu script (in the page footer) does not list Engagement yet. Until it does, the item is added here,
   once, to the overlay menu. When the menu script lists it itself, nothing is added. */
(function () {
  var D = document, PRE = /[?&]preview=1(&|$)/.test(location.search);
  var URL = '/engagement' + (PRE ? '?preview=1' : '');   /* 2027-01-01: 이 사이트 안의 주소 */
  function menuItem() {
    var nav = D.querySelector('#tlxMenu .tlx-menu-nav');
    if (!nav) return false;
    if (nav.querySelector('a[href*="/engagement"]')) return true;
    var a = D.createElement('a'), s = D.createElement('span'), k = D.createElement('i');
    a.className = 'tlx-m-item'; a.setAttribute('href', URL);
    s.textContent = 'Engagement'; k.textContent = '수임 형태';
    a.appendChild(s); a.appendChild(k);
    var sub = nav.querySelector('.tlx-m-sub');
    nav.insertBefore(a, (sub ? sub.nextSibling : nav.querySelector('a[href$="#tl-approach"]')) || null);
    return true;
  }
  try {
    if (menuItem()) return;
    var go = function () { [0, 300, 1200, 3000].forEach(function (t) { setTimeout(menuItem, t); }); };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go); else go();
    window.addEventListener('load', menuItem);
  } catch (e) {}
})();
