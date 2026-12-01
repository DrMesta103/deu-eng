"use client";

import { useEffect, useRef, useState } from "react";

export function RichTextEditor({ name, label, defaultValue = "", required = false }) {
  const editorRef = useRef(null);
  const [html, setHtml] = useState(defaultValue);
  const [sourceMode, setSourceMode] = useState(false);

  useEffect(() => {
    setHtml(defaultValue);
    if (editorRef.current && !sourceMode) {
      editorRef.current.innerHTML = defaultValue;
    }
  }, [defaultValue, sourceMode]);

  function exec(command, value = null) {
    if (sourceMode) return;
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setHtml(editorRef.current.innerHTML);
    }
  }

  function handleLink() {
    if (sourceMode) return;
    const url = window.prompt("Enter URL (https://...):");
    if (url) {
      exec("createLink", url);
    }
  }

  return (
    <div className="min-w-0 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-700">{label}</span>
        <button
          type="button"
          onClick={() => setSourceMode((prev) => !prev)}
          className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
        >
          {sourceMode ? "Visual Editor" : "HTML"}
        </button>
      </div>

      <input type="hidden" name={name} value={html} required={required} />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white focus-within:border-brand-purple">
        <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-3 py-2">
          <button type="button" onClick={() => exec("bold")} className="rounded-lg px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-white">
            B
          </button>
          <button type="button" onClick={() => exec("italic")} className="rounded-lg px-2.5 py-1 text-xs italic text-slate-700 hover:bg-white">
            I
          </button>
          <button type="button" onClick={() => exec("underline")} className="rounded-lg px-2.5 py-1 text-xs underline text-slate-700 hover:bg-white">
            U
          </button>
          <span className="mx-1 h-4 w-px bg-slate-200" />
          <button type="button" onClick={() => exec("formatBlock", "<h2>")} className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-white">
            H2
          </button>
          <button type="button" onClick={() => exec("formatBlock", "<h3>")} className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-white">
            H3
          </button>
          <button type="button" onClick={() => exec("formatBlock", "<p>")} className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-white">
            P
          </button>
          <span className="mx-1 h-4 w-px bg-slate-200" />
          <button type="button" onClick={() => exec("insertUnorderedList")} className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-white">
            Bullets
          </button>
          <button type="button" onClick={() => exec("insertOrderedList")} className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-white">
            Numbered
          </button>
          <button type="button" onClick={() => exec("formatBlock", "<blockquote>")} className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-white">
            Quote
          </button>
          <button type="button" onClick={handleLink} className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-white">
            Link
          </button>
          <button type="button" onClick={() => exec("removeFormat")} className="ml-auto rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-500 hover:bg-white">
            Clear
          </button>
        </div>

        {sourceMode ? (
          <textarea
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            rows={10}
            className="w-full p-4 font-mono text-xs text-slate-800 outline-none"
          />
        ) : (
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => setHtml(e.currentTarget.innerHTML)}
            className="min-h-[220px] max-h-[380px] overflow-y-auto p-4 text-sm leading-7 text-slate-800 outline-none [&_a]:text-brand-purple [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-brand-purple [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-3 [&_h3]:text-lg [&_h3]:font-bold [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-6"
          />
        )}
      </div>
    </div>
  );
}
