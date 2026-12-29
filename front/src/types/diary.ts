export type Modd = "HAPPY" | "CALM" | "SAD" | "ANGRY" | "TIRED";

export interface Diary {
  id: number;
  diaryDate: string;
  title: string;
  content: string;
  mood: Modd;
  imageUrl: string[];
  tags: string[];
}

export type DiaryForm = Omit<Diary, "id">; //Diary에서 id를 빼겠다.

export interface Member {
  id: Member;
  email: string;
  nickname: string;
}
