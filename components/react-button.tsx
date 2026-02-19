"use client";

import { type ReactNode, useCallback, useState } from "react";
import type { Comment, User } from "@/lib/types";

/**
 * Props for the render function provided to ReactButton.
 */
interface ReactButtonRenderProps {
	/** Whether the async action is currently in progress. */
	isLoading: boolean;
	/** The function to trigger the action. */
	handleClick: () => void;
}

/**
 * Props for the ReactButton component.
 */
type ReactButtonProps = {
	/** The async function to execute when the button is clicked. */
	onClick: () => Promise<User | Comment> | void;
	/** A render prop function that receives the button's state and handlers. */
	children: (props: ReactButtonRenderProps) => ReactNode;
	/** Optional callback for successful execution of onClick. */
	onSuccess?: (data: User | Comment) => void;
	/** Optional callback for failed execution of onClick. */
	onError?: (error: any) => void;
	/** Optional boolean to handle loading state. */
	isLoading: boolean;
};

/**
 * A generic button component that handles asynchronous actions using the render props pattern.
 * It manages the loading state of an async `onClick` handler and provides it to the child render function.
 * This is useful for building buttons that trigger API calls, like 'like', 'repost', 'comment', or 'share' buttons.
 */
export function ReactButton({
	onClick,
	children,
	onSuccess,
	onError,
	isLoading,
}: ReactButtonProps) {
	const handleClick = useCallback(async () => {
		if (isLoading) return;
		try {
			const data = await onClick();
			if (onSuccess) {
				if (data) {
					onSuccess(data);
				}
			}
		} catch (error) {
			console.error("ReactButton: Action failed.", error);
			if (onError) {
				onError(error);
			}
		}
	}, [isLoading, onClick, onSuccess, onError]);

	return <>{children({ isLoading, handleClick })}</>;
}
