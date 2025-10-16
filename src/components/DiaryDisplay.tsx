import {
  DiaryContainer,
  ResultTitle,
  Divider,
  CardContainer,
  CardTitle,
  CardContent,
  ActionListItem,
} from "./CommonStyles";

import {
  LoadingOutlined,
  CheckCircleTwoTone,
  HeartTwoTone,
  SmileTwoTone,
  MessageTwoTone,
  SoundTwoTone,
} from "@ant-design/icons";
import { Image, Descriptions } from "antd";
import styled from "styled-components";
import type { DiaryEntry } from "../types/dataTypes";

const ThumbnailImage = styled(Image)`
  max-width: 100%;
  border-radius: 8px;
  margin-bottom: 15px;
`;

type Props = {
  data: DiaryEntry;
  isLoading: boolean;
  photo: { urls: string; user: { username: string; name: string } };
};
const DiaryDisplay = ({ data, isLoading, photo }: Props) => {
  const {
    title,
    summary,
    emotional_content,
    emotional_result,
    analysis,
    action_list,
  } = data;
  const { urls, user } = photo;

  return (
    <DiaryContainer>
      {isLoading ? (
        <>
          불러오는중...
          <LoadingOutlined />
        </>
      ) : (
        <>
          <ResultTitle>{title} </ResultTitle>
          <Divider />
          <CardContainer>
            <CardTitle>
              <CheckCircleTwoTone
                twoToneColor="#FF9AA2"
                style={{ marginRight: "6px" }}
              />
              요약
            </CardTitle>
            <CardContent>{summary}</CardContent>
          </CardContainer>

          <ThumbnailImage src={urls} alt="Thumbnail" />
          {urls && <Descriptions>
            <Descriptions.Item label="source">
              <a
                className="credit"
                target="_blank"
                href={`https://unsplash.com/@${user.username}`}
              >
                {user.name}
              </a>
            </Descriptions.Item>
          </Descriptions>}

          <Divider />
          <CardContainer>
            <CardTitle>
              <HeartTwoTone
                twoToneColor="#FFB7B2"
                style={{ marginRight: "6px" }}
              />
              감성일기장
            </CardTitle>
            <CardContent>{emotional_content}</CardContent>
          </CardContainer>

          <Divider />
          <CardContainer>
            <CardTitle>
              <SmileTwoTone
                twoToneColor="#FFDAC1"
                style={{ marginRight: "6px" }}
              />
              내가 느낀 감정
            </CardTitle>
            <CardContent>{emotional_result}</CardContent>
          </CardContainer>

          <Divider />
          <CardContainer>
            <CardTitle>
              <MessageTwoTone
                twoToneColor={"#B5EAD7"}
                style={{ marginRight: "6px" }}
              />
              심리 분석
            </CardTitle>
            <CardContent>{analysis}</CardContent>
          </CardContainer>

          <Divider />
          <CardContainer>
            <CardTitle>
              <SoundTwoTone
                twoToneColor="#C7CEEA"
                style={{ marginRight: "6px" }}
              />
              GPT 조언
            </CardTitle>
            <CardContent>
              {action_list &&
                action_list.map((action, index) => (
                  <ActionListItem key={index}>{action}</ActionListItem>
                ))}
            </CardContent>
          </CardContainer>
        </>
      )}
    </DiaryContainer>
  );
};

export default DiaryDisplay;
