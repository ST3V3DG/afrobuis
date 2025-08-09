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