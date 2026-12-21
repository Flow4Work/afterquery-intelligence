type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "authoring",
    "name": [
      "Scenario authoring loop",
      "시나리오 제작 루프"
    ],
    "steps": [
      "Pick a domain, draft the ambiguous problem through the shipped decision, then write the reference answer with the tradeoffs explicit.",
      "도메인을 정하고 모호한 문제에서 출시 결정까지 초안을 쓴 뒤, 트레이드오프가 명시된 참조답안을 작성한다."
    ],
    "measurement": [
      "Scenario acceptance rate; days from draft to accepted",
      "시나리오 수용률, 초안-수용 소요일"
    ],
    "channels": [
      "product",
      "docs",
      "slack"
    ]
  },
  {
    "id": "grading",
    "name": [
      "Grading loop",
      "채점 루프"
    ],
    "steps": [
      "Pull the weekly queue, grade model output on judgment quality, flag polished-but-evasive plans with written notes.",
      "주간 큐를 받아 판단 품질 기준으로 모델 출력을 채점하고, 회피형 플랜에 서면 플래그를 남긴다."
    ],
    "measurement": [
      "Outputs graded per week; grading agreement with review team; flag precision",
      "주간 채점 건수, 리뷰 팀 일치도, 플래그 정밀도"
    ],
    "channels": [
      "product",
      "docs"
    ]
  },
  {
    "id": "calibration",
    "name": [
      "Calibration loop",
      "캘리브레이션 루프"
    ],
    "steps": [
      "Compare own grades against reference answers and the review team, log deltas, update the personal checklist.",
      "내 채점을 참조답안·리뷰 팀과 비교해 격차를 기록하고 개인 체크리스트를 갱신한다."
    ],
    "measurement": [
      "Deltas per calibration round; time to agreement",
      "라운드당 격차 수, 합의 도달 시간"
    ],
    "channels": [
      "docs",
      "slack"
    ]
  },
  {
    "id": "quality-review",
    "name": [
      "Weekly quality review",
      "주간 품질 리뷰"
    ],
    "steps": [
      "Read the tracker, name one drift signal, post one improvement action to the async thread.",
      "트래커를 읽고 드리프트 신호 하나를 짚어 개선 액션 하나를 비동기 스레드에 올린다."
    ],
    "measurement": [
      "Weekly review posted; turnaround trend",
      "주간 리뷰 게시 여부, 처리 시간 추이"
    ],
    "channels": [
      "analytics",
      "slack",
      "docs"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "calibration",
  "async-workspace-setup": "authoring",
  "rubric-calibration-read": "calibration",
  "sample-scenario-audit": "calibration",
  "scenario-pipeline": "authoring",
  "scenario-batch-1": "authoring",
  "reference-answers-1": "authoring",
  "grading-calibration": "calibration",
  "grading-queue": "grading",
  "video-walkthrough": "authoring",
  "evasive-plan-taxonomy": "grading",
  "peer-review-loop": "authoring",
  "specs-roadmap-scenarios": "authoring",
  "strategy-scenarios": "authoring",
  "refresh-cycle": "authoring",
  "grading-quality-tracker": "quality-review",
  "weekly-quality-review": "quality-review",
  "capability-memo": "grading"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
