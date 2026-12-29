import { useParams } from "react-router";

const DiaryWritePage = () => {
  const { date } = useParams<{ date: string }>();
  const isEdit = date !== undefined;
  return <h1>{isEdit ? `${date} 기록 수정` : "기록쓰기"}</h1>;
};

export default DiaryWritePage;
