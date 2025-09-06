export type User = {
  id: number;
  name: string;
  email: string;
  email_verified?: boolean | null;
  email_verified_at?: Date | null;
  phone?: string | null;
  image?: string | null;
  password: string;
  remember_token?: string | null;
  created_at?: Date | null;
  updated_at?: Date | null;
};

export type PostProps = {
  post: {
    id: string;
    user: {
      name: string;
      username: string;
      avatar: string;
    };
    content: string;
    timestamp: string;
    likes: number;
    reposts: number;
    comments: number;
    isLiked: boolean;
    isReposted: boolean;
  };
};

export type UserFormProps = {
  data?: User;
  operation: "create" | "update";
};
