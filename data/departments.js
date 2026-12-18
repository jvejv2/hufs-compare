/*
 * 학과별 비교 데이터 (기본값).
 * - 학과 홈페이지와 학교의 공식 학과 소개를 바탕으로 작성한 초안이다.
 * - status: "verified"(운영자가 원본과 대조 완료) | "unverified"(초안·원본 대조 전) | "unavailable"(원본에서 찾지 못함)
 * - 칸 내용 형식(모두 선택): summary(글), tags(진로 태그), facts([{label, value}] 또는 확인 불가 세부항목 {label, unavailable:true, url}),
 *   details(접어 두는 세부 내용)
 * - basis: applies(적용 기준), source_label(표시 근거: 원본 위치), sources(원본 링크), collected_at(수집일), verified_at/by(원본 대조일·대조자)
 * - 운영자 화면에서 고친 내용은 브라우저 저장소(localStorage)에 덮어쓰기로 저장되며, 이 파일은 바뀌지 않는다.
 * 학과를 추가할 때는 departments 배열에 같은 형식의 항목을 넣으면 된다(코드 수정 불필요).
 */
window.BASE_DATA = {
  version: "2026-12-09",
  items: [
    { key: "intro", label: "학과 소개·인사말" },
    { key: "career", label: "졸업 후 진로" },
    { key: "graduation", label: "졸업 요건" },
    { key: "double", label: "이중전공·부전공 신청 시기·정보" }
  ],
  departments: [
    {
      id: "biz",
      name: "경영학부",
      college: "경영대학",
      campus: "서울",
      home_url: "https://biz.hufs.ac.kr/biz/7858/subview.do",
      cells: {
        intro: {
          status: "unverified",
          summary: "경영학 이론에 한국외대의 지역학·국제관계·외국어 등 글로벌 지식을 융합한 교과과정을 운영한다고 소개한다. 학부장 인사말은 글로벌 마인드셋, 경영학 전문 지식 기반의 문제 해결 능력, 윤리적 리더십을 교육의 핵심으로 제시한다.",
          details: [
            "학부생은 트랙을 선택하고 53개의 다양한 수업을 수강할 수 있다고 안내",
            "교수진 분야: 재무, 회계, 매니지먼트, 마케팅, 국제경영, 정보시스템, 운영관리",
            "2018년 AACSB·KABEA 인증 획득, 2024년 재인증"
          ],
          basis: {
            applies: "적용 학년도 표시 없음",
            source_label: "경영학부 › 소개 / 인사말",
            sources: [
              { label: "소개", url: "https://biz.hufs.ac.kr/biz/7858/subview.do" },
              { label: "인사말", url: "https://biz.hufs.ac.kr/biz/7859/subview.do" }
            ],
            collected_at: "2026-12-09"
          }
        },
        career: {
          status: "unverified",
          tags: ["공·사기업", "정부기관", "교육계", "연구기관", "CPA·세무사·CFA", "재경 행정고시"],
          summary: "",
          details: [
            "별도의 '진로' 메뉴는 없고, 소개 페이지 안의 한 문단으로만 제공됨",
            "인사말: 졸업생은 글로벌 기업, 정부기관, 교육계, 창업, 연구기관 등에서 활약"
          ],
          basis: {
            applies: "적용 학년도 표시 없음",
            source_label: "경영학부 › 소개 › 졸업 후 진로 문단",
            sources: [{ label: "소개", url: "https://biz.hufs.ac.kr/biz/7858/subview.do" }],
            collected_at: "2026-12-09"
          }
        },
        graduation: {
          status: "unverified",
          facts: [
            { label: "등록", value: "8회(조기졸업 7회) 이상" },
            { label: "학점·평점", value: "교과영역별 졸업학점 이상, 총 평점 2.00 이상" },
            { label: "외국어 인증", value: "공인영어(FLEX 700·TOEIC 850·TOEFL IBT 89·IELTS 6.5 중 택1) 등 5가지 중 하나" },
            { label: "학점 배분", value: "원본 페이지에 학번별 학점 배분표 없음" }
          ],
          details: [
            "외국어 인증 대안: 공인한국어(외국인전형 등, TOPIK 5급), 국가고시 1차 합격, 교내외 수상(학부장 심사), 졸업시험 통과",
            "학점 이수 후 졸업시험·인증 미완료 시 수료(졸업대기) 처리"
          ],
          basis: {
            applies: "학번 구분 없음",
            source_label: "경영학부 › 학사안내 › 졸업요건",
            sources: [{ label: "졸업요건", url: "https://biz.hufs.ac.kr/biz/7865/subview.do" }],
            collected_at: "2026-12-09"
          },
          note: "원본 페이지 하단에 예시용 임시 문구(Lorem ipsum)가 남아 있음."
        },
        double: {
          status: "unverified",
          facts: [
            { label: "이중전공 시기", unavailable: true, url: "https://biz.hufs.ac.kr/biz/7862/subview.do" },
            { label: "부전공 시기", value: "매년 7월 중순 · 1월 중순" },
            { label: "대상", value: "2번째 학기 재학 중인 자" },
            { label: "자격", value: "평점 3.5 이상 + TOEIC 750 / FLEX 654 / TOEFL IBT 87 이상" },
            { label: "선발", value: "2차 경영학 기초 필기고사(경영학원론)" },
            { label: "방법", value: "종합정보시스템 신청" }
          ],
          details: [
            "이중전공 신청 기간·필기고사 일시는 '경영대학 홈페이지 공지사항 참조'로만 안내됨",
            "부전공: 다른 학과 전공과목 21학점 이상(42학점 미만) 이수",
            "글로벌캠퍼스 경상대학 학생은 경영대학 이중전공 불가(부전공 가능)"
          ],
          basis: {
            applies: "적용 학년도 표시 없음",
            source_label: "경영학부 › 학사안내 › 이중전공",
            sources: [{ label: "이중전공", url: "https://biz.hufs.ac.kr/biz/7870/subview.do" }],
            collected_at: "2026-12-09"
          },
          note: "신청 기간이 올라오는 공지사항은 게시판이라 자동 수집 금지(robots.txt) → 링크로만 제공."
        }
      }
    },
    {
      id: "chufs2",
      name: "중국외교통상학부",
      college: "중국학대학",
      campus: "서울",
      home_url: "https://chufs2.hufs.ac.kr/chufs2/m01_s01.do",
      cells: {
        intro: {
          status: "unverified",
          summary: "1954년 개교 당시 설립된 중국어과의 중국지역학 전통 위에 2014년 창설되었다. 학부장 인사말은 인문학 지식을 기반으로 한 중국 정치외교·경제통상·사회문화 학습과 중국 우수대학 파견·인턴십 기회를 소개한다.",
          details: [
            "교육목표: 외교·통상·법규·협상·실무 과정을 확대·특화하고 중국학 전반의 종합 교과과정 배치"
          ],
          basis: {
            applies: "적용 학년도 표시 없음",
            source_label: "중국외교통상학부 › 학부소개 / 교육목표",
            sources: [
              { label: "학부소개", url: "https://chufs2.hufs.ac.kr/chufs2/m01_s01.do" },
              { label: "교육목표", url: "https://chufs2.hufs.ac.kr/chufs2/m01_s02.do" }
            ],
            collected_at: "2026-12-09"
          }
        },
        career: {
          status: "unverified",
          tags: ["대기업", "공기업(KOTRA·무역협회)", "연구소", "대학원·국립외교원", "로스쿨·로펌", "회계사·관세사"],
          summary: "",
          details: [
            "주요 직업 예: 국제외교관, 외교통상연구원, 금융전문가, 해외영업원, 무역사무원, 기자, 통번역가 등",
            "최근 취업 기업 예: KOTRA, KITA, 삼성전자, 대한항공, 인천국제공항공사, 우리은행, 현대자동차, 네이버, LG화학 등",
            "학위명: 중국외교통상학사 (전공심화는 중국정치경제학사)"
          ],
          basis: {
            applies: "적용 학년도 표시 없음",
            source_label: "중국외교통상학부 › 학부소개 › 졸업 후 진로",
            sources: [{ label: "졸업 후 진로", url: "https://chufs2.hufs.ac.kr/chufs2/4427/subview.do" }],
            collected_at: "2026-12-09"
          }
        },
        graduation: {
          status: "unverified",
          facts: [
            { label: "15~24학번", value: "총 134학점 · 이중전공 시 제1전공 54 + 이중전공 42학점" },
            { label: "25학번 이후", value: "총 126학점 · 이중전공 시 제1전공 42 + 이중전공 42학점" },
            { label: "공통", value: "경제·정치·공통 영역 7과목 필수, 중국어 FLEX 600 또는 HSK 6급 이상" }
          ],
          details: [
            "필수교과(25학번 이후): 초급중국어(1)(2), 중국어회화(1)(2), 중국학개론(1)(2), 실용중국어(1)(2)",
            "필수교과(15~24학번): 기초중국어(1)(2), 생활(실용)중국어(1)(2), 중국학개론(1)(2)",
            "특기자·중화권 유학생은 별도의 필수·수강금지 과목 규정 적용"
          ],
          basis: {
            applies: "학번별 기준 (15~24학번 / 25학번 이후)",
            source_label: "중국외교통상학부 › 학사정보 › 졸업요건",
            sources: [{ label: "졸업요건", url: "https://chufs2.hufs.ac.kr/chufs2/m03_s01.do" }],
            collected_at: "2026-12-09"
          }
        },
        double: {
          status: "unverified",
          facts: [
            { label: "시기", unavailable: true, url: "https://chufs2.hufs.ac.kr/chufs2/18902/subview.do" },
            { label: "이중전공", value: "42학점 (15~24학번 · 25학번 이후 동일)" },
            { label: "부전공", value: "21학점, 전공 필수 과목 없음" },
            { label: "필수", value: "초급중국어(1)(2), 중국어회화(1)(2), 중국학개론(1)(2), 실용중국어(1)(2) + 경제·정치·공통 7과목 (25학번 이후)" }
          ],
          details: [
            "중국언어문화학부·중국어교육전공 학생은 이중전공 이수 금지 과목 별도 규정"
          ],
          basis: {
            applies: "학번별 기준 (15~24학번 / 25학번 이후)",
            source_label: "중국외교통상학부 › 학사정보 › 이중(부)전공",
            sources: [{ label: "이중(부)전공", url: "https://chufs2.hufs.ac.kr/chufs2/18902/subview.do" }],
            collected_at: "2026-12-09"
          },
          note: "신청 시기는 학부 페이지에서 찾지 못함."
        }
      }
    }
  ]
};


// 학교 공식 학과 소개에 실린 서울캠퍼스 학과·학부. 두 기존 학과의 상세 자료는 위에 둔다.
for (const [id, name, college, homeUrl, introUrl, intro, career] of [
  ["ellt","ELLT학과","영어대학","https://ellt.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11224/subview.do","영어학과 언어공학을 함께 공부하며 영어 데이터를 분석하는 역량을 기른다."],
  ["elc","영미문학·문화학과","영어대학","https://elc.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11224/subview.do","영어권 문학과 문화를 읽고 분석하며 비평적 사고와 영어 표현력을 기른다."],
  ["eicc","영어통번역학과","영어대학","https://eicc.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11224/subview.do","영어 통역·번역과 함께 국제회의 및 글로벌 커뮤니케이션 실무를 배운다."],
  ["hufsfr","프랑스어학부","서양어대학","https://hufsfr.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11225/subview.do","프랑스어 실력을 바탕으로 문학과 문화, 통번역, 프랑스·유럽연합 지역을 공부한다."],
  ["deutsch","독일어과","서양어대학","https://deutsch.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11225/subview.do","독일어 의사소통 능력을 기르고 독일어권의 사회와 문화를 탐구한다."],
  ["hufsrussia","노어과","서양어대학","https://hufsrussia.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11225/subview.do","러시아어를 배우고 러시아와 옛 소련 지역의 언어·문화·사회를 연구한다.","학교는 졸업생의 활동 분야로 공공기관, 국제통상, 교육·연구, 통번역, 언론 등을 소개한다."],
  ["hufspain","스페인어과","서양어대학","https://hufspain.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11225/subview.do","스페인어를 배우고 스페인과 중남미의 문학, 역사, 사회 및 경제를 공부한다."],
  ["italiano","이탈리아어과","서양어대학","https://italiano.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11225/subview.do","이탈리아어와 이탈리아의 문학, 예술, 지역 문화를 공부한다."],
  ["portuguese","포르투갈어과","서양어대학","https://portuguese.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11225/subview.do","포르투갈어를 배우고 유럽, 중남미, 아프리카의 포르투갈어권을 연구한다.","졸업생은 제조업, 무역, 금융, 외교, 언론, 교육·연구 등에서 활동한다."],
  ["neds","네덜란드어과","서양어대학","https://neds.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11225/subview.do","네덜란드어를 배우고 네덜란드와 벨기에 등 네덜란드어권의 문학·문화를 공부한다."],
  ["scan","스칸디나비아어과","서양어대학","https://scan.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11225/subview.do","스칸디나비아 지역 언어와 북유럽의 문화·사회를 공부한다."],
  ["malayindo","말레이·인도네시아어과","아시아언어문화대학","https://hufsmain.hufs.ac.kr/malayindo/index.do","https://www.hufs.ac.kr/hufs/11226/subview.do","말레이·인도네시아어를 배우고 인도네시아와 말레이시아를 중심으로 말레이권의 문학과 지역사회를 연구한다."],
  ["arab","아랍어과","아시아언어문화대학","https://arab.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11226/subview.do","아랍어 회화·문법부터 아랍 문학과 중동 지역학까지 다룬다.","학교는 외교·공공기관, 언론, 기업, 항공, 통번역 등에서 활동하는 졸업생을 소개한다."],
  ["thai","태국학과","아시아언어문화대학","https://thai.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11226/subview.do","태국어를 바탕으로 태국과 라오스의 언어와 사회·문화를 공부한다.","학교는 졸업생의 활동 분야로 한·태 통상, 외교, 문화 교류 등을 소개한다."],
  ["vietnamese","베트남어과","아시아언어문화대학","https://vietnamese.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11226/subview.do","베트남어와 베트남의 사회·문화 및 한국과 베트남의 교류를 공부한다."],
  ["india","인도어과","아시아언어문화대학","https://india.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11226/subview.do","힌디어를 중심으로 산스크리트어와 우르두어를 접하고 인도의 문학, 사회, 정치·경제를 공부한다."],
  ["turkazeri","튀르키예·아제르바이잔학과","아시아언어문화대학","https://turkazeri.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11226/subview.do","튀르키예어와 아제르바이잔을 비롯한 투르크 문화권의 역사와 사회를 다룬다."],
  ["iran","페르시아어·이란학과","아시아언어문화대학","https://iran.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11226/subview.do","페르시아어 실력을 기르고 이란 및 인접 지역의 정치·경제·문화를 공부한다."],
  ["mongolian","몽골학과","아시아언어문화대학","https://mongolian.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11226/subview.do","2026년부터 몽골어과에서 개편됐다. 몽골어와 몽골의 경제, 사회, 역사, 외교 및 문화를 공부한다."],
  ["chufs1","중국언어문화학부","중국학대학","https://chufs1.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11227/subview.do","중국어와 중국 문화에 더해 언어학, 문화 연구, 중국 관련 데이터 활용을 공부한다.","학교는 중국 연구·교육과 중국 진출 기업 등에서 활동하는 졸업생을 소개한다."],
  ["hufsjp1","일본언어문화학부","일본학대학","https://hufsjp1.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11228/subview.do","일본어를 정밀하게 구사하는 능력을 기르고 일본의 언어와 문화를 인문학적으로 연구한다."],
  ["hufsjp","융합일본지역학부","일본학대학","https://hufsjp.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11228/subview.do","일본어를 바탕으로 일본의 역사, 문화, 사회, 정치 및 경제를 종합적으로 다룬다."],
  ["hufspol","정치외교학과","사회과학대학","https://hufspol.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11229/subview.do","국내 정치와 국제관계에서 나타나는 제도, 정책, 갈등을 사회과학적으로 분석한다."],
  ["hufspa","행정학과","사회과학대학","https://hufspa.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11229/subview.do","행정학과 정책 분석을 공부하고 실제 정책 사례를 검토한다.","학교는 공공 부문, 기업, 법조, 언론 및 학계 등으로 진출한 졸업생을 소개한다."],
  ["commu","미디어커뮤니케이션학부","사회과학대학","https://commu.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11229/subview.do","커뮤니케이션 이론을 바탕으로 언론, 광고·홍보, 영상, 방송을 공부한다.","학교 소개에서 언론, 광고·홍보, 영상·방송 등 미디어 산업 분야를 안내한다."],
  ["iel","국제통상학과","상경대학","https://iel.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11230/subview.do","국제무역과 통상 정책·법규를 경제학과 법학의 관점에서 공부한다."],
  ["econ","경제학부","상경대학","https://econ.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11230/subview.do","미시·거시경제 이론과 경제 분석 방법을 배우고 국내외 경제 문제에 적용한다."],
  ["hufsee","영어교육과","사범대학","https://hufsee.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11232/subview.do","영어 실력과 교수 능력을 함께 기르며 영어 교육 현장에서 활용하는 수업 방법을 공부한다.","영어 교사와 영어교육 전문가를 양성한다."],
  ["hufskle","한국어교육과","사범대학","https://hufskle.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11232/subview.do","중등학교의 국어교육과 외국인 학습자를 위한 한국어 교수법을 함께 공부한다.","학교는 중등 국어 교원과 외국인 대상 한국어 교사를 양성한다고 안내한다."],
  ["fe","외국어교육학부(프랑스어교육전공)","사범대학","https://fe.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11232/subview.do","프랑스어와 프랑스어 교수법을 공부한다.","졸업생은 중등교육, 연구, 통번역, 언론 및 기업 등에서 활동한다."],
  ["germanedu","외국어교육학부(독일어교육전공)","사범대학","https://germanedu.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11232/subview.do","교육학을 바탕으로 독일어, 독일어권 문화 및 독일어 교수법을 공부한다.","학교는 중등 독일어 교원과 독일어를 활용하는 사회·학문 분야를 진로로 안내한다."],
  ["cle","외국어교육학부(중국어교육전공)","사범대학","https://cle.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11232/subview.do","중국어 구사 능력과 중국어 교수법을 기르며 수업 경연, 워크숍 등 교육 활동에 참여할 수 있다.","학교는 중등 중국어 교원 등 중국어교육 전문가를 양성한다고 안내한다."],
  ["langai","Language & AI 융합학부","AI융합대학","https://langai.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11233/subview.do","언어를 과학적으로 이해하고 언어 자원을 처리하는 인공지능·언어공학을 공부한다."],
  ["ssai","Social Science & AI 융합학부","AI융합대학","https://ssai.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11233/subview.do","사회과학과 지역학의 문제를 인공지능 및 빅데이터 분석 방법으로 다룬다."],
  ["hufsdis","국제학부","서울캠퍼스","https://hufsdis.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11234/subview.do","국제관계, 국제개발협력 및 국제경제를 영어로 공부한다.","학교는 국제기구, 정부기관, 국내외 기업과 대학원 진학 등을 진로로 안내한다."],
  ["ld","Language & Diplomacy학부","서울캠퍼스","https://ld.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11235/subview.do","외국어와 국제정치학, 경제학, 국제법 및 외교 실무를 함께 공부한다.","학교는 외교·국제관계 분야의 인재 양성을 교육 목표로 제시한다."],
  ["lt","Language & Trade학부","서울캠퍼스","https://lt.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11236/subview.do","외국어를 바탕으로 국제무역, 금융, 회계, 통상법의 이론과 실무를 공부한다.","학교는 금융공기업, 다국적 기업, 회계 및 국가고시 분야를 안내한다."],
  ["hufskfl","KFL학부","서울캠퍼스","https://hufskfl.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/11237/subview.do","외국인 학생 대상 학부로 한국어교육과 한국어통번역 두 전공을 운영한다.","해외 현지 한국어교사와 한국어 통번역 전문가 양성을 목표로 한다."],
  ["somd","자유전공학부(서울)","미네르바대학","https://somd.hufs.ac.kr/","https://www.hufs.ac.kr/hufs/14110/subview.do","2025학년도 신설 학부로 1학년 때 전공을 탐색하고 전공선택 또는 자율융합 트랙을 선택한다."]
]) {
  const profileSource = {label:"한국외대 학과 소개", url:introUrl};
  const homeSource = {label:"학과 홈페이지", url:homeUrl};
  const profile = summary => ({
    status:"unverified",
    summary,
    basis:{applies:"학과 공통 소개", source_label:"학교 공식 학과 소개",
      sources:[profileSource], collected_at:"2026-12-18"}
  });
  const pending = () => ({
    status:"unavailable",
    basis:{applies:"", source_label:"학과 원문 확인 필요", sources:[homeSource]}
  });
  window.BASE_DATA.departments.push({
    id, name, college, campus:"서울", home_url:homeUrl,
    cells:{intro:profile(intro), career:career ? profile(career) : pending(),
      graduation:pending(), double:pending()}
  });
}

// 국제통상학과 공식 학사 안내로 서울캠퍼스 기본 정보를 보완한다.
Object.assign(window.BASE_DATA.departments.find(department => department.id === "iel").cells, {
  "intro": {
    "status": "unverified",
    "summary": "국제경제학과 통상 관련 법을 함께 공부한다. 무역·금융과 국제통상법의 이론을 바탕으로 국제경제 현안을 분석하는 역량을 기른다.",
    "basis": {
      "applies": "국제통상학과 학부 소개",
      "source_label": "학과장 인사말",
      "sources": [
        {
          "label": "학과장 인사말",
          "url": "https://iel.hufs.ac.kr/iel/2469/subview.do"
        }
      ],
      "collected_at": "2026-12-18"
    }
  },
  "career": {
    "status": "unverified",
    "summary": "졸업생은 국제기구, 민간기업, 공기업·공공기관, 은행·증권사 등 금융기관과 교직에 진출한다.",
    "basis": {
      "applies": "학과 홈페이지가 소개한 졸업생 진출 분야",
      "source_label": "학과장 인사말·졸업생 진로",
      "sources": [
        {
          "label": "학과장 인사말·졸업생 진로",
          "url": "https://iel.hufs.ac.kr/iel/2469/subview.do"
        }
      ],
      "collected_at": "2026-12-18"
    }
  },
  "graduation": {
    "status": "unverified",
    "summary": "제1전공 졸업 총학점(서울 상경대학 일반 기준) · 15~24학번 134학점, 25학번 이후 126학점\n영역별 최소학점과 학과 지정 전공필수 과목을 이수하고, 총 평점평균 2.00 이상을 충족해야 한다.\n학과는 졸업시험을 시행한다. 2026학년도 2학기에는 시험 통과 후에도 기간 내 졸업 의사를 제출해야 한다. 이중전공자는 본인 제1전공의 졸업요건도 확인하고, 부전공의 별도 졸업시험 여부는 학과에 확인.",
    "basis": {
      "applies": "제1전공 총학점과 학과 졸업시험 안내",
      "source_label": "학번별 졸업학점 배분표",
      "sources": [
        {
          "label": "학번별 졸업학점 배분표",
          "url": "https://iel.hufs.ac.kr/hufs/11373/subview.do"
        },
        {
          "label": "학과 졸업요건",
          "url": "https://iel.hufs.ac.kr/iel/6382/subview.do"
        },
        {
          "label": "2026-2 졸업시험 통과자 졸업신청 안내",
          "url": "https://iel.hufs.ac.kr/iel/2487/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGaWVsJTJGNDM1JTJGMjc0OTM4JTJGYXJ0Y2xWaWV3LmRvJTNG"
        }
      ],
      "collected_at": "2026-12-18"
    }
  },
  "double": {
    "status": "unverified",
    "facts": [
      {
        "label": "대상",
        "value": "학교 공통 · 최초 1학년 2학기 재학생 또는 해당 학기 편입 희망자, 변경 3학기 이상 재학생·휴학생"
      },
      {
        "label": "부전공 신청 자격",
        "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
      },
      {
        "label": "선발",
        "value": "학교 공통 · 1학년 과정 마친 뒤 15~24학번은 34학점 이상, 25학번 이후는 32학점 이상 취득자 우선 배정. 학과별 합격선과 추가 심사는 확인 불가."
      },
      {
        "label": "부전공 선발",
        "value": "학교 공통 · 신청한 부전공으로 배정. 적용 제한은 학과에 확인."
      },
      {
        "label": "필수",
        "value": "학과 전공필수표(2026-2) · 경제학원론(1)·(2), 경제수학·통계, 법·통상 과목, 미시·거시경제분석 등. 전체 목록은 부록 참조. 이중전공에 적용되는 과목과 예외는 학과 확인 필요."
      },
      {
        "label": "부전공 필수 과목",
        "value": "의무 없음(학교 공통 전공필수 기준)"
      }
    ],
    "basis": {
      "applies": "15~24학번·25학번 이후 학교 공통 기준 및 2026-2 학과 과목표",
      "source_label": "서울 2026-2 수강편람 79~80쪽",
      "sources": [
        {
          "label": "서울 2026-2 수강편람 79~80쪽",
          "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
        },
        {
          "label": "2026-2 전공필수 교과목표",
          "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
        },
        {
          "label": "학교 전공필수 안내",
          "url": "https://iel.hufs.ac.kr/hufs/11371/subview.do"
        },
        {
          "label": "국제통상학과 문의",
          "url": "https://iel.hufs.ac.kr/iel/6380/subview.do"
        }
      ],
      "collected_at": "2026-12-18"
    }
  }
});
