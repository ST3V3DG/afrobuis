import { useSearchParams } from "next/navigation";
import { useState } from "react";

export type User = {
  id: number;
  name: string;
  username: string;
  profile_photo_url: string;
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
    profile_photo_url?: string;
    email?: string;
  };
  created_at: string;
  comments: Comment[];
  isLiked?: boolean;
  isReposted?: boolean;
  images?: string[];
}

export type PostProps = {
  post: Post;
}

export type Reply = {
  id: number
  content: string
  user: {
    name: string
    username: string
    profile_photo_url: string
  }
  created_at: string
  likes: number
  isLiked: boolean
}

export type CommentItemProps = {
  comment: Comment
}

export type Comment = {
  id: number
  post_id: number
  parent_id?: number
  content: string
  user: {
    name: string
    username: string
    profile_photo_url: string
  }
  created_at: string
  likes: number
  replies: Comment[]
  isLiked: boolean
}

export type CommentButtonProps = {
  post?: Post;
  count?: number;
  className?: string;
  onClick?: () => void;
};

export type CommentDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  post: Post
}

export type EmailVerificationFormData = {
  code: string;
  user_id: number;
};

export type ForgotPasswordFormData = {
  email: string;
  user_id?: number;
};

export type LikeButtonProps = {
  post: Post;
  className?: string;
};

export type LoginFormData = {
  email: string;
  password: string;
};

export type AddPostType = {
  title: string;
  content: string;
  post_type: string;
  tag: number[]
};

export type AddCommentType = {
  post_id: number;
  parent_id?: number;
  content: string;
};

export type RepostButtonProps = {
  post: Post;
  count?: number;
  className?: string;
};

export type ResetPasswordFormData = {
  password: string;
  password_confirmation: string;
};

export type UserFormProps = {
  data?: User;
  operation: "create" | "update";
};

export type CreateUserFormData = {
  name: string;
  email: string;
  phone: string;
  adresse: string;
  password: string;
  password_confirmation: string;
};

export type UpdateUserFormData = {
  id: string;
  name: string;
  email: string;
  password?: string;
  password_confirmation?: string;
};