import { useState } from "react";
import type { ChangeEvent } from "react";
import Resizer from "react-image-file-resizer";
import axios from "axios";

export default function UploadCompress() {
  const [preview, setPreview] = useState<string>("");
  const [uploadedUrl, setUploadedUrl] = useState<string>("");

  const resizeFile = (file: File): Promise<File> =>
    new Promise((resolve) => {
      Resizer.imageFileResizer(
        file,
        800, 
        800, 
        "JPEG", 
        80, 
        0, 
        (uri) => resolve(uri as File),
        "file"
      );
    });

  const handleSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    const input = document.getElementById("img") as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return alert("Chưa chọn ảnh!");

    try {
      const compressed = await resizeFile(file);
      const formData = new FormData();
      formData.append("file", compressed);
      formData.append("upload_preset", import.meta.env.VITE_UPLOAD_PRESET);

      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
        formData
      );

      setUploadedUrl(res.data.secure_url);
    } catch (error) {
      console.error(error);
      alert("Lỗi khi upload!");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Upload ảnh có compress</h3>
      
      <input type="file" id="img" accept="image/*" onChange={handleSelect} />

      {preview && (
        <div style={{ marginTop: 10 }}>
          <p>Xem trước (gốc):</p>
          <img src={preview} alt="preview" style={{ width: 200 }} />
          <br />
          <button onClick={handleUpload}>Upload</button>
        </div>
      )}

      {uploadedUrl && (
        <div style={{ marginTop: 15 }}>
          <p>Ảnh sau khi upload (đã nén):</p>
          <img src={uploadedUrl} alt="uploaded" style={{ width: 200 }} />
        </div>
      )}
    </div>
  );
}
