export type User = {
  id: string;
  name: string;
  username: string;
  profile_photo_path: string;
  phone: string;
  email?: string;
  bio?: string;
  adresse?: string;
  website?: string;
  birthdate?: string;
  joined?: string;
  followersCount?: number;
  followingCount?: number;
  tweetsCount?: number;
  verified?: boolean;
}

export type Post = {
  id: number;
  content: string;
  user: {
    name: string;
    username: string;
    profile_photo_path?: string;
    email?: string;
  };
  timestamp: string;
  likes: number;
  comments: number;
  reposts: number;
  isLiked?: boolean;
  isReposted?: boolean;
  images?: string[];
}

export type PostProps = {
  post: Post;
}
