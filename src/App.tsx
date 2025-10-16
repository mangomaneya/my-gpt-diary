import { useState } from "react";
import { CallGPT } from "./api/gpt";
import DiaryInput from "./components/DiaryInput";
import styled from "styled-components";
import logo from "./assets/logo.png";
import type { DiaryEntry } from "./types/dataTypes";
import DiaryDisplay from "./components/DiaryDisplay";
import { Title } from "./components/CommonStyles";
import { message } from "antd";
import { GetImage } from "./api/unsplash";

const dummyData = JSON.parse(
  `{ "title": "개발 고민과 해결", "thumbnail": "https://source.unsplash.com/1600x900/?coding", "summary": "코딩 강의를 듣고 프로젝트에 버그가 발생했지만 해결하지 못하여 GPT를 통해 문제를 해결했음", "emotional_content": "오늘 코딩 강의를 들었는데, 프로젝트에 버그가 많이 나왔어. 스택오버플로에서 검색해봤지만 해결되지 않았어. 그래서 결국 GPT를 통해서 문제를 해결하게 되었어. 하지만 이렇게 해결하는 것이 내 개발 실력에 도움이 될까 고민이 되는군.", "emotional_result": "이번 상황을 통해 내가 프로그래밍에 대해 더 배울 필요가 있음을 느꼈다. 버그를 해결하는 데에만 의존하는 것보다 개념적으로 이해하고 해결하는 것이 더 중요하다는 것을 깨달았다.", "analysis": "이번 상황은 개발자로서 성장하는 과정에서 마주치는 문제였다. 알고리즘과 문제 해결 능력은 중요하지만, 개념적인 이해와 전체적인 시스템 구조 파악이 더 중요하다는 것을 알 수 있었다. '지식은 힘이다'라는 명언을 생각해보면, 기술적인 도움을 받는 것도 중요하지만 개념적인 이해와 학습은 더 큰 힘이 될 것이다.", "action_list": ["더 깊은 개념적 이해를 위해 관련 서적을 읽어보기", "다른 개발자들과 소통하여 문제 해결 방법 나누기", "개발자 커뮤니티에 참여하여 지식을 공유하기"] }`
);
function App() {
  const [data, setData] = useState<DiaryEntry>(dummyData);
  const [isLoading, setIsLoading] = useState(false);
  const [photo, setPhoto] = useState({
    urls: "",
    user: { username: "", name: "" },
  });
  const [messageApi, contextHolder] = message.useMessage();

  const handleClickAPICall = async (userInput: string) => {
    try {
      setIsLoading(true);
      const message = await CallGPT(userInput);
      const jsonData: DiaryEntry = await JSON.parse(message);
      // console.log("jsonData.image_query", jsonData.image_query);
      const query = jsonData.image_query;
      console.log("query", query);

      const { urls, user } = await GetImage({ query });
      // console.log("rawLink", urls.raw);
      const resizedImage = `${urls.raw}&w=1600&h=900&fit=crop`;

      // console.log("resizedImage", resizedImage);
      setPhoto({ urls: resizedImage, user: user });
      setData(jsonData);
    } catch (error) {
      messageApi.open({
        type: "error",
        content: `error message : ${error}`,
      });
      return;
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (userInput: string) => {
    handleClickAPICall(userInput);
  };
  // console.log("data >>>", data);

  return (
    <StContainer>
      {contextHolder}
      <StAppTitle>
        심리상담사 GPT, AI회고록 <img width={"100px"} src={logo} />
      </StAppTitle>
      <Title>오늘의 일기</Title>
      <DiaryInput
        messageApi={messageApi}
        isLoading={isLoading}
        onSubmit={handleSubmit}
      />

      <DiaryDisplay
        data={data}
        isLoading={isLoading}
        photo={photo}
      ></DiaryDisplay>
    </StContainer>
  );
}

export default App;

const StContainer = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  max-width: 720px;
  width: 100%;
  margin: 0 auto;
`;

const StAppTitle = styled.div`
  width: 100%;
  font-weight: 400;
  font-size: 36px;
  text-align: center;
  font-family: "Noto Serif KR";
`;
