export type DiaryEntry = {
  title: string; // 일기의 제목 (예: "마음의 무게를 적다")
  thumbnail?: string; // 썸네일 이미지 URL (예: "https://source.unsplash.com/1600x900/?solitude,reflection")
  summary: string; // 일기의 짧은 요약 (예: "오늘 특별한 사건보다는 '타입'에 대한 단어 하나에 집중하며 내면을 바라보았다.")
  emotional_content: string; // 감정적인 내용 또는 내면 탐색에 대한 상세 설명
  emotional_result: string; // 감정 탐색의 결과 또는 깨달음
  analysis: string; // 심리적 분석 또는 관련 이론 언급
  action_list: string[]; // 일기를 통해 얻은 교훈을 바탕으로 실천할 행동 목록 (문자열 배열)
  image_query: string;
};

export type Photo = {
  id: number;
  width: number;
  height: number;
  urls: { large: string; regular: string; raw: string; small: string };
  color: string | null;
  user: {
    username: string;
    name: string;
  };
};
