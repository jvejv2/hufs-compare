/*
 * 학과별 비교 데이터 (기본값).
 * - 내용은 crawler/crawl.py가 2026-12-09에 수집한 원본 사본(snapshots/)을 바탕으로 AI가 작성한 초안이다.
 * - status: "verified"(운영자가 원본과 대조 완료) | "unverified"(초안·원본 대조 전) | "unavailable"(원본에서 찾지 못함)
 * - 칸 내용 형식(모두 선택): summary(글), tags(진로 태그), facts([{label, value}] 또는 확인 불가 세부항목 {label, unavailable:true, url}),
 *   courses([{name, credit, req}]), details(접어 두는 세부 내용)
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
    { key: "curriculum", label: "주요 커리큘럼", sub: "과목명 · 학점 · 필수/선택" },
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
        curriculum: {
          status: "unavailable",
          basis: {
            applies: "",
            source_label: "경영학부 홈페이지",
            sources: [{ label: "경영학부 홈페이지", url: "https://biz.hufs.ac.kr/biz/7858/subview.do" }],
            collected_at: "2026-12-09"
          },
          note: "학부 메뉴에서 교육과정 페이지를 찾지 못함. 사이트의 '교과과정' 메뉴는 경영대학원(MBA)용."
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
            { label: "14학번 이전", value: "총 134학점 · 이중전공 시 제1전공 54학점" },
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
            applies: "학번별 3개 기준 (14학번 이전 / 15~24학번 / 25학번 이후)",
            source_label: "중국외교통상학부 › 학사정보 › 졸업요건",
            sources: [{ label: "졸업요건", url: "https://chufs2.hufs.ac.kr/chufs2/m03_s01.do" }],
            collected_at: "2026-12-09"
          }
        },
        curriculum: {
          status: "unverified",
          facts: [
            { label: "기초", value: "초급중국어(1)(2), 중국역사의이해" },
            { label: "중국학입문", value: "중국학개론(1)(2), 한중교류입문, 중국학독서세미나" },
            { label: "언어", value: "중국어회화(1)(2), 실용중국어(1)(2), 시사중국어독해(1)(2), 중국통상중국어 등" },
            { label: "경제", value: "현대중국경제론, 중국통상론, 중국통상법규연구, 중국빅데이터분석론 등" },
            { label: "정치", value: "현대중국의국제관계, 중국의외교정책, 대만정치와양안관계 등" }
          ],
          details: [
            "공통: 중국철학의이해, 중국사회문화연구, 중국법제도의이해, 중국현지조사연습 등",
            "경제·정치 과목은 주로 2학년 이후에 배치"
          ],
          basis: {
            applies: "적용 학년도 표시 없음",
            source_label: "중국외교통상학부 › 학부소개 › 주요 커리큘럼",
            sources: [{ label: "주요 커리큘럼", url: "https://chufs2.hufs.ac.kr/chufs2/4426/subview.do" }],
            collected_at: "2026-12-09"
          },
          note: "원본 커리큘럼 표에 과목별 학점·필수 여부가 없음. 필수 과목은 졸업요건 페이지에 따로 안내."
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
