import type {Entry} from './types';

// Draft outreach ideas for Creator Scout. Every line proposes something to make with a creator;
// none of them describes finished or past work. The English topic names match the scoring groups.
const creatorProposals:Record<string,{en:string;ko:string}>={
  "UCXUPKJO5MZQN11PqgIvyuvQ": {"en":"Record a walkthrough of how expert-written reference answers are used to grade a frontier model's output.","ko":"전문가가 작성한 참조답안으로 프론티어 모델 출력을 채점하는 과정을 워크스루 영상으로 제작합니다."}, // Andrej Karpathy
  "UC6t1O76G0jYXOAoYCm153dA": {"en":"Interview an AI product team about how it evaluates LLM features before launch.","ko":"출시 전 LLM 기능을 어떻게 평가하는지 AI 프로덕트 팀과 인터뷰를 진행합니다."}, // Lenny's Podcast
  "UCqcbQf6yw5KzRoDDcZ_wBSw": {"en":"Co-host a live breakdown of a new model release, scored against an expert-written eval.","ko":"새 모델 출시를 라이브로 분해하고 전문가가 작성한 평가 세트로 점수를 매겨 보는 방송을 함께 진행합니다."}, // Wes Roth
  "UCNJ1Ymd5yFuUPtn21xtRbbw": {"en":"Compare Simple Bench-style reasoning questions with expert-graded answers on two frontier models.","ko":"Simple Bench식 추론 문제를 두 프론티어 모델에 내고 전문가 채점 답안과 비교하는 영상을 만듭니다."}, // AI Explained
  "UC2UXDak6o7rBm23k3Vv5dww": {"en":"Create a tutorial on comparing response quality across two LLM setups.","ko":"두 가지 LLM 구성의 응답 품질을 비교하는 튜토리얼을 제작합니다."}, // Tina Huang
  "UC__dUuqF5w4OnbW221JxmKg": {"en":"Run a hands-on workshop on building an evaluation dataset for an LLM app.","ko":"LLM 앱용 평가 데이터셋을 만드는 핸즈온 워크숍을 진행합니다."}, // Hamel Husain
  "UCbfYPyITQ-7l4upoX8nvctg": {"en":"Produce a short explainer on why expert-written reference answers matter when grading a model.","ko":"모델을 채점할 때 전문가 참조답안이 왜 중요한지 짧은 해설 영상을 만듭니다."}, // Two Minute Papers
  "UCsBjURrPoezykLs9EqgamOA": {"en":"Film a 100-second explainer on how AI labs use expert evaluations before a model ships.","ko":"AI 랩이 모델 출시 전에 전문가 평가를 어떻게 활용하는지 100초 해설 영상을 촬영합니다."}, // Fireship
  "UCMLtBahI5DMrt0NPvDSoIRQ": {"en":"Host a panel on whether expert-graded evals can keep up with frontier model releases.","ko":"전문가 채점 평가가 프론티어 모델 출시 속도를 따라갈 수 있는지 패널 토크를 진행합니다."}, // Machine Learning Street Talk
  "UCXl4i9dYBrFOabk0xGmbkRA": {"en":"Interview the researchers behind an expert evaluation set about what it measures.","ko":"전문가 평가 세트를 만든 연구자를 만나 무엇을 측정하는지 인터뷰합니다."}, // Dwarkesh Patel
  "UCnpBg7yqNauHtlNSpOl5-cg": {"en":"Record a hands-on episode where a product team grades its own AI feature with expert answers.","ko":"프로덕트 팀이 전문가 답안으로 자사 AI 기능을 채점해 보는 실사 에피소드를 녹화합니다."}, // Peter Yang
  "UCwAnu01qlnVg1Ai2AbtTMaA": {"en":"Make a short tutorial on adding an expert-reviewed evaluation step to an AI product workflow.","ko":"AI 제품 워크플로에 전문가 검수 평가 단계를 추가하는 짧은 튜토리얼을 만듭니다."}, // Jeff Su
  "UC5CFQxaUyUYzv3oQFU8Je4g": {"en":"Record a conversation on how product leaders should judge AI output quality before launch.","ko":"프로덕트 리더가 출시 전에 AI 출력 품질을 어떻게 판단해야 하는지 대화를 녹화합니다."}, // Shreyas Doshi
  "UCwBzlZnlkGeqKqa3Pd0YSCA": {"en":"Build a PM evaluation scenario together on camera, from ambiguous brief to graded answer.","ko":"모호한 기획부터 채점된 답안까지 PM 평가 시나리오를 카메라 앞에서 함께 만듭니다."}, // Marily Nika • AI Product Academy
};
const topicProposals:Record<string,{en:string;ko:string}>={
  "LLM & AI Engineering": {"en":"Build an LLM feature live on stream and grade its output with expert-written answers.","ko":"LLM 기능을 라이브로 만들고 전문가 답안으로 출력을 채점하는 빌드얼롱을 제작합니다."},
  "Product Management Craft": {"en":"Co-author a product-judgment scenario on camera, from ambiguous brief to shipped decision.","ko":"모호한 기획부터 출시 결정까지 제품 판단 시나리오를 카메라 앞에서 함께 작성합니다."},
  "Training Data & Model Evaluation": {"en":"Run a deep dive on how expert-written reference answers grade frontier model output.","ko":"전문가 참조답안이 프론티어 모델 출력을 채점하는 방식을 딥다이브로 다룹니다."},
  "AI Industry News & Frontier Labs": {"en":"Record a commentary segment on what frontier evaluations actually measure versus benchmark claims.","ko":"프론티어 평가가 실제로 측정하는 것과 벤치마크 주장의 차이를 코멘터리 세그먼트로 제작합니다."},
  "AI Careers & Expert Contracting": {"en":"Produce an inside look at paid expert evaluation work for AI labs, from onboarding to a graded task.","ko":"AI 랩 전문가 평가 작업을 온보딩부터 채점된 태스크까지 내부자 시점으로 소개하는 영상을 만듭니다."},
  "Data Science & Analytics": {"en":"Create a tutorial on turning dashboard judgment into an evaluation dataset for an AI product.","ko":"대시보드에서 길러 낸 판단력을 AI 제품의 평가 데이터셋으로 옮기는 튜토리얼을 제작합니다."},
  "Software Engineering & Dev Culture": {"en":"Run a build-along where developers grade an AI-coded feature against expert answers.","ko":"개발자가 AI가 짠 기능을 전문가 답안 기준으로 채점하는 빌드얼롱을 진행합니다."},
};
const defaultProposal={en:'We would like to discuss a piece of content to make together.',ko:'함께 만들 콘텐츠를 논의하고 싶습니다.'};

export function collabProposal(e:Entry,categoryEn:string,ko:boolean):string{
 const pick=creatorProposals[e.fields.channelId||'']||topicProposals[categoryEn]||defaultProposal;
 return ko?pick.ko:pick.en;
}
export const outreachProposal={
 en:(name:string,brand:string,idea:string)=>`Hi ${name}, we would love to explore a creator collaboration with ${brand}. Proposal: ${idea} Please let us know your availability and collaboration terms.`,
 ko:(name:string,brand:string,idea:string)=>`안녕하세요, ${name}님. ${brand}의 크리에이터 협업을 제안드립니다. 제안: ${idea} 진행 가능 여부와 협업 조건을 알려주시면 감사하겠습니다.`,
};
export const proposalCreatorIds=Object.keys(creatorProposals);
