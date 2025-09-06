export interface User {
  id: string
  name: string
  username: string
  avatar: string
  verified?: boolean
}

export interface Post {
  id: string
  content: string
  user: {
    name: string
    username: string
    avatar?: string
  }
  timestamp: string
  likes: number
  comments: number
  reposts: number
  isLiked: boolean
  isReposted: boolean
  images?: string[]
}

export interface PostProps {
  post: Post
}

export interface Notification {
  id: string
  type: "like" | "comment" | "repost" | "follow"
  user: User
  post?: Post
  timestamp: string
  read: boolean
}

export interface UserFormProps {
  data?: User
  operation: "create" | "update"
}

export interface ForgotPasswordFormData {
  email: string
}

export interface ResetPasswordFormData {
  password: string
  password_confirmation: string
}
