import EmojiPicker, { SuggestionMode } from "emoji-picker-react";
import { useState } from "react";
import { GoSmiley } from "react-icons/go";

const CustomEmojiPicker = () => {
  const [emoji, setEmoji] = useState("");
  const [open, setOpen] = useState(false);

  return (
    <div>
      <input
        type="text"
        className="border"
        value={emoji}
        onChange={(e) => setEmoji(e.target.value)}
      />

      <GoSmiley
        onClick={() => {
          setOpen((prev) => !prev);
        }}
      />

      {open && (
        <EmojiPicker
          onEmojiClick={(emojiObject) => setEmoji(emojiObject?.emoji)}
          previewConfig={{
            showPreview: false,
          }}
          suggestedEmojisMode={SuggestionMode.RECENT}
          skinTonesDisabled={true}
        />
      )}
    </div>
  );
};

export default CustomEmojiPicker;
