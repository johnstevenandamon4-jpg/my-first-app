"use client";

export default function Error({
	error,
	retry,
}: {
	error: Error;
	retry: () => void;
}) {
	return (
		<main className="p-8">
			<h1 className="text-3xl font-bold text-red-500">
				Something went wrong!
			</h1>
			<p className="mt-2">{error.message}</p>
			<button
				type="button"
				onClick={retry}
				className="mt-4 inline-block underline"
			>
				Try again
			</button>
		</main>
	);
}