import type { Board } from "../types/board";
import { Link } from "react-router-dom";

type BoardCardProps = {
    board: Board;
}

export function BoardCard({ board }: BoardCardProps) {
    return (
        <article className="board-card" key={board.boardId}>
            <img
                className={"board-card__image"}
                src={"/bee.svg"}
                alt={""}
                width={128}
                height={128}
                />

            <div className={"board-card__details"}>
                <h2 className={"board-card__title"}>
                    <Link to={`/boards/${board.boardAbbreviation}`}>
                        {board.boardName}
                    </Link>
                </h2>

                <p className={"board-card__description"}>
                    {board.boardDescription}
                </p>
            </div>
        </article>
    )
}
