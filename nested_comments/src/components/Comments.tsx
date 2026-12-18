
import { useState } from "react";
import "./Comments.css";

type DATA_PROPS = {
  id: string;
  commentsTitle: string;
  child: DATA_PROPS[];
};

type DATA = {
  data: DATA_PROPS[];
};

const Comments = ({ data }: DATA) => {
  const [commentData, setCommentData] = useState<DATA_PROPS[]>(data);
  const [currComment, setCurrComment] = useState("");
  const [isChildCommentEnabled, setIsChildCommentEnabled] = useState(false);
  const [currId, setCurrId] = useState("");
  const [currChildComment, setCurrChildComment] = useState("");

  const handleParentComment = () => {
    if (!currComment.trim()) return;

    setCommentData((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        commentsTitle: currComment.trim(),
        child: [],
      },
    ]);

    setCurrComment("");
  };

  const handleOpenComment = (id: string) => {
    setIsChildCommentEnabled(true);
    setCurrId(id);
    setCurrChildComment("");
  };

  const handleAddComment = (id: string) => {
    if (!currChildComment.trim()) return;

    const newComment: DATA_PROPS = {
      id: crypto.randomUUID(),
      commentsTitle: currChildComment.trim(),
      child: [],
    };

    setCommentData((prev) =>
      prev.map((comment) =>
        comment.id === id
          ? {
              ...comment,
              child: [...comment.child, newComment],
            }
          : comment
      )
    );

    setCurrChildComment("");
    setIsChildCommentEnabled(false);
    setCurrId("");
  };

  return (
    <div className="comments-container">
      <h2>Comments</h2>

      <div className="comment-input">
        <input
          type="text"
          placeholder="Write a comment..."
          value={currComment}
          onChange={(e) => setCurrComment(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleParentComment();
          }}
        />

        <button onClick={handleParentComment}>Post</button>
      </div>

      <div className="comments-list">
        {commentData.map((comment) => (
          <div className="comment-item" key={comment.id}>
            <div className="comment-content">
              <p>{comment.commentsTitle}</p>

              <button onClick={() => handleOpenComment(comment.id)}>
                Reply
              </button>
            </div>

            {isChildCommentEnabled && comment.id === currId && (
              <div className="reply-input">
                <input
                  type="text"
                  placeholder="Write a reply..."
                  value={currChildComment}
                  onChange={(e) => setCurrChildComment(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddComment(comment.id);
                  }}
                />

                <button onClick={() => handleAddComment(comment.id)}>
                  Post Reply
                </button>
              </div>
            )}

            {comment.child.length > 0 && (
              <div className="nested-comments">
                <Comments data={comment.child} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comments;
