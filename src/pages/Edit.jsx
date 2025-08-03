import React, { useState, useRef } from "react";
import Button from "react-bootstrap/Button";
import { useSearchParams } from "react-router-dom";
import Text from "../components/Text";
import html2canvas from "html2canvas";

const EditPage = () => {
  const [params] = useSearchParams();
  const [count, setCount] = useState(0);
  const memeRef = useRef(null);

  const addText = () => {
    setCount(count + 1);
  };

  const downloadMeme = async () => {
    const element = memeRef.current;
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        useCORS: true,
        allowTaint: false,
        backgroundColor: null,
      });

      const link = document.createElement("a");
      link.download = "meme.jpg";
      link.href = canvas.toDataURL("image/jpeg", 0.95);
      link.click();
    } catch (error) {
      console.error("Failed to capture meme:", error);
    }
  };

  return (
    <div className="text-center">
      <div
        ref={memeRef}
        className="meme mt-5 mb-5"
        style={{
          width: "auto",
          display: "inline-block",
          padding: "10px",
          border: "1px solid #000",
          backgroundColor: "#fff",
        }}
      >
        <img
          src={params.get("url")}
          width="700px"
          height="400px"
          crossOrigin="anonymous"
          alt="Meme"
        />
        {Array(count)
          .fill(0)
          .map((_, i) => (
            <Text key={i} />
          ))}
      </div>
      <div className="mb-5">
        <Button onClick={addText} className="me-2">
          Add Text
        </Button>
        <Button variant="success" onClick={downloadMeme}>
          Save Meme
        </Button>
      </div>
    </div>
  );
};

export default EditPage;
