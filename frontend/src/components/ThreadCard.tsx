import type { Thread } from "../types/thread";
import { Link } from "react-router-dom";

type ThreadCardProps = {
    thread: Thread;
}

export function ThreadCard({ thread }: ThreadCardProps) {
    return (
        <article className="thread-card" key={thread.threadId}>
            {thread.image && (
                <img
                    className="thread-card__image"
                    src={thread.image.imageUrl}
                    alt={thread.image.originalFileName}
                    width={128}
                    height={128}
                />
            )}

            <div className="thread-card__details">
                <h2 className="thread-card__title">
                    <Link to={`/boards/${thread.boardAbbreviation}/threads/${thread.threadId}`}>
                        {thread.threadTitle}
                    </Link>
                </h2>

                <p className="thread-card__description">
                    {thread.threadDescription}
                </p>

                <footer className="thread-card__meta">
                    <span>{thread.threadAuthor}</span>
                    <span>#{thread.threadId}</span>
                    <time dateTime={thread.threadDate}>
                        {new Date(thread.threadDate).toLocaleString()}
                    </time>
                </footer>
            </div>
        </article>
    )
}