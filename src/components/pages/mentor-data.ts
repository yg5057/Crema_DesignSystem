export const fields = ['디자인', '기획 / 전략', '마케팅 / 홍보', '경영 / 지원', 'IT 개발 / 데이터', '연구 / R&D'];

export const topicGroups = [
  { title: '서류 및 면접', items: ['이력서', '자소서', '포트폴리오', '면접'] },
  { title: '회사 생활', items: ['실무', '조직문화', '인간관계', '워라밸'] },
  { title: '커리어', items: ['합격 경험', '업계 트렌드', '직무 전환', '이직'] },
];

type Mentor = {
  name: string;
  title: string;
  experience: string;
  job: string;
  field: string;
  tags: string[];
  rating: number;
  reviews: number;
  chats: number;
};

const samples: Mentor[] = [
  { name: '성공의어머니', title: '제품 출시 3번 실패 후, 마케팅 PM으로 살아남은 이야기', experience: '4년차', job: '마케팅 PM', field: fields[2], tags: ['실무', '업계 트렌드', '합격 경험', '직무 전환', '면접'], rating: 4.4, reviews: 18, chats: 43 },
  { name: '김선배', title: '실내디자인이나 프로덕트 디자인이나 같은 디자인 아닌가요?', experience: '2년차', job: '프로덕트 디자이너', field: fields[0], tags: ['포트폴리오', '직무 전환', '실무', '이력서', '면접'], rating: 4.5, reviews: 10, chats: 15 },
  { name: '차분한쌩초', title: '👉내성적인 사람이 세일즈로 성과를 낼 수 있었던 비결💡', experience: '2년차', job: '세일즈 매니저', field: fields[2], tags: ['실무', '인간관계', '면접', '조직문화', '합격 경험'], rating: 4.5, reviews: 20, chats: 26 },
  { name: 'RPG는인생', title: '[🌟30회 이상 + 상담 경력🌟] 게임 덕후가 게임 기획자가 되기까지', experience: '3년차', job: '게임 기획자', field: fields[1], tags: ['포트폴리오', '합격 경험', '실무'], rating: 4.6, reviews: 26, chats: 32 },
  { name: '데이터로말해요', title: '[🍀] 데이터로 팀을 설득하는 데이터 애널리스트의 노하우', experience: '2년차', job: '데이터 애널리스트', field: fields[4], tags: ['실무', '이력서', '포트폴리오', '업계 트렌드', '인간관계'], rating: 4.6, reviews: 21, chats: 37 },
  { name: '숫자와밸런스', title: '회계법인 대신 스타트업 재무팀을 선택한 이유', experience: '2년차', job: '재무담당자', field: fields[3], tags: ['직무 전환', '실무', '조직문화', '워라밸', '면접'], rating: 5.0, reviews: 4, chats: 8 },
  { name: '해시태그요정', title: 'SNS 팔로워 0명에서 브랜드 계정 10만까지 성장시킨 방법 ✔️', experience: '4년차', job: '디지털 마케터', field: fields[2], tags: ['실무', '포트폴리오', '업계 트렌드', '자소서', '이직'], rating: 5.0, reviews: 13, chats: 19 },
  { name: '선배닉네임', title: '🚩 퇴사 3번, 방황 끝에 HR로 안착하기까지, 파란만장 취업기🎢', experience: '4년차', job: '인사담당자', field: fields[3], tags: ['이직', '조직문화', '직무 전환', '워라밸', '인간관계'], rating: 4.4, reviews: 13, chats: 14 },
  { name: '이글디', title: '광고회사 디자이너, 클라이언트와 협업할 때 꼭 알아야 할 것', experience: '2년차', job: '그래픽 디자이너', field: fields[0], tags: ['포트폴리오', '실무', '인간관계', '업계 트렌드', '면접'], rating: 4.7, reviews: 18, chats: 26 },
  { name: '코드쟁이', title: '[Java/Spring] 백엔드 개발자가 말하는 ‘개발자 포트폴리오’ 만드는 법', experience: '3년차', job: '백엔드 개발자', field: fields[4], tags: ['포트폴리오', '이력서', '면접', '합격 경험', '실무'], rating: 4.8, reviews: 16, chats: 24 },
  { name: '기획하는곰돌이', title: '컨설팅 인턴에서 정규직, 기획 직무 입문기🐥', experience: '1년차', job: '사업기획자', field: fields[1], tags: ['자소서', '합격 경험', '면접', '이력서', '직무 전환'], rating: 4.5, reviews: 5, chats: 6 },
  { name: '자산100', title: '“실험 실패 100번”, 그 끝에 특허 출원까지 / 현실 조언 공유', experience: '3년차', job: '연구원', field: fields[5], tags: ['실무', '업계 트렌드', '합격 경험', '면접'], rating: 5.0, reviews: 4, chats: 4 },
];

const avatars = ['01.jpg', '02.jpg', '03.png', '04.png', '05.jpg', '06.png', '07.png', '08.png', '09.png', '10.png', '11.png', '12.jpg'];

// Sample data for the 300-result Figma design; replace with service data when connected.
export const mentors = Array.from({ length: 300 }, (_, index) => {
  const sampleIndex = index % samples.length;
  const sample = samples[sampleIndex];
  const group = Math.floor(index / samples.length);
  return {
    ...sample,
    id: index + 1,
    name: group === 0 ? sample.name : `${sample.name} ${group + 1}`,
    avatar: `/assets/img/mentors/mentor-${avatars[sampleIndex]}`,
  };
});
