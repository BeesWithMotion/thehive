import type { Post } from "../types/post";

type PostCardProps = {
    post: Post;
};

export function PostCard({ post }: PostCardProps) {
    return (
        <article className="post-card">
            {post.image && (
                <div className={"post-card__image-wrapper"}>
                    <img
                        className={"post-card__image"}
                        src={post.image.imageUrl}
                        alt={post.image.originalFileName}
                    />
                </div>
            )}

            <div className={"post-card__body"}>
                <header>
                    <strong>{post.postAuthor}</strong>
                    {" . "}
                    <time dateTime={post.postDate}>
                        {new Date(post.postDate).toLocaleString()}
                    </time>
                    {" . "}
                    <span>No. {post.postId}</span>
                </header>

                <p>{post.postContent}</p>
            </div>
        </article>
    );
}