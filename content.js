function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  } else {
    return `${minutes}:${String(secs).padStart(2, "0")}`;
  }
}

function getCommentBox() {
  return (
    document.querySelector("#contenteditable-root") ||
    document.querySelector('div[contenteditable="true"]')
  );
}

function insertTimestamp() {
  const commentBox = getCommentBox();

  if (!commentBox) {
    return;
  }

  const video = document.querySelector("video");

  if (!video) return;

  const time = formatTime(video.currentTime);

  commentBox.focus();

  let existingText = commentBox.innerText.trim();

  if (existingText.length === 0) {
    commentBox.innerText = time;
  } else {
    commentBox.innerText = existingText + "\n" + time;
  }

  commentBox.dispatchEvent(new InputEvent("input", { bubbles: true }));

  const range = document.createRange();
  range.selectNodeContents(commentBox);
  range.collapse(false);

  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

document.addEventListener(
  "keydown",
  (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === "q") {
      e.preventDefault();
      e.stopPropagation();
      insertTimestamp();
    }
  },
  true,
);
