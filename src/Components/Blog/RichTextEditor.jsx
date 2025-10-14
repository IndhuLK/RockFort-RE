import React, { useState, useRef, useEffect } from "react";
import { Button } from "../../Components/ui/button";
import { Input } from "../../Components/ui/input";
import { Label } from "../../Components/ui/label";
import { Separator } from "../../Components/ui/separator";
import { HexColorPicker } from "react-colorful";
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link,
  Heading1,
  Heading2,
  Heading3,
  Code,
  Quote,
  AlignLeft,
  AlignRight,
  AlignCenter,
  Type,
  Image,
  Palette,
  X,
} from "lucide-react";

const RichTextEditor = ({ value, onChange, placeholder }) => {
  const editorRef = useRef(null);
  const [isRTL, setIsRTL] = useState(false);
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [showColorPalette, setShowColorPalette] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [color, setColor] = useState("#000000");

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const execCommand = (command, value) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    handleInput();
  };

  const toggleRTL = () => {
    const newRTL = !isRTL;
    setIsRTL(newRTL);
    if (editorRef.current) {
      editorRef.current.style.direction = newRTL ? "rtl" : "ltr";
      editorRef.current.style.textAlign = newRTL ? "right" : "left";
    }
  };

  const insertLink = () => {
    const url = prompt("Enter URL:");
    if (url) execCommand("createLink", url);
  };

  const handleImageInsert = () => {
    if (imageUrl.trim()) {
      const imgHtml = `<img src="${imageUrl}" alt="${imageAlt}" style="max-width: 100%; height: auto; border-radius: 8px; margin: 16px 0;" />`;
      document.execCommand("insertHTML", false, imgHtml);
      handleInput();
      setImageUrl("");
      setImageAlt("");
      setShowImageDialog(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }
      if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => setImageUrl(event.target?.result);
      reader.readAsDataURL(file);
    }
  };

  const applyColor = (newColor) => {
    setColor(newColor);
    setShowColorPalette(false);
  };

  const toolbarButtons = [
    { command: "bold", icon: Bold, label: "Bold" },
    { command: "italic", icon: Italic, label: "Italic" },
    { command: "underline", icon: Underline, label: "Underline" },
    { type: "separator" },
    {
      command: "formatBlock",
      value: "<h1>",
      icon: Heading1,
      label: "Heading 1",
    },
    {
      command: "formatBlock",
      value: "<h2>",
      icon: Heading2,
      label: "Heading 2",
    },
    {
      command: "formatBlock",
      value: "<h3>",
      icon: Heading3,
      label: "Heading 3",
    },
    { type: "separator" },
    { command: "insertUnorderedList", icon: List, label: "Bullet List" },
    { command: "insertOrderedList", icon: ListOrdered, label: "Numbered List" },
    { type: "separator" },
    { command: "justifyLeft", icon: AlignLeft, label: "Align Left" },
    { command: "justifyCenter", icon: AlignCenter, label: "Align Center" },
    { command: "justifyRight", icon: AlignRight, label: "Align Right" },
    { type: "separator" },
    {
      command: "formatBlock",
      value: "<blockquote>",
      icon: Quote,
      label: "Quote",
    },
    { command: "formatBlock", value: "<pre>", icon: Code, label: "Code Block" },
    { type: "separator" },
    { command: "custom", action: insertLink, icon: Link, label: "Insert Link" },
    {
      command: "custom",
      action: () => setShowImageDialog(true),
      icon: Image,
      label: "Insert Image",
    },
    {
      command: "custom",
      action: () => setShowColorPalette(!showColorPalette),
      icon: Palette,
      label: "Text Color",
    },
    {
      command: "custom",
      action: toggleRTL,
      icon: Type,
      label: `Switch to ${isRTL ? "LTR" : "RTL"}`,
    },
  ];

  return (
    <div className="border border-border rounded-lg overflow-hidden relative">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-muted/30 border-b border-border">
        {toolbarButtons.map((button, index) =>
          button.type === "separator" ? (
            <Separator key={index} orientation="vertical" className="h-6" />
          ) : (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() =>
                button.command === "custom" && button.action
                  ? button.action()
                  : execCommand(button.command, button.value)
              }
              title={button.label}
            >
              <button.icon className="h-4 w-4" />
            </Button>
          )
        )}
      </div>

      {/* Color Picker */}
      {showColorPalette && (
        <div className="absolute top-12 left-2 z-20 bg-white border border-gray-300 rounded-lg p-4 shadow-lg w-64">
          <h4 className="text-sm font-medium mb-2">Text Color</h4>
          <HexColorPicker color={color} onChange={applyColor} />
          <div className="mt-3 flex items-center gap-2">
            <input
              type="text"
              value={color}
              onChange={(e) => applyColor(e.target.value)}
              className="border border-gray-300 rounded px-2 py-1 text-sm w-full"
              placeholder="#000000"
            />
            <button
              onClick={() => setShowColorPalette(false)}
              className="text-sm px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        className="min-h-[300px] max-h-[600px] overflow-y-auto p-4 text-foreground bg-background focus:outline-none prose prose-sm max-w-none"
        style={{
          direction: isRTL ? "rtl" : "ltr",
          textAlign: isRTL ? "right" : "left",
          color,
        }}
        data-placeholder={placeholder}
      />

      {/* RTL Indicator */}
      {isRTL && (
        <div className="px-4 py-2 bg-muted/50 border-t border-border">
          <span className="text-xs text-muted-foreground">
            Right-to-Left mode enabled
          </span>
        </div>
      )}

      {/* Image Dialog */}
      {showImageDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
          <div className="bg-white rounded-lg shadow-lg w-[480px] max-w-[95vw] p-6">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h2 className="text-lg font-semibold">Insert Image</h2>
              <button
                onClick={() => {
                  setShowImageDialog(false);
                  setImageUrl("");
                  setImageAlt("");
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="image-upload">Upload Image</Label>
                <Input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="mt-2"
                />
              </div>

              <div className="text-center text-gray-700">or</div>

              <div>
                <Label htmlFor="image-url">Image URL</Label>
                <Input
                  id="image-url"
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="image-alt">Alt Text *</Label>
                <Input
                  id="image-alt"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Describe the image for accessibility"
                  className="mt-2"
                />
              </div>

              {imageUrl && (
                <div className="mt-4 flex justify-center">
                  <img
                    src={imageUrl}
                    alt={imageAlt || "Preview"}
                    className="max-w-full h-auto max-h-32 object-contain rounded border"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button
                variant="outline"
                onClick={() => {
                  setShowImageDialog(false);
                  setImageUrl("");
                  setImageAlt("");
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleImageInsert}
                disabled={!imageUrl.trim() || !imageAlt.trim()}
              >
                Insert Image
              </Button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9CA3AF;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
};

export default RichTextEditor;
