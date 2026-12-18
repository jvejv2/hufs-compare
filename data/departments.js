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

// 공식 학과 홈페이지에 근거해 서울캠퍼스 학과별 자료를 보완한다.
for (const [id, profile] of Object.entries({
  "hufsdis": {
    "home_url": "https://hufsdis.hufs.ac.kr/hufsdis/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "정치·경제·사회학을 엮어 국제관계, 국제개발 및 세계 경제를 영어로 공부한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufsdis.hufs.ac.kr/hufsdis/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공·이중전공: 졸업시험 통과와 전공필수 이수가 필요하다. 학교 졸업학점과 평점평균 2.0 이상도 확인해야 한다.\n이중전공자는 국제학부 지정 영어 성적을 제출한다. 제1전공자의 외국어 제출 서류는 입학전형별로 다르다. 부전공에는 국제학부 졸업시험·제출서류 요건이 없다.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufsdis.hufs.ac.kr/hufsdis/4244/subview.do"
            },
            {
              "label": "졸업 세부 기준",
              "url": "https://hufsdis.hufs.ac.kr/hufsdis/4245/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "경제학원론(1)·(2), 문화의 이해, 국제학영어논문작성법, 국제학영어토론과발표, 국제관계: 이론과 실제. 봉사 과목 제외."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "25학번은 경제학원론(1)·(2), 문화의 이해, 국제학영어논문작성법, 국제학영어토론과발표, 국제관계: 이론과 실제. 26학번부터는 경제학원론(1)·(2), 문화의 이해, 국제관계: 이론과 실제."
          },
          {
            "label": "부전공 필수 과목",
            "value": "의무 없음"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufsdis.hufs.ac.kr/hufsdis/4179/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufsdis.hufs.ac.kr/hufsdis/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "국제기구, 비정부기구(NGO), 글로벌 기업 등에서 일하는 데 필요한 역량을 기른다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://hufsdis.hufs.ac.kr/hufsdis/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "neds": {
    "home_url": "https://neds.hufs.ac.kr/neds/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "네덜란드어와 베네룩스 지역의 문화·사회 및 네덜란드어권 지역을 공부한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://neds.hufs.ac.kr/neds/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과 공개 졸업인증 기준은 FLEX 네덜란드어 또는 CFL 능력평가 중 하나에서 600점 이상이다. 영어대학 학생이 제2외국어 인증용으로 선택하는 경우의 FLEX 400점 기준과 구분한다.\n제1전공 전공필수 이수 및 학번별 졸업학점은 학사정보를 확인. 이중·부전공 적용 예외는 학과 확인 필요.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://neds.hufs.ac.kr/neds/m02_s04.do"
            },
            {
              "label": "졸업 세부 기준",
              "url": "https://neds.hufs.ac.kr/neds/m02_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "전공필수표에 초·중급 강독문법, 회화·작문과 멀티미디어, FLEX 교과목이 안내된다. 이중전공에 적용되는 전체 과목과 면제 기준은 학과 확인 필요."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "전공필수표에 초·중급 강독문법, 회화·작문과 멀티미디어, FLEX 교과목이 안내된다. 이중전공에 적용되는 전체 과목과 면제 기준은 학과 확인 필요."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://neds.hufs.ac.kr/neds/m02_s02.do"
            },
            {
              "label": "2026-2 전공필수 교과목표",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://neds.hufs.ac.kr/neds/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "국내외 기업과 네덜란드계 기업, 외교부·대사관 및 교육기관 등으로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://neds.hufs.ac.kr/neds/m01_s05.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "hufsrussia": {
    "home_url": "https://hufsrussia.hufs.ac.kr/hufsrussia/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "러시아어를 바탕으로 러시아 및 유라시아 지역의 문학·문화·사회를 연구한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufsrussia.hufs.ac.kr/hufsrussia/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공·이중전공: 전공필수 이수와 러시아어 FLEX 601점 이상이 원칙이다. FLEX 응시 후 601점에 못 미친 경우 입학 후 취득한 TORFL 1단계 이상으로 대체할 수 있으며, 별도 완화 기준도 있다.\n부전공은 해당 이수학점만 충족하면 되며 노어과 전공필수와 러시아어 FLEX 요건이 없다.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufsrussia.hufs.ac.kr/hufsrussia/2573/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "1차 서류심사(성적증명서, 학과 양식 이력서·자기소개서) 후 통과자를 대상으로 2차 면접을 실시한다. 접수와 면접 일정은 해당 학기 학과 공지 확인."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "러시아어말하기(1)·(2), 러시아어말하기심화(1)·(2). 2026-2 수강편람 부록은 이중전공 24학번부터 초급러시아어(1)·(2) 추가를 안내한다. 24학번은 학과 내규 본문과 표기가 달라 학과 확인 필요."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "러시아어말하기(1)·(2), 초급러시아어(1)·(2), 러시아어말하기심화(1)·(2). 외국어특기생·순수외국인전형은 대체과목 규정 확인."
          },
          {
            "label": "부전공 필수 과목",
            "value": "의무 없음"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 이중전공 선발 안내",
          "sources": [
            {
              "label": "학과 이중전공 선발 안내",
              "url": "https://hufsrussia.hufs.ac.kr/hufsrussia/16714/subview.do"
            },
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufsrussia.hufs.ac.kr/hufsrussia/m03_s02.do"
            },
            {
              "label": "2026-2 전공필수 교과목표",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufsrussia.hufs.ac.kr/hufsrussia/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "deutsch": {
    "home_url": "https://deutsch.hufs.ac.kr/deutsch/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "독일어 의사소통 능력을 기르고 독일어권 문학·문화·사회와 유럽 지역을 공부한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://deutsch.hufs.ac.kr/deutsch/4789/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공 일반 졸업 총학점: 15~24학번 134학점, 25학번 이후 126학점. 후자는 기초 영역 6학점도 이수한다.\n이중전공 졸업인증은 독일어 FLEX 평균 성취율 50% 이상이다. 제1전공은 입학년도·전형별로 기준이 다르므로 별도 졸업인증 규정을 확인한다.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://deutsch.hufs.ac.kr/deutsch/4798/subview.do"
            },
            {
              "label": "졸업 세부 기준",
              "url": "https://deutsch.hufs.ac.kr/bbs/deutsch/1992/73072/artclView.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "학과 졸업필수 안내: 독일어 말하기 B2·읽기 B2·쓰기 B2·어휘와 구문 B2. 이중전공 적용 범위는 학과 확인 필요."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "학과 졸업필수 안내: 독일문학·언어학·예술문화 기초세미나, 독일지역사정(역사), 독일어 말하기 B2·읽기 B2, 독일어발표와토론. 이중전공 적용 범위는 학과 확인 필요."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://deutsch.hufs.ac.kr/deutsch/4806/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGZGV1dHNjaCUyRjkxNSUyRjI2NTM4MSUyRmFydGNsVmlldy5kbyUzRg%3D%3D"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://deutsch.hufs.ac.kr/deutsch/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "졸업생은 교육, 기업, 외교, 문화 및 연구 등에서 활동한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://deutsch.hufs.ac.kr/deutsch/4789/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "malayindo": {
    "home_url": "https://hufsmain.hufs.ac.kr/malayindo/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "말레이·인도네시아어를 배우고 인도네시아와 말레이시아를 중심으로 말레이권의 언어와 문화·사회를 공부한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufsmain.hufs.ac.kr/malayindo/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과가 2026학년도 2학기 졸업시험을 시행한 것은 확인된다. 합격 점수, 대체 방법, 이중·부전공별 시험 적용 범위는 해당 학기 학과 공지에서 확인 필요.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufsmain.hufs.ac.kr/malayindo/3250/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "2026-2 전공필수표에 초·중급 마인어와 회화·작문, 영상마인어 및 지역학 과목이 안내된다. 이중전공 적용·면제는 학과 확인 필요."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "2026-2 전공필수표에 초·중급 마인어와 회화·작문, 영상마인어 및 지역학 과목이 안내된다. 이중전공 적용·면제는 학과 확인 필요."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufsmain.hufs.ac.kr/malayindo/m01_s03.do"
            },
            {
              "label": "2026-2 전공필수 교과목표",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufsmain.hufs.ac.kr/malayindo/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "말레이시아·인도네시아 관련 기업과 현지 기관, 외교부 등 정부기관에서 졸업생이 활동한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://builder.hufs.ac.kr/user/indexSub.action?codyMenuSeq=32354392&linkUrl=2_1_2.html&mainFrame=right&menuFrame=left&menuType=T&siteId=col&sortChar=ABB&uId=5"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "mongolian": {
    "home_url": "https://mongolian.hufs.ac.kr/mongolian/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "몽골어를 익히고 몽골의 역사·사회·문화와 정치·경제를 함께 공부한다. 기존 몽골어과는 2026년부터 몽골학과로 개편됐다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://mongolian.hufs.ac.kr/mongolian/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공·이중전공: 7학기 이상 재적생이 졸업시험에 응시할 수 있다. 최초에는 학과 졸업시험 또는 몽골어 FLEX 650점 이상으로 충족한다. 학과 시험 불합격 후에는 다음 학기에 논문으로 대체할 수 있다. 부전공 별도 시험 여부는 학과 확인 필요.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://mongolian.hufs.ac.kr/mongolian/m03_s03.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "학과 전공필수표에 초·중·고급 몽골어회화, 초급·실용몽골어문법, 기초몽골어언어실습, 고전몽골어가 안내된다. 이중전공 적용 범위는 학과 확인 필요."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "학과 전공필수표에 초·중·고급 몽골어회화, 초급·실용몽골어문법, 기초몽골어언어실습, 고전몽골어가 안내된다. 이중전공 적용 범위는 학과 확인 필요."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://mongolian.hufs.ac.kr/mongolian/m03_s01.do"
            },
            {
              "label": "2026-2 전공필수 교과목표",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://mongolian.hufs.ac.kr/mongolian/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "몽골 관련 기업·금융, 정부·공공기관, 통번역, 교육·연구, 언론 등으로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://mongolian.hufs.ac.kr/mongolian/3005/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "commu": {
    "home_url": "https://commu.hufs.ac.kr/commu/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "언론·정보, 광고·PR·브랜딩, 방송·영상·뉴미디어에서 커뮤니케이션 이론과 실무를 공부한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://commu.hufs.ac.kr/commu/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공·이중전공은 졸업시험, 졸업논문, 졸업작품 중 학부가 안내하는 방식을 선택한다. 시험은 7학기 이상 등록하고 졸업학점 이수가 가능한 학생이 본인 세부전공 1과목과 다른 영역 1과목을 응시한다. 부전공은 이 안내의 응시 대상에 명시되어 있지 않다.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://commu.hufs.ac.kr/commu/m02_s05.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "15~16학번은 전공필수 의무 없음. 17~24학번은 학부 공통과 선택한 세부전공의 필수 과목을 이수. 최초 신청이 늦어진 경우나 편입은 별도 기준 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "학부 공통과 선택한 세부전공의 지정 필수 과목 이수. 편입생은 편입년도 기준 세부전공 필수만 적용되며 최초 신청이 늦어진 경우 신청년도 기준 확인."
          },
          {
            "label": "부전공 필수 과목",
            "value": "의무 없음"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://commu.hufs.ac.kr/commu/m02_s01.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://commu.hufs.ac.kr/commu/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "vietnamese": {
    "home_url": "https://vietnamese.hufs.ac.kr/vietnamese/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "베트남어를 바탕으로 베트남의 역사·사회·문화를 이해하고 현지와 교류하는 역량을 기른다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://vietnamese.hufs.ac.kr/vietnamese/4687/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "2026학년도 2학기 학과 공지에서 졸업시험·졸업논문 합격 및 성적보고서 제출 절차를 안내했다. 점수·대체 요건과 제1·이중·부전공별 적용 범위는 해당 학기 학과 공지 확인 필요.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://vietnamese.hufs.ac.kr/vietnamese/4705/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGdmlldG5hbWVzZSUyRjg5NCUyRjI3NjY1MSUyRmFydGNsVmlldy5kbyUzRg%3D%3D"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "서울 2026-2 수강편람",
          "sources": [
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://vietnamese.hufs.ac.kr/vietnamese/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "국내외 기업의 베트남 관련 부서와 현지 법인, 금융, 외교·공공기관, 통번역·언론·연구 분야로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://vietnamese.hufs.ac.kr/vietnamese/4688/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "scan": {
    "home_url": "https://scan.hufs.ac.kr/hufsscan/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "스웨덴어·덴마크어·노르웨이어를 배우고 북유럽의 사회, 정치, 문화와 복지 제도를 공부한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://scan.hufs.ac.kr/hufsscan/2195/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공·이중전공: 학과 졸업요건으로 FLEX 스웨덴어 550점 이상을 안내한다. 졸업시험 성적 반영과 별도 외국어 인증은 학사 요건을 확인한다.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://scan.hufs.ac.kr/hufsscan/m02_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "2026-2 부록 기준, 15~21학번은 중급스웨덴어회화(1)·(2). 22~24학번은 초·중급스웨덴어회화(각 1·2), 초급덴마크어, 스웨덴어쓰기연습(1)·(2)."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "초·중급스웨덴어회화(각 1·2), 초급덴마크어, 스웨덴어쓰기연습(1)·(2)."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://scan.hufs.ac.kr/hufsscan/m02_s01.do"
            },
            {
              "label": "2026-2 전공필수 교과목표",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://scan.hufs.ac.kr/hufsscan/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "졸업생은 국제기구, 대사관, 기업, 학계 등에서 활동한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://scan.hufs.ac.kr/hufsscan/2195/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "hufspain": {
    "home_url": "https://hufspain.hufs.ac.kr/hufspain/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "스페인어와 스페인·중남미의 언어학, 문학, 역사, 정치·경제를 공부한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufspain.hufs.ac.kr/hufspain/4755/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공·이중전공: 지정 전공필수와 FLEX 스페인어 기준 충족. 제1전공 17학번 이후·이중전공 16학번 이후 듣기·읽기 600점, 말하기·쓰기 각각 150점 이상. 그 이전 학번은 점수 구간이 다르다.\n학과는 부전공 졸업요건으로 21학점 취득을 안내한다.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufspain.hufs.ac.kr/hufspain/4765/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "지정 필수 이수. 이중전공 19학번 이후는 회화·말하기 등 지정 과목 10학점과 언어학·문학·지역학 각 4학점(합계 22학점). 이전 학번과 대체과목은 원문 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "지정 과목 10학점과 언어학·문학·지역학 각 4학점(합계 22학점). 개정 과목과 대체 인정 범위는 원문 확인."
          },
          {
            "label": "부전공 필수 과목",
            "value": "의무 없음"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufspain.hufs.ac.kr/hufspain/4765/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufspain.hufs.ac.kr/hufspain/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "졸업생은 외교와 공공기관, 기업, 언론, 스페인어 교육·연구 등에서 활동한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://hufspain.hufs.ac.kr/hufspain/5011/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "arab": {
    "home_url": "https://arab.hufs.ac.kr/arab/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "아랍어 회화·문법과 아랍권의 문학·문화·지역 정세를 공부한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://arab.hufs.ac.kr/arab/7981/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공 학과 안내: 15~24학번 총 134학점, 25학번 이후 총 126학점과 학번별 전공필수 및 학과 졸업시험 통과가 필요하다. FLEX 아랍어 언어 영역 대체의 시행 여부는 학과 안내상 미정이므로 해당 학기 공지를 확인한다.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://arab.hufs.ac.kr/arab/2546/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "학과 졸업요건에 초급·중급 아랍어회화(각 1·2) 중 2과목이 전공필수로 기재된다. 이중전공 적용 범위는 학과에 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "학과 전공필수표에 초급회화·문법, 아랍학입문, 아랍사회의이해, 중급회화·아랍어 및 심화과목이 안내된다. 이중전공 적용 범위와 예외는 학과에 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://arab.hufs.ac.kr/arab/2546/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://arab.hufs.ac.kr/arab/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "elc": {
    "home_url": "https://elc.hufs.ac.kr/hufselc/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "영어권 문학과 문화, 작품의 시대적·사회적 배경을 읽고 비평과 토론을 한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://elc.hufs.ac.kr/hufselc/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "서울캠퍼스 일반 졸업학점은 제1전공 15~24학번 총 134학점, 25학번 이후 총 126학점이다. 제1전공과 이중전공은 학교가 정한 전공별 졸업시험·논문 기준을 확인해야 한다. 영미문학·문화학과 자체 어학점수와 대체 요건은 확인 불가.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학교 졸업학점 배분표",
          "sources": [
            {
              "label": "학교 졸업학점 배분표",
              "url": "https://www.hufs.ac.kr/hufs/11373/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "서울 2026-2 수강편람",
          "sources": [
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://elc.hufs.ac.kr/hufselc/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "졸업생은 언론, 법, 교육, 문화예술, 정책 등 여러 분야에서 활동한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://elc.hufs.ac.kr/hufselc/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "hufsee": {
    "home_url": "https://hufsee.hufs.ac.kr/hufsee/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "영어 의사소통과 영어 교수법, 디지털 수업 활용을 공부해 중등 영어 교원과 교육 전문가를 양성한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufsee.hufs.ac.kr/hufsee/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과 필수과목·졸업시험 및 교직요건을 충족해야 한다. 공인영어 성적은 2027년 8월 졸업까지 FLEX 750·TOEIC 850·TOEFL 99·IELTS 7.0 중 하나 이상, 2028년 2월 졸업부터 720·820·95·6.5 이상. 제1전공 별도 학과활동과 교원자격 요건은 원문 확인.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufsee.hufs.ac.kr/hufsee/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "비사범대 학생은 사범대학 학과로 이수 불가. 학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "비사범대 학생은 사범대학 학과로 이수 불가. 학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "학번별 영어교수·영어학·교과교육 지정 과목 이수. 19학번 이후 영어교육과 이중전공자는 웹활용영어교육도 필수."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "학과 지정 전공·교직 과목과 이중전공자 필수 웹활용영어교육 이수. 세부 과목과 교원자격 이수표는 원문 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufsee.hufs.ac.kr/hufsee/m03_s01.do"
            },
            {
              "label": "2026-2 전공필수 교과목표",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufsee.hufs.ac.kr/hufsee/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "학교, 교육·출판, 기업·무역, 공공기관, 언론 등으로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://hufsee.hufs.ac.kr/hufsee/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "eicc": {
    "home_url": "https://eicc.hufs.ac.kr/eicc/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "영어 통·번역, 국제회의와 이문화 커뮤니케이션을 공부한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://eicc.hufs.ac.kr/eicc/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공·이중전공의 영어대학 종합시험 기준: TOEIC 805, FLEX 721, TOEFL iBT 94, IELTS 6.5 중 하나 이상. 25학번 이후 전공필수와 공통기초 이수 구분은 학과 표 참고.\n부전공은 학과 영어성적 요건과 전공필수 의무가 없으며, 기타언어 외국어 인증은 학사종합지원센터에 제출.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://eicc.hufs.ac.kr/eicc/4002/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "의무 없음"
          },
          {
            "label": "필수(25학번 이후)",
            "value": "통번역기초실습, 번역강독과실습, 한영통역의 각 (1)·(2) 중 하나씩 이수."
          },
          {
            "label": "부전공 필수 과목",
            "value": "의무 없음"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://eicc.hufs.ac.kr/eicc/4002/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://eicc.hufs.ac.kr/eicc/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "통번역과 관련 대학원, 중등교육, 국내외 기업 등으로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://eicc.hufs.ac.kr/eicc/m05_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "germanedu": {
    "home_url": "https://germanedu.hufs.ac.kr/germanedu/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "독일어, 독일어권 문화와 독일어 교수법을 공부해 중등 독일어 교원을 양성한다.",
        "basis": {
          "applies": "학부 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://germanedu.hufs.ac.kr/germanedu/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과 졸업시험은 독일어 FLEX로 시행한다. 2015학년도 입학생 최소 600점, 2016학년도 이후 최소 650점이며 성적표를 학과장실에 제출한다. 교원자격·교직이수 요건은 별도 확인.",
        "basis": {
          "applies": "학번·제1전공·이중전공·부전공별 조건은 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://germanedu.hufs.ac.kr/germanedu/4198/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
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
            "value": "비사범대 학생은 사범대학 학과로 이수 불가. 학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "비사범대 학생은 사범대학 학과로 이수 불가. 학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "복수교원자격을 취득하려는 이중전공자는 해당 전공의 기본이수·교과교육 과목을 이수해야 한다. 학번별 지정 과목과 교원자격에 해당하지 않는 경우의 요건은 원문 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "복수교원자격을 취득하려는 이중전공자는 해당 전공의 기본이수·교과교육 과목을 이수해야 한다. 학번별 지정 과목과 교원자격에 해당하지 않는 경우의 요건은 원문 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://germanedu.hufs.ac.kr/hufs/11399/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://germanedu.hufs.ac.kr/germanedu/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  }
})) {
  const department = window.BASE_DATA.departments.find(value => value.id === id);
  department.home_url = profile.home_url;
  Object.assign(department.cells, profile.cells);
}

// 서울캠퍼스 학과별 공식 출처와 학번별 비교 항목.
for (const [id, profile] of Object.entries({
  "econ": {
    "home_url": "https://econ.hufs.ac.kr/econ/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "미시·거시경제학과 계량경제학으로 상품·금융시장의 움직임을 분석하고, 경제사·국제무역·국제금융을 통해 국내외 경제 문제를 공부한다.",
        "basis": {
          "applies": "서울캠퍼스 경제학부",
          "source_label": "학부 목표",
          "sources": [
            {
              "label": "학부 목표",
              "url": "https://econ.hufs.ac.kr/econ/m01_s03.do"
            },
            {
              "label": "학부장 인사말",
              "url": "https://econ.hufs.ac.kr/econ/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공·이중전공은 해당 전공학점과 지정 필수 4과목을 채우고, 매경TEST 상위 30% 또는 TESAT 2등급 이상 성적을 제출한다. 2026-2 공지의 외국인 학생 기준은 매경TEST 경제 영역 200점 이상 또는 TESAT 5등급 이상이며, 외국인 대상 논문 제출은 별도 공지한다.\n이중전공은 경제학 42학점. 부전공은 21학점이며 2026-2 경제학부 졸업서류 제출 대상에서 제외된다. 총 졸업학점과 영역별 학점은 본인 학번·이수 유형의 학교 배분표를 따른다.",
        "basis": {
          "applies": "졸업 전공 구분별 기준 및 2026-2 학부 공지",
          "source_label": "경제학부 졸업요건",
          "sources": [
            {
              "label": "경제학부 졸업요건",
              "url": "https://econ.hufs.ac.kr/bbs/econ/710/1990/artclView.do"
            },
            {
              "label": "2026-2 졸업 서류 안내",
              "url": "https://econ.hufs.ac.kr/econ/3802/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGZWNvbiUyRjcwOSUyRjI2NTIxMyUyRmFydGNsVmlldy5kbyUzRg%3D%3D"
            },
            {
              "label": "2026-2 외국인 학생 졸업논문 공지",
              "url": "https://econ.hufs.ac.kr/econ/3802/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGZWNvbiUyRjcwOSUyRjI2ODM5NSUyRmFydGNsVmlldy5kbyUzRg%3D%3D"
            },
            {
              "label": "학교 졸업학점 배분표",
              "url": "https://haksa.hufs.ac.kr/hufs/11373/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "금융권·일반 기업, 정부·공기업 등으로 진출하거나, 경제학 대학원·법학전문대학원에 진학할 수 있다.",
        "basis": {
          "applies": "경제학부가 안내하는 진출 분야",
          "source_label": "학부 목표 · 진출 분야",
          "sources": [
            {
              "label": "학부 목표 · 진출 분야",
              "url": "https://econ.hufs.ac.kr/econ/m01_s03.do"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 1학년 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자를 우선 배정한다. 경제학부의 별도 합격선과 추가 심사 여부는 학부 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 배정 비율 제한 없이 신청한 부전공으로 배정한다."
          },
          {
            "label": "필수",
            "value": "경제학원론(1)·(2), 미시경제학, 거시경제학. 타 학과에서 같은 과목을 자유선택으로 들은 경우 경제학부 이중전공 필수과목으로 재수강하며, 중복수강 제한 시 학부에 신청한다."
          },
          {
            "label": "부전공 필수 과목",
            "value": "의무 없음"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청·선발 기준과 경제학부 이수 기준",
          "source_label": "서울 2026-2 수강편람",
          "sources": [
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "경제학부 전공필수 안내",
              "url": "https://econ.hufs.ac.kr/bbs/econ/710/1990/artclView.do"
            },
            {
              "label": "서울 2026-2 수강편람 전공필수 부록",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "학교 부전공 전공필수 면제 기준",
              "url": "https://haksa.hufs.ac.kr/hufs/11371/subview.do"
            },
            {
              "label": "경제학부 공식 홈페이지",
              "url": "https://econ.hufs.ac.kr/econ/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "cle": {
    "home_url": "https://cle.hufs.ac.kr/cle/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "중국어와 중국어 교수법, 교육 실습을 바탕으로 중등 중국어 교원과 교육 전문가를 양성한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://cle.hufs.ac.kr/cle/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과 내규 기준, 16학번 이후 제1전공은 FLEX 중국어(듣기·읽기) 600점 이상, 이중전공은 500점 이상이다. HSK 5급으로 대체할 수 있으며, 교원자격 미취득을 희망하는 학생의 포트폴리오 대체는 상담 3회 및 심사 등 학과 조건을 확인한다. 교원자격을 희망하는 경우 교직·기본이수 요건을 별도 확인.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://cle.hufs.ac.kr/cle/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "학교는 중등 중국어 교원 등 중국어교육 전문가를 양성한다고 안내한다.",
        "basis": {
          "applies": "학과 공통 소개",
          "source_label": "학교 공식 학과 소개",
          "sources": [
            {
              "label": "한국외대 학과 소개",
              "url": "https://www.hufs.ac.kr/hufs/11232/subview.do"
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
            "value": "비사범대 학생은 사범대학 학과로 이수 불가. 학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "비사범대 학생은 사범대학 학과로 이수 불가. 학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "교원자격 과정은 중국어교육론 등 기본이수 7개 영역에서 각 1과목, 총 21학점 이상과 교과교육 3과목 8학점 이상을 확인. 학번별 일반 전필과 예외는 원문 참조."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "교원자격 과정은 중국어교육론 등 기본이수 7개 영역에서 각 1과목, 총 21학점 이상과 교과교육 3과목 8학점 이상을 확인. 학번별 일반 전필과 예외는 원문 참조."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://cle.hufs.ac.kr/cle/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람 전공필수 부록",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://cle.hufs.ac.kr/cle/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "fe": {
    "home_url": "https://fe.hufs.ac.kr/fe/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "프랑스어 구사 능력과 언어·문학·문화 이해, 프랑스어 교수법을 함께 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://fe.hufs.ac.kr/fe/4517/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "11학번 이후 학과 졸업요건: 프랑스어 FLEX 듣기·읽기 510점 이상, 학과 쓰기·말하기 시험 통과 또는 DELF B2 이상으로 대체, 영어 인증 TOEIC 710점 이상. 교원자격은 졸업과 별개이며 기본이수·교과교육·실습 등 추가 요건 확인.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://fe.hufs.ac.kr/fe/4526/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "졸업생은 중등교육, 연구, 통번역, 언론 및 기업 등에서 활동한다.",
        "basis": {
          "applies": "학과 공통 소개",
          "source_label": "학교 공식 학과 소개",
          "sources": [
            {
              "label": "한국외대 학과 소개",
              "url": "https://www.hufs.ac.kr/hufs/11232/subview.do"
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
            "value": "비사범대 학생은 사범대학 학과로 이수 불가. 학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "비사범대 학생은 사범대학 학과로 이수 불가. 학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "프랑스어 읽기·회화·문법·작문교육 등 지정 과목은 전공필수표 참고. 복수교원자격 희망자는 별도 기본이수·교과교육 과목 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "프랑스어 읽기·회화·문법·작문교육 등 지정 과목은 전공필수표 참고. 복수교원자격 희망자는 별도 기본이수·교과교육 과목 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://fe.hufs.ac.kr/fe/4526/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람 전공필수 부록",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://fe.hufs.ac.kr/fe/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "hufsjp": {
    "home_url": "https://hufsjp.hufs.ac.kr/hufsjp2/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "일본어를 바탕으로 일본의 사회·문화, 정치·경제, 역사와 지역 현안을 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufsjp.hufs.ac.kr/hufsjp2/4619/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "일본어 졸업인증은 제1전공 FLEX 700점·JLPT N1 120점·JPT 750점 중 하나, 이중전공 FLEX 600점·JLPT N1 100점·JPT 650점 중 하나 이상. FLEX는 듣기·읽기 기준이다. 부전공자는 21학점을 이수하며 별도 일본어 졸업인증이 없다.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufsjp.hufs.ac.kr/hufsjp2/4630/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "일본 관련 국제협력·외교, 일본 기업 또는 일본과 거래하는 기업의 경영·마케팅·무역 분야 등으로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://hufsjp.hufs.ac.kr/hufsjp2/4619/subview.do"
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
            "value": "일본언어문화학부 소속 학생은 융합일본지역학부를 이중전공으로 이수할 수 없음."
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "초급일본어회화(1)·(2), 일본지역학입문1·2, 융합일본지역학의이해1·2. 명칭 변경 및 대체 과목은 학부 전공필수표 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "초급일본어회화(1)·(2), 일본지역학입문1·2, 융합일본지역학의이해1·2. 명칭 변경 및 대체 과목은 학부 전공필수표 확인."
          },
          {
            "label": "부전공 필수 과목",
            "value": "의무 없음"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufsjp.hufs.ac.kr/hufsjp2/4627/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufsjp.hufs.ac.kr/hufsjp2/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "italiano": {
    "home_url": "https://italiano.hufs.ac.kr/italiano/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "이탈리아어 의사소통 능력을 기르고 이탈리아 문학·문화, 사회와 지역을 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://italiano.hufs.ac.kr/italiano/3468/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공 일반 졸업학점은 15~24학번 134학점, 25학번 이후 126학점이다. 학과의 교내 FLEX 졸업시험 안내는 확인했으나 이탈리아어과의 최신 합격점, 대체 및 이중·부전공별 적용 범위는 학과 확인 필요.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://italiano.hufs.ac.kr/italiano/3485/subview.do"
            },
            {
              "label": "학교·학과 추가 졸업 기준",
              "url": "https://www.hufs.ac.kr/hufs/11373/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "이탈리아 진출 기업, 무역·관광기관, 외교·공공기관, 패션·문화·예술 분야 등으로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://builder.hufs.ac.kr/user/indexSub.action?codyMenuSeq=43003058&linkUrl=2_6.html&mainFrame=right&menuType=T&siteId=occidental&sortChar=A&uId=2"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "2026-2 전공필수표에 초급 이탈리아어문법, 초·중급 시청각, 시사이탈리아어, 이탈리아인문학텍스트의이해가 안내된다. 이중전공 적용 및 대체 과목은 학과 확인 필요."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "2026-2 전공필수표에 초급 이탈리아어문법, 초·중급 시청각, 시사이탈리아어, 이탈리아인문학텍스트의이해가 안내된다. 이중전공 적용 및 대체 과목은 학과 확인 필요."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://italiano.hufs.ac.kr/italiano/3468/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람 전공필수 부록",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://italiano.hufs.ac.kr/italiano/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "india": {
    "home_url": "https://india.hufs.ac.kr/india/index.do",
    "name": "인도·남아시아학과",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "힌디어와 인도·남아시아의 문학, 역사, 문화와 지역을 공부한다. 공식 홈페이지의 현재 학과명은 인도·남아시아학과다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://india.hufs.ac.kr/india/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과 졸업시험 안내: 힌디어 FLEX 500점 이상. 졸업에는 학번에 맞는 영역별 학점과 전공필수 이수가 필요하다. 25학번 이후 총학점과 이수 배분은 최신 학교 학점표 참조. 부전공에 대한 별도 시험 적용은 확인 필요.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://india.hufs.ac.kr/india/m03_s04.do"
            },
            {
              "label": "학교·학과 추가 졸업 기준",
              "url": "https://www.hufs.ac.kr/hufs/11373/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "인도에 진출했거나 진출을 준비하는 기업의 무역·마케팅·기획 등 인도 관련 업무를 진로로 안내한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://polski.hufs.ac.kr/sites/iei/file/2025%EC%A0%84%EA%B3%B5%EA%B0%80%EC%9D%B4%EB%93%9C%EB%B6%81%28%EC%84%9C%EC%9A%B8%29.pdf#page=19"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "학과 안내: 21학번까지 초급힌디어강독, 초·중급 힌디어문법의 각 (1)·(2). 22학번부터 초·중급힌디어 I·II와 각 문법·회화 (1)·(2). 이중전공 적용·대체는 학과 확인 필요."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "학과 안내: 초·중급힌디어 I·II와 각 문법·회화 (1)·(2). 이중전공 적용·대체는 학과 확인 필요."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://india.hufs.ac.kr/india/m03_s04.do"
            },
            {
              "label": "서울 2026-2 수강편람 전공필수 부록",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://india.hufs.ac.kr/india/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "hufsjp1": {
    "home_url": "https://hufsjp1.hufs.ac.kr/hufsjp/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "일본어를 체계적으로 익히고 일본어학·문학을 중심으로 일본 언어와 문화를 탐구한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufsjp1.hufs.ac.kr/hufsjp/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "일본어 인증: 제1전공 FLEX 듣기·읽기 700점, JLPT N1 합격 및 120점, JPT 750점 중 하나 이상. 이중전공은 FLEX 600점, JLPT N1 합격, JPT 700점 중 하나. 해당 졸업식 기준 2년 이내 성적이며 부전공에는 일본어 성적표·졸업시험 의무가 없다.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufsjp1.hufs.ac.kr/hufsjp/3673/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "한일 문화 교류·콘텐츠, 무역·관광, 일본 관련 연구, 통번역 및 교육 분야를 진로로 안내한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://hufs.ac.kr/sites/iei/file/2025%EC%A0%84%EA%B3%B5%EA%B0%80%EC%9D%B4%EB%93%9C%EB%B6%81%28%EC%84%9C%EC%9A%B8%29.pdf#page=24"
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
            "value": "융합일본지역학부 소속 학생은 일본언어문화학부를 이중전공으로 이수할 수 없음."
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "18~23학번은 초급일본어회화(1)·(2), 언어문화로일본읽기(1)·(2), 일본언어연구세미나·일본문예연구세미나. 24학번은 읽기 2과목 제외. 15~17학번과 폐지 과목의 대체는 원문 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "초급일본어회화(1)·(2), 일본언어연구세미나, 일본문예연구세미나."
          },
          {
            "label": "부전공 필수 과목",
            "value": "의무 없음"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufsjp1.hufs.ac.kr/hufsjp/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufsjp1.hufs.ac.kr/hufsjp/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "somd": {
    "home_url": "https://somd.hufs.ac.kr/somd/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "1학년에 전공을 탐색하고 2학년 진급 때 전공선택 또는 자율융합 트랙을 선택하는 서울캠퍼스 학부다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://somd.hufs.ac.kr/somd/15235/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "2개 학기 이후 제1전공과 이중전공을 선택한다. 전공선택 트랙은 배정받은 학과의 졸업요건을 확인한다. 자율융합 트랙은 융합전공을 제1전공으로 선택할 수 있고 이중전공 또는 부전공 이수가 필요하다. 학부 자체 단일 졸업 기준으로 일괄 판단할 수 없다.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://somd.hufs.ac.kr/somd/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "선택한 학과나 융합전공에 따라 진로가 달라진다. 1학년 전공 탐색 세미나를 통해 진로와 학업 계획을 세운다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://somd.hufs.ac.kr/somd/m03_s02.do"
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
            "value": "자유전공학부 재학생은 2개 학기 후 제1전공과 이중전공을 선택. 타 학과 학생의 자유전공학부 이중전공 진입 기준은 공개자료에서 확인 불가."
          },
          {
            "label": "부전공 신청 자격",
            "value": "자유전공학부생의 부전공 가능 범위는 선택한 학과와 트랙에 따라 다름. 학사종합지원센터 확인."
          },
          {
            "label": "선발",
            "value": "학부생의 전공 배정은 전공선택·자율융합 트랙 안내를 확인. 타 학과 학생의 학부 진입 선발 방식은 확인 불가."
          },
          {
            "label": "부전공 선발",
            "value": "자유전공학부생의 부전공 가능 범위는 선택한 학과와 트랙에 따라 다름. 학사종합지원센터 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 이중전공 선발 안내",
          "sources": [
            {
              "label": "학과 이중전공 선발 안내",
              "url": "https://somd.hufs.ac.kr/somd/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://somd.hufs.ac.kr/somd/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "hufspol": {
    "home_url": "https://hufspol.hufs.ac.kr/hufspol/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "국내 정치와 국제관계, 정치 제도와 정책을 사회과학적으로 분석한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufspol.hufs.ac.kr/hufspol/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공·이중전공은 지정 전공필수 이수와 2026학년도 1학기부터 졸업시험 또는 대체 기준 충족이 필요하다. 시험은 두 과목 모두 70점 이상, 응시 대상은 7학기 이상 등록하고 전공필수를 마친 학생이다. 부전공은 최소 이수학점을 충족한다.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufspol.hufs.ac.kr/hufspol/12226/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "정치·외교·공직, 언론, 국제기구·시민단체, 기업과 국내외 대학원·연구기관 등으로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://hufspol.hufs.ac.kr/sites/iei/file/2025%EC%A0%84%EA%B3%B5%EA%B0%80%EC%9D%B4%EB%93%9C%EB%B6%81%28%EC%84%9C%EC%9A%B8%29.pdf#page=27"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "학과 안내상 정치학개론·국제관계개론·한국정치·비교정치가 공통이며 구 기준은 조사방법·정치사상·국제정치이론 3과목 추가. 원문의 ‘24학번 이전·이후’가 24학번에서 겹치므로 해당 학번은 적용 기준 확인 필요."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "정치학개론, 국제관계개론, 한국정치, 비교정치."
          },
          {
            "label": "부전공 필수 과목",
            "value": "의무 없음"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufspol.hufs.ac.kr/hufspol/12226/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufspol.hufs.ac.kr/hufspol/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "chufs1": {
    "home_url": "https://chufs1.hufs.ac.kr/chufs/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "중국어 능력을 기르고 중국의 언어·문학·문화와 중국 관련 데이터 활용을 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://chufs1.hufs.ac.kr/chufs/3820/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "2025년 9월 1일부터 졸업논문 심사 요건이 폐지됐다. 중국어 인증은 제1전공·전공심화 FLEX 600점 또는 新HSK 6급 이상, 이중전공 FLEX 400점 또는 新HSK 4급 이상. 성적 유효기간, 대체 절차, 입학시기·세부전공별 학점 배분은 학부 규정 확인.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://chufs1.hufs.ac.kr/chufs/3990/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "졸업생은 학계, 기업, 금융, 언론, 정부기관 및 국제기구 등에서 중국 관련 업무를 한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://chufs1.hufs.ac.kr/chufs/3982/subview.do"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "입학년도·세부전공별 학점 및 전공필수표 확인. 2026-2 부록에는 학부 공통과 세부전공별 과목이 구분되어 있으며, 이중전공 적용 전체 목록은 학부 규정 참조."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "입학년도·세부전공별 학점 및 전공필수표 확인. 2026-2 부록에는 학부 공통과 세부전공별 과목이 구분되어 있으며, 이중전공 적용 전체 목록은 학부 규정 참조."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://chufs1.hufs.ac.kr/chufs/3990/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람 전공필수 부록",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://chufs1.hufs.ac.kr/chufs/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "thai": {
    "home_url": "https://thai.hufs.ac.kr/thai/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "태국어 소통 능력을 기르고 태국·라오스의 사회문화와 지역 현안을 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://thai.hufs.ac.kr/thai/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "어학 인증 트랙: FLEX 또는 특수외국어능력평가 태국어 제1전공 600점, 이중전공 500점 이상. 지역학 프로젝트 트랙은 프로젝트와 어학 성적을 함께 충족해야 하며 각각 480점, 400점 이상이다. 부전공 적용은 학과 확인 필요.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://thai.hufs.ac.kr/thai/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "학교는 졸업생의 활동 분야로 한·태 통상, 외교, 문화 교류 등을 소개한다.",
        "basis": {
          "applies": "학과 공통 소개",
          "source_label": "학교 공식 학과 소개",
          "sources": [
            {
              "label": "한국외대 학과 소개",
              "url": "https://www.hufs.ac.kr/hufs/11226/subview.do"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "2026-2 부록 전공필수표: 태국어연습A1(1)·(2), 태국어회화A1(1)·(2). 이중전공 적용과 교과명 변경 여부는 학과 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "2026-2 부록 전공필수표: 태국어연습A1(1)·(2), 태국어회화A1(1)·(2). 이중전공 적용과 교과명 변경 여부는 학과 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://thai.hufs.ac.kr/thai/3290/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람 전공필수 부록",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://thai.hufs.ac.kr/thai/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "turkazeri": {
    "home_url": "https://turkazeri.hufs.ac.kr/turkazeri/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "튀르키예어와 아제르바이잔어, 투르크 문화권의 역사·사회 및 지역 현안을 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://turkazeri.hufs.ac.kr/turkazeri/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과가 2026학년도 2학기에 교내 FLEX 졸업시험을 시행한 사실은 확인된다. 시험 합격점과 대체 방법, 이중·부전공별 적용 범위는 학과 공지 확인 필요.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://turkazeri.hufs.ac.kr/turkazeri/3036/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "졸업생은 튀르키예·아제르바이잔, 중동·중앙아시아 및 유럽 관련 기업과 기관 등에서 활동한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://turkazeri.hufs.ac.kr/turkazeri/3051/subview.do"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "서울 2026-2 수강편람",
          "sources": [
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://turkazeri.hufs.ac.kr/turkazeri/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "iran": {
    "home_url": "https://iran.hufs.ac.kr/iran/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "페르시아어를 익히고 이란과 인접 페르시아어권의 정치·경제·문화 및 지역 실무를 다룬다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://iran.hufs.ac.kr/iran/4653/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "지정 전공필수 이수와 함께 졸업시험·논문·인증 프로젝트·특수외국어능력평가 중 한 가지를 충족해야 한다. 어학평가 인정 기준은 600점 이상이다. 이중·부전공의 적용 예외는 학과에 확인.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://iran.hufs.ac.kr/iran/4661/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "이란과 페르시아어권에 대한 전문성을 바탕으로 정부기관, 기업, 사회단체 등에서 활동한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://iran.hufs.ac.kr/iran/4653/subview.do"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "20~24학번 학과 지정: 이란학입문(1)·(2), 페르시아어회화A1·A2, 페르시아어문법(1)·(2). 15~19학번 및 이중전공 적용은 학과 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "이란학입문(1)·(2), 페르시아어회화A1·A2·B1·B2, 페르시아어문법과읽기A1·A2, 페르시아어문법(1)·(2). 이중전공 적용은 학과 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://iran.hufs.ac.kr/iran/4661/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://iran.hufs.ac.kr/iran/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "portuguese": {
    "home_url": "https://portuguese.hufs.ac.kr/portuguese/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "포르투갈어와 포르투갈·브라질·포르투갈어권 아프리카의 문학과 지역을 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://portuguese.hufs.ac.kr/portuguese/4721/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과는 포르투갈어 졸업인증에 FLEX 듣기·읽기 650점 이상을 안내한다. 이중·부전공 학점과 수강 구분은 별도 학사 안내를 확인하고, 전공 구분별 어학 인증 예외는 학과에 확인.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://portuguese.hufs.ac.kr/portuguese/4731/subview.do"
            },
            {
              "label": "학교·학과 추가 졸업 기준",
              "url": "https://portuguese.hufs.ac.kr/portuguese/8824/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "외교·공공기관과 무역 유관기관, 금융·컨설팅, 브라질·중남미 관련 기업 등으로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://portuguese.hufs.ac.kr/portuguese/4722/subview.do"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "이중전공 필수는 학번별 전공필수표 확인. 어학·회화·강독 및 지역 과목의 구성과 예외는 수강편람 부록과 학과 안내 참조."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "이중전공 필수는 학번별 전공필수표 확인. 어학·회화·강독 및 지역 과목의 구성과 예외는 수강편람 부록과 학과 안내 참조."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://portuguese.hufs.ac.kr/portuguese/8824/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람 전공필수 부록",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://portuguese.hufs.ac.kr/portuguese/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "hufsfr": {
    "home_url": "https://hufsfr.hufs.ac.kr/hufsfr/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "프랑스어를 바탕으로 응용어문학, 통번역, 프랑스·EU 등 세부전공을 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufsfr.hufs.ac.kr/hufsfr/4829/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "제1전공·이중전공은 프랑스어 듣기·읽기·말하기·쓰기 전 영역을 인증해야 한다. 듣기·읽기 FLEX는 16학번 이후 575점 이상(15학번까지 526점 이상, 외국인 학생 425점 이상). 말하기·쓰기는 FLEX나 학부 졸업시험 등 해당 영역별 인정 기준 확인.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufsfr.hufs.ac.kr/hufsfr/8730/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "통번역, 언론·외교, 국내외 기업·공공기관을 비롯해 문학·언어·문화 등 다양한 분야로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://builder.hufs.ac.kr/user/indexSub.action?codyMenuSeq=70510256&linkUrl=4_4.html&mainFrame=right&menuType=T&siteId=hufsfr&sortChar=A&uId=4"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학부 안내상 정원 초과 시 최초·변경·후기 이중전공 모두 평점평균 100%. 세부전공별·해당 학기 추가 선발 기준은 학부 공지 확인."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "15학번은 학부 전공필수표의 해당 구 기준 확인. 16학번부터 지정 프랑스어 과목과 배정된 세부전공에서 12학점 이수. 면제 및 대체 과목은 원문 참고."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "지정 프랑스어 과목과 배정된 세부전공 12학점 이수. 25학번 이후의 공통필수 교과목과 면제·영역 인정은 최신 학부 전공필수표 참조."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 이중전공 선발 안내",
          "sources": [
            {
              "label": "학과 이중전공 선발 안내",
              "url": "https://hufsfr.hufs.ac.kr/hufsfr/8731/subview.do"
            },
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufsfr.hufs.ac.kr/hufsfr/8729/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufsfr.hufs.ac.kr/hufsfr/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "hufskle": {
    "home_url": "https://hufskle.hufs.ac.kr/hufskle/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "중등 국어교육과 외국인 학습자를 위한 한국어교육의 교수법·실무를 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufskle.hufs.ac.kr/hufskle/4484/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과 안내에 따라 졸업논문을 제출해 통과하고 지정 전공필수와 영역별 학점을 채운다. 교원자격 희망자는 희망 과정의 기본이수·교직·자격 요건을 별도로 확인한다.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufskle.hufs.ac.kr/hufskle/4493/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "중등 국어교사, 국내외 한국어 교육기관 교원, 교육·연구 분야 등으로 진출할 수 있다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://hufskle.hufs.ac.kr/hufskle/4485/subview.do"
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
            "value": "비사범대 학생은 사범대학 학과로 이수 불가. 학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "비사범대 학생은 사범대학 학과로 이수 불가. 학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "학과 전공·교직 필수과목은 학번별 안내 확인. 국어교육과 외국어로서의 한국어교육의 자격 과정이 서로 다르다."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "25학번부터 국어교육론·국어학개론·국문학개론은 제1전공과 이중전공 모두 전공필수(2026-2 부록). 교원자격 과정은 지정 추가 요건 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufskle.hufs.ac.kr/hufskle/4493/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람 전공필수 부록",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufskle.hufs.ac.kr/hufskle/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "hufspa": {
    "home_url": "https://hufspa.hufs.ac.kr/hufspa/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "행정이론과 공공정책, 조사 방법과 실제 정책 사례 분석을 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufspa.hufs.ac.kr/hufspa/4961/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과 지정 전공필수는 행정학개론·정책학개론·조사방법론·행정계량분석·정책사례연구(캡스톤디자인)다. 공인영어는 학교 공통 외국어인증 항목이며 학과 자체 요건과 구분한다. 25학번 이후 영역별 학점은 최신 학교 졸업학점표 확인.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufspa.hufs.ac.kr/hufspa/4963/subview.do"
            },
            {
              "label": "학교·학과 추가 졸업 기준",
              "url": "https://www.hufs.ac.kr/hufs/11373/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "학교는 공공 부문, 기업, 법조, 언론 및 학계 등으로 진출한 졸업생을 소개한다.",
        "basis": {
          "applies": "학과 공통 소개",
          "source_label": "학교 공식 학과 소개",
          "sources": [
            {
              "label": "한국외대 학과 소개",
              "url": "https://www.hufs.ac.kr/hufs/11229/subview.do"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "학과 지정 전공필수표에 행정학개론·정책학개론·조사방법론·행정계량분석·정책사례연구가 안내된다. 캡스톤 적용 시점과 이중전공 예외는 학과 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "학과 지정 전공필수표에 행정학개론·정책학개론·조사방법론·행정계량분석·정책사례연구가 안내된다. 캡스톤 적용 시점과 이중전공 예외는 학과 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufspa.hufs.ac.kr/hufspa/4963/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufspa.hufs.ac.kr/hufspa/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "ellt": {
    "home_url": "https://ellt.hufs.ac.kr/ellt/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "영어학과 언어공학을 함께 배우고 음성·언어 데이터 및 AI 기술을 다룬다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://ellt.hufs.ac.kr/ellt/about/welcome.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학과 안내의 공인영어 최소 점수는 FLEX 610, TOEIC 805, TOEFL iBT 4.5(개정 전 94), IELTS 6.5 중 하나다. 제1전공·이중전공은 적용되는 졸업서류를 제출하며 부전공에는 이 항목이 해당하지 않는다.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://ellt.hufs.ac.kr/ellt/academics/majorInfo.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "교육, 미디어, 국제업무, 문화·콘텐츠, IT·AI 기업과 언어·음성기술 연구기관 등으로 진출할 수 있다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://ellt.hufs.ac.kr/ellt/about/welcome.do"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "이중전공 최초 신청과 변경 모두 평점평균 100%. 세부 일정은 학교·학과 공지 참조."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "15학번까지 의무 없음. 16~17학번은 영어학개론·고급영어문법. 18~24학번은 영어학개론(1), 고급영어문법, 지정 Critical Writing 등. 언어공학개론은 일반 이중전공 면제이나 BLS학위 희망 시 이수."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "영어학개론(1), 고급영어문법, 지정 Critical Writing. 언어공학개론은 일반 이중전공 면제이나 BLS학위 희망 시 이수."
          },
          {
            "label": "부전공 필수 과목",
            "value": "의무 없음"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://ellt.hufs.ac.kr/ellt/academics/majorInfo.do"
            },
            {
              "label": "서울 2026-2 수강편람 전공필수 부록",
              "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://ellt.hufs.ac.kr/ellt/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "hufskfl": {
    "home_url": "https://hufskfl.hufs.ac.kr/hufskfl/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "외국인 학생을 대상으로 외국어로서의 한국어교육과 한국어통번역 두 전공을 운영한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://hufskfl.hufs.ac.kr/hufskfl/m01_s02.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "한국어교육과 한국어통번역의 TOPIK 졸업 요건은 세부전공과 입학시기에 따라 다르다. 한국어통번역은 TOPIK 5급 이상. 한국어교원자격 희망자는 TOPIK 6급 및 별도 학점 기준(한국어교육 이중전공 48학점, 지정 전필 면제 대상 45학점)을 확인한다.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://hufskfl.hufs.ac.kr/hufskfl/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "해외 한국어교육기관과 대학의 한국어교원, 한국어 통번역, 기업 및 관련 대학원·연구기관 등으로 진출할 수 있다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://hufskfl.hufs.ac.kr/hufskfl/m01_s02.do"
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
            "value": "한국어교육·한국어통번역 이중·부전공 신청은 학교 편람의 순수외국인전형 등 세부 지원 제한을 확인."
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 공통 · 2개 학기 이상 재학생·휴학생"
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "20~24학번: 한국어교육전공은 한국어교육입문(미개설 이후 한국어학의이해로 대체 가능), 한국어통번역전공은 한국어통번역입문. 다른 학번은 학부 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "한국어교육전공은 한국어학의이해, 한국어통번역전공은 한국어통번역입문."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://hufskfl.hufs.ac.kr/hufskfl/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://hufskfl.hufs.ac.kr/hufskfl/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "langai": {
    "home_url": "https://langai.hufs.ac.kr/langai/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "언어학과 컴퓨터공학을 결합해 자연어·음성 처리와 인공지능을 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://langai.hufs.ac.kr/langai/10798/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "본전공은 전공필수 최소 30학점과 논문 발표·게재 원칙(캡스톤디자인 논문으로 대체 가능)을 안내한다. 이중전공자는 지정 전공필수 최소 21학점. 공통기초 과목의 전공 인정은 24학번까지와 25학번 이후가 다르다. 총 졸업학점은 입학년도 최신 배분표 확인.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://langai.hufs.ac.kr/langai/m03_s02.do"
            },
            {
              "label": "학교·학과 추가 졸업 기준",
              "url": "https://www.hufs.ac.kr/hufs/11373/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "언어공학·자연어처리·음성기술 관련 IT 기업, 연구소, 정부기관과 교육기관 등이 진로다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://langai.hufs.ac.kr/langai/10830/subview.do"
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
            "value": "학교 공통 · 최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생·휴학생"
          },
          {
            "label": "부전공 신청 자격",
            "value": "서울 AI융합대학의 부전공 선발 인원에는 편제 완성 전 제한이 적용될 수 있음. 해당 학기 공지 확인."
          },
          {
            "label": "선발",
            "value": "학교 공통 · 두 학기 이수 후 15~24학번 34학점, 25학번 이후 32학점 이상 취득자 우선 배정. 학과별 합격선·추가 심사 확인 필요."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "지정 전공필수 최소 21학점. 공통기초 4과목(12학점)은 학점교류로 이수한 경우 전공학점 인정."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "지정 전공필수 최소 21학점. 공통기초는 최대 2과목(6학점)까지 전공학점 인정."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 전공필수 안내",
          "sources": [
            {
              "label": "학과 전공필수 안내",
              "url": "https://langai.hufs.ac.kr/langai/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://langai.hufs.ac.kr/langai/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "ld": {
    "home_url": "https://ld.hufs.ac.kr/ld/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "외국어와 국제정치·국제법·경제학을 함께 공부하고 외교 실무 역량을 기른다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://ld.hufs.ac.kr/ld/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학부 내규는 졸업자격·졸업시험·전공필수 충족을 원칙으로 한다. 시험은 국제관계학·국제법·경제학 중 2과목, 각 60점 이상과 평균 70점 이상. 평점이나 국가시험 성적에 따른 면제 및 전공 구분별 특례는 원문 확인.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://ld.hufs.ac.kr/ld/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "외교·국제기구, 정부·공공기관, 통번역, 법조, 기업, 언론 및 대학원 진학 등으로 진출한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://ld.hufs.ac.kr/ld/m05_s03.do"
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
            "value": "학교 수강편람 기준 2017학번부터 LD 이중전공 가능."
          },
          {
            "label": "부전공 신청 자격",
            "value": "학교 수강편람 기준 LD는 부전공으로 이수할 수 없음."
          },
          {
            "label": "선발",
            "value": "종합정보시스템 신청 후 LD학부 전형의 서류 제출과 면접이 필요하다. 제2외국어 자격증 가산 및 국립외교원 관련 우대는 해당 학기 공지 확인."
          },
          {
            "label": "부전공 선발",
            "value": "학교 수강편람 기준 LD는 부전공으로 이수할 수 없음."
          },
          {
            "label": "필수(15~24학번)",
            "value": "이중전공은 선발된 해에 입학한 제1전공자와 동일한 전공필수를 이수."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "이중전공은 선발된 해에 입학한 제1전공자와 동일한 전공필수를 이수."
          },
          {
            "label": "부전공 필수 과목",
            "value": "이수 불가(부전공 미운영)"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 이중전공 선발 안내",
          "sources": [
            {
              "label": "학과 이중전공 선발 안내",
              "url": "https://ld.hufs.ac.kr/ld/m05_s03.do"
            },
            {
              "label": "학과 전공필수 안내",
              "url": "https://ld.hufs.ac.kr/ld/m03_s02.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://ld.hufs.ac.kr/ld/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "lt": {
    "home_url": "https://lt.hufs.ac.kr/lt/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "국제통상과 무역·금융의 이론과 실무를 외국어 교육과 함께 공부한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://lt.hufs.ac.kr/lt/m01_s01.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학부 내규 기준 졸업자격, 시험과 필수과목 충족. 시험은 비외국어 전공 3과목에서 과목별 60점·평균 70점 이상. 성적 기준에 따른 면제 또는 한경 TESAT 2등급·매경TEST 우수 이상 대체 규정이 있다. 부전공은 허용하지 않는다.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://lt.hufs.ac.kr/bbs/lt/659/1761/artclView.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "국제통상직, 무역·투자 유관기관, 기업·금융 등 국제통상 전문 분야에서 활동할 수 있다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://lt.hufs.ac.kr/lt/m01_s03.do"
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
            "value": "학교 편람 기준 2017학번부터. 학부 게시 규정은 타 학과 평점 4.0 이상, 외국어 역량 입증 시 3.8 이상도 지원 가능하다고 안내한다. 최신 모집 공지 확인."
          },
          {
            "label": "부전공 신청 자격",
            "value": "학부 이중전공 내규에서 LT학부 부전공을 허용하지 않음."
          },
          {
            "label": "선발",
            "value": "학부 게시 내규 기준 응시서·성적표·자기소개서 제출 후 면접으로 선발. 해당 학기 제출 서류와 일정은 공지 확인."
          },
          {
            "label": "부전공 선발",
            "value": "학부 이중전공 내규에서 LT학부 부전공을 허용하지 않음."
          },
          {
            "label": "필수(15~24학번)",
            "value": "선발된 해의 제1전공자와 동일한 전공필수 및 외국어 전공과목 이수. 제2외국어 대체·면제는 학부 세부 규정 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "선발된 해의 제1전공자와 동일한 전공필수 및 외국어 전공과목 이수. 제2외국어 대체·면제는 학부 세부 규정 확인."
          },
          {
            "label": "부전공 필수 과목",
            "value": "이수 불가(부전공 미운영)"
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 이중전공 선발 안내",
          "sources": [
            {
              "label": "학과 이중전공 선발 안내",
              "url": "https://lt.hufs.ac.kr/bbs/lt/659/1760/artclView.do"
            },
            {
              "label": "학과 전공필수 안내",
              "url": "https://lt.hufs.ac.kr/bbs/lt/659/1761/artclView.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://lt.hufs.ac.kr/lt/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  },
  "ssai": {
    "home_url": "https://ssai.hufs.ac.kr/ssai/index.do",
    "cells": {
      "intro": {
        "status": "unverified",
        "summary": "사회과학·지역학의 문제를 데이터 분석, 머신러닝과 인공지능으로 탐구한다.",
        "basis": {
          "applies": "학과 소개",
          "source_label": "학과 소개",
          "sources": [
            {
              "label": "학과 소개",
              "url": "https://ssai.hufs.ac.kr/ssai/10858/subview.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "graduation": {
        "status": "unverified",
        "summary": "학부 안내는 2025-1 기준 졸업 총학점 134학점을 표기한다. 25학번 이후의 총학점은 최신 학교 배분표를 우선 확인한다. SSAI 이중전공 42학점·부전공 21학점 이상 기준을 안내하며 별도 시험·논문 적용은 확인 필요.",
        "basis": {
          "applies": "학번·전공별 적용 범위는 본문 참조",
          "source_label": "학과 졸업 안내",
          "sources": [
            {
              "label": "학과 졸업 안내",
              "url": "https://ssai.hufs.ac.kr/ssai/10868/subview.do"
            },
            {
              "label": "학교·학과 추가 졸업 기준",
              "url": "https://www.hufs.ac.kr/hufs/11373/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            }
          ],
          "collected_at": "2026-12-18"
        }
      },
      "career": {
        "status": "unverified",
        "summary": "데이터 과학자·엔지니어, 소프트웨어 개발자, 사회과학 분야 연구소 및 관련 대학원 진학을 진로로 안내한다.",
        "basis": {
          "applies": "학과에서 안내하는 진로",
          "source_label": "졸업 후 진로",
          "sources": [
            {
              "label": "졸업 후 진로",
              "url": "https://ssai.hufs.ac.kr/ssai/10859/subview.do"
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
            "value": "2026-2 이중전공 공지: 평점평균 3.5 이상과 TOEIC 750·FLEX 654·TOEFL iBT 87 중 하나 이상을 모두 충족."
          },
          {
            "label": "부전공 신청 자격",
            "value": "서울 AI융합대학의 부전공 선발 인원에는 편제 완성 전 제한이 적용될 수 있음. 해당 학기 공지 확인."
          },
          {
            "label": "선발",
            "value": "2026-2 이중전공: 종합정보시스템 신청에 더해 지원서·자기소개서와 영어성적 증빙을 학부 이메일로 제출. 서류 심사 후 면접으로 최종 선발."
          },
          {
            "label": "부전공 선발",
            "value": "학교 공통 · 신청한 부전공으로 배정. 학과·캠퍼스별 신청 제한은 원문 확인."
          },
          {
            "label": "필수(15~24학번)",
            "value": "학부 교육과정에 프로그래밍·확률과통계·사회과학연구방법론·기계학습·딥러닝 등이 전공필수로 표시된다. 이중전공의 전체 이수 목록과 면제는 학부에 확인."
          },
          {
            "label": "필수(25학번 이후)",
            "value": "학부 교육과정에 프로그래밍·확률과통계·사회과학연구방법론·기계학습·딥러닝 등이 전공필수로 표시된다. 이중전공의 전체 이수 목록과 면제는 학부에 확인."
          }
        ],
        "basis": {
          "applies": "학교 공통 신청 기준 및 학과별 선발·이수 기준",
          "source_label": "학과 이중전공 선발 안내",
          "sources": [
            {
              "label": "학과 이중전공 선발 안내",
              "url": "https://ssai.hufs.ac.kr/ssai/10871/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGc3NhaSUyRjIxMDQlMkYyNzExODElMkZhcnRjbFZpZXcuZG8lM0Y%3D"
            },
            {
              "label": "학과 전공필수 안내",
              "url": "https://ssai.hufs.ac.kr/ssai/10867/subview.do"
            },
            {
              "label": "서울 2026-2 수강편람",
              "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
            },
            {
              "label": "학과 공식 홈페이지",
              "url": "https://ssai.hufs.ac.kr/ssai/index.do"
            }
          ],
          "collected_at": "2026-12-18"
        }
      }
    }
  }
})) {
  const department = window.BASE_DATA.departments.find(value => value.id === id);
  department.home_url = profile.home_url;
  if (profile.name) department.name = profile.name;
  Object.assign(department.cells, profile.cells);
}

// 학번·전공 구분별 필수과목 보완. 학과 내규가 있으면 학교 공통 기준보다 먼저 적용한다.
{
  const schoolMinorRule = {"label":"학교 전공필수 이수 기준(부전공 제외)","url":"https://haksa.hufs.ac.kr/hufs/11371/subview.do"};
  const minorRuleDepartments = new Set(["elc","hufsfr","deutsch","italiano","portuguese","neds","scan","malayindo","arab","thai","vietnamese","india","turkazeri","iran","hufspa","ssai","hufskfl"]);
  const requirements = {
  "biz": {
    "facts": [
      {
        "label": "필수(15~24학번)",
        "value": "경영학원론, 기초재무회계, 마케팅관리, 경영정보학개론, 재무관리, 운영관리, 국제경영론, 조직행동, 중급재무회계(1), 경영통계학 대체 과목(비즈니스데이터분석 또는 비즈니스통계학)."
      },
      {
        "label": "필수(25학번 이후)",
        "value": "마케팅관리, 경영정보학개론, 재무관리, 운영관리, 국제경영론, 조직행동, 기초재무회계. 기초는 경영학원론·비즈니스통계학·회계와기업경영이며, 이중전공은 최대 9학점까지 전공학점으로 전환 가능."
      },
      {
        "label": "부전공 필수 과목(15~24학번)",
        "value": "의무 없음"
      },
      {
        "label": "부전공 필수 과목(25학번 이후)",
        "value": "지정 전공필수 없음. 기초 경영학원론·비즈니스통계학·회계와기업경영을 이수하면 최대 9학점까지 부전공 학점으로 전환 가능."
      }
    ],
    "sources": [
      {
        "label": "경영학부 학번별 전공필수",
        "url": "https://biz.hufs.ac.kr/biz/7867/subview.do"
      },
      {
        "label": "서울 2026-2 수강편람 전공필수 부록",
        "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
      },
      {
        "label": "학교 전공필수 이수 기준(부전공 제외)",
        "url": "https://haksa.hufs.ac.kr/hufs/11371/subview.do"
      }
    ]
  },
  "chufs2": {
    "facts": [
      {
        "label": "필수(15~24학번)",
        "value": "기초중국어(1)·(2), 생활중국어(현 실용중국어)(1)·(2), 중국학개론(1)·(2), 경제·정치·공통에서 7과목. 기초중국어 미수강자는 기초 영역의 초급중국어로 이수하며, 중국언어문화학부 학생의 교차수강 제한은 학부 규정 확인."
      }
    ],
    "sources": [
      {
        "label": "중국외교통상학부 이중·부전공 이수규정",
        "url": "https://chufs2.hufs.ac.kr/chufs2/18902/subview.do"
      }
    ]
  },
  "elc": {
    "facts": [
      {
        "label": "필수",
        "value": "공개 교과과정과 서울 2026-2 전공필수표에 지정 전공필수 과목이 표시되지 않음."
      }
    ],
    "sources": [
      {
        "label": "영미문학·문화학과 교과목 구분",
        "url": "https://elc.hufs.ac.kr/hufselc/m03_s01.do"
      },
      {
        "label": "서울 2026-2 수강편람 전공필수 부록",
        "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
      }
    ]
  },
  "vietnamese": {
    "facts": [
      {
        "label": "필수(15~24학번)",
        "unavailable": true,
        "note": "2026-2 학과 공지는 16학번부터 전공필수 이수를 요구하지만 과목명을 제시하지 않는다. 15학번 적용 여부와 해당 과목은 학과 확인 필요.",
        "url": "https://vietnamese.hufs.ac.kr/vietnamese/4705/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGdmlldG5hbWVzZSUyRjg5NCUyRjI3NjY1MSUyRmFydGNsVmlldy5kbyUzRg%3D%3D"
      },
      {
        "label": "필수(25학번 이후)",
        "unavailable": true,
        "note": "2026-2 학과 공지에서 전공필수 의무를 확인했다. 공개 교과과정에는 필수·선택 구분이나 이중전공 필수 과목명이 없어 학과 확인 필요.",
        "url": "https://vietnamese.hufs.ac.kr/vietnamese/4705/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGdmlldG5hbWVzZSUyRjg5NCUyRjI3NjY1MSUyRmFydGNsVmlldy5kbyUzRg%3D%3D"
      }
    ],
    "sources": [
      {
        "label": "베트남어과 2026-2 졸업시험 성적보고서 공지",
        "url": "https://vietnamese.hufs.ac.kr/vietnamese/4705/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGdmlldG5hbWVzZSUyRjg5NCUyRjI3NjY1MSUyRmFydGNsVmlldy5kbyUzRg%3D%3D"
      },
      {
        "label": "베트남어과 공개 교과목",
        "url": "https://vietnamese.hufs.ac.kr/vietnamese/4695/subview.do"
      }
    ]
  },
  "turkazeri": {
    "facts": [
      {
        "label": "필수(15~24학번)",
        "value": "21~23학번: 초급터키어문법·강독·회화, 터키어문장연습 각 (1)·(2). 24학번: 위 8과목에 터키문학과사회, 터키문화사개론, 터키학입문 추가. 15~20학번은 공개 공지에 적용 과목이 명시되지 않아 학과 확인 필요."
      },
      {
        "label": "필수(25학번 이후)",
        "value": "초급터키어문법·강독·회화, 터키어문장연습 각 (1)·(2), 터키문학과사회, 터키문화사개론, 터키학입문."
      }
    ],
    "sources": [
      {
        "label": "튀르키예·아제르바이잔학과 전공필수 공지",
        "url": "https://turkazeri.hufs.ac.kr/turkazeri/3037/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGdHVya2F6ZXJpJTJGNTU0JTJGMjY0OTU0JTJGYXJ0Y2xWaWV3LmRvJTNG"
      },
      {
        "label": "서울 2026-2 수강편람 전공필수 부록",
        "url": "https://haksa.hufs.ac.kr/sites/haksa/manual/H1/H1_2026-2_manual.xls"
      }
    ]
  },
  "mongolian": {
    "facts": [
      {
        "label": "부전공 필수 과목(15~24학번)",
        "value": "초급몽골어문법(1)·(2), 초급몽골어회화(1). 성적 취득 후 학과 사무실에 전공학점 인정을 요청해야 함."
      },
      {
        "label": "부전공 필수 과목(25학번 이후)",
        "value": "학교 공통 기준 지정 전공필수 없음. 이전 학번의 지정 3과목은 25학번 이후 기초과목으로 분류."
      }
    ],
    "sources": [
      {
        "label": "몽골학과 학번별 부전공 필수과목",
        "url": "https://mongolian.hufs.ac.kr/mongolian/m03_s01.do"
      },
      {
        "label": "학교 전공필수 이수 기준(부전공 제외)",
        "url": "https://haksa.hufs.ac.kr/hufs/11371/subview.do"
      }
    ]
  },
  "chufs1": {
    "facts": [
      {
        "label": "부전공 필수 과목",
        "value": "지정 필수과목 없음. 학부 규정 제14조에 따라 인정되는 과목에서 21학점 이상 이수하며, 타 학부 교차수강 인정 범위는 규정 확인."
      }
    ],
    "sources": [
      {
        "label": "중국언어문화학부 졸업요건규정 제14조",
        "url": "https://chufs1.hufs.ac.kr/chufs/3990/subview.do"
      },
      {
        "label": "학교 전공필수 이수 기준(부전공 제외)",
        "url": "https://haksa.hufs.ac.kr/hufs/11371/subview.do"
      }
    ]
  },
  "hufskle": {
    "facts": [
      {
        "label": "부전공 필수 과목",
        "value": "학교 공통 기준 지정 전공필수 없음. 한국어교원 자격을 목표로 할 경우 별도 5개 영역에서 총 21학점 이수 기준 확인."
      }
    ],
    "sources": [
      {
        "label": "한국어교육과 한국어교원 자격 취득 안내",
        "url": "https://hufskle.hufs.ac.kr/hufskle/8847/subview.do"
      },
      {
        "label": "학교 전공필수 이수 기준(부전공 제외)",
        "url": "https://haksa.hufs.ac.kr/hufs/11371/subview.do"
      },
      {
        "label": "학교 사범대학 신청 제한과 부전공 공통 기준",
        "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
      }
    ]
  },
  "langai": {
    "facts": [
      {
        "label": "부전공 필수 과목(15~24학번)",
        "value": "지정 전공필수 없음. 공통기초 4과목(12학점)은 학점교류로 이수한 경우 전공학점 인정."
      },
      {
        "label": "부전공 필수 과목(25학번 이후)",
        "value": "지정 전공필수 없음. 공통기초는 최대 2과목(6학점)까지 전공학점 인정."
      }
    ],
    "sources": [
      {
        "label": "Language & AI 융합학부 학번별 공통기초 인정",
        "url": "https://langai.hufs.ac.kr/langai/m03_s02.do"
      },
      {
        "label": "학교 전공필수 이수 기준(부전공 제외)",
        "url": "https://haksa.hufs.ac.kr/hufs/11371/subview.do"
      }
    ]
  },
  "ssai": {
    "facts": [],
    "sources": [
      {
        "label": "SSAI 부전공 졸업요건",
        "url": "https://ssai.hufs.ac.kr/ssai/10868/subview.do"
      }
    ]
  },
  "hufskfl": {
    "facts": [],
    "sources": [
      {
        "label": "KFL학부 전공필수 적용 대상",
        "url": "https://hufskfl.hufs.ac.kr/hufskfl/m03_s02.do"
      }
    ]
  },
  "somd": {
    "facts": [
      {
        "label": "필수(15~24학번)",
        "value": "15~24학번 이수 불가. 서울 자유전공학부는 2025학년도에 신설됐으며 학교 편람은 본인 학번에 없던 학과의 이수를 제한한다."
      },
      {
        "label": "부전공 필수 과목(15~24학번)",
        "value": "15~24학번 이수 불가. 서울 자유전공학부는 2025학년도 신설이며, 본인 학번 이후 신설 전공은 부전공으로 이수할 수 없음."
      },
      {
        "label": "필수(25학번 이후)",
        "unavailable": true,
        "note": "학부 공개 안내는 소속 학생이 다른 전공을 고르는 절차를 다룬다. 타 학과 학생이 자유전공학부 자체를 이중전공으로 신청할 수 있는지와 필수과목은 학사종합지원센터 확인 필요.",
        "url": "https://somd.hufs.ac.kr/somd/m03_s02.do"
      },
      {
        "label": "부전공 필수 과목(25학번 이후)",
        "unavailable": true,
        "note": "타 학과 학생이 자유전공학부 자체를 부전공으로 이수할 수 있는지와 부전공 필수과목을 공개 안내에서 확인할 수 없어 학사종합지원센터 확인 필요.",
        "url": "https://somd.hufs.ac.kr/somd/m03_s02.do"
      }
    ],
    "sources": [
      {
        "label": "서울 자유전공학부 신설 및 전공선택 안내",
        "url": "https://somd.hufs.ac.kr/somd/15232/subview.do"
      },
      {
        "label": "서울 자유전공학부 전공선택 제도",
        "url": "https://somd.hufs.ac.kr/somd/m03_s02.do"
      },
      {
        "label": "서울 2026-2 수강편람",
        "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
      }
    ]
  },
  "hufsee": {
    "facts": [
      {
        "label": "부전공 필수 과목",
        "value": "학교 공통 기준 지정 전공필수 없음. 비사범대 학생은 사범대학 학과를 부전공으로 이수할 수 없음."
      }
    ],
    "sources": [
      {
        "label": "학교 사범대학 신청 제한과 부전공 공통 기준",
        "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
      }
    ]
  },
  "fe": {
    "facts": [
      {
        "label": "부전공 필수 과목",
        "value": "학교 공통 기준 지정 전공필수 없음. 비사범대 학생은 사범대학 학과를 부전공으로 이수할 수 없음."
      }
    ],
    "sources": [
      {
        "label": "학교 사범대학 신청 제한과 부전공 공통 기준",
        "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
      }
    ]
  },
  "germanedu": {
    "facts": [
      {
        "label": "부전공 필수 과목",
        "value": "학교 공통 기준 지정 전공필수 없음. 비사범대 학생은 사범대학 학과를 부전공으로 이수할 수 없음."
      }
    ],
    "sources": [
      {
        "label": "학교 사범대학 신청 제한과 부전공 공통 기준",
        "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
      }
    ]
  },
  "cle": {
    "facts": [
      {
        "label": "부전공 필수 과목",
        "value": "학교 공통 기준 지정 전공필수 없음. 비사범대 학생은 사범대학 학과를 부전공으로 이수할 수 없음."
      }
    ],
    "sources": [
      {
        "label": "학교 사범대학 신청 제한과 부전공 공통 기준",
        "url": "https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"
      }
    ]
  }
  };
  for (const department of window.BASE_DATA.departments) {
    const profile = requirements[department.id];
    const usesSchoolRule = minorRuleDepartments.has(department.id);
    if (!profile && !usesSchoolRule) continue;

    const cell = department.cells.double;
    cell.facts = [...(cell.facts || []), ...(profile?.facts || [])];
    if (usesSchoolRule) cell.facts.push({label:"부전공 필수 과목", value:"의무 없음"});

    const sources = [...cell.basis.sources, ...(profile?.sources || [])];
    if (usesSchoolRule) sources.push(schoolMinorRule);
    cell.basis.sources = sources.filter((source, index) =>
      sources.findIndex(candidate => candidate.url === source.url) === index
    );
    cell.basis.collected_at = "2026-12-18";
  }
}
// 서울캠퍼스 2026-2학기 최초 이중전공 공고와 첨부 배정 기준표.
window.BASE_DATA.doubleApplication = {
  "term": "2026-2학기 최초 이중전공 신청",
  "collectedAt": "2026-12-18",
  "notice": {
    "label": "2026-2 이중전공 신청 공고(11월 26일 수정)",
    "url": "https://www.hufs.ac.kr/hufs/11282/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGaHVmcyUyRjIxODElMkYyNzA4ODQlMkZhcnRjbFZpZXcuZG8lM0ZwYWdlJTNEMSUyNnNyY2hDb2x1bW4lM0RzaiUyNnNyY2hXcmQlM0QlRUMlOUQlQjQlRUMlQTQlOTElRUMlQTAlODQlRUElQjMlQjUrJUVDJThCJUEwJUVDJUIyJUFEJTI2YmJzQ2xTZXElM0QlMjZiYnNPcGVuV3JkU2VxJTNEJTI2cmdzQmduZGVTdHIlM0QlMjZyZ3NFbmRkZVN0ciUzRCUyNmlzVmlld01pbmUlM0RmYWxzZSUyNnBhc3N3b3JkJTNEJTI2"
  },
  "workbook": {
    "label": "서울캠퍼스 학과별 배정 기준(LD 수정본)",
    "url": "https://www.hufs.ac.kr/bbs/hufs/2181/153233/download.do"
  },
  "eligibility": "2학년 진급 예정 재학생(2026-2에 두 번째 학기 재학) 또는 2026학년도 후기 편입생(순수외국인전형 편입생 포함)",
  "method": "종합정보시스템 → 전공/교직관리 → 이중전공 신청",
  "period": "2026.11.24. 10:00 ~ 11.30. 16:00 (접수 종료)",
  "forms": [
    {
      "label": "서울 이수구분 변경 신청서",
      "url": "https://haksa.hufs.ac.kr/haksa/15914/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGaGFrc2ElMkYyODUzJTJGMjI1Mjk1JTJGYXJ0Y2xWaWV3LmRvJTNGcGFnZSUzRDElMjZzcmNoQ29sdW1uJTNEc2olMjZzcmNoV3JkJTNEJUVDJTlEJUI0JUVDJTg4JTk4JUVBJUI1JUFDJUVCJUI2JTg0JTI2YmJzQ2xTZXElM0QlMjZiYnNPcGVuV3JkU2VxJTNEJTI2cmdzQmduZGVTdHIlM0QlMjZyZ3NFbmRkZVN0ciUzRCUyNmlzVmlld01pbmUlM0RmYWxzZSUyNnBhc3N3b3JkJTNEJTI2"
    },
    {
      "label": "글로벌 이수구분 변경 신청서",
      "url": "https://haksa.hufs.ac.kr/haksa/15914/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGaGFrc2ElMkYyODUzJTJGMjI1Mjk3JTJGYXJ0Y2xWaWV3LmRvJTNGcGFnZSUzRDElMjZzcmNoQ29sdW1uJTNEc2olMjZzcmNoV3JkJTNEJUVDJTlEJUI0JUVDJTg4JTk4JUVBJUI1JUFDJUVCJUI2JTg0JTI2YmJzQ2xTZXElM0QlMjZiYnNPcGVuV3JkU2VxJTNEJTI2cmdzQmduZGVTdHIlM0QlMjZyZ3NFbmRkZVN0ciUzRCUyNmlzVmlld01pbmUlM0RmYWxzZSUyNnBhc3N3b3JkJTNEJTI2"
    },
    {
      "label": "융합인재학부 세부모듈 신청서",
      "url": "https://www.hufs.ac.kr/bbs/hufs/2181/152990/download.do"
    }
  ],
  "eligibilityNotes": [
    "폐지됐거나 본인 학번에 존재하지 않는 전공은 이수할 수 없음. 캠퍼스를 넘나들어 신청하는 경우 공지 4항의 제한표를 확인.",
    "미신청 또는 탈락자는 다음 학기부터 별도 이중전공 변경 기간(통상 5월 초·11월 초)에 본인 학번 여석이 있을 때 신청 가능.",
    "소속 학과·모듈별 중복 이수 제한은 공지 4항에 정리되어 있음. 융합인재학부로 지원하는 학생은 세부모듈 자격을 확인한 뒤 첨부 신청서를 제출."
  ],
  "methodNotes": [
    "2지망은 선택 사항. 1지망 배정 뒤 여석이 있는 경우에 한해 배정될 수 있음. 자체 전형 학과는 2지망 지원자의 전형 응시를 제한할 수 있음.",
    "2026-2 한국어집중과정의 순수외국인전형 2학년 진급 예정 재학생(두 번째 학기)은 기간 내 haksamajor@hufs.ac.kr로 별도 신청.",
    "이수구분 변경 신청서는 학사종합지원센터에 상시 제출 가능. 양 캠퍼스에 개설된 동일 융합전공은 소속 캠퍼스에서 이수."
  ],
  "periodNotes": [
    "기간 중 신청·수정·삭제가 가능했으며, 추가 접수 일정은 공지되지 않음.",
    "배정 결과는 2027년 1월 중순~하순 발표 예정. 학과별 전형 일정에 따라 달라질 수 있음.",
    "부전공·단일전공 신청 및 이중전공·부전공 취소 일정은 2027년 1월 중순 별도 공지 예정."
  ],
  "selectionNotes": [
    "2026-2까지의 전체 성적 적용. 성적 산정 이후 변동 사항과 2026학년도 겨울 계절학기 성적은 제외.",
    "후기 편입생은 전적대 인정학점에 본교 첫 학기 이수학점을 합산. 평점평균은 본교 첫 학기 성적을 사용.",
    "평점이 같으면 이수학점이 높은 학생 우선. 이수학점까지 같으면 동점자 전원을 배정.",
    "24학번까지의 LD·LT학부 학생이 학과별 배정 기준이 없는 전공에 지원하는 경우 우선 배정. 세부 자격은 대상 학과에 확인.",
    "첨부표상 정원 제한이 있는 융합전공은 평점평균 100%, 정원 제한이 없는 융합전공은 희망자 전원 선발. 세부 대상은 배정표 참고."
  ],
  "gpaDepartments": [
    "chufs2",
    "ellt",
    "elc",
    "eicc",
    "hufsfr",
    "deutsch",
    "hufspain",
    "italiano",
    "portuguese",
    "neds",
    "scan",
    "malayindo",
    "arab",
    "thai",
    "vietnamese",
    "india",
    "turkazeri",
    "iran",
    "mongolian",
    "chufs1",
    "hufsjp1",
    "hufsjp",
    "commu",
    "iel",
    "econ",
    "hufsee",
    "hufskle",
    "fe",
    "germanedu",
    "cle",
    "hufsdis"
  ],
  "departments": {
    "hufsrussia": {
      "selection": "1차 서류심사 → 2차 면접",
      "selectionNotes": [
        "학과 양식의 이력서·자기소개서와 성적증명서를 제출. 1차 통과자만 면접에 응시."
      ],
      "contact": "02-2173-2284 · hufsrussia@hufs.ac.kr"
    },
    "hufspol": {
      "selection": "평점평균 60% + 교수 면접 30% + 자기소개서 10%",
      "selectionNotes": [
        "반영 비율은 학과가 결정."
      ],
      "contact": "02-2173-2312 · hufspsd@gmail.com"
    },
    "hufspa": {
      "qualification": "평점평균 3.0 이상",
      "selection": "기본 자격 충족자 중 평점평균 100%"
    },
    "biz": {
      "qualification": "평점평균 3.5 이상 및 TOEIC 750·FLEX 654(iBT FLEX 포함)·TOEFL iBT 87 중 하나 이상",
      "selection": "경영학 기초 필기고사 통과자 중 평점평균 순으로 배정",
      "selectionNotes": [
        "필기고사는 PASS/FAIL. 미응시 또는 불합격자는 미배정되며 통과 기준은 경영학부가 정함."
      ],
      "limitations": [
        "글로벌캠퍼스 경상대학 및 융합인재학부 비즈니스 계열 모듈 학생은 신청 제한."
      ],
      "contact": "02-2173-2334 · cob@hufs.ac.kr"
    },
    "econ": {
      "limitations": [
        "글로벌캠퍼스 경제학과 및 융합인재학부 비즈니스 계열 모듈 학생은 신청 제한."
      ]
    },
    "ld": {
      "qualification": "17학번부터. 평점평균 3.8 이상 및 영어 기준 충족",
      "selection": "지원 자격·자기소개서 심사 → 1차 합격자 면접",
      "eligibilityNotes": [
        "영어는 TOEIC 885·TOEFL 103·FLEX 870·TEPS 750 중 하나 이상."
      ],
      "contact": "02-2173-2478 · langdiplo@hufs.ac.kr"
    },
    "lt": {
      "qualification": "17학번부터. 평점평균 4.0 이상 및 영어 기준 충족(어학 우수자 3.8 이상 예외)",
      "selection": "지원 자격·자기소개서 심사 → 1차 합격자 면접",
      "eligibilityNotes": [
        "기본 영어 기준은 TOEIC 885·TOEFL 103·FLEX 870·TEPS 750 중 하나 이상.",
        "우수 어학능력을 입증하면 평점평균 3.8 이상 지원 가능. 첨부 예시는 TOEIC 920·TOEFL 108·FLEX 900·TEPS 800 중 하나 이상."
      ],
      "limitations": [
        "융합인재학부 비즈니스 계열 모듈 학생은 신청 제한."
      ],
      "contact": "02-2173-3350 · hufsdltta@hufs.ac.kr"
    },
    "hufskfl": {
      "qualification": "두 세부전공 공통: 평점평균 3.5 이상 및 TOPIK 5급 이상",
      "selection": "평점평균 3.5 이상 및 TOPIK 5급 이상",
      "eligibilityNotes": [
        "공고 본문은 순수외국인전형 입학생만 신청할 수 있다고 명시. 첨부표에는 ‘순수외국인 및 외국인전형 입학생’으로 기재되어 있어, 다른 외국인전형 학생은 학부에 확인해야 함.",
        "외국어로서의 한국어통번역전공은 18학번부터 신청 가능."
      ],
      "contact": "02-2173-2477 · hufs_kfl@naver.com"
    },
    "langai": {
      "qualification": "24학번부터. 컴퓨팅사고·컴퓨터프로그래밍 중 한 과목 이상 수강",
      "selection": "평점과 프로그래밍 교과목 성적을 합산해 학부 내부 기준으로 선발",
      "limitations": [
        "Social Science & AI 융합학부, 컴퓨터공학부, AI데이터융합학부, Finance & AI 융합학부 및 융합인재학부 ICT·AI 계열 모듈 학생은 신청 제한."
      ],
      "contact": "02-2173-2278 · hufs_langai@hufs.ac.kr"
    },
    "ssai": {
      "qualification": "24학번부터. 평점평균 3.5 이상 및 TOEIC 750·FLEX 654(iBT FLEX 포함)·TOEFL iBT 87 중 하나 이상",
      "selection": "지원서·자기소개서·영어 점수 서류심사 → 1차 합격자 면접",
      "eligibilityNotes": [
        "영어성적은 접수 마감일 기준 유효해야 하며 입학 전 모의 FLEX는 불인정."
      ],
      "selectionNotes": [
        "2026-2 학부 공지에 따라 종합정보시스템 신청 외에 지원서·자기소개서·영어성적 증빙을 학부 이메일로 제출."
      ],
      "limitations": [
        "Language & AI 융합학부와 융합인재학부 ICT·AI 계열 모듈 학생은 신청 제한."
      ],
      "contact": "02-2173-2769 · ssai@hufs.ac.kr",
      "source": {
        "label": "SSAI 2026-2 이중전공 서류 제출",
        "url": "https://ssai.hufs.ac.kr/ssai/10871/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGc3NhaSUyRjIxMDQlMkYyNzExODElMkZhcnRjbFZpZXcuZG8lM0Y%3D"
      }
    },
    "vietnamese": {
      "selectionNotes": [
        "첨부 배정표는 단과대학 공통 평점평균 100%를 안내. 본문에는 베트남어과 전형 일정·자격 확인 연락처가 별도로 적혀 있음."
      ],
      "contact": "02-2173-2300 · vietnam.hufs@gmail.com"
    },
    "hufsfr": {
      "methodNotes": [
        "프랑스어학부 이중전공생은 3학년 진급 때 세부전공·트랙을 신청해 배정받음."
      ],
      "limitations": [
        "프랑스어학부 소속 학생은 같은 학부의 세부전공을 이중전공으로 신청할 수 없음."
      ]
    },
    "hufsjp1": {
      "limitations": [
        "융합일본지역학부 학생은 신청 제한."
      ]
    },
    "hufsjp": {
      "limitations": [
        "일본언어문화학부 학생은 신청 제한."
      ]
    },
    "eicc": {
      "limitations": [
        "융합인재학부 영어통번역·Global English Communication & Strategy 계열 모듈 학생은 신청 제한."
      ]
    },
    "chufs1": {
      "limitations": [
        "융합인재학부 중국어통번역·중화권전략·중국아시아전략 계열 모듈 학생은 신청 제한."
      ]
    },
    "chufs2": {
      "limitations": [
        "융합인재학부 중국어 관련 계열 모듈 및 비즈니스 계열 모듈 학생은 신청 제한."
      ]
    },
    "arab": {
      "limitations": [
        "융합인재학부 아랍어통번역·중동이슬람전략 계열 모듈 학생은 신청 제한."
      ]
    },
    "italiano": {
      "limitations": [
        "융합인재학부 이탈리아·EU전략 계열 모듈 학생은 신청 제한."
      ]
    },
    "iel": {
      "limitations": [
        "융합인재학부 비즈니스 계열 모듈 학생은 신청 제한."
      ],
      "contact": "02-2173-2332"
    },
    "commu": {
      "limitations": [
        "융합인재학부 패션관광문화산업·Creative Industry 계열 모듈 학생은 방송·영상·뉴미디어 및 광고·PR·브랜딩전공 신청 제한."
      ]
    },
    "somd": {
      "qualification": "15~24학번 이수 불가. 25학번 이후 타 학과 학생의 신청 가능 여부는 학사종합지원센터 확인 필요.",
      "selection": "첨부표에 서울 자유전공학부 배정 기준 없음",
      "eligibilityNotes": [
        "서울 자유전공학부는 2025학년도에 신설. 학부 공개 안내는 주로 소속 학생의 전공 선택 절차를 다룸."
      ]
    }
  },
  "crossCampusYears": {
    "ellt": 2023,
    "elc": 2023,
    "eicc": 2023,
    "hufsfr": 2023,
    "deutsch": 2024,
    "hufsrussia": 2023,
    "hufspain": 2024,
    "italiano": 2024,
    "portuguese": 2023,
    "malayindo": 2024,
    "arab": 2021,
    "thai": 2023,
    "india": 2023,
    "chufs1": 2023,
    "chufs2": 2023,
    "hufsjp1": 2023,
    "hufsjp": 2023
  },
  "educationDepartments": [
    "hufsee",
    "hufskle",
    "fe",
    "germanedu",
    "cle"
  ]
};
{
  const application = window.BASE_DATA.doubleApplication;
  const currentFacts = new Set(["대상", "자격", "선발", "이중전공 시기", "방법"]);
  for (const dept of window.BASE_DATA.departments) {
    if (dept.campus !== "서울") continue;
    const rule = application.departments[dept.id] || {};
    const cell = dept.cells.double;
    const minimum = application.crossCampusYears[dept.id];
    const restrictions = [...(rule.limitations || [])];
    if (application.educationDepartments.includes(dept.id)) restrictions.push("사범대학 소속 학생만 신청 가능");
    if (minimum) restrictions.push("글로벌캠퍼스 학생은 " + String(minimum).slice(2) + "학번부터 신청 가능");
    cell.facts = (cell.facts || []).filter(fact => !currentFacts.has(fact.label));
    cell.facts.push(
      {label:"대상", value:application.eligibility},
      {label:"자격", value:[rule.qualification, ...restrictions].filter(Boolean).join(" · ") || "학교 공통 신청 자격"},
      {label:"선발", value:rule.selection || (application.gpaDepartments.includes(dept.id) ? "평점평균 100%" : "학교 배정기준표에 별도 기준 없음")},
      {label:"이중전공 시기", value:application.period, url:application.notice.url},
      {label:"방법", value:application.method}
    );
    cell.basis.sources.push(application.notice, application.workbook);
  }
}
