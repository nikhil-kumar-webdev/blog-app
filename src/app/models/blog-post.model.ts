export interface BlogPost {
  id?: string;
  title: string;
  content: string;
  author: string;
  date: Date | string;
  imageUrl?: string;
}
