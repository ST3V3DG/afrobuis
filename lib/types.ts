export type User = {
	id: number;
	nom: string;
	name: string;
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
	created_at: string;
};

export type Post = {
	id: number;
	content: string;
	user: {
		name: string;
		username: string;
		profile_photo_path?: string;
		email?: string;
	};
	images?: Image[];
	created_at: string;
	comments: Comment[];
	isLiked?: boolean;
	isReposted?: boolean;
};

export type PostType =
	| "annonce_marketplace"
	| "annonce_job"
	| "annonce_import_export"
	| "annonce_generale";

export type PostProps = {
	post: Post;
};

export type Reply = {
	id: number;
	content: string;
	user: {
		name: string;
		username: string;
		profile_photo_path: string;
	};
	created_at: string;
	likes: number;
	isLiked: boolean;
};

export type Image = {
	post_id: number;
	path: string;
};

export type Comment = {
	id: number;
	post_id: number;
	parent_id?: number;
	content: string;
	user: {
		name: string;
		username: string;
		profile_photo_path: string;
	};
	created_at: string;
	likes: number;
	replies: Comment[];
	isLiked: boolean;
};

export type CommentButtonProps = {
	post?: Post;
	count?: number;
	className?: string;
	onClick?: () => void;
};

export type CommentDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	post: Post;
};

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

export type AuthFormState = {
	status: string;
	message: string;
	data?: {
		user: User | null;
		access_token: string | null;
		token_type: string | null;
	};
};

export type AddPostType = {
	user_id: number;
	title: string;
	content: string;
	post_type?: string;
	location?: string;
	images?: FileList;
	tags?: number[];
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
	bio?: string;
	password: string;
	password_confirmation: string;
};

export type UpdateUserFormData = {
	id: string;
	name: string;
	email: string;
	phone?: string;
	adresse?: string;
	bio?: string;
	password?: string;
	password_confirmation?: string;
};
