export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation & calibration",
    "기초 세팅·캘리브레이션"
  ],
  [
    "Scenario authoring",
    "시나리오 제작"
  ],
  [
    "Grading & review",
    "채점·리뷰"
  ],
  [
    "Quality operations",
    "품질 운영"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 3,
    "kind": "research",
    "en": "Platform preview: experts console, sample scenario library, grading flow",
    "ko": "플랫폼 프리뷰: 전문가 콘솔, 샘플 시나리오 라이브러리, 채점 플로우 훑기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Open the experts platform and walk the apply-to-match flow and sample scenario library.",
      "Read two sample scenarios end to end, including their reference answers."
    ],
    "stepsKo": [
      "전문가 플랫폼에서 지원-매칭 플로우와 샘플 시나리오 라이브러리를 훑는다.",
      "참조답안(reference answer)을 포함해 샘플 시나리오 2건을 끝까지 읽는다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "sample-scenario-audit",
    "phase": 0,
    "start": 8,
    "end": 22,
    "kind": "research",
    "en": "Blind-grade 3-5 existing scenarios and diff against reference answers to log calibration deltas",
    "ko": "기존 시나리오 3~5건을 블라인드 채점하고 참조답안과 비교해 캘리브레이션 격차 기록",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Grade 3-5 existing scenarios before looking at their reference answers.",
      "Diff your grades against the gold answers and log every delta with a reason."
    ],
    "stepsKo": [
      "참조답안을 보기 전에 기존 시나리오 3~5건을 채점한다.",
      "내 채점과 정답을 비교해 모든 격차에 사유를 붙여 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "rubric-calibration-read"
    ]
  },
  {
    "id": "async-workspace-setup",
    "phase": 0,
    "start": 2,
    "end": 8,
    "kind": "documentation",
    "en": "Set up the async workspace: scenario doc template, reference-answer template, weekly update thread",
    "ko": "비동기 워크스페이스 셋업: 시나리오 문서 템플릿, 참조답안 템플릿, 주간 업데이트 스레드",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Create doc templates for scenarios, reference answers, and grading notes.",
      "Open a weekly async update thread with the review team."
    ],
    "stepsKo": [
      "시나리오·참조답안·채점 노트용 문서 템플릿을 만든다.",
      "리뷰 팀과 주간 비동기 업데이트 스레드를 연다."
    ],
    "status": "planned",
    "done": false,
    "repeatEvery": 7
  },
  {
    "id": "rubric-calibration-read",
    "phase": 0,
    "start": 1,
    "end": 6,
    "kind": "research",
    "en": "Internalize the published rubric and grading guides into a personal judgment-quality checklist",
    "ko": "공개된 루브릭·채점 가이드를 소화해 개인용 판단 품질 체크리스트로 정리",
    "channels": [
      "docs",
      "gmail"
    ],
    "steps": [
      "Read the published application rubric and the grading guides.",
      "Distill judgment-quality-vs-formatting criteria into a one-page checklist."
    ],
    "stepsKo": [
      "공개된 지원 루브릭과 채점 가이드를 읽는다.",
      "형식이 아닌 판단 품질 기준을 한 페이지 체크리스트로 압축한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "scenario-batch-1",
    "phase": 1,
    "start": 12,
    "end": 34,
    "kind": "documentation",
    "en": "Author the first batch: 3 realistic product judgment scenarios from ambiguous problem through shipped decision",
    "ko": "첫 배치 제작: 모호한 문제에서 출시 결정까지 이어지는 현실적인 프로덕트 저지먼트 시나리오 3건",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Draft 3 scenarios of the kind a working PM actually navigates.",
      "Ship each through peer review into the scenario library."
    ],
    "stepsKo": [
      "실무 PM이 실제로 겪는 종류의 시나리오 3건을 초안한다.",
      "동료 리뷰를 거쳐 시나리오 라이브러리에 등록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "scenario-pipeline"
    ]
  },
  {
    "id": "strategy-scenarios",
    "phase": 1,
    "start": 56,
    "end": 76,
    "kind": "documentation",
    "en": "Author batch 3: strategy-level scenarios with explicit bets and cuts",
    "ko": "배치 3 제작: 명시적인 벳(bet)과 컷(cut)이 드러나는 전략 수준 시나리오",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Draft strategy scenarios with resource constraints and stakeholder pushback.",
      "Write reference answers that expose the bet behind each call."
    ],
    "stepsKo": [
      "자원 제약과 이해관계자 반발이 있는 전략 시나리오를 초안한다.",
      "각 판단 뒤에 있는 벳이 드러나는 참조답안을 쓴다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "specs-roadmap-scenarios"
    ]
  },
  {
    "id": "scenario-pipeline",
    "phase": 1,
    "start": 12,
    "end": 26,
    "kind": "planning",
    "en": "Design a repeatable authoring pipeline: domain pick, ambiguous setup, decision point, tradeoff set",
    "ko": "반복 가능한 제작 파이프라인 설계: 도메인 선정, 모호한 상황 설정, 의사결정 지점, 트레이드오프 세트",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Define the pipeline stages from ambiguous problem through shipped decision.",
      "Set a cycle-time target per scenario and a quality bar per stage."
    ],
    "stepsKo": [
      "모호한 문제에서 출시 결정까지 파이프라인 단계를 정의한다.",
      "시나리오당 사이클 타임 목표와 단계별 품질 기준을 정한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "sample-scenario-audit",
      "async-workspace-setup"
    ]
  },
  {
    "id": "reference-answers-1",
    "phase": 1,
    "start": 28,
    "end": 46,
    "kind": "documentation",
    "en": "Write reference answers for batch 1 with prioritization and tradeoff reasoning made explicit",
    "ko": "배치 1의 참조답안 작성: 우선순위와 트레이드오프 추론을 명시적으로 드러내기",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Make the reasoning explicit: what you cut, what you bet on, and why.",
      "Version the answers as model capability improves."
    ],
    "stepsKo": [
      "무엇을 잘라냈고 무엇에 걸었는지, 왜 그랬는지를 명시한다.",
      "모델 역량이 올라감에 따라 참조답안을 버전 관리한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "scenario-batch-1"
    ]
  },
  {
    "id": "specs-roadmap-scenarios",
    "phase": 1,
    "start": 42,
    "end": 62,
    "kind": "documentation",
    "en": "Author batch 2: scenarios on specs and roadmap tradeoffs",
    "ko": "배치 2 제작: 스펙·로드맵 트레이드오프 시나리오",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Draft scenarios where the model must cut scope and sequence a roadmap.",
      "Keep the decision point ambiguous enough to test judgment, not formatting."
    ],
    "stepsKo": [
      "범위를 줄이고 로드맵 순서를 세워야 하는 시나리오를 초안한다.",
      "형식이 아닌 판단을 시험하도록 의사결정 지점의 모호함을 유지한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "reference-answers-1"
    ]
  },
  {
    "id": "grading-queue",
    "phase": 2,
    "start": 18,
    "end": 88,
    "kind": "analytics",
    "en": "Weekly grading queue: grade model output on specs, roadmaps, and strategy",
    "ko": "주간 채점 큐: 스펙·로드맵·전략 영역의 모델 출력 채점",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Clear the weekly queue of model outputs assigned for grading.",
      "Write judgment-quality notes and flag polished-but-evasive plans."
    ],
    "stepsKo": [
      "주간 배정된 모델 출력 채점 큐를 소진한다.",
      "판단 품질 노트를 쓰고 그럴듯하지만 트레이드오프를 회피하는 플랜에 플래그를 단다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "grading-calibration"
    ],
    "repeatEvery": 7
  },
  {
    "id": "evasive-plan-taxonomy",
    "phase": 2,
    "start": 34,
    "end": 56,
    "kind": "research",
    "en": "Build a taxonomy of polished-but-evasive plans: dodged tradeoffs, ignored users, fake rigor",
    "ko": "그럴듯하지만 회피적인 플랜의 분류 체계 구축: 회피된 트레이드오프, 무시된 사용자, 가짜 정밀함",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Collect 5+ real examples of plans that read polished but dodge the hard tradeoff.",
      "Name each failure pattern and write a one-line test to catch it."
    ],
    "stepsKo": [
      "그럴듯하지만 어려운 트레이드오프를 회피한 실제 사례 5건 이상을 모은다.",
      "각 실패 패턴에 이름을 붙이고 한 줄 탐지 테스트를 만든다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "grading-queue"
    ]
  },
  {
    "id": "grading-calibration",
    "phase": 2,
    "start": 22,
    "end": 36,
    "kind": "testing",
    "en": "Calibration round: grade 5-8 model outputs against reference answers and reconcile deltas with the review team",
    "ko": "캘리브레이션 라운드: 모델 출력 5~8건을 참조답안 기준으로 채점하고 격차를 리뷰 팀과 조율",
    "channels": [
      "product",
      "docs",
      "slack"
    ],
    "steps": [
      "Grade 5-8 model outputs for judgment quality, not formatting.",
      "Reconcile deltas with the review team and lock a personal grading rubric."
    ],
    "stepsKo": [
      "형식이 아닌 판단 품질 기준으로 모델 출력 5~8건을 채점한다.",
      "리뷰 팀과 격차를 조율하고 개인 채점 루브릭을 확정한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "reference-answers-1",
      "sample-scenario-audit"
    ]
  },
  {
    "id": "video-walkthrough",
    "phase": 2,
    "start": 38,
    "end": 48,
    "kind": "video",
    "en": "Record one async video walkthrough narrating a reference answer tradeoff reasoning for reviewer calibration",
    "ko": "참조답안의 트레이드오프 추론을 해설하는 비동기 영상 워크스루 1건 제작(리뷰어 캘리브레이션용)",
    "channels": [
      "docs"
    ],
    "steps": [
      "Narrate one reference answer: the tradeoffs, the cuts, the bets.",
      "Publish it as a calibration asset for other reviewers."
    ],
    "stepsKo": [
      "참조답안 하나를 해설한다: 트레이드오프, 잘라낸 것, 건 것.",
      "다른 리뷰어의 캘리브레이션 자산으로 게시한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "reference-answers-1",
      "grading-calibration"
    ]
  },
  {
    "id": "peer-review-loop",
    "phase": 2,
    "start": 30,
    "end": 86,
    "kind": "partner",
    "en": "Biweekly async peer review exchange with other PM experts on scenarios and reference answers",
    "ko": "다른 PM 전문가들과 격주 비동기 동료 리뷰 교환(시나리오·참조답안)",
    "channels": [
      "slack",
      "docs",
      "gmail"
    ],
    "steps": [
      "Swap drafts with a peer PM expert every two weeks.",
      "Resolve review comments before submitting to the review team."
    ],
    "stepsKo": [
      "격주로 동료 PM 전문가와 초안을 교환해 리뷰한다.",
      "리뷰 팀에 제출하기 전에 리뷰 코멘트를 모두 해소한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "async-workspace-setup",
      "scenario-batch-1"
    ],
    "repeatEvery": 14
  },
  {
    "id": "weekly-quality-review",
    "phase": 3,
    "start": 26,
    "end": 88,
    "kind": "monitoring",
    "en": "Weekly async quality review: metrics, one drift signal, one improvement action",
    "ko": "주간 비동기 품질 리뷰: 지표 점검, 드리프트 신호 1개, 개선 액션 1개",
    "channels": [
      "analytics",
      "slack",
      "docs"
    ],
    "steps": [
      "Read the tracker and name one drift signal.",
      "Post the weekly review with one improvement action."
    ],
    "stepsKo": [
      "트래커를 읽고 드리프트 신호 하나를 짚는다.",
      "개선 액션 하나를 붙인 주간 리뷰를 스레드에 올린다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "grading-quality-tracker"
    ],
    "repeatEvery": 7
  },
  {
    "id": "refresh-cycle",
    "phase": 3,
    "start": 44,
    "end": 88,
    "kind": "monitoring",
    "en": "Monthly refresh: retire or rework scenarios frontier models now ace",
    "ko": "월간 리프레시: 최신 프론티어 모델이 이미 잘 푸는 시나리오 교체·보완",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Review scenarios older than 60 days against current model output.",
      "Refresh the ones models half-solve, retire the ones they ace."
    ],
    "stepsKo": [
      "60일이 지난 시나리오를 최신 모델 출력과 비교 점검한다.",
      "모델이 절반쯤 푸는 것은 보강하고, 완전히 푸는 것은 은퇴시킨다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "strategy-scenarios"
    ],
    "repeatEvery": 30
  },
  {
    "id": "grading-quality-tracker",
    "phase": 3,
    "start": 44,
    "end": 62,
    "kind": "monitoring",
    "en": "Stand up a personal quality tracker: grading agreement, turnaround time, scenario acceptance rate",
    "ko": "개인 품질 트래커 구축: 채점 일치도, 처리 시간, 시나리오 수용률",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Log agreement with the review team, turnaround, and acceptance rate per week.",
      "Set alert thresholds for drift."
    ],
    "stepsKo": [
      "리뷰 팀과의 일치도, 처리 시간, 수용률을 주간 단위로 기록한다.",
      "품질이 흐트러질 때 알림 기준값을 정한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "grading-queue",
      "peer-review-loop"
    ]
  },
  {
    "id": "capability-memo",
    "phase": 3,
    "start": 72,
    "end": 88,
    "kind": "documentation",
    "en": "90-day memo: where model judgment breaks, with rubric evidence and coverage gaps",
    "ko": "90일 메모: 모델 판단이 어디서 무너지는지 루브릭 증거와 함께 정리, 다음 분기 커버리지 공백 제안",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Summarize recurring judgment failures from graded outputs with rubric evidence.",
      "Propose next-quarter scenario coverage to close the gaps."
    ],
    "stepsKo": [
      "채점한 출력에서 반복되는 판단 실패를 루브릭 증거와 함께 요약한다.",
      "공백을 메울 다음 분기 시나리오 커버리지를 제안한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "evasive-plan-taxonomy",
      "weekly-quality-review"
    ]
  }
];

const roadmapVersion = "20261221-afterquery-v2";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'afterquery-growth-strategy-v1';
    const revisionKey = 'afterquery-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Day-1 orientation, already complete: toured the experts platform, sample scenario library, and grading flow before kickoff.",
    "briefKo": "1일차 오리엔테이션(완료): 킥오프 전에 전문가 플랫폼, 샘플 시나리오 라이브러리, 채점 플로우를 훑었다.",
    "kpi": "Platform tour completed; 2 sample scenarios read end to end.",
    "kpiKo": "플랫폼 투어 완료, 샘플 시나리오 2건 끝까지 읽기.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "sample-scenario-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Blind-grade 3-5 existing scenarios, then diff against their reference answers to surface personal calibration deltas.",
    "briefKo": "기존 시나리오 3~5건을 블라인드 채점한 뒤 참조답안과 비교해 개인 캘리브레이션 격차를 드러낸다.",
    "kpi": "Calibration delta log with a written reason per delta.",
    "kpiKo": "격차마다 사유를 기록한 캘리브레이션 로그.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "async-workspace-setup": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Stand up the doc templates (scenario, reference answer, grading notes) and the weekly async update thread that carry all later work.",
    "briefKo": "이후 모든 작업의 기반이 되는 문서 템플릿(시나리오·참조답안·채점 노트)과 주간 비동기 업데이트 스레드를 마련한다.",
    "kpi": "Templates live and first weekly thread posted by day 3.",
    "kpiKo": "3일차까지 템플릿 확정과 첫 주간 스레드 게시.",
    "gate": "Templates approved before the first scenario draft.",
    "gateKo": "첫 시나리오 초안 전에 템플릿 승인 완료.",
    "url": "/"
  },
  "rubric-calibration-read": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Read the published rubric and grading guides and distill them into a one-page judgment-quality checklist used in every later grade.",
    "briefKo": "공개된 루브릭과 채점 가이드를 읽고, 이후 모든 채점에 쓰는 한 페이지 판단 품질 체크리스트로 압축한다.",
    "kpi": "One-page checklist covering all published rubric criteria.",
    "kpiKo": "공개 루브릭 기준을 모두 커버하는 한 페이지 체크리스트.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "scenario-batch-1": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Author the first 3 product judgment scenarios, ambiguous problem through shipped decision, and land them in the library via peer review.",
    "briefKo": "모호한 문제에서 출시 결정까지 이어지는 프로덕트 저지먼트 시나리오 3건을 집필하고 동료 리뷰로 라이브러리에 등록한다.",
    "kpi": "3 scenarios accepted without structural rework.",
    "kpiKo": "구조 재작업 없이 수용된 시나리오 3건.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "strategy-scenarios": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Author batch 3: strategy scenarios with resource constraints and stakeholder pushback, bets made explicit.",
    "briefKo": "배치 3: 자원 제약과 이해관계자 반발이 있는 전략 시나리오, 벳이 명시된 참조답안으로 집필한다.",
    "kpi": "2 strategy scenarios accepted with explicit bets and cuts.",
    "kpiKo": "벳과 컷이 명시된 전략 시나리오 2건 수용.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "scenario-pipeline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the repeatable pipeline from domain pick through ambiguous setup, decision point, and tradeoff set, with a cycle-time target.",
    "briefKo": "도메인 선정부터 모호한 설정, 의사결정 지점, 트레이드오프 세트까지 반복 가능한 파이프라인과 사이클 타임 목표를 정의한다.",
    "kpi": "Pipeline doc approved; cycle time under 5 days per scenario.",
    "kpiKo": "파이프라인 문서 승인, 시나리오당 사이클 5일 미만.",
    "gate": "Pipeline approved before batch authoring starts.",
    "gateKo": "배치 제작 시작 전 파이프라인 승인.",
    "url": "/market-research/opportunities"
  },
  "reference-answers-1": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write reference answers for batch 1 with the cut/bet reasoning explicit, and version them as model capability improves.",
    "briefKo": "배치 1의 참조답안을 컷/벳 추론이 명시된 형태로 작성하고, 모델 역량이 올라감에 따라 버전 관리한다.",
    "kpi": "3 reference answers accepted with explicit what-you-cut, what-you-bet reasoning.",
    "kpiKo": "무엇을 잘랐고 무엇에 걸었는지 명시된 참조답안 3건 수용.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "specs-roadmap-scenarios": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Author batch 2: scenarios where the model must cut scope, sequence a roadmap, and defend the sequence.",
    "briefKo": "배치 2: 모델이 범위를 줄이고 로드맵 순서를 세워 방어해야 하는 시나리오를 집필한다.",
    "kpi": "2+ specs/roadmap scenarios accepted.",
    "kpiKo": "스펙·로드맵 시나리오 2건 이상 수용.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "grading-queue": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Recurring weekly grading of model output on specs, roadmaps, and strategy with written judgment-quality notes.",
    "briefKo": "스펙·로드맵·전략 영역 모델 출력을 매주 반복 채점하고 판단 품질 노트를 작성한다.",
    "kpi": "Weekly queue cleared with judgment notes on every graded output.",
    "kpiKo": "매주 큐 소진, 채점물마다 판단 품질 노트 작성.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "evasive-plan-taxonomy": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn recurring flags into a named taxonomy of polished-but-evasive plans, each with a one-line detection test.",
    "briefKo": "반복되는 플래그를 이름 붙은 분류 체계로 정리하고, 각 패턴에 한 줄 탐지 테스트를 붙인다.",
    "kpi": "Taxonomy with 5+ labeled examples used in weekly grading notes.",
    "kpiKo": "라벨된 사례 5건 이상, 주간 채점 노트에서 활용.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "grading-calibration": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Calibration round: grade 5-8 model outputs against reference answers and reconcile every delta with the review team.",
    "briefKo": "캘리브레이션 라운드: 모델 출력 5~8건을 참조답안 기준으로 채점하고 모든 격차를 리뷰 팀과 조율한다.",
    "kpi": "Deltas reconciled; personal grading rubric locked.",
    "kpiKo": "격차 조율 완료, 개인 채점 루브릭 확정.",
    "gate": "Calibration sign-off before weekly queue work.",
    "gateKo": "주간 큐 작업 전 캘리브레이션 사인오프.",
    "url": "/market-research/competitors"
  },
  "video-walkthrough": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record one short async video narrating a reference answer tradeoff reasoning as a calibration asset for other reviewers.",
    "briefKo": "참조답안의 트레이드오프 추론을 해설하는 짧은 비동기 영상 1건을 다른 리뷰어의 캘리브레이션 자산으로 제작한다.",
    "kpi": "1 walkthrough published and referenced by the review team.",
    "kpiKo": "워크스루 영상 1건 게시, 리뷰 팀이 참조.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "peer-review-loop": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Biweekly async draft exchange with a peer PM expert before anything goes to the review team.",
    "briefKo": "리뷰 팀에 올리기 전에 동료 PM 전문가와 격주로 초안을 교환해 리뷰한다.",
    "kpi": "Every scenario peer-reviewed before submission from week 6.",
    "kpiKo": "6주차부터 제출 전 동료 리뷰 100% 통과.",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "weekly-quality-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Weekly async review of the tracker: name one drift signal and post one improvement action.",
    "briefKo": "트래커 주간 비동기 리뷰: 드리프트 신호 하나를 짚고 개선 액션 하나를 게시한다.",
    "kpi": "Weekly review posted every week from day 60.",
    "kpiKo": "60일차부터 매주 주간 리뷰 게시.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "refresh-cycle": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Monthly pass over the scenario library: refresh what models half-solve, retire what they ace.",
    "briefKo": "시나리오 라이브러리 월간 점검: 모델이 절반쯤 푸는 것은 보강, 완전히 푸는 것은 은퇴.",
    "kpi": "100% of scenarios older than 60 days refreshed or retired.",
    "kpiKo": "60일 경과 시나리오 100% 보강 또는 은퇴 처리.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "grading-quality-tracker": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Personal quality tracker: grading agreement, turnaround, and scenario acceptance rate, with drift thresholds.",
    "briefKo": "개인 품질 트래커: 채점 일치도, 처리 시간, 시나리오 수용률과 드리프트 기준값.",
    "kpi": "Tracker live with 3 metrics and thresholds by day 70.",
    "kpiKo": "70일차까지 지표 3개와 기준값을 갖춘 트래커 가동.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "capability-memo": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "90-day memo: where model product judgment consistently breaks, with rubric evidence, and the coverage gaps to fund next quarter.",
    "briefKo": "90일 메모: 모델의 프로덕트 판단이 반복적으로 무너지는 지점을 루브릭 증거로 정리하고 다음 분기 커버리지 공백을 제안한다.",
    "kpi": "Memo delivered with 3+ evidence-backed findings.",
    "kpiKo": "증거 기반 발견 3건 이상 담은 메모 전달.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  }
};
