"use client";

import { Editor } from "@tiptap/react";
import {
  LuBold,
  LuItalic,
  LuStrikethrough,
  LuHeading1,
  LuHeading2,
  LuList,
  LuListOrdered,
  LuQuote,
  LuUndo2,
  LuRedo2,
} from "react-icons/lu";

interface Props {
  editor: Editor | null;
}

export default function MenuBar({ editor }: Props) {
  if (!editor) return null;

  const buttonClass = "p-2 rounded hover:bg-muted transition cursor-pointer";

  return (
    <div className="flex items-center gap-10 border-b border-border p-2">
      <button
        type="button"
        className={buttonClass}
        onClick={() => editor.chain().focus().toggleBold().run()}
        title="Bold"
      >
        <LuBold />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={() => editor.chain().focus().toggleItalic().run()}
        title="Italic"
      >
        <LuItalic />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={() => editor.chain().focus().toggleStrike().run()}
        title="Strike"
      >
        <LuStrikethrough />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 1 }).run()
        }
        title="H1"
      >
        <LuHeading1 />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }
        title="H2"
      >
        <LuHeading2 />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        title="Bullet List"
      >
        <LuList />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        title="Ordered List"
      >
        <LuListOrdered />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        title="Blockquote"
      >
        <LuQuote />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={() => editor.chain().focus().undo().run()}
        title="Undo"
      >
        <LuUndo2 />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={() => editor.chain().focus().redo().run()}
        title="Redo"
      >
        <LuRedo2 />
      </button>
    </div>
  );
}