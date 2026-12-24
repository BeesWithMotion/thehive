import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { getPosts, createPostWithImage } from "../api/posts";
import { getThread } from "../api/threads";
import { PostCard } from "../components/PostCard";
import type { Post } from "../types/post";
import type { Thread } from "../types/thread";
import {SideCard} from "../components/SideCard.tsx";

export function ThreadPage() {
    const { boardAbbreviation, threadId } = useParams<{
        boardAbbreviation: string;
        threadId: string;
    }>();

    const [thread, setThread] = useState<Thread | null>(null);
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [postContent, setPostContent] = useState("");
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isAddBuzzOpen, setIsAddBuzzOpen] = useState(false);

    function closeAddBuzzPopup() {
        if (isSubmitting) {
            return;
        }

        setIsAddBuzzOpen(false);
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const form = event.currentTarget;

        if(!boardAbbreviation) {
            setErrorMessage("Invalid board abbreviation");
            return;
        }

        if(!postContent.trim()) {
            setErrorMessage("Post cannot be empty");
            return;
        }

        setIsSubmitting(true);
        setErrorMessage(null);

        try {
            const createdPost = await createPostWithImage(boardAbbreviation, Number(threadId), {
                postContent
            }, selectedImage);

            setPosts((currentPosts) => [...currentPosts, createdPost]);
            setPostContent("");
            setSelectedImage(null);
            setIsAddBuzzOpen(false);

            form.reset();
        } catch (error) {
            const message = error instanceof Error ? error.message : "Error during post creation";
            setErrorMessage(message);
        } finally {
            setIsSubmitting(false);
        }
    }

    useEffect(() => {
        if(!boardAbbreviation || !threadId) {
            setErrorMessage("No board abbreviation or thread ID provided");
            setIsLoading(false);
            return;
        }

        Promise.all([
            getThread(boardAbbreviation, Number(threadId)),
            getPosts(boardAbbreviation, Number(threadId))
        ])
            .then(([threadResponse, postResponse]) => {
                setThread(threadResponse);
                setPosts(postResponse);
            })
            .catch(error => setErrorMessage(error.message))
            .finally(() => setIsLoading(false));
    }, [boardAbbreviation, threadId]);

    if(isLoading) {
        return <main>Loading thread...</main>;
    }

    if(errorMessage) {
        return (
            <main>
                <p>{errorMessage}</p>
                <Link to={boardAbbreviation ? `/boards/${boardAbbreviation}` : "/"}>
                    Back to board
                </Link>
            </main>
        )
    }

    if(!thread) {
        return (
            <main>
                <p>Thread not found</p>
                <Link to={boardAbbreviation ? `/boards/${boardAbbreviation}` : "/"}>
                    Back to board
                </Link>
            </main>
        )
    }

    return (
        <main>

            <SideCard/>

            <nav>
                <Link to="/">Boards</Link>
                {" / "}
                <Link to={`/boards/${thread.boardAbbreviation}`}>
                    {thread.boardAbbreviation}
                </Link>
            </nav>

            <article>
                <header>
                    <h1>{thread.threadTitle}</h1>
                    <p>
                        Posted by {thread.threadAuthor} on {" "}
                        {new Date(thread.threadDate).toLocaleString()}
                    </p>
                </header>

            </article>

            <section>
                {/*<h2>Posts</h2>*/}

                {posts.length === 0 ? (
                    <p>No replies yet.</p>
                ) : (
                    posts.map((post) => (
                        <PostCard
                            key={post.postId}
                            post={post}
                        />
                    ))
                )}
            </section>

            <section>
                <button type="button" onClick={() => setIsAddBuzzOpen(true)}>
                    Add Buzz
                </button>

                {isAddBuzzOpen && (
                    <div
                        className="modal-backdrop"
                        onClick={closeAddBuzzPopup}
                    >
                        <div
                            className="modal"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="addBuzzTitle"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                className="modal-close-button"
                                type="button"
                                onClick={closeAddBuzzPopup}
                                aria-label="Close add buzz popup"
                                disabled={isSubmitting}
                            >
                                ×
                            </button>

                            <h2 id="addBuzzTitle">Add Buzz</h2>

                            {localStorage.getItem("authToken") ? (
                                <form onSubmit={handleSubmit}>
                                    <div>
                                        <label htmlFor="postContent">Post content</label>
                                        <textarea
                                            id="postContent"
                                            name="postContent"
                                            value={postContent}
                                            onChange={(event) => setPostContent(event.target.value)}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="postImage">Image</label>
                                        <input
                                            id="postImage"
                                            name="postImage"
                                            type="file"
                                            accept="image/*"
                                            onChange={(event) => {
                                                const file = event.target.files?.[0] ?? null;
                                                setSelectedImage(file);
                                            }}
                                        />
                                    </div>

                                    {selectedImage && (
                                        <p>Selected image: {selectedImage.name}</p>
                                    )}

                                    <div className="modal-actions">
                                        <button type="button" onClick={closeAddBuzzPopup} disabled={isSubmitting}>
                                            Cancel
                                        </button>

                                        <button type="submit" disabled={isSubmitting}>
                                            {isSubmitting ? "Buzzing..." : "Add Buzz"}
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <p>
                                    Please <Link to ="/login">log in</Link> to reply.
                                </p>
                            )}
                        </div>
                    </div>
                )}
            </section>
        </main>
    )
}