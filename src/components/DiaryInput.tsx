import { Input, Button } from "antd";
import type { MessageInstance } from "antd/es/message/interface";
import { useState } from "react";
import styled from "styled-components";
const { TextArea } = Input;

type Props = {
  isLoading: boolean;
  onSubmit: (userInput: string) => void;
  messageApi: MessageInstance;
};
const DiaryInput = ({ isLoading, onSubmit, messageApi }: Props) => {
  const [userInput, setUserInput] = useState("");

  const handleUserInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setUserInput(e.target.value);
  };
  const handleClick = () => {
    if (!userInput) {
      messageApi.open({
        type: "error",
        content: "일과를 적어주세요.",
      });
      return;
    }
    messageApi.open({
      type: "success",
      content: "생성 요청 성공",
    });
    onSubmit(userInput);
    setUserInput("");
  };
  return (
    <div>
      <TextArea
        rows={4}
        placeholder="오늘 일어난 일들을 간단히 적어주세요."
        value={userInput}
        onChange={handleUserInput}
        allowClear
        // onClear={}
      />
      <ButtonContainer>
        <Button loading={isLoading} onClick={handleClick}>
          GPT 회고록을 작성해줘
        </Button>
      </ButtonContainer>
    </div>
  );
};

export default DiaryInput;

const ButtonContainer = styled.div`
  margin: 20px;
  display: flex;
  flex-flow: row nowrap;
  justify-content: flex-end;
  gap: 5px;
`;
